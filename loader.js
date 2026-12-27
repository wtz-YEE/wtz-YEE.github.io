/* ===== 全站资源加载进度条 · loader.js =====
   在 <head> 里以 async 方式尽早引入。顶部细进度条 + 右上角百分比，统计首屏
   样式/脚本/非懒加载图片等静态资源的完成情况，window.load 后平滑收尾。
   只做只读监听，不改动页面原有逻辑；异常或超时都会自动收起，不会卡住界面。 */
(function(){
  'use strict';
  if(window.__WTZ_LOADER__) return;
  window.__WTZ_LOADER__=1;
  // 命中缓存、页面已完全加载时才执行：不闪现进度条
  if(document.readyState==='complete') return;

  var t0=(window.performance&&performance.now)?performance.now():Date.now();
  var MIN_SHOW=480, MAX_WAIT=25000;
  var bar=null,fill=null,hud=null;
  var tracked=[], doneMap={};
  var readyDone=false, finished=false, display=0, timer=null, maxTimer=null;
  var SELECTOR='link[rel~="stylesheet"][href], link[rel~="preload"][href], script[src], img[src]:not([loading="lazy"])';

  function now(){return (window.performance&&performance.now)?performance.now():Date.now();}
  function abs(u){
    try{ return new URL(u,location.href).href; }catch(e){ return String(u||''); }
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
    if(el.tagName==='LINK' && el.sheet) return true;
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
  function compute(){
    var total=tracked.length,done=0,i;
    for(i=0;i<total;i++) if(tracked[i].done) done++;
    var elapsed=now()-t0;
    if(!readyDone){
      // 解析 HTML / 等待首屏 DOM：6% → 38% 缓慢推进
      return 6+Math.min(32,elapsed/40);
    }
    var base=42+(total?52*(done/total):0);
    return Math.min(94,base);
  }
  function tick(){
    if(finished||!bar) return;
    var target=compute();
    if(target>display){
      display=Math.min(target,display+Math.max((target-display)*0.24,0.5));
      paint(display);
    }
  }
  function ready(){
    if(readyDone) return;
    readyDone=true; collect(); tick();
  }
  function finish(){
    if(finished) return;
    finished=true;
    if(timer){clearInterval(timer);timer=null;}
    if(maxTimer){clearTimeout(maxTimer);maxTimer=null;}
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

  inject();
  paint(4);
  collect();
  document.addEventListener('load',onRes,true);
  document.addEventListener('error',onRes,true);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready,{once:true});
  else ready();
  window.addEventListener('load',function(){ readyDone=true; finish(); });
  timer=setInterval(tick,110);
  maxTimer=setTimeout(function(){ readyDone=true; finish(); },MAX_WAIT);
})();