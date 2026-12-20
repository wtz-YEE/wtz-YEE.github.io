# -*- coding: utf-8 -*-
import json, os, re, socket, subprocess, sys, threading, time, glob, ctypes, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE)
import paths
CFG = os.path.join(BASE, 'cloud_services.json')
HEART = os.path.join(BASE, 'guard.heartbeat')
GLOG = os.path.join(BASE, 'guard.log')
SYNC = os.path.join(BASE, 'sync.log')
SNAP_FILE = os.path.join(BASE, 'monitor_snap.json')
LOCK = os.path.join(BASE, 'guard.lock')
GUARD = os.path.join(BASE, '云端守护.cmd')
WD_TASK = 'WTZ云端看门狗'
PORT = int(os.environ.get('WTZ_MONITOR_PORT') or 8702)
CNW = getattr(subprocess, 'CREATE_NO_WINDOW', 0)
DETACH = 0x00000008
OPS = []
_OPL = threading.Lock()
_SNAP = {'d': None, 'lock': threading.Lock()}
_PROBE = {}
_GP = {'t': 0.0, 'v': []}
_WD = {'t': 0.0, 'v': None}
SYSTEM32 = os.path.join(os.environ.get('SystemRoot', r'C:\Windows'), 'System32')
PS_DIR = os.path.join(SYSTEM32, 'WindowsPowerShell', 'v1.0')

def _env():
    e = dict(os.environ)
    e['PATH'] = SYSTEM32 + os.pathsep + PS_DIR + os.pathsep + e.get('PATH', '')
    return e

def sh(cmd, t=8):
    try:
        r = subprocess.run(cmd, shell=True, capture_output=True, timeout=t, env=_env())
        b = r.stdout or b''
        try:
            return b.decode('utf-8')
        except Exception:
            return b.decode('gbk', 'replace')
    except Exception:
        return ''

def log(m):
    OPS.append([time.strftime('%H:%M:%S'), m])
    del OPS[:-40]

def port_pids(port):
    out = sh('netstat -ano | findstr ":%s "' % port)
    pids = []
    for ln in out.splitlines():
        if 'LISTENING' in ln:
            t = ln.split()
            if len(t) >= 5 and t[4].isdigit() and t[4] not in pids:
                pids.append(t[4])
    return pids

def port_pid(port):
    p = port_pids(port)
    return p[0] if p else ''

def http_status(port, path='/health'):
    try:
        r = urllib.request.urlopen('http://127.0.0.1:%s%s' % (port, path), timeout=1.2)
        return r.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception:
        return 0

def proc_batch(pids):
    info = {}
    if not pids:
        return info
    out = sh('tasklist /FO CSV /NH', t=10)
    for ln in out.splitlines():
        parts = ln.split('","')
        if len(parts) < 5:
            continue
        pid = parts[1].strip('"')
        if pid not in pids:
            continue
        mem = parts[4].strip('"').replace(',', '').replace(' K', '').strip()
        info[pid] = int(mem) if mem.isdigit() else 0
    return info

def find_pythonw():
    return paths.find_python('pythonw.exe') or paths.find_python('python.exe')

def load_cfg():
    try:
        return json.load(open(CFG, encoding='utf-8'))
    except Exception:
        return []

def read_tail(path, n=4000):
    try:
        with open(path, 'rb') as f:
            f.seek(0, 2)
            size = f.tell()
            f.seek(max(0, size - n))
            b = f.read()
        for enc in ('utf-8', 'gbk', 'utf-16'):
            try:
                return b.decode(enc)
            except Exception:
                continue
        return b.decode('utf-8', 'replace')
    except Exception:
        return ''

def read_addr(addrfile):
    try:
        p = paths.addrfile(addrfile)
        if os.path.exists(p):
            return open(p, encoding='utf-8').read().strip()
    except Exception:
        pass
    for base in (BASE, os.path.dirname(BASE)):
        p = os.path.join(base, addrfile)
        if os.path.exists(p):
            try:
                return open(p, encoding='utf-8').read().strip()
            except Exception:
                return ''
    return ''

