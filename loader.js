/* ===== 全站资源加载进度条 · loader.js =====
   放在 <head> 里、所有页面脚本之前同步引入。
   顶部进度条 + 右上角百分比：统计首屏样式/脚本/图片，以及页面初始化阶段由
   fetch / XMLHttpRequest 拉取的论坛、留言、公告、社区数据等动态资源。
   只做只读监听，不改动页面原有逻辑；请求失败、超时都会自动收尾，不会卡住界面。 */
(function(){
  'use strict';
  if(window.__WTZ_LOADER__) return;
  window.__WTZ_LOADER__=1;
  // 命中缓存、页面已完全加载时才执行：不闪现进度条
  if(document.readyState==='complete') return;

  var t0=(window.performance&&performance.now)?performance.now():Date.now();
  var MIN_SHOW=480;        // 至少展示这么久，避免秒闪
  var MAX_WAIT=25000;      // 全局兜底，避免异常时永远不结束
  var QUIET=360;           // 请求链之间的静默等待，防止刚结束就发起下一段请求
  var NET_SOFT=6000;       // 单个动态请求最多占用进度条这么久
  var bar=null,fill=null,hud=null;
  var tracked=[], doneMap={};
  var domReady=false, winReady=false, finished=false, display=0;
  var timer=null, maxTimer=null, quietTimer=null;
  var netSeq=0, netPending={}, netStarted=0, netFinished=0;
  // 这些是后台心跳/挂件轮询，不阻塞首屏内容进度；
  // 社区/论坛/留言/访客墙/评论等动态资源进度改由对应页面原“加载中”位置的局部进度条显示。
  var NET_BG=/^\/(?:health|tfrag|tfrag_catch|frag_get|guests_new|visitors_get|visitors_detail|notify_get|37_list|post_get|video_cmt|changelog_get|score_top|rank|shop)\/?$/i;
  var SELECTOR='link[rel~="stylesheet"][href], link[rel~="preload"][href], script[src], img[src]:not([loading="lazy"])';

  function now(){return (window.performance&&performance.now)?performance.now():Date.now();}
  function abs(u){
    try{ return new URL(String(u),location.href).href; }catch(e){ return String(u||''); }
  }
  function isBG(u){
    try{ return NET_BG.test(new URL(u,location.href).pathname); }catch(e){ return NET_BG.test(String(u||'').split(/[?#]/)[0]); }
  }
  function trackable(u){
    if(!u) return false;
    if(!/^https?:/i.test(u)) return false;
    return !isBG(u);
  }
  function netCount(){
    var n=0; for(var k in netPending) if(Object.prototype.hasOwnProperty.call(netPending,k)) n++;
    return n;
  }
  function inject(){
    if(bar) return;
    var st=document.createElement('style');
    st.id='wtzLoadStyle';
    st.textContent=
      '#wtzLoadBar{position:fixed;top:0;left:0;right:0;height:3px;z-index:2147483647;pointer-events:none;background:rgba(128,128,128,.18);opacity:1;transition:opacity .3s ease}'+
      '#wtzLoadBar>i{display:block;height:100%;width:0%;background:linear-gradient(90deg,var(--accent,#3FE0C8),var(--accent2,#8FF0E2));box-shadow:0 0 10px var(--accent,#3FE0C8);transition:width .18s ease-out}'+
      '#wtzLoadHud{position:fixed;top:10px;right:12px;z-index:2147483647;pointer-events:none;font:600 10px/1 "Cascadia Mono",Consolas,"Courier New",monospace;letter-spacing:.12em;color:#DCE7E9;background:rgba(8,10,12,.8);border:1px solid rgba(63,224,200,.32);border-radius:2px;padding:5px 8px;white-space:nowrap;opacity:.95;transition:opacity .3s ease;box-shadow:0 4px 16px rgba(0,0,0,.22)}'+
      '#wtzLoadBar.wtz-ld-out,#wtzLoadHud.wtz-ld-out{opacity:0}'+
      '@media(max-width:640px){#wtzLoadHud{top:6px;right:6px;font-size:9px;padding:4px 6px}}';
    (document.head||document.documentElement).appendChild(st);
    bar=document.createElement('div');
    bar.id='wtzLoadBar'; bar.setAttribute('role','progressbar');
    bar.setAttribute('aria-label','资源加载进度');
    bar.setAttribute('aria-valuemin','0'); bar.setAttribute('aria-valuemax','100'); bar.setAttribute('aria-valuenow','0');
    fill=document.createElement('i'); bar.appendChild(fill);
    hud=document.createElement('div');
    hud.id='wtzLoadHud'; hud.setAttribute('aria-hidden','true'); hud.textContent='LOADING · 0%';
    var host=document.body||document.documentElement;
    host.appendChild(bar); host.appendChild(hud);
  }
  function paint(v){
    v=Math.max(0,Math.min(100,v));
    if(fill) fill.style.width=v.toFixed(1)+'%';
    if(hud) hud.textContent=(v>=99.5?'LOADED · 100%':'LOADING · '+Math.round(v)+'%');
    if(bar) bar.setAttribute('aria-valuenow',String(Math.round(v)));
  }
  function alreadyDone(el,u){
    if(el.tagName==='IMG') return !!el.complete;
    if(el.tagName==='LINK'){ try{ if(el.sheet) return true; }catch(e){} }
    return !!doneMap[u];
  }
  function addEl(el){
    if(!el||!el.tagName||el.__wtzLd) return;
    if(!/^(LINK|SCRIPT|IMG)$/.test(el.tagName)) return;
    var raw=el.getAttribute('href')||el.getAttribute('src')||'';
    if(!raw||/^(data|blob|javascript):/i.test(raw)) return;
    var u=abs(raw);
    el.__wtzLd=1;
    tracked.push({el:el,u:u,done:alreadyDone(el,u)});
  }
  function collect(){
    // 记录已经完成的资源 URL（脚本/样式在脚本执行前可能已加载完）
    try{
      var es=performance.getEntriesByType('resource')||[];
      for(var i=0;i<es.length;i++){ if(es[i]&&es[i].name) doneMap[es[i].name]=1; }
    }catch(e){}
    var nodes;
    try{ nodes=document.querySelectorAll(SELECTOR); }catch(e){ return; }
    for(var j=0;j<nodes.length;j++) addEl(nodes[j]);
  }
  function markDone(t){
    if(!t||!t.tagName||!t.__wtzLd) return;
    for(var i=0;i<tracked.length;i++){
      if(tracked[i].el===t){ if(!tracked[i].done){ tracked[i].done=true; tick(); } return; }
    }
  }
  function onRes(e){ markDone(e.target); }

  /* ---------- 动态请求（fetch / XHR）进度 ---------- */
  function clearQuiet(){ if(quietTimer){clearTimeout(quietTimer);quietTimer=null;} }
  function beginNet(u){
    if(finished) return function(){};
    var id=++netSeq, d={done:false,started:now()};
    netPending[id]=d; netStarted++; clearQuiet();
    var soft=setTimeout(function(){ if(!d.done) end(); },NET_SOFT);
    function end(){
      if(d.done) return;
      d.done=true; clearTimeout(soft);
      if(netPending[id]) delete netPending[id];
      netFinished++;
      tick(); maybeFinish();
    }
    tick();
    return end;
  }
  function hookFetch(){
    if(typeof window.fetch!=='function') return;
    var orig=window.fetch;
    window.fetch=function(input,init){
      var p=orig.apply(this,arguments);
      try{
        var raw=(typeof input==='string')?input:((input&&input.url)||'');
        var u=raw?abs(raw):'';
        if(trackable(u)){
          var end=beginNet(u);
          if(p&&typeof p.then==='function') p.then(end,function(){end();});
          else end();
        }
      }catch(e){}
      return p;
    };
  }
  function hookXHR(){
    if(typeof XMLHttpRequest!=='function') return;
    var proto=XMLHttpRequest.prototype;
    if(!proto||!proto.open||!proto.send) return;
    var _open=proto.open,_send=proto.send;
    proto.open=function(m,u){
      try{ this.__wtzU=arguments.length>1?abs(u):''; }catch(e){ this.__wtzU=''; }
      return _open.apply(this,arguments);
    };
    proto.send=function(){
      var x=this, end=null;
      try{
        if(trackable(x.__wtzU)){
          end=beginNet(x.__wtzU);
          var fin=function(){
            if(end){ var f=end; end=null; try{f();}catch(e){} }
            try{
              x.removeEventListener('loadend',fin,false);
              x.removeEventListener('abort',fin,false);
              x.removeEventListener('error',fin,false);
              x.removeEventListener('timeout',fin,false);
            }catch(e){}
          };
          x.addEventListener('loadend',fin,false);
          x.addEventListener('abort',fin,false);
          x.addEventListener('error',fin,false);
          x.addEventListener('timeout',fin,false);
        }
      }catch(e){}
      try{ return _send.apply(this,arguments); }
      catch(err){ if(end){ try{end();}catch(e){} } throw err; }
    };
  }

  /* ---------- 进度计算与收尾 ---------- */
  function compute(){
    var elapsed=now()-t0;
    if(!domReady){
      // 解析 HTML / 等待 DOM：6% → 34% 缓慢推进
      return 6+Math.min(28,elapsed/55);
    }
    var total=tracked.length,done=0,i;
    for(i=0;i<total;i++) if(tracked[i].done) done++;
    var sRatio=total?(done/total):1;
    var nRatio=netStarted?Math.min(1,netFinished/netStarted):0;
    // DOM 后：静态资源占 44%，动态数据请求占 16%
    var target=36+44*sRatio+16*nRatio;
    if(!winReady||netCount()>0||done<total) target=Math.min(94,target);
    return Math.max(0,Math.min(95,target));
  }
  function tick(){
    if(finished||!bar) return;
    var target=compute();
    if(target>display){
      display=Math.min(target,display+Math.max((target-display)*0.24,0.5));
      paint(display);
    }
  }
  function maybeFinish(){
    if(finished||!domReady||!winReady||netCount()>0) return;
    clearQuiet();
    quietTimer=setTimeout(function(){
      quietTimer=null;
      if(!finished&&domReady&&winReady&&netCount()===0) finish();
    },QUIET);
  }
  function ready(){
    if(domReady) return;
    domReady=true; collect(); tick(); maybeFinish();
  }
  function finish(){
    if(finished) return;
    finished=true;
    if(timer){clearInterval(timer);timer=null;}
    if(maxTimer){clearTimeout(maxTimer);maxTimer=null;}
    clearQuiet();
    display=100; paint(100);
    var wait=Math.max(0,MIN_SHOW-(now()-t0));
    setTimeout(hide,wait+240);
  }
  function hide(){
    if(bar) bar.classList.add('wtz-ld-out');
    if(hud) hud.classList.add('wtz-ld-out');
    setTimeout(function(){
      if(bar&&bar.parentNode) bar.parentNode.removeChild(bar);
      if(hud&&hud.parentNode) hud.parentNode.removeChild(hud);
      var st=document.getElementById('wtzLoadStyle'); if(st&&st.parentNode) st.parentNode.removeChild(st);
    },360);
  }

  // 先挂载网络监听，保证页面脚本发起的首轮请求能被计入进度
  hookFetch();
  hookXHR();
  inject();
  paint(4);
  collect();
  document.addEventListener('load',onRes,true);
  document.addEventListener('error',onRes,true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready,{once:true});
  else ready();
  window.addEventListener('load',function(){
    if(finished) return;
    winReady=true;
    if(domReady) collect();
    tick();
    maybeFinish();
  });
  timer=setInterval(tick,110);
  maxTimer=setTimeout(function(){
    domReady=true; winReady=true;
    var ks=Object.keys(netPending);
    for(var i=0;i<ks.length;i++) delete netPending[ks[i]];
    finish();
  },MAX_WAIT);

  /* ---------- 资源区域内的局部加载进度条 ----------
     用于动态资源（社区留言、论坛帖子、访客墙、评论等）原本显示“加载中…”的位置。
     用法：var h=WTZLoader.inline(elOrId,'加载中'); 完成后调用 h.done()，
     成功时通常由业务代码直接覆盖容器内容；失败可调用 h.fail('加载失败')。 */
  function inlineStyle(){
    if(document.getElementById('wtzInlineLdStyle')) return;
    var st=document.createElement('style');
    st.id='wtzInlineLdStyle';
    st.textContent=
      '.wtz-ip{display:inline-flex;align-items:center;justify-content:center;gap:8px;max-width:100%;vertical-align:middle;font:inherit;line-height:1.2;letter-spacing:.06em}'+
      '.wtz-ip .wtz-ip-t{white-space:nowrap}'+
      '.wtz-ip .wtz-ip-b{position:relative;display:inline-block;flex:0 1 112px;width:112px;min-width:56px;height:3px;overflow:hidden;background:var(--line,rgba(128,128,128,.3))}'+
      '.wtz-ip .wtz-ip-b>i{position:absolute;left:0;top:0;bottom:0;width:0%;background:var(--accent,var(--acc,var(--teal,currentColor)));box-shadow:0 0 8px var(--accent,var(--acc,transparent));transition:width .16s ease-out}'+
      '.wtz-ip .wtz-ip-p{font-variant-numeric:tabular-nums;opacity:.72;min-width:30px;text-align:right;font-size:.92em}'+
      '.wtz-ip.wtz-ip-done .wtz-ip-b>i{opacity:.55}'+
      '.wtz-ip.wtz-ip-fail .wtz-ip-t{opacity:.85}'+
      '.wtz-send{display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:100%;vertical-align:middle;white-space:nowrap;line-height:1}'+
      '.wtz-send .wtz-send-t{font:inherit;letter-spacing:inherit}'+
      '.wtz-send .wtz-send-b{position:relative;display:inline-block;flex:0 0 54px;width:54px;height:3px;overflow:hidden;background:rgba(128,128,128,.38)}'+
      '.wtz-send .wtz-send-b>i{display:block;height:100%;width:0%;background:currentColor;transition:width .16s ease-out}'+
      '.wtz-send .wtz-send-p{font:inherit;font-size:.86em;opacity:.76;min-width:27px;text-align:right;font-variant-numeric:tabular-nums}'+
      '@media(prefers-reduced-motion:reduce){.wtz-ip .wtz-ip-b>i,.wtz-send .wtz-send-b>i{transition:none}}';
    (document.head||document.documentElement).appendChild(st);
  }
  function inlineStart(target,label){
    var host=(typeof target==='string')?document.getElementById(target):target;
    if(!host) return {el:null,update:function(){},done:function(){},fail:function(){}};
    inlineStyle();
    var wrap=document.createElement('span');
    wrap.className='wtz-ip';
    wrap.setAttribute('role','progressbar');
    wrap.setAttribute('aria-valuemin','0');
    wrap.setAttribute('aria-valuemax','100');
    wrap.setAttribute('aria-valuenow','4');
    var tl=document.createElement('span'); tl.className='wtz-ip-t'; tl.textContent=label||'加载中';
    var bb=document.createElement('span'); bb.className='wtz-ip-b'; bb.setAttribute('aria-hidden','true');
    var fi=document.createElement('i');
    var pc=document.createElement('span'); pc.className='wtz-ip-p'; pc.textContent='4%';
    bb.appendChild(fi); wrap.appendChild(tl); wrap.appendChild(bb); wrap.appendChild(pc);
    try{ host.innerHTML=''; }catch(e){}
    host.appendChild(wrap);
    var val=4, done=false, timer=null;
    function paint(v){
      v=Math.max(0,Math.min(100,v));
      fi.style.width=v.toFixed(1)+'%';
      pc.textContent=Math.round(v)+'%';
      wrap.setAttribute('aria-valuenow',String(Math.round(v)));
    }
    function stop(){ if(timer){clearInterval(timer);timer=null;} }
    function step(){
      if(done) return;
      if(!document.documentElement.contains(wrap)){ stop(); return; }
      val=Math.min(90,val+Math.max(0.7,(90-val)*0.055));
      paint(val);
    }
    paint(4);
    timer=setInterval(step,90);
    return {
      el:wrap,
      update:function(v){ if(done) return; val=Math.max(val,Math.min(96,Number(v)||0)); paint(val); },
      done:function(){
        if(done) return; done=true; stop(); paint(100);
        wrap.classList.add('wtz-ip-done');
      },
      fail:function(txt){
        if(done) return; done=true; stop();
        wrap.className='wtz-ip wtz-ip-fail';
        wrap.removeAttribute('role');
        try{ wrap.innerHTML=''; wrap.appendChild(tl); tl.textContent=txt||'加载失败'; }catch(e){}
      }
    };
  }

  function sendStart(btn,label){
    if(!btn) return {el:null,update:function(){},done:function(){},fail:function(){}};
    if(btn.__wtzSending) return {el:null,update:function(){},done:function(){},fail:function(){}};
    inlineStyle();
    btn.__wtzSending=true;
    var origHTML=btn.innerHTML, origDisabled=!!btn.disabled, origMinW=btn.style.minWidth;
    var rect=null;
    try{ rect=btn.getBoundingClientRect(); }catch(e){}
    btn.disabled=true;
    var wrap=document.createElement('span');
    wrap.className='wtz-send';
    wrap.setAttribute('role','progressbar');
    wrap.setAttribute('aria-valuemin','0');
    wrap.setAttribute('aria-valuemax','100');
    wrap.setAttribute('aria-valuenow','5');
    var tl=document.createElement('span'); tl.className='wtz-send-t'; tl.textContent=label||'发送中';
    var bb=document.createElement('span'); bb.className='wtz-send-b'; bb.setAttribute('aria-hidden','true');
    var fi=document.createElement('i');
    var pc=document.createElement('span'); pc.className='wtz-send-p'; pc.textContent='5%';
    bb.appendChild(fi); wrap.appendChild(tl); wrap.appendChild(bb); wrap.appendChild(pc);
    btn.innerHTML=''; btn.appendChild(wrap);
    if(rect&&rect.width>0) btn.style.minWidth=Math.max(Math.min(rect.width,240),104)+'px';
    var val=5, done=false, timer=null;
    function paint(v){
      v=Math.max(0,Math.min(100,v));
      fi.style.width=v.toFixed(1)+'%';
      pc.textContent=Math.round(v)+'%';
      wrap.setAttribute('aria-valuenow',String(Math.round(v)));
    }
    function stop(){ if(timer){clearInterval(timer);timer=null;} }
    function step(){
      if(done) return;
      if(!document.documentElement.contains(btn)){ stop(); return; }
      val=Math.min(92,val+Math.max(0.7,(92-val)*0.06));
      paint(val);
    }
    paint(5);
    timer=setInterval(step,90);
    function restore(){
      if(!btn) return;
      btn.__wtzSending=false;
      stop();
      try{ btn.innerHTML=origHTML; }catch(e){}
      try{ btn.disabled=origDisabled; }catch(e){}
      try{ btn.style.minWidth=origMinW||''; }catch(e){}
    }
    return {
      el:wrap,
      update:function(v){ if(done) return; val=Math.max(val,Math.min(98,Number(v)||0)); paint(val); },
      done:function(){
        if(done) return; done=true; stop(); paint(100);
        setTimeout(restore,180);
      },
      fail:function(){
        if(done) return; done=true; restore();
      }
    };
  }

  // 可选：给页面里非 fetch/XHR 的自定义异步加载使用
  window.WTZLoader={
    active:function(){return !finished;},
    track:function(p){
      if(finished) return p;
      var end=beginNet('manual');
      if(p&&typeof p.then==='function') p.then(end,function(){end();});
      else end();
      return p;
    },
    inline:inlineStart,
    send:sendStart
  };
})();
/* ===== 全站跨年倒计时 / 字符烟花 · 自动加载 newyear.js ===== */
(function(){
  'use strict';
  if(window.__WTZ_NEWYEAR_LOADER__) return;
  window.__WTZ_NEWYEAR_LOADER__=1;
  var self=document.currentScript;
  var base='';
  try{ if(self&&self.src) base=new URL('.',self.src).href; }catch(e){}
  if(window.__WTZ_NEWYEAR__) return;
  var s=document.createElement('script');
  s.id='wtzNewYearScript';
  s.async=true;
  s.src=(base||'')+'newyear.js?v=2027';
  s.onerror=function(){
    s.onerror=null;
    s.src='https://fastly.jsdelivr.net/gh/wtz-YEE/wtz-YEE.github.io@main/newyear.js?v=2027';
  };
  (document.head||document.documentElement).appendChild(s);
})();
