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
  // 这些是后台心跳/挂件轮询，不阻塞首屏内容进度
  var NET_BG=/^\/(?:health|tfrag|tfrag_catch|frag_get)\/?$/i;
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

  // 可选：给页面里非 fetch/XHR 的自定义异步加载使用
  window.WTZLoader={
    active:function(){return !finished;},
    track:function(p){
      if(finished) return p;
      var end=beginNet('manual');
      if(p&&typeof p.then==='function') p.then(end,function(){end();});
      else end();
      return p;
    }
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