def tunnel_url(patname):
    pat2 = re.compile(r'https://([0-9a-z]+\.(?:r\d+\.)?(?:vip\.)?cpolar\.(?:top|cn))')
    d = os.path.join(os.path.expanduser('~'), '.cpolar', 'logs')
    files = sorted(glob.glob(os.path.join(d, 'cpolar_*.log*')),
                   key=lambda p: os.path.getmtime(p), reverse=True)[:30]
    for f in files:
        if patname not in os.path.basename(f):
            continue
        c = read_tail(f, 262144)
        ms = pat2.findall(c)
        if ms:
            return 'https://' + ms[-1]
    return ''

def probe_https(u, path='/health'):
    for i in range(2):
        try:
            urllib.request.urlopen(u + path, timeout=2)
            return True
        except Exception:
            if i == 0:
                time.sleep(0.5)
    return False

def probe_cached(u, path='/health'):
    hit = _PROBE.get(u)
    if hit and time.time() - hit[0] < 60:
        return hit[1]
    ok = probe_https(u, path)
    _PROBE[u] = (time.time(), ok)
    return ok

def wait_http(port, path, t=18):
    d = time.time() + t
    while time.time() < d:
        if http_status(port, path) == 200:
            return True
        time.sleep(0.5)
    return False

def wait_port_free(port, t=10):
    d = time.time() + t
    while time.time() < d:
        if not port_pids(port):
            return True
        time.sleep(0.3)
    return not port_pids(port)

def kill_tree(pid):
    sh('taskkill /F /T /PID %s' % pid, 10)

def pid_alive(pid):
    try:
        h = ctypes.windll.kernel32.OpenProcess(0x1000, False, int(pid))
        if h:
            ctypes.windll.kernel32.CloseHandle(h)
            return True
    except Exception:
        pass
    return False

def hb_age():
    try:
        v = int(open(HEART).read().strip())
        return int(time.time()) - v
    except Exception:
        return -1

def guard_procs():
    now = time.time()
    if now - _GP['t'] < 4:
        return _GP['v']
    out = sh('powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { ($_.CommandLine -like \'*云端守护.cmd*\' -or $_.CommandLine -like \'*guard_core.ps1*\') -and $_.CommandLine -notlike \'*CimInstance*\' } | Select-Object ProcessId,ParentProcessId,Name,CreationDate | ConvertTo-Json -Compress"', 25)
    v = []
    me = os.getpid()
    try:
        d = json.loads(out) if out.strip() else []
    except Exception:
        d = []
    if isinstance(d, dict):
        d = [d]
    for x in d if isinstance(d, list) else []:
        try:
            pid = int(x.get('ProcessId'))
            ppid = int(x.get('ParentProcessId'))
            nm = str(x.get('Name') or '').lower()
            ct = str(x.get('CreationDate') or '')
        except Exception:
            continue
        if pid and pid != me:
            v.append({'pid': pid, 'ppid': ppid, 'name': nm, 'ct': ct})
    v.sort(key=lambda z: z['ct'])
    _GP['t'] = now
    _GP['v'] = v
    return v

def guard_split():
    p = guard_procs()
    core = [x['pid'] for x in p if x['name'].startswith('powershell')]
    win = [x['pid'] for x in p if x['name'] == 'cmd.exe']
    return core, win

def lock_state():
    pid = ''
    try:
        pid = open(os.path.join(LOCK, 'pid')).read().strip()
    except Exception:
        return '', False
    if not pid.isdigit():
        return pid, False
    out = sh('tasklist /FI "PID eq %s" /FO CSV /NH' % pid, 8)
    ok = 'cmd.exe' in out.lower() and pid_alive(pid)
    return pid, ok

def watch_state():
    now = time.time()
    if _WD['v'] is not None and now - _WD['t'] < 12:
        return _WD['v']
    out = sh('schtasks /query /tn "%s" /fo list /v' % WD_TASK, 12)
    d = {'configured': WD_TASK in out, 'enabled': False, 'running': False}
    if d['configured']:
        for ln in out.splitlines():
            if ':' not in ln:
                continue
            k, v = ln.split(':', 1)
            k = k.strip()
            v = v.strip()
            if k in ('Scheduled Task State', '计划任务状态'):
                d['enabled'] = v in ('Enabled', '已启用')
            elif k in ('Status', '状态'):
                d['running'] = v in ('Running', '正在运行')
    _WD.update({'t': now, 'v': d})
    return d

