@echo off
chcp 936 >nul
title WTZ 云端监视面板
setlocal enabledelayedexpansion
set "CLOUD=%~dp0"
if not defined WTZ_MONITOR_PORT set "WTZ_MONITOR_PORT=8702"
set "URL=http://127.0.0.1:%WTZ_MONITOR_PORT%/"
set "ACT=%~1"
if /i "%ACT%"=="/stop" goto STOP
if /i "%ACT%"=="/start" goto START
if /i "%ACT%"=="/restart" goto RESTART
if /i "%ACT%"=="/status" goto STATUS
if /i "%ACT%"=="/doctor" goto DOCTOR
if /i "%ACT%"=="/open" goto OPENONLY
if /i "%ACT%"=="/?" goto USAGE
if /i "%ACT%"=="/help" goto USAGE
if defined ACT goto USAGE
goto ENSURE

:ENSURE
call :HEALTH
if not errorlevel 1 goto OPEN
goto BOOT

:START
call :HEALTH
if not errorlevel 1 (
  echo [面板] 已在运行 %URL%
  exit /b 0
)
goto BOOT

:RESTART
call :STOPQ
if errorlevel 1 exit /b 1
goto BOOT

:STOP
call :STOPQ
exit /b 0

:BOOT
call :PORTOK
if not errorlevel 1 (
  echo [面板] 端口 %WTZ_MONITOR_PORT% 被占用但无响应，强制回收...
  call :STOPQ
)
set "PYW="
call :FINDPYW
if not defined PYW goto NOPY
start "" "%PYW%" "%CLOUD%monitor.py"
echo [面板] 正在启动，接管守护约需 5 秒...
set /a N=0
:WAIT
call :HEALTH
if not errorlevel 1 goto OPEN
set /a N+=1
if %N% GEQ 40 goto FAIL
ping -n 2 127.0.0.1 >nul
goto WAIT

:OPEN
echo [面板] %URL%
if defined WTZ_NO_OPEN exit /b 0
start "" "%URL%"
exit /b 0

:OPENONLY
call :HEALTH
if errorlevel 1 (
  echo [面板] 未运行，先启动
  goto BOOT
)
if defined WTZ_NO_OPEN exit /b 0
start "" "%URL%"
exit /b 0

:STATUS
call :HEALTH
if errorlevel 1 (
  echo [面板] 未运行
  echo [提示] 运行 "%~f0" /start 启动
  exit /b 1
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":%WTZ_MONITOR_PORT% " ^| findstr /i "LISTENING"') do echo [面板] 在线  PID %%a  %URL%
call :FINDPY
if errorlevel 1 (
  echo [提示] 未找到 python，无法读取详情，请直接打开面板
  exit /b 0
)
"%PY%" -c "import json,urllib.request as u;d=json.load(u.urlopen('%URL%api/status',timeout=5));g=d['guard'];print('[daemon]','UP' if g['alive'] else 'DOWN','hb='+str(g['age']),'core='+str(g['core']),'win='+str(g['cmd']),'wd='+('ON' if g['watch_on'] else 'OFF'));[print('[svc]',s['name'],str(s['port']),'UP' if s['alive'] else 'DOWN') for s in d['services']];[print('[tun]',t['name'],'OK' if t['ok'] else 'DOWN',t['url']) for t in d['tunnels']];print('[last]',d['ops'][-1][1] if d['ops'] else '-')"
exit /b 0

:DOCTOR
call :HEALTH
if errorlevel 1 (
  echo [面板] 未运行
  exit /b 1
)
call :FINDPY
if errorlevel 1 (
  echo [提示] 未找到 python
  exit /b 1
)
"%PY%" -c "import json,urllib.request as u;d=json.load(u.urlopen('%URL%api/doctor',timeout=60));print(d['sum']);[print(('OK  ' if x['ok'] else 'FAIL'),x['k'],'|',x['m']) for x in d['items']]"
exit /b 0

:STOPQ
set "N=0"
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":%WTZ_MONITOR_PORT% " ^| findstr /i "LISTENING"') do (
  taskkill /F /T /PID %%a >nul 2>&1
  set /a N+=1
)
if "%N%"=="0" (
  echo [面板] 未在运行
  exit /b 0
)
set /a K=0
:STOPW
call :PORTOK
if errorlevel 1 (
  echo [面板] 已停止（清理 %N% 个进程）
  exit /b 0
)
set /a K+=1
if %K% GEQ 10 (
  echo [面板] 端口 %WTZ_MONITOR_PORT% 仍被占用，请手动检查
  exit /b 1
)
ping -n 2 127.0.0.1 >nul
goto STOPW

