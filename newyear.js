/* ===== 全站跨年倒计时 + 字符烟花 · newyear.js =====
   由 loader.js 自动加载，不改动页面原有逻辑与滚动。
   - 12 月整月：右上角常驻显示距离新年的倒计时（天数 + 时:分:秒）
   - 23:59:40 起进入最后 20 秒高亮倒计时；00:00 触发一次全屏字符烟花
   - 烟花只播一次、可关闭，不拦截页面点击/滚动
   - 1 月 1 日 00:00–00:10 间首次打开也会补放一次
   - 适配全站四套主题令牌（纸白 / 墨黑 / 终端青 / 蓝图）
   - 预览：在任意页面地址后加 ?wznewyear=preview
*/
(function(){
  'use strict';
  if(window.__WTZ_NEWYEAR__) return;
  window.__WTZ_NEWYEAR__=1;

  var LEAD=20000;                 // 23:59:40 起高亮到秒
  var POST=10*60*1000;            // 元旦零点后 10 分钟内可补放
  var PREVIEW_MS=10000;
  var REDUCE=false;
  try{ REDUCE=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}

  var now0=Date.now();
  var params=null;
  try{ params=new URLSearchParams(location.search); }catch(e){}
  var preview=!!(params&&params.get('wznewyear')==='preview');
  var d0=new Date(now0), y0=d0.getFullYear();
  var mode='', target=0, targetYear=0;
  if(preview){
    mode='preview'; target=now0+PREVIEW_MS; targetYear=(d0.getMonth()===0?y0:y0+1);
  }else if(d0.getMonth()===11){
    // 12 月整月常驻倒计时（直到元旦零点）
    mode='countdown'; targetYear=y0+1; target=new Date(y0+1,0,1,0,0,0,0).getTime();
  }else if(d0.getMonth()===0 && d0.getDate()===1){
    var jan1=new Date(y0,0,1,0,0,0,0).getTime();
    if(now0>=jan1 && now0<=jan1+POST){ mode='after'; targetYear=y0; target=jan1; }
  }
  if(!mode) return;

  var STORE='wtz_ny_'+(preview?'preview':targetYear)+'_';
  var mem={};
  if(preview){
    try{ sessionStorage.removeItem(STORE+'closed'); sessionStorage.removeItem(STORE+'played'); }catch(e){}
  }
  function sget(k){ try{ var v=sessionStorage.getItem(STORE+k); if(v!=null) return v; }catch(e){} return mem[k]||''; }
  function sset(k,v){ mem[k]=v; try{ sessionStorage.setItem(STORE+k,v); }catch(e){} }
  function isClosed(){ return !preview && sget('closed')==='1'; }
  function isPlayed(){ return !preview && sget('played')==='1'; }

  var styleInjected=false;
  function injectStyle(){
    if(styleInjected||document.getElementById('wtzNyStyle')) return;
    styleInjected=true;
    var st=document.createElement('style'); st.id='wtzNyStyle';
    st.textContent=
      '#wtzNyChip,#wtzNyShow{font-family:"Cascadia Mono",Consolas,"Courier New",monospace;box-sizing:border-box}'+
      '#wtzNyChip *,#wtzNyShow *{box-sizing:border-box}'+
      '#wtzNyChip{position:fixed;top:68px;right:12px;z-index:88;display:inline-flex;align-items:center;gap:7px;padding:7px 10px;color:var(--ink,#E8EDEF);background:var(--panel,#101416);border:1px solid var(--line2,rgba(127,127,127,.42));box-shadow:0 8px 26px rgba(0,0,0,.20);font-size:10.5px;line-height:1;letter-spacing:.07em;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;opacity:0;transform:translateY(-5px);transition:opacity .3s ease,transform .3s ease,border-color .2s ease,box-shadow .2s ease;max-width:calc(100vw - 24px)}'+
      '#wtzNyChip.on{opacity:1;transform:none}'+
      '#wtzNyChip .wtzny-dot{width:5px;height:5px;border-radius:50%;flex:none;background:var(--acc,#3FE0C8);box-shadow:0 0 8px var(--acc,#3FE0C8);animation:wtznyBlink 1.8s ease-in-out infinite}'+
      '#wtzNyChip b{font-weight:700;color:var(--acc,#3FE0C8);letter-spacing:.11em}'+
      '#wtzNyChip .wtzny-t{color:var(--ink2,#9AB7CE)}'+
      '#wtzNyChip.hot{border-color:var(--acc,#3FE0C8);box-shadow:0 0 0 1px var(--acc,#3FE0C8),0 0 18px var(--acc-soft,rgba(63,224,200,.20));animation:wtznyPulse .75s ease-in-out infinite alternate}'+
      '#wtzNyChip.hot .wtzny-t{color:var(--ink,#E8EDEF);font-weight:700}'+
      '#wtzNyChip.done{border-color:var(--warn,#D8B56A)}'+
      '#wtzNyChip.done .wtzny-dot{animation:none;background:var(--warn,#D8B56A);box-shadow:0 0 8px var(--warn,#D8B56A)}'+
      '#wtzNyChip.done .wtzny-t{color:var(--ink,#E8EDEF)}'+
      '@keyframes wtznyBlink{0%,100%{opacity:1}50%{opacity:.35}}'+
      '@keyframes wtznyPulse{from{transform:scale(1)}to{transform:scale(1.035)}}'+
      '@keyframes wtznyScan{from{transform:translateX(-100%)}to{transform:translateX(100%)}}'+
      '@keyframes wtznyIn{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}'+
      '#wtzNyCanvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483600;pointer-events:none}'+
      '#wtzNyShow{position:fixed;inset:0;z-index:2147483601;display:flex;align-items:center;justify-content:center;padding:20px;pointer-events:none;opacity:0;transition:opacity .55s ease}'+
      '#wtzNyShow.on{opacity:1}'+
      '#wtzNyShow.off{opacity:0}'+
      '#wtzNyShow .wtzny-card{position:relative;width:min(620px,100%);padding:28px 26px 22px;text-align:center;color:var(--ink,#E8EDEF);background:var(--panel,#101416);border:1px solid var(--acc,#3FE0C8);box-shadow:0 0 0 1px rgba(127,127,127,.12) inset,0 24px 80px rgba(0,0,0,.42),0 0 46px var(--acc-soft,rgba(63,224,200,.12));overflow:hidden;animation:wtznyIn .55s ease both}'+
      '#wtzNyShow .wtzny-card:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent,var(--acc-soft,rgba(63,224,200,.16)),transparent);animation:wtznyScan 3.4s linear infinite}'+
      '.wtzny-kick{position:relative;font-size:10px;letter-spacing:.34em;color:var(--acc,#3FE0C8);margin-bottom:12px;white-space:nowrap}'+
      '.wtzny-year{position:relative;font-size:clamp(62px,15vw,146px);font-weight:800;line-height:.86;letter-spacing:.04em;color:var(--acc,#3FE0C8);text-shadow:0 0 28px var(--acc-soft,rgba(63,224,200,.28));font-variant-numeric:tabular-nums}'+
      '.wtzny-hi{position:relative;font-size:clamp(15px,3.4vw,25px);letter-spacing:.28em;margin-top:14px;color:var(--ink,#E8EDEF)}'+
      '.wtzny-cn{position:relative;font-size:clamp(14px,3vw,20px);letter-spacing:.42em;margin-top:9px;color:var(--acc2,#9AF5E5)}'+
      '.wtzny-foot{position:relative;font-size:10px;letter-spacing:.06em;color:var(--ink2,#9AB7CE);margin-top:16px;line-height:1.6}'+
      '.wtzny-x{appearance:none;-webkit-appearance:none;pointer-events:auto;cursor:pointer;background:none;border:1px solid var(--line2,rgba(127,127,127,.45));color:var(--ink2,#9AB7CE);font:inherit;font-size:10px;line-height:1;padding:6px 10px;border-radius:0;letter-spacing:.06em}'+
      '.wtzny-x:hover,.wtzny-x:focus-visible{border-color:var(--acc,#3FE0C8);color:var(--acc,#3FE0C8);outline:none}'+
      '.wtzny-x2{position:relative;margin-top:16px}'+
      '@media(max-width:480px){#wtzNyChip{font-size:9.5px;padding:6px 8px;gap:5px}}'+
      '@media(prefers-reduced-motion:reduce){#wtzNyChip,#wtzNyShow{transition:none!important}#wtzNyChip .wtzny-dot{animation:none!important}.wtzny-card{animation:none!important}.wtzny-card:before{display:none!important}}';
    (document.head||document.documentElement).appendChild(st);
  }

  function pad(n){ return (n<10?'0':'')+n; }
  function cssVar(name,fb){
    try{
      var v=getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      if(!v && document.body) v=getComputedStyle(document.body).getPropertyValue(name).trim();
      return v||fb;
    }catch(e){ return fb; }
  }
  function el(tag,id,cls){ var e=document.createElement(tag); if(id)e.id=id; if(cls)e.className=cls; return e; }
  function removeIf(e){ if(e&&e.parentNode) e.parentNode.removeChild(e); }

  /* ---------- 右上角常驻倒计时 ---------- */
  var chipEl=null, chipTimer=null, chipPlaceTimers=[], chipEscListener=null;
  var visListener=null, visCleanup=null;

  function placeChip(){
    if(!chipEl) return;
    var top=10;
    try{
      var nav=document.querySelector('.unav');
      if(nav){
        var h=nav.offsetHeight||nav.getBoundingClientRect().height||58;
        top=Math.max(8,Math.round(h)+8);
      }
    }catch(e){}
    chipEl.style.top=top+'px';
    chipEl.style.right='12px';
  }
  function scheduleChipPlace(){
    placeChip();
    for(var i=0;i<4;i++){
      (function(delay){
        chipPlaceTimers.push(setTimeout(placeChip, delay));
      })([60,260,800,1600][i]);
    }
  }
  function ensureChip(){
    if(chipEl) return;
    injectStyle();
    chipEl=el('div','wtzNyChip');
    chipEl.setAttribute('role','status');
    chipEl.setAttribute('aria-live','off');
    chipEl.setAttribute('title','距离 '+targetYear+' 年元旦');
    chipEl.innerHTML='<span class="wtzny-dot" aria-hidden="true"></span><b>'+targetYear+'</b><span class="wtzny-t" id="wtzNyChipT">--</span>';
    (document.body||document.documentElement).appendChild(chipEl);
    scheduleChipPlace();
    window.addEventListener('resize',placeChip);
    requestAnimationFrame(function(){ if(chipEl) chipEl.classList.add('on'); });
  }
  function removeChip(){
    if(chipTimer){ clearInterval(chipTimer); chipTimer=null; }
    for(var i=0;i<chipPlaceTimers.length;i++) clearTimeout(chipPlaceTimers[i]);
    chipPlaceTimers=[];
    window.removeEventListener('resize',placeChip);
    if(chipEl){ chipEl.classList.remove('on'); removeIf(chipEl); chipEl=null; }
    if(chipEscListener){ document.removeEventListener('keydown',chipEscListener); chipEscListener=null; }
  }
  function setChipText(txt){
    if(!chipEl) return;
    var t=chipEl.querySelector('#wtzNyChipT');
    if(t && t.textContent!==txt) t.textContent=txt;
  }
  function tickChip(){
    if(!chipEl) return;
    var now=Date.now(), rem=target-now;
    if(rem>0){
      var total=Math.ceil(rem/1000);
      var days=Math.floor(total/86400), hh=Math.floor((total%86400)/3600), mm=Math.floor((total%3600)/60), ss=total%60;
      var txt=(days>0?(days+'天 '):'')+pad(hh)+':'+pad(mm)+':'+pad(ss);
      setChipText(txt);
      if(rem<=LEAD) chipEl.classList.add('hot'); else chipEl.classList.remove('hot');
      chipEl.classList.remove('done');
      chipEl.setAttribute('title','距离 '+targetYear+' 年元旦还有 '+txt);
    }else{
      chipEl.classList.remove('hot');
      chipEl.classList.add('done');
      setChipText('新年快乐');
      chipEl.setAttribute('title',targetYear+' 新年快乐');
      if(!fired && !isClosed() && !isPlayed()) waitVisibleAndFire();
      if(now>target+POST || (mode==='preview' && now>target+14000)) removeChip();
    }
  }
  function startChip(){
    ensureChip();
    tickChip();
    chipTimer=setInterval(tickChip,250);
  }

  /* ---------- 零点后的可见性等待 ---------- */
  function stopWaitVisible(){
    if(visListener){ document.removeEventListener('visibilitychange',visListener); visListener=null; }
    if(visCleanup){ clearTimeout(visCleanup); visCleanup=null; }
  }
  var fired=false;
  function waitVisibleAndFire(){
    if(fired||isClosed()||isPlayed()) return;
    if(!document.hidden){ startShow(); return; }
    if(visListener) return;
    visListener=function(){
      if(document.hidden) return;
      stopWaitVisible();
      if(Date.now()<=target+POST && !isClosed() && !isPlayed()) startShow();
    };
    document.addEventListener('visibilitychange',visListener);
    visCleanup=setTimeout(function(){ stopWaitVisible(); }, Math.max(1000, target+POST-Date.now()+1000));
  }

  /* ---------- 字符烟花 ---------- */
  var showEl=null, canvas=null, raf=null, showEndTimer=null, showFadeTimer=null;
  var parts=[], rings=[], spawnTimer=null, startAt=0, lastFrame=0, doneSpawning=false;

  var canvasResize=null;
  function endShow(){
    if(canvasResize){ window.removeEventListener('resize',canvasResize); canvasResize=null; }
    if(spawnTimer){ clearTimeout(spawnTimer); spawnTimer=null; }
    if(showEndTimer){ clearTimeout(showEndTimer); showEndTimer=null; }
    if(showFadeTimer){ clearTimeout(showFadeTimer); showFadeTimer=null; }
    if(raf){ cancelAnimationFrame(raf); raf=null; }
    if(chipEscListener){ document.removeEventListener('keydown',chipEscListener); chipEscListener=null; }
    stopWaitVisible();
    if(canvas){ removeIf(canvas); canvas=null; }
    removeIf(showEl); showEl=null;
    parts=[]; rings=[];
  }
  function closeShow(){
    if(!preview) sset('closed','1');
    endShow();
  }
  function bindEsc(fn){
    if(chipEscListener) document.removeEventListener('keydown',chipEscListener);
    chipEscListener=function(e){ if(e.key==='Escape'){ e.preventDefault(); fn(); } };
    document.addEventListener('keydown',chipEscListener);
  }

  function makeGreeting(year){
    showEl=el('div','wtzNyShow');
    showEl.setAttribute('role','status');
    showEl.setAttribute('aria-live','polite');
    showEl.innerHTML=
      '<div class="wtzny-card">'+
        '<div class="wtzny-kick">WTZ ARCHIVE OS · NEW YEAR</div>'+
        '<div class="wtzny-year">'+year+'</div>'+
        '<div class="wtzny-hi">HAPPY NEW YEAR</div>'+
        '<div class="wtzny-cn">新 年 快 乐</div>'+
        '<div class="wtzny-foot">系统时钟已跨入 '+year+' · 愿新的一年一切顺利</div>'+
        '<button type="button" class="wtzny-x wtzny-x2" id="wtzNyClose2" aria-label="关闭跨年烟花">关闭 ✕</button>'+
      '</div>';
    (document.body||document.documentElement).appendChild(showEl);
    requestAnimationFrame(function(){ if(showEl) showEl.classList.add('on'); });
    var btn=showEl.querySelector('#wtzNyClose2');
    if(btn) btn.addEventListener('click',function(e){ e.stopPropagation(); closeShow(); });
    bindEsc(closeShow);
  }

  function startShow(){
    if(fired||showEl||canvas) return;
    fired=true;
    if(!preview) sset('played','1');
    injectStyle();
    var year=targetYear;
    if(REDUCE){
      makeGreeting(year);
      showEndTimer=setTimeout(function(){
        if(showEl){ showEl.classList.add('off'); showFadeTimer=setTimeout(endShow,700); }
      },6500);
      return;
    }
    makeGreeting(year);
    canvas=el('canvas','wtzNyCanvas');
    canvas.setAttribute('aria-hidden','true');
    (document.body||document.documentElement).appendChild(canvas);
    var ctx=canvas.getContext('2d');
    var W=0,H=0,dpr=1;
    function resize(){
      W=Math.max(1,window.innerWidth); H=Math.max(1,window.innerHeight);
      dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
      canvas.style.width=W+'px'; canvas.style.height=H+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    resize();
    canvasResize=resize;
    window.addEventListener('resize',canvasResize);

    var small=W<620;
    var colors=[
      cssVar('--acc','#3FE0C8'),
      cssVar('--acc2','#9AF5E5'),
      cssVar('--ink','#E8EDEF'),
      cssVar('--warn','#D8B56A'),
      cssVar('--bad','#E87088')
    ].filter(function(c,i,a){ return c&&a.indexOf(c)===i; });
    if(!colors.length) colors=['#3FE0C8','#E8EDEF'];

    var yearStr=String(year);
    var glyphPool=['新','年','快','乐','✦','✧','＋','·','*','✧'].concat(yearStr.split(''));
    function pickGlyph(){
      if(Math.random()<0.09) return yearStr;
      return glyphPool[Math.floor(Math.random()*glyphPool.length)];
    }
    function burst(x,y,ci,n){
      var color=colors[ci%colors.length];
      rings.push({x:x,y:y,r:2,max:small?70:112,life:1,color:color});
      for(var i=0;i<n;i++){
        var ang=Math.random()*Math.PI*2;
        var sp=(small?1.2:1.7)+Math.random()*(small?4.0:5.8);
        var ch=pickGlyph();
        parts.push({
          x:x,y:y,
          vx:Math.cos(ang)*sp,
          vy:Math.sin(ang)*sp-0.35,
          ch:ch,
          size:(small?9:11)+Math.random()*(small?7:8)+(ch.length>1?2:0),
          color:colors[(ci+Math.floor(Math.random()*2))%colors.length]||color,
          life:1,
          decay:0.010+Math.random()*0.012
        });
      }
    }

    startAt=performance.now(); lastFrame=startAt;
    var burstCount=0, maxBursts=small?9:13;
    burst(W*0.28,H*0.36,0,small?24:40);
    burst(W*0.72,H*0.32,1,small?24:40);
    burst(W*0.5,H*0.24,2,small?28:48);
    burstCount=3;
    function scheduleBurst(){
      if(showEl===null) return;
      if(burstCount>=maxBursts){ doneSpawning=true; return; }
      spawnTimer=setTimeout(function(){
        spawnTimer=null;
        if(!canvas) return;
        var x=W*(0.14+Math.random()*0.72);
        var y=H*(0.14+Math.random()*0.44);
        burst(x,y,burstCount+(Math.random()<0.5?0:1),small?22+(Math.random()*8|0):34+(Math.random()*14|0));
        burstCount++;
        scheduleBurst();
      }, 260+Math.random()*330);
    }
    scheduleBurst();

    function frame(now){
      if(!canvas||!ctx) return;
      var dt=Math.min(2.6,Math.max(0.4,(now-lastFrame)/16.667));
      lastFrame=now;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,W,H);
      for(var ri=rings.length-1;ri>=0;ri--){
        var r=rings[ri];
        r.r+=(r.max-r.r)*0.045*dt;
        r.life-=0.032*dt;
        if(r.life<=0){ rings.splice(ri,1); continue; }
        ctx.globalAlpha=Math.max(0,r.life*0.26);
        ctx.strokeStyle=r.color;
        ctx.lineWidth=1;
        ctx.beginPath();
        ctx.arc(r.x,r.y,r.r,0,Math.PI*2);
        ctx.stroke();
      }
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      for(var i=parts.length-1;i>=0;i--){
        var p=parts[i];
        p.vx*=Math.pow(0.986,dt);
        p.vy=p.vy*Math.pow(0.986,dt)+0.035*dt;
        p.x+=p.vx*dt; p.y+=p.vy*dt;
        p.life-=p.decay*dt;
        if(p.life<=0 || p.y>H+40 || p.x<-40 || p.x>W+40){ parts.splice(i,1); continue; }
        var a=Math.min(1,p.life*1.9);
        if(p.life<0.35 && Math.random()<0.22) a*=0.25;
        ctx.globalAlpha=a;
        ctx.fillStyle=p.color;
        ctx.font=Math.max(8,Math.round(p.size))+'px "Cascadia Mono",Consolas,"Courier New",monospace';
        ctx.fillText(p.ch,p.x,p.y);
      }
      ctx.globalAlpha=1;
      var elapsed=now-startAt;
      if((doneSpawning && !parts.length && !rings.length) || elapsed>10500){
        endShow();
        return;
      }
      raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);

    showEndTimer=setTimeout(function(){
      if(showEl && showEl.classList.contains('off')) return;
      if(showEl) showEl.classList.add('off');
      showFadeTimer=setTimeout(endShow,700);
    },9000);
  }

  function begin(){
    if(!document.body){ setTimeout(begin,30); return; }
    if(mode==='after'){
      if(isClosed()||isPlayed()) return;
      startChip();
      waitVisibleAndFire();
      return;
    }
    startChip();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',begin,{once:true});
  else begin();
})();