def wd_set(on):
    _WD['t'] = 0
    sh('schtasks /Change /TN "%s" /%s' % (WD_TASK, 'ENABLE' if on else 'DISABLE'), 12)
    time.sleep(0.5)
    return watch_state()['enabled'] == bool(on)

def svc_status():
    out = []
    for svc in load_cfg():
        if not svc.get('enabled', True):
            continue
        name = svc['name']
        port = str(svc['port'])
        pids = port_pids(port)
        pid = pids[0] if pids else ''
        hp = svc.get('health', '/health')
        http = http_status(port, hp) if pid else 0
        out.append({
            'name': name, 'desc': svc.get('desc', ''),
            'port': port, 'pid': pid,
            'alive': bool(pid) and http > 0,
            'http': http, 'mem': 0, 'up': 0, 'n': len(pids),
            'script': svc.get('script', ''),
            'health': hp, 'tunnel': svc.get('tunnel', ''),
            'addrfile': svc.get('addrfile', '')
        })
    pids = set(s['pid'] for s in out if s['pid'])
    if pids:
        info = proc_batch(pids)
        for s in out:
            if s['pid'] in info:
                s['mem'] = info[s['pid']]
    return out

def guard_status():
    age = hb_age()
    core, win = guard_split()
    lp, lok = lock_state()
    w = watch_state()
    alive = 0 <= age < 90 and bool(win)
    return {'age': age, 'alive': alive, 'core': len(core), 'cmd': len(win),
            'dup': max(0, len(win) - (1 if alive else 0)),
            'lock': lp, 'lock_ok': lok,
            'watchdog': w['configured'], 'watch_run': w['running'], 'watch_on': w['enabled']}

_CP = {'t': 0.0, 'v': False}

def cpolar_alive():
    now = time.time()
    if now - _CP['t'] < 10:
        return _CP['v']
    out = sh('tasklist /FI "IMAGENAME eq cpolar.exe" /NH', 8)
    _CP['t'] = now
    _CP['v'] = 'cpolar.exe' in out
    return _CP['v']

def compute_status(fast=False):
    svcs = svc_status()
    guard = guard_status()
    cfgs = [s for s in load_cfg() if s.get('enabled', True) and s.get('tunnel')]
    tunnels = []
    if cfgs:
        for s in cfgs:
            url = ''
            af = s.get('addrfile', '')
            if af:
                for ln in reversed(read_addr(af).splitlines()):
                    ln = ln.strip()
                    if ln.startswith('http'):
                        url = ln
                        break
            if not url:
                url = tunnel_url(s.get('tunnel', ''))
            tunnels.append({'name': s.get('tunnel', ''), 'svc': s['name'],
                            'url': url, 'ok': False})
        if fast:
            for t in tunnels:
                t['ok'] = False
        else:
            oks = []
            for i, t in enumerate(tunnels):
                oks.append(probe_cached(t['url'], cfgs[i].get('health', '/health')) if t['url'] else False)
            for i, t in enumerate(tunnels):
                t['ok'] = oks[i]
    addrs = {}
    for svc in svcs:
        if svc['addrfile']:
            addrs[svc['name']] = read_addr(svc['addrfile'])
    return {
        'time': int(time.time()),
        'guard': guard,
        'services': svcs,
        'tunnels': tunnels,
        'cpolar': cpolar_alive(),
        'addrs': addrs,
        'ops': OPS[-20:],
        'monitor': port_pid(PORT)
    }

def snap():
    d = _SNAP['d']
    if d is None:
        d = placeholder()
    return d

def placeholder():
    svcs = []
    for s in load_cfg():
        if not s.get('enabled', True):
            continue
        svcs.append({'name': s['name'], 'desc': s.get('desc', ''), 'port': str(s.get('port', '')),
                     'pid': '', 'alive': False, 'http': 0, 'mem': 0, 'up': 0, 'n': 0,
                     'script': s.get('script', ''), 'health': s.get('health', '/health'),
                     'tunnel': s.get('tunnel', ''), 'addrfile': s.get('addrfile', '')})
    tunnels = []
    for s in load_cfg():
        if s.get('enabled', True) and s.get('tunnel'):
            tunnels.append({'name': s.get('tunnel', ''), 'svc': s['name'], 'url': '', 'ok': False})
    return {'time': 0, 'guard': {'age': -1, 'alive': False, 'core': 0, 'cmd': 0, 'dup': 0,
                                 'lock': '', 'lock_ok': False,
                                 'watchdog': False, 'watch_run': False, 'watch_on': False},
            'services': svcs, 'tunnels': tunnels, 'addrs': {}, 'ops': OPS[-20:], 'monitor': ''}