:PORTOK
netstat -ano | findstr ":%WTZ_MONITOR_PORT% " | findstr /i "LISTENING" >nul 2>&1
exit /b %errorlevel%

:HEALTH
where curl.exe >nul 2>&1
if errorlevel 1 goto HPWS
curl.exe -s -f --max-time 2 -o nul "%URL%health" >nul 2>&1
exit /b %errorlevel%
:HPWS
powershell -NoProfile -Command "try{if((Invoke-WebRequest -UseBasicParsing -Uri '%URL%health' -TimeoutSec 3).StatusCode -eq 200){exit 0}}catch{};exit 1" >nul 2>&1
exit /b %errorlevel%

:FINDPYW
for /f "delims=" %%p in ('where pythonw 2^>nul') do if not defined PYW set "PYW=%%p"
if not defined PYW for /f "delims=" %%i in ('where python 2^>nul') do if not defined PYW for %%I in ("%%i") do if exist "%%~dpIpythonw.exe" set "PYW=%%~dpIpythonw.exe"
if not defined PYW for /f "delims=" %%i in ('py -3 -c "import sys;print(sys.executable)" 2^>nul') do if not defined PYW for %%I in ("%%i") do if exist "%%~dpIpythonw.exe" set "PYW=%%~dpIpythonw.exe"
if not defined PYW for /d %%d in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
if not defined PYW for /d %%d in ("%LOCALAPPDATA%\Python\pythoncore-*") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
if not defined PYW for /d %%d in ("%LOCALAPPDATA%\Python\bin") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
if not defined PYW for /d %%d in ("%ProgramFiles%\Python3*") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
if not defined PYW for /d %%d in ("%ProgramFiles%\Python\Python3*") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
if not defined PYW for /d %%d in ("%SystemDrive%\Python3*") do if exist "%%d\pythonw.exe" if not defined PYW set "PYW=%%d\pythonw.exe"
exit /b 0

:FINDPY
set "PY="
for /f "delims=" %%i in ('where python 2^>nul') do if not defined PY set "PY=%%i"
if not defined PY for /f "delims=" %%i in ('py -3 -c "import sys;print(sys.executable)" 2^>nul') do if not defined PY set "PY=%%i"
if not defined PY for /d %%d in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY for /d %%d in ("%LOCALAPPDATA%\Python\pythoncore-*") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY for /d %%d in ("%LOCALAPPDATA%\Python\bin") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY for /d %%d in ("%ProgramFiles%\Python3*") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY for /d %%d in ("%ProgramFiles%\Python\Python3*") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY for /d %%d in ("%SystemDrive%\Python3*") do if exist "%%d\python.exe" if not defined PY set "PY=%%d\python.exe"
if not defined PY exit /b 1
exit /b 0

:NOPY
echo [失败] 未找到 pythonw.exe，请安装 Python 3 并勾选 Add to PATH
echo 也可手动运行: python "%CLOUD%monitor.py"
pause
exit /b 1

:FAIL
echo [失败] 面板在 40 秒内没有响应 %URL%
echo 请检查 "%CLOUD%monitor.err.log"，或手动运行 python "%CLOUD%monitor.py" 查看报错
pause
exit /b 1

:USAGE
echo 用法: "%~nx0" [/start ^| /stop ^| /restart ^| /status ^| /doctor ^| /open]
echo   （无参数）确保面板在运行并打开浏览器
echo   /start    启动面板（已在跑则跳过）
echo   /stop     停止面板并确认端口释放
echo   /restart  重启面板
echo   /status   输出面板、守护、服务、隧道状态
echo   /doctor   逐项体检并列出异常项
exit /b 0