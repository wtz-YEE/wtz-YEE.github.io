/* ===== 全站共用配色 · appearance.js =====
   - 任意页面引入即生效：读取 localStorage['wz_look']，把主题写到 <html data-look-theme="...">，
     由 appearance.css 的共享令牌驱动整站配色（纸白 / 墨黑 / 终端青 / 蓝图 / 自定义）。
   - 可在 <head> 中同步引入：先写 data-look-theme 再渲染页面，避免闪屏；DOM 就绪后再补 body 类与首页外观面板。
   - 首页存在 #lookModal 时自动接管外观面板；其它页面只跟随主题，修改后在所有标签页同步生效。
   - 自定义配色：可选背景色 / 文字色 / 强调色，其它令牌由三者自动派生并即时生效。
   - 预览：在地址后加 ?wzlook=paper|ink|terminal|blueprint|custom 可临时预览某套配色（不写入本地记录）。
*/
(function(){
  'use strict';

  var KEY='wz_look';
  var DEF={t:'paper',l:'stack',c:null};
  var THEMES=[
    {id:'paper',n:'纸白',d:'白底黑字 · 直角档案',light:1,sw:['#FFFFFF','#000000','#DCDCD8']},
    {id:'ink',n:'墨黑',d:'黑底米白 · 铜色批注',light:0,sw:['#08090A','#F0ECE2','#D0AF72']},
    {id:'terminal',n:'终端青',d:'墨绿底 · 荧光青',light:0,sw:['#06100E','#DFF7EF','#3FE0C8']},
    {id:'blueprint',n:'蓝图',d:'深蓝底 · 工程线框',light:0,sw:['#07131D','#DDECF9','#5AB4FF']},
    {id:'custom',n:'自定义',d:'背景 · 文字 · 强调色自由搭配',light:0,sw:['#0F172A','#E2E8F0','#38BDF8']}
  ];
  var LAYS=[
    {id:'stack',n:'经典纵排',d:'封面 · 四卡 · 视频依次向下'},
    {id:'split',n:'双栏工作台',d:'左侧入口与四卡，右侧视频'},
    {id:'compact',n:'紧凑目录',d:'压缩封面，四卡排成目录'}
  ];
  var PRESET_C={
    paper:{bg:'#FFFFFF',ink:'#000000',acc:'#000000'},
    ink:{bg:'#08090A',ink:'#F0ECE2',acc:'#D0AF72'},
    terminal:{bg:'#06100E',ink:'#DFF7EF',acc:'#3FE0C8'},
    blueprint:{bg:'#07131D',ink:'#DDECF9',acc:'#5AB4FF'},
    custom:{bg:'#0F172A',ink:'#E2E8F0',acc:'#38BDF8'}
  };

  function findT(id){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===id)return THEMES[i];return null}
  function findL(id){for(var i=0;i<LAYS.length;i++)if(LAYS[i].id===id)return LAYS[i];return null}
  function preview(){
    try{
      var q=new URLSearchParams(location.search).get('wzlook');
      if(q&&findT(q))return q;
    }catch(e){}
    return '';
  }

  /* ---------- 颜色工具 ---------- */
  function hex2rgb(h){
    h=String(h||'').replace(/^#/,'').trim();
    if(h.length===3)h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);
    if(!/^[0-9a-fA-F]{6}$/.test(h))return null;
    return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
  }
  function normHex(h){
    var r=hex2rgb(h);
    if(!r)return null;
    return '#'+r.map(function(x){return (x<16?'0':'')+x.toString(16)}).join('').toUpperCase();
  }
  function rgb2hex(r){
    return '#'+r.map(function(x){var s=Math.max(0,Math.min(255,Math.round(x))).toString(16);return (s.length<2?'0':'')+s}).join('').toUpperCase();
  }
  function mix(a,b,w){
    return [
      Math.round(a[0]+(b[0]-a[0])*w),
      Math.round(a[1]+(b[1]-a[1])*w),
      Math.round(a[2]+(b[2]-a[2])*w)
    ];
  }
  function rgba(r,a){return 'rgba('+r[0]+','+r[1]+','+r[2]+','+a+')'}
  function lum(r){
    function ch(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}
    return 0.2126*ch(r[0])+0.7152*ch(r[1])+0.0722*ch(r[2]);
  }
  function validPalette(c){
    if(!c)return null;
    var bg=normHex(c.bg),ink=normHex(c.ink),acc=normHex(c.acc);
    if(!bg||!ink||!acc)return null;
    return {bg:bg,ink:ink,acc:acc};
  }
  function paletteOf(c){
    c=validPalette(c);
    if(!c)return {bg:'#0F172A',ink:'#E2E8F0',acc:'#38BDF8'};
    return c;
  }

  var cur={t:DEF.t,l:DEF.l,c:null};
  function read(){
    try{
      var x=JSON.parse(localStorage.getItem(KEY)||'null');
      if(x&&findT(x.t))cur.t=x.t;
      if(x&&findL(x.l))cur.l=x.l;
      cur.c=validPalette(x&&x.c);
    }catch(e){cur.c=null}
    if(!findT(cur.t))cur.t=DEF.t;
    if(!findL(cur.l))cur.l=DEF.l;
    return cur;
  }

  function customPalette(){
    if(cur.c)return paletteOf(cur.c);
    return paletteOf(PRESET_C[cur.t]||PRESET_C.custom);
  }

  /* ---------- 自定义配色令牌派生 ---------- */
  var appliedCustom=[];
  function clearCustomVars(){
    var de=document.documentElement;
    for(var i=0;i<appliedCustom.length;i++)de.style.removeProperty(appliedCustom[i]);
    appliedCustom=[];
  }
  function setVar(el,name,val){
    el.style.setProperty(name,val);
    appliedCustom.push(name);
  }
  function applyCustom(){
    clearCustomVars();
    var de=document.documentElement;
    var p=customPalette();
    var bg=hex2rgb(p.bg),ink=hex2rgb(p.ink),acc=hex2rgb(p.acc);
    var light=lum(bg)>0.52;
    var bg2=mix(bg,ink,0.03),bg3=mix(bg,ink,0.07);
    var panel=mix(bg,ink,0.075),panel2=mix(bg,ink,0.115),panel3=mix(bg,ink,0.165);
    var ink2=mix(ink,bg,0.28),ink3=mix(ink,bg,0.53);
    var acc2=mix(acc,ink,light?0.28:0.32);
    var ok=acc;
    var warn=mix(acc,[216,181,106],light?0.35:0.55);
    var bad=light?[178,58,72]:[232,112,136];
    var onAcc=lum(acc)>0.58?[8,16,15]:[255,255,255];
    var vars={
      '--bg':rgb2hex(bg),'--bg2':rgb2hex(bg2),'--bg3':rgb2hex(bg3),'--bg0':rgb2hex(bg2),'--bg1':rgb2hex(bg3),
      '--panel':rgb2hex(panel),'--panel2':rgb2hex(panel2),'--panel3':rgb2hex(panel3),
      '--line':rgba(ink,light?0.14:0.12),'--line2':rgba(ink,light?0.62:0.32),
      '--ink':rgb2hex(ink),'--ink2':rgb2hex(ink2),'--ink3':rgb2hex(ink3),
      '--acc':rgb2hex(acc),'--acc2':rgb2hex(acc2),'--acc-soft':rgba(acc,light?0.10:0.13),
      '--ok':rgb2hex(ok),'--warn':rgb2hex(warn),'--bad':rgb2hex(bad),'--on-acc':rgb2hex(onAcc),
      '--grid':rgba(light?ink:acc,light?0.045:0.05),'--ghost':rgba(ink,light?0.10:0.13)
    };
    var alphas={
      '0':0,'014':.014,'015':.015,'018':.018,'02':.02,'025':.025,'026':.026,'028':.028,'03':.03,'032':.032,
      '035':.035,'04':.04,'045':.045,'05':.05,'055':.055,'06':.06,'07':.07,'08':.08,'085':.085,'09':.09,
      '1':.1,'10':.1,'11':.11,'12':.12,'13':.13,'14':.14,'15':.15,'16':.16,'18':.18,
      '2':.2,'20':.2,'22':.22,'24':.24,'25':.25,'26':.26,'28':.28,
      '3':.3,'30':.3,'32':.32,'35':.35,'4':.4,'40':.4,'42':.42,'45':.45,
      '5':.5,'50':.5,'55':.55,'6':.6,'60':.6,'68':.68,'7':.7,'70':.7,'72':.72,'75':.75,
      '8':.8,'80':.8,'85':.85,'86':.86,'94':.94,'95':.95
    };
    for(var k in alphas){if(alphas.hasOwnProperty(k))vars['--w'+k]=rgba(ink,alphas[k])}
    var accA={
      '0':0,'025':.025,'03':.03,'045':.045,'05':.05,'055':.055,'06':.06,'07':.07,'08':.08,'09':.09,
      '1':.1,'11':.11,'12':.12,'13':.13,'14':.14,'15':.15,'16':.16,'18':.18,'22':.22,
      '3':.3,'35':.35,'4':.4,'45':.45,'5':.5,'55':.55
    };
    for(var ka in accA){if(accA.hasOwnProperty(ka))vars['--acc-a'+ka]=rgba(acc,accA[ka])}
    function family(prefix,rgb,map){
      for(var m in map){if(map.hasOwnProperty(m))vars['--'+prefix+'-a'+m]=rgba(rgb,map[m])}
    }
    family('bad',bad,{'05':.05,'12':.12,'18':.18,'25':.25,'3':.3,'35':.35,'4':.4,'6':.6,'85':.85});
    family('ok',ok,{'07':.07,'08':.08,'12':.12,'25':.25,'28':.28,'4':.4,'45':.45,'5':.5,'55':.55,'85':.85});
    family('warn',warn,{'045':.045,'06':.06,'24':.24,'28':.28,'35':.35,'4':.4,'45':.45,'75':.75,'85':.85});
    for(var name in vars){if(vars.hasOwnProperty(name))setVar(de,name,vars[name])}
    de.setAttribute('data-look-light',light?'1':'0');
    de.style.colorScheme=light?'light':'dark';
    return {light:light,bg:rgb2hex(bg),bgRgb:bg,inkRgb:ink,accRgb:acc};
  }

  function applyBody(t,info){
    var b=document.body;
    if(!b)return;
    b.classList.toggle('light',!!t.light);
    try{
      var m=document.querySelector('meta[name=theme-color]');
      if(m)m.setAttribute('content',info&&info.bg?info.bg:t.sw[0]);
    }catch(e){}
  }

  function apply(persist){
    var p=preview();
    var tid=p||cur.t;
    var t=findT(tid)||THEMES[0], l=findL(cur.l)||LAYS[0];
    var info=null;
    if(t.id==='custom'){
      info=applyCustom();
    }else{
      clearCustomVars();
      document.documentElement.removeAttribute('data-look-light');
      document.documentElement.style.colorScheme='';
    }
    document.documentElement.setAttribute('data-look-theme',t.id);
    document.documentElement.setAttribute('data-look-lay',l.id);
    applyBody({light:t.id==='custom'?info.light:t.light,sw:t.sw},info);
    if(persist&&!p){
      try{
        var save={t:cur.t,l:cur.l};
        if(cur.c)save.c=cur.c;
        localStorage.setItem(KEY,JSON.stringify(save));
      }catch(e){}
    }
    try{window.dispatchEvent(new CustomEvent('wzlookchange',{detail:{theme:t.id,layout:l.id,custom:t.id==='custom'?customPalette():null,preview:!!p}}))}catch(e){}
    return {t:t,l:l};
  }

  // 清理旧版记录
  ['prts_lay','wz_theme','wz_uitheme'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});

  // 首次应用（<head> 里也能安全执行）
  read();
  apply(false);

  // ---------- 首页外观面板 ----------
  // 注意：本脚本在 <head> 中同步执行时 DOM 尚未解析，元素必须在用到时再查询，
  // 不能在顶层缓存为 null，否则首页外观面板无法打开。
  function $id(id){return document.getElementById(id)}

  function syncCustomUI(){
    var cp=customPalette(), box=$id('lookCustom');
    var bg=$id('lookCbg'), ink=$id('lookCink'), acc=$id('lookCacc');
    if(box){
      var eff=preview()||cur.t;
      box.classList.toggle('on',eff==='custom');
    }
    if(bg&&bg.value.toUpperCase()!==cp.bg)bg.value=cp.bg.toLowerCase();
    if(ink&&ink.value.toUpperCase()!==cp.ink)ink.value=cp.ink.toLowerCase();
    if(acc&&acc.value.toUpperCase()!==cp.acc)acc.value=cp.acc.toLowerCase();
    var lbg=$id('lookCbgHex'),link=$id('lookCinkHex'),lacc=$id('lookCaccHex');
    if(lbg)lbg.textContent=cp.bg;
    if(link)link.textContent=cp.ink;
    if(lacc)lacc.textContent=cp.acc;
  }

  function render(){
    var pv=preview(), eff=pv||cur.t;
    var t=findT(cur.t)||THEMES[0], l=findL(cur.l)||LAYS[0];
    var tt=$id('lookTheme'), tl=$id('lookLay');
    if(tt)tt.textContent=(findT(eff)||t).n;
    if(tl)tl.textContent=l.n;
    var cp=customPalette();
    var themeBox=$id('lookThemes'), layBox=$id('lookLays');
    if(themeBox){
      themeBox.innerHTML=THEMES.map(function(x){
        var sw=x.id==='custom'?[cp.bg,cp.ink,cp.acc]:x.sw;
        return '<button class="lk-theme'+((eff)===x.id?' on':'')+'" type="button" data-t="'+x.id+'">'+
          '<span class="lk-sw"><i style="background:'+sw[0]+'"></i><i style="background:'+sw[1]+'"></i><i style="background:'+sw[2]+'"></i></span>'+
          '<span class="lk-tx"><b>'+x.n+'</b><em>'+x.d+'</em></span><span class="lk-check"></span></button>';
      }).join('');
    }
    if(layBox){
      layBox.innerHTML=LAYS.map(function(x){
        return '<button class="lk-lay'+(x.id===cur.l?' on':'')+'" type="button" data-l="'+x.id+'">'+
          '<span class="lk-wire w-'+x.id+'"><i></i><i></i><i></i></span>'+
          '<b>'+x.n+'</b><em>'+x.d+'</em></button>';
      }).join('');
    }
    syncCustomUI();
  }

  function open(){
    var modal=$id('lookModal');
    if(!modal)return;
    render();apply(false);
    modal.classList.add('on');
    document.body.classList.add('lk-lock');
    var c=modal.querySelector('.lk-close');if(c)c.focus();
  }
  function close(){
    var modal=$id('lookModal');
    if(!modal)return;
    modal.classList.remove('on');
    document.body.classList.remove('lk-lock');
  }

  function setCustomColor(key,val){
    var hex=normHex(val);
    if(!hex)return;
    if(!cur.c)cur.c={bg:PRESET_C.ink.bg,ink:PRESET_C.ink.ink,acc:PRESET_C.ink.acc};
    cur.c[key]=hex;
    cur.t='custom';
    apply(true);
    syncCustomUI();
    var cb=$id('lookC'+key);
    if(cb&&cb.value.toLowerCase()!==hex.toLowerCase())cb.value=hex.toLowerCase();
    var lb=$id('lookC'+key+'Hex');
    if(lb)lb.textContent=hex;
    var sw=document.querySelector('.lk-theme[data-t="custom"] .lk-sw');
    if(sw){
      var cp=customPalette(),is=sw.querySelectorAll('i');
      if(is.length===3){is[0].style.background=cp.bg;is[1].style.background=cp.ink;is[2].style.background=cp.acc}
    }
  }

  function bindUI(){
    render();
    var modal=$id('lookModal'), openBtn=$id('lookOpen');
    if(!modal||!openBtn||!$id('lookThemes')||!$id('lookLays'))return;
    if(openBtn.getAttribute('data-lk-bound')==='1')return;
    openBtn.setAttribute('data-lk-bound','1');
    openBtn.addEventListener('click',open);
    modal.addEventListener('click',function(e){
      if(e.target.closest('[data-lkclose]')){close();return}
      var t=e.target.closest('.lk-theme'),l=e.target.closest('.lk-lay');
      if(t){
        var tid=t.getAttribute('data-t');
        if(tid==='custom'){
          if(!cur.c){
            var prev=findT(cur.t);
            cur.c=paletteOf(PRESET_C[(prev&&prev.id!=='custom')?prev.id:'ink']||PRESET_C.ink);
          }
        }
        cur.t=findT(tid)?tid:DEF.t;
        apply(true);render();
      }
      if(l){cur.l=findL(l.getAttribute('data-l'))?l.getAttribute('data-l'):DEF.l;apply(true);render()}
    });
    ['bg','ink','acc'].forEach(function(k){
      var el=$id('lookC'+k);
      if(!el)return;
      var h=function(){setCustomColor(k,el.value)};
      el.addEventListener('input',h);
      el.addEventListener('change',h);
    });
    var rnd=$id('lookCRandom');
    if(rnd)rnd.addEventListener('click',function(){
      var bgs=['#0B1220','#121212','#0C1A16','#101426','#1B1420','#F7F3EA','#EEF2F7'];
      var accs=['#7AA2F7','#3FE0C8','#F5A97F','#C8A76C','#FF7EB6','#8B5CF6','#22C55E','#F97316','#EAB308'];
      function pick(a){return a[Math.floor(Math.random()*a.length)]}
      var bg=pick(bgs),r=hex2rgb(bg),bgL=lum(r)>0.52;
      var ink=bgL?pick(['#111827','#1F2937','#2D2418','#101820']):pick(['#F4F1EA','#E8EEF5','#F5F5F0','#E2E8F0']);
      var acc=pick(accs);
      if(bgL&&lum(hex2rgb(acc))>0.6)acc=pick(['#1D4ED8','#6D28D9','#0F766E','#B45309','#BE123C']);
      cur.c={bg:bg.toUpperCase(),ink:ink.toUpperCase(),acc:acc.toUpperCase()};
      cur.t='custom';
      apply(true);render();
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$id('lookModal')&&$id('lookModal').classList.contains('on'))close()});
    var reset=$id('lookReset');
    if(reset)reset.addEventListener('click',function(){cur.t=DEF.t;cur.l=DEF.l;cur.c=null;clearCustomVars();apply(true);render()});
  }

  // ---------- 跨标签页 / 缓存恢复同步 ----------
  try{
    window.addEventListener('storage',function(e){
      if(e.key&&e.key!==KEY)return;
      read();apply(false);render();
    });
    window.addEventListener('pageshow',function(){read();apply(false);render()});
  }catch(e){}

  // ---------- 对外接口 ----------
  window.WZLook={
    themes:THEMES,layouts:LAYS,KEY:KEY,
    get:function(){var c=read();return {theme:document.documentElement.getAttribute('data-look-theme')||c.t,layout:c.l,custom:c.c?paletteOf(c.c):null}},
    set:function(t,l){if(findT(t))cur.t=t;if(findL(l))cur.l=l;if(cur.t==='custom'&&!cur.c)cur.c=paletteOf(PRESET_C.ink);apply(true);render();return this.get()},
    setCustom:function(bg,ink,acc){var p=validPalette({bg:bg,ink:ink,acc:acc});if(p){cur.c=p;cur.t='custom';apply(true);render()}return this.get()},
    palette:function(){return customPalette()},
    apply:function(){apply(false);render()}
  };

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){
      apply(false);bindUI();
    });
  }else{
    apply(false);bindUI();
  }
})();