try:
    _d0 = json.load(open(SNAP_FILE, encoding='utf-8'))
    _ok = isinstance(_d0, dict) and 'services' in _d0 and 'core' in _d0.get('guard', {})
    _SNAP['d'] = _d0 if _ok else None
except Exception:
    _SNAP['d'] = None

def save_snap(d):
    _SNAP['d'] = d
    try:
        tmp = SNAP_FILE + '.tmp'
        with open(tmp, 'w', encoding='utf-8') as f:
            json.dump(d, f, ensure_ascii=False)
        os.replace(tmp, SNAP_FILE)
    except Exception:
        pass

def _loop():
    first = True
    while True:
        try:
            d = compute_status(fast=first)
            first = False
            save_snap(d)
        except Exception:
            pass
        time.sleep(5)

def start_svc(e):
    m = _start_once(e)
    for i in range(2):
        if 'START_FAIL' not in m:
            break
        time.sleep(2)
        m = _start_once(e)
    return m

def _start_once(e):
    port = str(e['port'])
    hp = e.get('health', '/health')
    pids = port_pids(port)
    if pids:
        if http_status(port, hp) == 200:
            return 'ALREADY_RUNNING pid=' + pids[0]
        return 'PORT_BUSY pid=' + ','.join(pids)
    pyw = pick_python() or find_pythonw()
    if not pyw:
        return 'NO_PYTHONW'
    sc = e.get('script', '')
    if not os.path.isabs(sc):
        sc = os.path.join(BASE, sc)
    if not os.path.exists(sc):
        return 'SCRIPT_MISSING ' + sc
    try:
        p = subprocess.Popen([pyw, sc], cwd=BASE, creationflags=CNW)
    except Exception as ex:
        return 'LAUNCH_FAIL ' + str(ex)[:60]
    if wait_http(port, hp, 20):
        return 'STARTED pid=' + str(p.pid)
    left = port_pids(port)
    if left:
        return 'START_SLOW pid=' + left[0]
    return 'START_FAIL exit=' + str(p.poll())

def stop_svc(port):
    pids = port_pids(port)
    if not pids:
        return 'NOT_RUNNING'
    for p in pids:
        kill_tree(p)
    if wait_port_free(port, 10):
        return 'STOPPED ' + ','.join(pids)
    return 'STILL_LISTENING pid=' + ','.join(port_pids(port))

def restart_svc(e):
    a = stop_svc(e['port'])
    if not wait_port_free(e['port'], 10):
        return 'RESTART_FAIL（端口未释放）'
    b = start_svc(e)
    return a + ' → ' + b

def kick_guard():
    core, win = guard_split()
    n = 0
    for p in win + core:
        kill_tree(p)
        n += 1
    _GP['t'] = 0
    return n

def guard_clean():
    age = hb_age()
    core, win = guard_split()
    n = 0
    live = 0
    if 0 <= age < 90 and win:
        p = [x for x in guard_procs() if x['name'] == 'cmd.exe']
        p.sort(key=lambda z: z['ct'])
        keep = p[-1]['pid'] if p else 0
        for x in p:
            if x['pid'] == keep:
                continue
            kill_tree(x['pid'])
            n += 1
        live = 1
    else:
        n = kick_guard()
        sh('rmdir /s /q "%s"' % LOCK)
        try:
            if os.path.isdir(LOCK) and not os.listdir(LOCK):
                os.rmdir(LOCK)
        except Exception:
            pass
    _GP['t'] = 0
    return n, live, len(win)

def guard_start():
    core, win = guard_split()
    age = hb_age()
    if win and 0 <= age < 90:
        return 'ALREADY_RUNNING pid=' + str(win[-1])
    kick_guard()
    sh('rmdir /s /q "%s"' % LOCK)
    if not watch_state()['enabled']:
        wd_set(True)
    if not os.path.exists(GUARD):
        return 'GUARD_MISSING'
    try:
        subprocess.Popen('cmd /c start "WTZ 云端守护" /min cmd /c ""%s" /watchdog"' % GUARD,
                         cwd=BASE, creationflags=DETACH)
    except Exception as ex:
        return 'LAUNCH_FAIL ' + str(ex)[:60]
    d = time.time() + 30
    while time.time() < d:
        _GP['t'] = 0
        c2, w2 = guard_split()
        if w2 and 0 <= hb_age() < 30:
            return 'GUARD_UP pid=' + str(w2[-1])
        time.sleep(1.5)
    return 'GUARD_SLOW（30s 内心跳未刷新，看守护日志）'

def guard_stop(force):
    n = kick_guard()
    sh('rmdir /s /q "%s"' % LOCK)
    time.sleep(1.5)
    core, win = guard_split()
    if force:
        sh('schtasks /End /TN "%s"' % WD_TASK, 12)
        wd_set(False)
        if core or win:
            return 'FORCE_STOPPED（残留 %d 个进程，看门狗已禁用）' % (len(core) + len(win))
        return 'FORCE_STOPPED（停 %d 个进程，看门狗已禁用，不会被拉回）' % n
    if core or win:
        return 'STOP_FAIL（残留 %d 个进程，建议强停）' % (len(core) + len(win))
    return 'STOPPED（停 %d 个进程；看门狗仍启用，150s 内可能自动拉起）' % n

def tunnel_restart():
    py = sys.executable
    st = os.path.join(BASE, 'start_tunnels.py')
    gu = os.path.join(BASE, 'get_url.py')
    try:
        subprocess.run([py, st, '--force'], capture_output=True, timeout=35)
    except Exception as ex:
        return 'RESTART_FAIL ' + str(ex)[:80]
    time.sleep(3)
    url = ''
    ok = False
    deadline = time.time() + 45
    while time.time() < deadline:
        try:
            left = max(8, min(20, int(deadline - time.time())))
            subprocess.run([py, gu], capture_output=True, timeout=left)
        except Exception:
            pass
        url = read_addr('cloud.txt').strip()
        if url:
            ok = probe_https(url, '/health')
        if ok:
            break
        time.sleep(2)
    _PROBE.clear()
    _CP['t'] = 0
    if url and ok:
        return 'RESTARTED ' + url
    if url:
        hint = '公网探测失败'
        try:
            lp = os.path.join(os.path.expanduser('~'), '.cpolar', 'logs', 'cpolar_guestbook.log')
            t = read_tail(lp, 4000)
            if 'init control recovering' in t or 'connectex' in t:
                hint = 'cpolar 连不上服务器'
            elif not cpolar_alive():
                hint = 'cpolar 进程未起来'
        except Exception:
            pass
        return 'RESTARTED ' + url + '（公网不可达：' + hint + '）'
    return 'RESTARTED_NO_URL'

_PY = {'t': 0.0, 'v': None}

def pick_python():
    now = time.time()
    if _PY['v'] and now - _PY['t'] < 120:
        return _PY['v']
    best = None
    for c in paths.python_candidates('pythonw.exe'):
        try:
            if subprocess.run([c, '-c', 'import flask'], capture_output=True, timeout=12).returncode == 0:
                best = c
                break
        except Exception:
            continue
    if not best:
        best = paths.find_python('pythonw.exe') or paths.find_python('python.exe')
    _PY.update({'t': now, 'v': best})
    return best

def doctor():
    r = []
    def add(k, ok, m):
        r.append({'k': k, 'ok': bool(ok), 'm': str(m)})
    py = paths.find_python('python.exe')
    pyw = paths.find_python('pythonw.exe')
    add('python', py, py or '未找到')
    add('pythonw', pyw, pyw or '未找到')
    pk = pick_python()
    add('运行解释器', bool(pk), pk or '未找到')
    fk1 = fk2 = False
    if pk:
        try:
            fk1 = subprocess.run([pk, '-c', 'import flask'], capture_output=True, timeout=15).returncode == 0
            fk2 = subprocess.run([pk, '-c', 'import flask_cors'], capture_output=True, timeout=15).returncode == 0
        except Exception:
            pass
    add('flask', fk1, '已安装' if fk1 else '缺失，服务无法启动')
    add('flask_cors', fk2, '已安装' if fk2 else '缺失')
    cp = paths.find_cpolar()
    add('cpolar', cp, cp or '未找到 cpolar.exe')
    for e in [s for s in load_cfg() if s.get('enabled', True)]:
        sc = e['script'] if os.path.isabs(e['script']) else os.path.join(BASE, e['script'])
        add('脚本 ' + e['name'], os.path.exists(sc), sc)
        st = http_status(e['port'], e.get('health', '/health'))
        add('端口 ' + str(e['port']), st == 200, 'HTTP %s' % (st if st else '无响应'))
        af = e.get('addrfile')
        if af:
            a = read_addr(af).strip()
            add('地址 ' + e['name'], bool(a), a or '未获取')
    g = guard_status()
    add('守护心跳', g['alive'], ('%ds' % g['age']) if g['age'] >= 0 else '无心跳')
    add('守护实例', g['cmd'] == 1, '窗口 %d 个' % g['cmd'])
    add('守护锁', g['lock_ok'], ('pid ' + g['lock'] + ' 有效') if g['lock_ok'] else ('pid ' + (g['lock'] or '-') + ' 陈旧'))
    add('看门狗', g['watchdog'] and g['watch_on'],
        ('已配置·' + ('启用' if g['watch_on'] else '已禁用')) if g['watchdog'] else '未配置')
    add('面板端口', bool(port_pids(PORT)), '%s LISTENING' % PORT)
    bad = [x for x in r if not x['ok']]
    return {'ok': not bad, 'items': r, 'sum': '%d/%d 正常' % (len(r) - len(bad), len(r)),
            'bad': [x['k'] for x in bad]}

def panel_restart():
    pyw = pick_python() or sys.executable
    mp = os.path.join(BASE, 'monitor.py')
    try:
        subprocess.Popen('cmd /c ping -n 3 127.0.0.1 >nul & start "" "%s" "%s"' % (pyw, mp),
                         cwd=BASE, creationflags=DETACH)
    except Exception as ex:
        return 'RESTART_FAIL ' + str(ex)[:60]
    def bye():
        time.sleep(1.0)
        os._exit(0)
    threading.Thread(target=bye, daemon=True).start()
    return 'RESTARTING（约 2 秒后重连）'

def _act(op, q):
    svc = q.get('svc', '')
    en = [s for s in load_cfg() if s.get('enabled', True)]
    e = next((s for s in en if s['name'] == svc), None)
    if op in ('start', 'stop', 'restart') and not e:
        return {'ok': False, 'msg': 'SERVICE_NOT_FOUND'}
    if op == 'start':
        m = start_svc(e)
        log('启动 %s → %s' % (svc, m))
        return {'ok': m.startswith('STARTED') or m.startswith('ALREADY'), 'msg': m}
    if op == 'stop':
        m = stop_svc(e['port'])
        log('停止 %s → %s' % (svc, m))
        return {'ok': m.startswith('STOPPED') or m == 'NOT_RUNNING', 'msg': m}
    if op == 'restart':
        m = restart_svc(e)
        log('重启 %s → %s' % (svc, m))
        return {'ok': 'STARTED' in m, 'msg': m}
    if op in ('start_all', 'restart_all'):
        rs = []
        bad = 0
        for x in en:
            m = start_svc(x) if op == 'start_all' else restart_svc(x)
            if 'STARTED' not in m and not m.startswith('ALREADY'):
                bad += 1
            rs.append(x['name'] + ' → ' + m)
        m = ' | '.join(rs)
        log(('全部启动' if op == 'start_all' else '全部重启') + ' → ' + m)
        return {'ok': bad == 0, 'msg': m}
    if op == 'stop_all':
        rs = []
        for x in en:
            rs.append(x['name'] + ' → ' + stop_svc(x['port']))
        m = ' | '.join(rs)
        log('全部停止 → ' + m)
        return {'ok': True, 'msg': m}
    if op == 'guard_start':
        m = guard_start()
        log('启动守护 → ' + m)
        return {'ok': m.startswith('GUARD_UP') or m.startswith('ALREADY'), 'msg': m}
    if op == 'guard_stop':
        f = q.get('force', '') in ('1', 'true', 'yes')
        m = guard_stop(f)
        log(('强停守护' if f else '停止守护') + ' → ' + m)
        return {'ok': m.startswith('STOPPED') or m.startswith('FORCE'), 'msg': m}
    if op == 'guard_clean':
        n, live, win = guard_clean()
        m = '已清理 %d 个僵尸窗口（保留 %d 个在跑实例）' % (n, live) if live else '已清理 %d 个僵尸窗口，锁已重置' % n
        log('清理守护 → ' + m)
        return {'ok': True, 'msg': m}
    if op == 'watch_on':
        ok = wd_set(True)
        log('看门狗 → ' + ('启用' if ok else '启用失败'))
        return {'ok': ok, 'msg': '看门狗已启用' if ok else '看门狗启用失败（任务不存在或无权限）'}
    if op == 'watch_off':
        ok = wd_set(False)
        log('看门狗 → ' + ('禁用' if ok else '禁用失败'))
        return {'ok': ok, 'msg': '看门狗已禁用' if ok else '看门狗禁用失败（任务不存在或无权限）'}
    if op == 'tunnel_restart':
        m = tunnel_restart()
        log('重启隧道 → ' + m)
        return {'ok': m.startswith('RESTARTED') and '不可达' not in m and 'NO_URL' not in m, 'msg': m}
    if op == 'doctor':
        d = doctor()
        log('体检 → ' + d['sum'] + ('' if d['ok'] else '（' + '、'.join(d['bad']) + '）'))
        return {'ok': d['ok'], 'msg': d['sum'], 'items': d['items']}
    if op == 'panel_restart':
        log('重启面板')
        return {'ok': True, 'msg': panel_restart()}
    return {'ok': False, 'msg': 'UNKNOWN_OP'}

def action(q):
    if not _OPL.acquire(False):
        return {'ok': False, 'msg': 'BUSY 上一个操作还在执行'}
    op = q.get('op', '')
    try:
        r = _act(op, q)
    except Exception as ex:
        r = {'ok': False, 'msg': 'ERROR ' + str(ex)[:120]}
    finally:
        _OPL.release()
    try:
        if op != 'panel_restart':
            save_snap(compute_status())
    except Exception:
        pass
    return r

threading.Thread(target=_loop, daemon=True).start()

def _boot_guard():
    time.sleep(3)
    try:
        r = guard_start()
        log('启动自检：云端守护 ' + r)
    except Exception:
        pass

threading.Thread(target=_boot_guard, daemon=True).start()

class H(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def _h(self, code, body, ctype='application/json; charset=utf-8'):
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        if isinstance(body, str):
            body = body.encode('utf-8')
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        self.end_headers()

    def do_GET(self):
        path = self.path.split('?')[0]
        q = {}
        if '?' in self.path:
            for kv in self.path.split('?', 1)[1].split('&'):
                if '=' in kv:
                    k, v = kv.split('=', 1)
                    q[k] = v
        try:
            if path in ('/', '/monitor.html'):
                html = open(os.path.join(BASE, 'monitor.html'), encoding='utf-8').read()
                return self._h(200, html, 'text/html; charset=utf-8')
            if path == '/health':
                return self._h(200, json.dumps({'ok': True, 'time': int(time.time())}, ensure_ascii=False))
            if path == '/api/status':
                return self._h(200, json.dumps(snap(), ensure_ascii=False))
            if path == '/api/doctor':
                return self._h(200, json.dumps(doctor(), ensure_ascii=False))
            if path == '/api/log':
                try:
                    n = int(q.get('n', '4000'))
                except Exception:
                    n = 4000
                return self._h(200, json.dumps({
                    'guard': read_tail(GLOG, n),
                    'sync': read_tail(SYNC, n)
                }, ensure_ascii=False))
            if path == '/api/action':
                return self._h(200, json.dumps(action(q), ensure_ascii=False))
            return self._h(404, json.dumps({'error': 'not found'}))
        except Exception as e:
            return self._h(500, json.dumps({'error': str(e)}))

def serve():
    for _ in range(80):
        if not port_pids(PORT):
            try:
                ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
                return 0
            except OSError as e:
                try:
                    open(os.path.join(BASE, 'monitor.err.log'), 'a', encoding='utf-8').write(
                        time.strftime('[%Y-%m-%d %H:%M:%S] ') + str(e) + '\n')
                except Exception:
                    pass
        time.sleep(0.5)
    return 1

if __name__ == '__main__':
    try:
        raise SystemExit(serve())
    except KeyboardInterrupt:
        pass