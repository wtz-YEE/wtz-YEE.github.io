/* 轴数回战 · 函数图预览 / 战斗 HUD / 函数编辑器模块
 * 依赖 data.js 与全局游戏状态（由 game.js 提供，调用时均已加载）。
 */
var AXS_FX=(function(){
  var FNM=['弹丸','近战','术式'];
  var ACC=['#C44DFF','#4D9FFF','#FFB02E'];

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function getFo(tab){return tab===0?CF:(tab===1?CA:CS)}
  function getPrMap(tab){return tab===0?pr:(tab===1?caPr:csPr)}
  function cloneMap(m){var o={};if(m)for(var k in m)if(typeof m[k]==='number')o[k]=m[k];return o}
  function pickPars(fo, override){
    var p={};
    if(fo&&fo.par)for(var i=0;i<fo.par.length;i++)p[fo.par[i].k]=fo.par[i].v;
    if(override)for(var k in override)if(typeof override[k]==='number')p[k]=override[k];
    return p;
  }
  function evY(f,p,x){try{var v=f(p,x);return (typeof v==='number'&&isFinite(v))?v:NaN}catch(e){return NaN}}
  function wrapVal(v,lo,hi){if(v>hi)v=lo;if(v<lo)v=hi;return Math.round(v*10)/10}
  function countCross(fo,p,others){
    if(!fo||!fo.f)return 0;
    var cnt=0,step=0.08,x0=-5,x1=5;
    for(var oi=0;oi<others.length;oi++){
      var o=others[oi];if(!o||!o.fo||!o.fo.f)continue;
      var p2=pickPars(o.fo,o.vals);
      var pa=evY(fo.f,p,x0)-evY(o.fo.f,p2,x0);
      for(var x=x0+step;x<=x1+1e-6;x+=step){
        var pb=evY(fo.f,p,x)-evY(o.fo.f,p2,x);
        if(isFinite(pa)&&isFinite(pb)&&((pa>0.001&&pb<-0.001)||(pa<-0.001&&pb>0.001)))cnt++;
        pa=pb;
      }
    }
    return cnt;
  }

  /* ---------- 通用函数曲线绘制 ---------- */
  function drawGraph(cv, fo, vals, opts){
    if(!cv)return;
    opts=opts||{};
    var c=cv.getContext('2d'),w=cv.width,h=cv.height;
    c.clearRect(0,0,w,h);
    c.fillStyle='#F7F9FC';c.fillRect(0,0,w,h);
    var compact=!!opts.compact;
    var padL=compact?4:10,padR=compact?4:10,padT=compact?4:8,padB=compact?4:8;
    var x0=-5,x1=5,y0=-4,y1=4;
    var mx=function(x){return padL+(x-x0)/(x1-x0)*(w-padL-padR)};
    var my=function(y){return h-padB-(y-y0)/(y1-y0)*(h-padT-padB)};
    c.save();
    c.beginPath();c.rect(padL,padT,w-padL-padR,h-padB-padT);c.clip();
    // grid
    c.strokeStyle='#DFE6F0';c.lineWidth=1;
    for(var gx=Math.ceil(x0);gx<=x1;gx++){var Xg=mx(gx);c.beginPath();c.moveTo(Xg,padT);c.lineTo(Xg,h-padB);c.stroke()}
    for(var gy=Math.ceil(y0);gy<=y1;gy++){var Yg=my(gy);c.beginPath();c.moveTo(padL,Yg);c.lineTo(w-padR,Yg);c.stroke()}
    // axes
    c.strokeStyle='#93A3B8';c.lineWidth=1.3;
    c.beginPath();c.moveTo(padL,my(0));c.lineTo(w-padR,my(0));c.stroke();
    c.beginPath();c.moveTo(mx(0),padT);c.lineTo(mx(0),h-padB);c.stroke();
    if(!compact&&w>=420){
      c.fillStyle='#7B8AA0';c.font='9px Consolas,monospace';c.textAlign='center';
      for(var lx=-4;lx<=4;lx++){if(lx===0)continue;c.fillText(String(lx),mx(lx),my(0)+12)}
      c.textAlign='right';
      for(var ly=-3;ly<=3;ly++){if(ly===0)continue;c.fillText(String(ly),mx(0)-4,my(ly)+3)}
      c.textAlign='left';c.fillText('x',w-padR-10,my(0)-4);c.fillText('y',mx(0)+4,padT+10);
    }
    var valid=!!(fo&&fo.f);
    if(!valid){
      c.fillStyle='#7B8AA0';c.font=(compact?'10px':'12px')+' sans-serif';c.textAlign='center';
      c.fillText(opts.emptyText||'未设置函数',w/2,h/2+4);
      c.textAlign='left';c.restore();return;
    }
    var p=pickPars(fo, vals);
    var samples=Math.max(140,Math.floor(w/3));
    function strokeCurve(pmap,color,lw,dash,alpha,shadow){
      c.save();c.globalAlpha=alpha==null?1:alpha;c.strokeStyle=color;c.lineWidth=lw||2;
      if(dash)c.setLineDash(dash);else c.setLineDash([]);
      if(shadow){c.shadowColor=color;c.shadowBlur=shadow}
      c.beginPath();
      var started=false,lastY=0;
      for(var i=0;i<=samples;i++){
        var x=x0+(x1-x0)*i/samples,y=evY(fo.f,pmap,x);
        if(!isFinite(y)||y<y0-3||y>y1+3||(started&&Math.abs(y-lastY)>7)){started=false;lastY=y;continue}
        var X=mx(x),Y=my(y);
        if(!started){c.moveTo(X,Y);started=true}else c.lineTo(X,Y);
        lastY=y;
      }
      c.stroke();c.restore();
    }
    // area shading (integral affix)
    if(opts.area){
      c.save();c.fillStyle='rgba(52,211,153,.17)';
      var baseY=my(0);
      for(var ax=x0;ax<x1;ax+=0.08){
        var ya=evY(fo.f,p,ax);if(!isFinite(ya))continue;
        var ycl=Math.max(y0,Math.min(y1,ya));
        var Xa=mx(ax),Xb=mx(ax+0.08),Ya=my(ycl);
        c.fillRect(Xa,Math.min(baseY,Ya),Math.max(1,Xb-Xa),Math.abs(baseY-Ya));
      }
      c.restore();
    }
    // ghost parameter preview curves
    if(opts.ghostPlus&&opts.ghostPlus.vals){
      strokeCurve(pickPars(fo,opts.ghostPlus.vals),opts.ghostPlus.color||'#16A34A',compact?1.4:1.8,[5,4],.85,0);
    }
    if(opts.ghostMinus&&opts.ghostMinus.vals){
      strokeCurve(pickPars(fo,opts.ghostMinus.vals),opts.ghostMinus.color||'#DC2626',compact?1.4:1.8,[2,4],.8,0);
    }
    // main curve
    strokeCurve(p,opts.accent||'#C44DFF',compact?2:2.4,null,1,compact?0:4);

    // extrema markers
    if(opts.extrema!==false){
      var step=0.08,prev=evY(fo.f,p,x0),cur=evY(fo.f,p,x0+step),cnt=0;
      for(var ex=x0+step;ex<x1-step&&cnt<50;ex+=step){
        var nxt=evY(fo.f,p,ex+step);
        if(isFinite(prev)&&isFinite(cur)&&isFinite(nxt)&&cur>y0&&cur<y1&&
           ((cur>prev+0.03&&cur>nxt+0.03)||(cur<prev-0.03&&cur<nxt-0.03))){
          var EX=mx(ex),EY=my(cur);
          c.fillStyle='#D97706';
          c.beginPath();c.arc(EX,EY,compact?2.1:3.2,0,6.29);c.fill();
          if(opts.extremumHalo){
            c.strokeStyle='rgba(245,158,11,.45)';c.lineWidth=1.3;
            c.beginPath();c.arc(EX,EY,compact?4.6:7,0,6.29);c.stroke();
          }
          cnt++;
        }
        prev=cur;cur=nxt;
      }
    }
    // intersections with other function slots
    if(opts.intersections&&opts.intersections.length){
      for(var oi2=0;oi2<opts.intersections.length;oi2++){
        var it=opts.intersections[oi2];if(!it||!it.fo||!it.fo.f)continue;
        var p2=pickPars(it.fo,it.vals);
        var istep=0.08,lastD=evY(fo.f,p,x0)-evY(it.fo.f,p2,x0),lastX=x0;
        for(var ix=x0+istep;ix<=x1+1e-6;ix+=istep){
          var d=evY(fo.f,p,ix)-evY(it.fo.f,p2,ix);
          if(isFinite(lastD)&&isFinite(d)&&((lastD>0.001&&d<-0.001)||(lastD<-0.001&&d>0.001))){
            var xr=lastX+istep*(Math.abs(lastD)/(Math.abs(lastD)+Math.abs(d)||1));
            var yv=evY(fo.f,p,xr);
            if(isFinite(yv)&&yv>y0&&yv<y1){
              var IX=mx(xr),IY=my(yv),cc=it.color||'#F59E0B';
              c.save();c.strokeStyle=cc;c.lineWidth=compact?1.6:2;
              c.beginPath();c.moveTo(IX-(compact?3:4.5),IY);c.lineTo(IX+(compact?3:4.5),IY);
              c.moveTo(IX,IY-(compact?3:4.5));c.lineTo(IX,IY+(compact?3:4.5));c.stroke();
              c.fillStyle=cc;c.beginPath();c.arc(IX,IY,compact?1.7:2.4,0,6.29);c.fill();c.restore();
            }
          }
          lastD=d;lastX=ix;
        }
      }
    }
    // moving tangent sample
    if(opts.tangent){
      var tx=typeof opts.tangentT==='number'?opts.tangentT:1.2;
      tx=((tx%10)+10)%10-5;
      var ty=evY(fo.f,p,tx);
      if(isFinite(ty)&&ty>y0&&ty<y1){
        var sl=(evY(fo.f,p,tx+0.02)-evY(fo.f,p,tx-0.02))/0.04;
        if(!isFinite(sl))sl=0;
        var L=1.35,nrm=Math.sqrt(1+sl*sl)||1;
        var ax1=tx-L/nrm,ax2=tx+L/nrm,ay1=ty+sl*(ax1-tx),ay2=ty+sl*(ax2-tx);
        c.save();c.strokeStyle='#38BDF8';c.lineWidth=compact?1.6:2;c.globalAlpha=.9;
        c.beginPath();c.moveTo(mx(ax1),my(ay1));c.lineTo(mx(ax2),my(ay2));c.stroke();
        c.fillStyle='#0284C7';c.beginPath();c.arc(mx(tx),my(ty),compact?2.8:4,0,6.29);c.fill();
        c.strokeStyle='rgba(2,132,199,.35)';c.lineWidth=1.2;c.beginPath();c.arc(mx(tx),my(ty),compact?5.5:8,0,6.29);c.stroke();
        c.restore();
      }
    }
    c.restore();
  }

  /* ---------- 战斗内实时曲线 HUD ---------- */
  function drawHud(){
    var el=document.getElementById('fxHud');if(!el)return;
    var playing=(typeof st!=='undefined')&&(st==='play'||st==='pause'||st==='fxedit');
    if(!playing){el.classList.remove('show');return}
    el.classList.add('show');
    var cv=document.getElementById('fxHudCv');if(!cv)return;
    var q=(typeof parLoc==='function')?parLoc():null;
    var gi=q?q.g:'主';
    var fo=gi==='主'?CF:(gi==='近'?CA:CS);
    if(!fo||!fo.f){gi='主';fo=CF;q=null}
    if(!fo||!fo.f){drawGraph(cv,fo,{}, {compact:true,emptyText:'未设置'});return}
    var baseVals=gi==='主'?pr:(gi==='近'?caPr:csPr);
    var vals=pickPars(fo,baseVals);
    var title=gi==='主'?'主·弹丸':gi==='近'?'近·近战':'术·术式';
    var te=document.getElementById('fhTitle');if(te)te.textContent=title;
    var ee=document.getElementById('fhExpr');if(ee)ee.textContent=fo.s||(gi==='主'?'x^2+1':'未设置');
    var opts={
      compact:true,
      accent:gi==='主'?ACC[0]:(gi==='近'?ACC[1]:ACC[2]),
      extrema:true,
      area:gi==='主'&&hasAff('integral'),
      tangent:gi==='主'&&hasAff('tangent'),
      tangentT:tm*0.7,
      extremumHalo:gi==='主'&&hasAff('extremum')
    };
    if(gi==='主'){
      opts.intersections=[];
      if(CA&&CA.f&&CA.s)opts.intersections.push({fo:CA,vals:pickPars(CA,caPr),color:'#4D9FFF'});
      if(CS&&CS.f&&CS.s)opts.intersections.push({fo:CS,vals:pickPars(CS,csPr),color:'#F59E0B'});
    }
    var hint='';
    var parEl=document.getElementById('fhPar');
    if(q&&q.o){
      var cur=q.pr[q.o.k];
      if(typeof cur!=='number')cur=q.o.v||1;
      var stp=q.o.s||0.1;
      var vp=wrapVal(cur+stp,q.o.l,q.o.h),vm=wrapVal(cur-stp,q.o.l,q.o.h);
      var gp=cloneMap(vals);gp[q.o.k]=vp;
      var gm2=cloneMap(vals);gm2[q.o.k]=vm;
      opts.ghostPlus={vals:gp,color:'#16A34A'};
      opts.ghostMinus={vals:gm2,color:'#DC2626'};
      if(parEl)parEl.textContent=q.g+'·'+q.o.k+' = '+cur.toFixed(1);
      hint='绿 R→'+vp.toFixed(1)+' · 红 F→'+vm.toFixed(1);
    }else{
      if(parEl)parEl.textContent='θ = '+Math.round(typeof TH==='number'?TH:0)+'°'+(typeof rev!=='undefined'&&rev?' · 反向':'');
      hint='R/F 旋转 5° · Q/E 选参数';
    }
    var hintEl=document.getElementById('fhHint');if(hintEl)hintEl.textContent=hint;
    var bits=[];
    if(typeof aff!=='undefined'&&aff.length)bits.push('词条 '+affShort());else bits.push('词条未装备');
    if(gi==='主'&&typeof fxCrossCount==='function'){var cc=fxCrossCount();if(cc)bits.push('交点×'+cc)}
    var prp=fxProp(fo);
    if(prp.ext)bits.push('极值×'+prp.ext);
    if(prp.cyc)bits.push('周期');
    var cost=gi==='主'?(6+Math.round(Object.keys(vals).length*2+(CF.cm||0)*0.5)):fxCost(fo);
    bits.push('消耗 '+cost+(gi==='主'&&typeof gm!=='undefined'&&(gm<0||gs!==1||gt!==0)?' · 几何生效':''));
    var affEl=document.getElementById('fhAff');if(affEl)affEl.textContent=bits.join(' · ');
    drawGraph(cv,fo,vals,opts);
  }

  /* ---------- 函数编辑器 ---------- */
  var ed={open:false,mode:'menu',tab:0,orig:['','',''],exprs:['','',''],vals:[{},{},{}],objs:[null,null,null],after:null,prevSt:null};
  function $(id){return document.getElementById(id)}
  function setMsg(t,ok){var m=$('feMsg');if(!m)return;m.textContent=t||'';m.style.color=ok?'#8FE3B0':'#FFB4B4'}

  function parseDraft(tab,str,valsMap){
    var o={s:str,f:null,par:[],err:'',cm:0};
    if(!str||!str.trim()){
      if(tab===0){o.s='x^2+1';parseFx(o.s,o)}
      else return {o:o,empty:true,valid:true,eff:''};
    }else{
      parseFx(str,o);
    }
    if(!o.f)return {o:o,empty:false,valid:false,eff:str,err:o.err||'表达式语法错误'};
    for(var i=0;i<o.par.length;i++){
      var p=o.par[i];
      if(valsMap&&typeof valsMap[p.k]==='number')p.v=valsMap[p.k];
      else if(valsMap)valsMap[p.k]=p.v;
    }
    return {o:o,empty:false,valid:true,eff:o.s};
  }
  function reparse(tab){
    var res=parseDraft(tab,ed.exprs[tab],ed.vals[tab]);
    ed.objs[tab]=res;
    if(res.valid&&res.o.f){for(var i=0;i<res.o.par.length;i++)ed.vals[tab][res.o.par[i].k]=res.o.par[i].v}
    return res;
  }
  function otherCross(tab){
    var out=[];
    var all=[];
    for(var i=0;i<3;i++){
      var r=ed.objs[i];
      if(r&&r.valid&&r.o&&r.o.f)all.push({tab:i,fo:r.o,vals:pickPars(r.o,ed.vals[i])});
    }
    var cur=null;for(var k=0;k<all.length;k++)if(all[k].tab===tab)cur=all[k];
    if(!cur)return out;
    for(var j=0;j<all.length;j++)if(all[j].tab!==tab)out.push({fo:all[j].fo,vals:all[j].vals,color:all[j].tab===0?'#C44DFF':(all[j].tab===1?'#4D9FFF':'#FFB02E')});
    return out;
  }
  function statText(tab){
    var res=ed.objs[tab];if(!res)res=reparse(tab);
    var stat=$('feStat');if(!stat)return;
    stat.className='';
    if(res.empty){stat.textContent='留空 = 未设置（使用角色默认形态）';stat.className='';return}
    if(!res.valid){stat.textContent='✕ '+(res.err||'表达式语法错误');stat.className='err';return}
    var o=res.o,bits=['✓ 可计算'];
    if(o.par.length){var ks=[];for(var i=0;i<o.par.length;i++)ks.push(o.par[i].k);bits.push('参数: '+ks.join(', '))}
    else bits.push('无参数');
    var md=typeof chkPrt==='function'?chkPrt(res.eff):[];
    if(md.length){bits.push('缺零件: '+md.join(' '))}else bits.push('零件齐备');
    var prp=fxProp(o);
    if(prp.cyc)bits.push('周期');
    if(prp.m>0)bits.push('递增');else if(prp.m<0)bits.push('递减');
    if(prp.ext)bits.push('极值×'+prp.ext);
    if(tab===0){var cc=countCross(o,pickPars(o,ed.vals[0]),otherCross(0));if(cc)bits.push('交点×'+cc)}
    var cost=tab===0?(6+Math.round(Object.keys(pickPars(o,ed.vals[0])).length*2+(o.cm||0)*0.5)):fxCost(o);
    bits.push('消耗 +'+cost);
    stat.textContent=bits.join(' · ');
    stat.className=md.length?'warn':'ok';
  }
  function drawPreview(){
    var cv=$('feCv');if(!cv)return;
    var tab=ed.tab,res=ed.objs[tab];
    if(!res)res=reparse(tab);
    var opts={
      compact:false,
      accent:ACC[tab],
      extrema:true,
      area:tab===0&&hasAff('integral'),
      tangent:tab===0&&hasAff('tangent'),
      tangentT:1.2,
      extremumHalo:tab===0&&hasAff('extremum'),
      emptyText:res.empty?'未设置（留空使用默认形态）':'表达式不可计算'
    };
    if(res.valid&&res.o.f){
      opts.intersections=otherCross(tab);
      drawGraph(cv,res.o,pickPars(res.o,ed.vals[tab]),opts);
    }else{
      drawGraph(cv,null,{},opts);
    }
  }
  function refreshParams(){
    var box=$('fePars');if(!box)return;
    var res=ed.objs[ed.tab];if(!res)res=reparse(ed.tab);
    box.innerHTML='';
    if(!res.valid||!res.o.f){box.innerHTML='<div class="fedEmpty">表达式可计算后显示参数滑块</div>';return}
    var par=res.o.par;
    if(!par.length){box.innerHTML='<div class="fedEmpty">当前表达式没有参数；在式中加入 a、b、c 等字母即可生成可拖动滑块。</div>';return}
    for(var i=0;i<par.length;i++){
      (function(p,idx){
        var row=document.createElement('div');row.className='fedPar';
        var lb=document.createElement('b');lb.textContent=p.k;
        var rg=document.createElement('input');rg.type='range';rg.min=p.l;rg.max=p.h;rg.step=p.s;rg.value=p.v;rg.title=p.k+' ∈ ['+p.l+', '+p.h+']';
        var val=document.createElement('span');val.className='val';val.textContent=Number(p.v).toFixed(1);
        var btns=document.createElement('span');btns.className='btns';
        var mi=document.createElement('button');mi.className='fedBtn ghost';mi.type='button';mi.textContent='−';mi.title='减少 '+p.s;
        var pl=document.createElement('button');pl.className='fedBtn ghost';pl.type='button';pl.textContent='+';pl.title='增加 '+p.s;
        function setVal(v,fromInput){
          v=Math.round(Math.max(p.l,Math.min(p.h,v))*10)/10;
          p.v=v;ed.vals[ed.tab][p.k]=v;
          if(!fromInput)rg.value=v;
          val.textContent=v.toFixed(1);
          drawPreview();statText(ed.tab);
        }
        rg.addEventListener('input',function(){setVal(parseFloat(rg.value),true)});
        rg.addEventListener('keydown',function(e){e.stopPropagation()});
        mi.onclick=function(){setVal(p.v-(p.s||0.1),false)};
        pl.onclick=function(){setVal(p.v+(p.s||0.1),false)};
        btns.appendChild(mi);btns.appendChild(pl);
        row.appendChild(lb);row.appendChild(rg);row.appendChild(val);row.appendChild(btns);
        box.appendChild(row);
      })(par[i],i);
    }
  }
  function refreshGeo(){
    var box=$('feGeo');if(!box)return;
    box.innerHTML='';
    function mk(label,on,fn,title){
      var b=document.createElement('button');b.type='button';b.className='fedBtn ghost'+(on?' on':'');b.textContent=label;if(title)b.title=title;
      b.onclick=function(){fn();updHud();refreshGeo();drawPreview()};
      box.appendChild(b);
    }
    mk('反向输出 '+(rev?'开':'关'),!!rev,function(){rev=rev?0:1},'V：反向输出');
    mk('镜像 '+(gm<0?'开':'关'),gm<0,function(){gm=-gm},'C：上下反演');
    mk('缩放 ×'+gs,gs!==1,function(){gs=gs===1?2:gs===2?0.5:1},'B：函数缩放');
    mk('平移 '+(gt>0?'+1':gt<0?'-1':'0'),gt!==0,function(){gt=gt===0?1:gt===1?-1:0},'N：函数平移');
    mk('重置',false,function(){rev=0;gm=1;gs=1;gt=0},'恢复正输出/无几何变换');
    var tx=$('feGeoTxt');
    if(tx)tx.textContent='当前：'+(rev?'反输出':'正输出')+' · '+(gm<0?'镜像':'无镜像')+' · 缩放 ×'+gs+' · 平移 '+(gt>0?'+1':gt<0?'-1':'0')+'（对战斗中函数形态生效）';
  }
  function refreshTokens(){
    var box=$('feToks');if(!box)return;
    var counts={};
    if(ed.mode==='menu'){
      (BS||[]).concat(prt||[]).forEach(function(k){counts[k]=(counts[k]||0)+1});
    }else{
      (hand||[]).forEach(function(k){counts[k]=(counts[k]||0)+1});
    }
    var base={}; (BS||[]).forEach(function(k){base[k]=1});
    box.innerHTML='';
    var order=['x','a','+','-','(','1'];
    order.forEach(function(k){
      var b=document.createElement('button');b.type='button';b.className='fedTok base';b.innerHTML=esc(k)+'<small>基础</small>';b.title='基础件：无限使用';
      b.onclick=function(){insertTok(k)};box.appendChild(b);
    });
    var extra=Object.keys(counts).filter(function(k){return !base[k]&&counts[k]>0});
    extra.sort(function(a,b){var ia=PTL.indexOf(a),ib=PTL.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)});
    if(!extra.length){
      var d=document.createElement('div');d.className='fedEmpty';d.textContent=ed.mode==='menu'?'仓库暂无额外零件，击杀掉落会自动进入仓库':'暂无额外零件，战斗中击杀敌人掉落';box.appendChild(d);
    }else{
      extra.forEach(function(k){
        var b=document.createElement('button');b.type='button';b.className='fedTok';b.innerHTML=esc(k==='pi'?'π':k)+'<small>×'+counts[k]+'</small>';b.title='点击插入表达式';
        b.onclick=function(){insertTok(k)};box.appendChild(b);
      });
    }
    var note=$('feTokNote');
    if(note)note.textContent=ed.mode==='pick'?'层间装配：消耗相对原函数新增的非基础件':(ed.mode==='play'?'战斗编辑不消耗零件':'来自仓库零件');
  }
  function insertTok(tok){
    var inp=$('feIn');if(!inp)return;
    var s=ed.exprs[ed.tab]||'';
    var a=inp.selectionStart,b=inp.selectionEnd;
    if(typeof a!=='number'||a<0||a>s.length)a=s.length;
    if(typeof b!=='number'||b<a)b=a;
    var ns=s.slice(0,a)+tok+s.slice(b);
    ed.exprs[ed.tab]=ns;inp.value=ns;
    var pos=a+tok.length;
    try{inp.focus();inp.setSelectionRange(pos,pos)}catch(e){}
    reparse(ed.tab);refreshDynamic();
  }
  function refreshTemplates(){
    var box=$('feTpls');if(!box)return;
    box.innerHTML='';
    for(var i=0;i<TPL_LIST.length;i++){
      (function(i){
        var ok=(pg||[]).indexOf(i)>=0;
        var b=document.createElement('button');b.type='button';b.className='fedTpl'+(ok?'':' lock');b.textContent=TPL_LIST[i];
        if(ok){b.title='点击套用模板 '+(i+1);b.onclick=function(){applyExprToDraft(TPL_LIST[i])}}
        else{b.disabled=true;b.title='未解锁：累计 '+(i+1)*5+' 张残页解锁'}
        box.appendChild(b);
      })(i);
    }
  }
  function refreshFavs(){
    var box=$('feFavList');if(!box)return;
    box.innerHTML='';
    if(!FB||!FB.length){var d=document.createElement('div');d.className='fedEmpty';d.textContent='暂无收藏，表达式栏右侧点“+收藏”保存';box.appendChild(d);return}
    FB.forEach(function(s){
      var b=document.createElement('button');b.type='button';b.className='fedTpl';b.textContent=s;b.title='点击套用收藏';
      b.onclick=function(){applyExprToDraft(s)};box.appendChild(b);
    });
  }
  function applyExprToDraft(s){ed.exprs[ed.tab]=s;var inp=$('feIn');if(inp)inp.value=s;reparse(ed.tab);refreshAll(true)}
  function refreshDynamic(){
    statText(ed.tab);
    drawPreview();
    refreshParams();
  }
  function refreshAll(forceInput){
    if(!ed.open)return;
    var tabs=document.querySelectorAll('.fedTab');
    for(var i=0;i<tabs.length;i++)tabs[i].classList.toggle('on',parseInt(tabs[i].getAttribute('data-tab'),10)===ed.tab);
    var inp=$('feIn');
    if(inp&&(forceInput||document.activeElement!==inp))inp.value=ed.exprs[ed.tab];
    var note=$('feNote');
    if(note){
      var nm=ed.mode==='pick'?('第 '+wv+' 层 · 本局零件 '+hand.length+' · 新得 '+newPk.length):(ed.mode==='play'?'战斗中暂停编辑 · 保留当前波次':(ed.mode==='pause'?'暂停中编辑':'实时曲线 · 参数滑块 · 零件/模板'));
      note.textContent=nm;
    }
    var title=$('fxEdTitle');
    if(title)title.textContent=ed.mode==='pick'?('函数装配 · 第 '+wv+' 层'):(ed.mode==='play'?'函数编辑 · 战斗暂停':(ed.mode==='pause'?'函数编辑 · 已暂停':'函数编辑'));
    var ap=$('feApply'),cc=$('feCancel'),sk=$('feReset');
    if(ap)ap.textContent=ed.mode==='pick'?'应用并继续战斗':(ed.mode==='play'?'应用并恢复战斗':'应用修改');
    if(cc)cc.style.display=ed.mode==='pick'?'none':'';
    if(sk)sk.style.display=ed.mode==='pick'?'':'none';
    refreshDynamic();refreshTokens();refreshTemplates();refreshFavs();refreshGeo();setMsg('');
  }
  function buildShell(){
    var body=$('fxEdBody');if(!body)return;
    var tabHtml='';
    for(var i=0;i<3;i++)tabHtml+='<button type="button" class="fedTab" data-tab="'+i+'">'+FNM[i]+'</button>';
    body.innerHTML=
      '<div class="fedTabs">'+tabHtml+'<span class="fedNote" id="feNote"></span></div>'+
      '<div class="fedRow">'+
        '<span style="font-size:12px;color:#DCE5F2;flex-shrink:0">表达式</span>'+
        '<input id="feIn" spellcheck="false" autocomplete="off" aria-label="函数表达式" placeholder="如 x^2+1、sin(x)*2、x<0:0|x">'+
        '<button type="button" class="fedBtn ghost" id="feDel" title="删除表达式末尾一个词元">删尾</button>'+
        '<button type="button" class="fedBtn ghost" id="feClr" title="清空表达式">清空</button>'+
        '<button type="button" class="fedBtn ghost" id="feFav" title="收藏当前表达式">+收藏</button>'+
      '</div>'+
      '<div id="feStat"></div>'+
      '<canvas id="feCv" width="960" height="240"></canvas>'+
      '<div class="fedGrid">'+
        '<div class="fedSec">'+
          '<h4>参数滑块 <small>拖动或点 ± 实时预览；也可在战斗中按 Q/E/R/F</small></h4>'+
          '<div id="fePars"></div>'+
          '<div class="fedSec" style="background:#151a22;padding:8px;margin-top:2px">'+
            '<h4>几何变换 <small>V/C/B/N</small></h4>'+
            '<div class="fedGeo" id="feGeo"></div>'+
            '<div class="fedGeoTxt" id="feGeoTxt"></div>'+
          '</div>'+
        '</div>'+
        '<div class="fedSec">'+
          '<h4>零件仓库 <small id="feTokNote"></small></h4>'+
          '<div class="fedTokens" id="feToks"></div>'+
          '<h4>残页模板 <small>点击套用</small></h4>'+
          '<div class="fedTplBtns" id="feTpls"></div>'+
          '<h4>收藏函数 <small>点击套用</small></h4>'+
          '<div class="fedTplBtns" id="feFavList"></div>'+
        '</div>'+
      '</div>'+
      '<div class="fedFoot">'+
        '<div class="fedMsg" id="feMsg"></div>'+
        '<div class="fedFootBtns">'+
          '<button type="button" class="fedBtn ghost" id="feCancel">取消</button>'+
          '<button type="button" class="fedBtn ghost" id="feReset" style="display:none">跳过并继续</button>'+
          '<button type="button" class="fedBtn primary" id="feApply">应用修改</button>'+
        '</div>'+
      '</div>';
    var tabs=body.querySelectorAll('.fedTab');
    for(var ti=0;ti<tabs.length;ti++){
      tabs[ti].addEventListener('click',function(){
        var nt=parseInt(this.getAttribute('data-tab'),10);
        if(nt===ed.tab)return;
        var inp=$('feIn');if(inp)ed.exprs[ed.tab]=inp.value;
        ed.tab=nt;reparse(ed.tab);refreshAll(true);
      });
    }
    var inp=$('feIn');
    inp.addEventListener('input',function(){
      ed.exprs[ed.tab]=this.value;reparse(ed.tab);refreshDynamic();setMsg('');
    });
    inp.addEventListener('keydown',function(e){
      e.stopPropagation();
      if(e.key==='Enter'){e.preventDefault();applyAndClose()}
    });
    $('feDel').onclick=function(){
      var ts=tkS(ed.exprs[ed.tab]||'');ts.pop();
      ed.exprs[ed.tab]=ts.join('');inp.value=ed.exprs[ed.tab];
      reparse(ed.tab);refreshDynamic();setMsg('');
    };
    $('feClr').onclick=function(){
      ed.exprs[ed.tab]='';inp.value='';reparse(ed.tab);refreshDynamic();setMsg('');
    };
    $('feFav').onclick=function(){
      var s=(ed.exprs[ed.tab]||'').trim();var r=ed.objs[ed.tab];
      if(!r||!r.valid||!r.o.f){setMsg('表达式可计算后才能收藏');return}
      if(FB.indexOf(s)<0){FB.push(s);if(FB.length>8)FB.shift();try{svFav()}catch(e){}}
      refreshFavs();setMsg('已收藏当前函数',true);
    };
    $('feCancel').onclick=function(){closeEditor(false)};
    $('feReset').onclick=function(){if(ed.mode==='pick')skipPick();else closeEditor(false)};
    $('feApply').onclick=function(){applyAndClose()};
    var close=document.getElementById('fxEdClose');
    if(close){
      close.onclick=function(){
        if(ed.mode==='pick')skipPick();else closeEditor(false);
      };
    }
  }
  function openEditor(mode,after,tab){
    if(ed.open)return;
    ed.open=true;ed.mode=mode||'menu';ed.after=after||null;
    ed.prevSt=(typeof st!=='undefined')?st:'menu';
    if(mode==='play'){
      if(typeof st!=='undefined')st='fxedit';
      try{firing=false;for(var k in kd)kd[k]=0}catch(e){}
      if(typeof tuiV==='function')tuiV();
    }
    ed.tab=(typeof tab==='number'&&tab>=0&&tab<3)?tab:0;
    ed.orig=[CF.s||'',CA.s||'',CS.s||''];
    ed.exprs=[ed.orig[0],ed.orig[1],ed.orig[2]];
    ed.vals=[{},{},{}];ed.objs=[null,null,null];
    for(var i=0;i<3;i++){
      var fo=getFo(i);
      if(fo&&fo.par)for(var j=0;j<fo.par.length;j++)ed.vals[i][fo.par[j].k]=fo.par[j].v;
    }
    var el=$('fxEd');if(!el)return;
    buildShell();
    for(var t=0;t<3;t++)reparse(t);
    el.classList.add('show');
    refreshAll(true);
    try{var inp=$('feIn');if(inp){inp.focus();inp.select()}}catch(e){}
  }
  function closeEditor(applied){
    if(!ed.open)return;
    var mode=ed.mode,cb=ed.after;
    ed.open=false;ed.after=null;
    var el=$('fxEd');if(el)el.classList.remove('show');
    if(mode==='play'){
      if(typeof st!=='undefined'&&st==='fxedit'){st='play';if(typeof tuiV==='function')tuiV()}
      try{firing=false}catch(e){}
      if(typeof updHud==='function')updHud();
      if(typeof draw==='function')draw();
      if(applied&&typeof flash==='function')flash('函数已更新');
    }else if(mode==='pause'){
      if(typeof st!=='undefined')st='pause';
      if(typeof updHud==='function')updHud();
      if(applied&&typeof flash==='function')flash('函数已更新');
    }else if(mode==='menu'){
      if(typeof st!=='undefined')st='menu';
      if(typeof menu==='function')menu();
    }else if(mode==='pick'){
      if(typeof st!=='undefined')st='pick';
      if(applied&&typeof updHud==='function')updHud();
      if(cb)cb();
    }
  }
  function skipPick(){
    ed.open=false;var cb=ed.after;ed.after=null;
    var el=$('fxEd');if(el)el.classList.remove('show');
    if(cb)cb();
  }
  function reqExtraTokens(){
    // 相对打开编辑器时的原函数，新增的非基础件计数（用于层间装配消耗）
    var base={}; (BS||[]).forEach(function(k){base[k]=1});
    var origCount={},newCount={};
    function add(map,str){
      var ts=tkS(str||'');
      for(var i=0;i<ts.length;i++){
        var z=ts[i];
        if(z==='x'||base[z])continue;
        map[z]=(map[z]||0)+1;
      }
    }
    for(var i=0;i<3;i++)add(origCount,ed.orig[i]);
    for(var j=0;j<3;j++){
      var s=ed.exprs[j]||'';
      if(j===0&&!s.trim())s='x^2+1';
      add(newCount,s);
    }
    var extra={};
    for(var k in newCount){
      var n=newCount[k]-(origCount[k]||0);
      if(n>0)extra[k]=n;
    }
    return extra;
  }
  function applyAndClose(){
    if(!ed.open)return;
    var inp=$('feIn');if(inp)ed.exprs[ed.tab]=inp.value;
    var results=[null,null,null];
    for(var i=0;i<3;i++){
      var str=ed.exprs[i]||'';
      if(!str.trim()){
        if(i===0)str='x^2+1';
        else{results[i]={empty:true,valid:true,o:{s:'',f:null,par:[],err:'',cm:0}};continue}
      }
      var tmp={s:str,f:null,par:[],err:'',cm:0};
      parseFx(str,tmp);
      if(!tmp.f){
        ed.tab=i;reparse(i);refreshAll(true);
        setMsg('✕ '+(tmp.err||'表达式语法错误'),false);
        var inp2=$('feIn');if(inp2){try{inp2.focus();inp2.select()}catch(e){}}
        return;
      }
      for(var j=0;j<tmp.par.length;j++){
        var p=tmp.par[j];
        if(ed.vals[i]&&typeof ed.vals[i][p.k]==='number')p.v=ed.vals[i][p.k];
      }
      results[i]={empty:false,valid:true,o:tmp};
    }
    if(ed.mode==='pick'){
      var extra=reqExtraTokens(),missing=[];
      for(var tk in extra){
        var need=extra[tk],have=0;
        for(var h=0;h<hand.length;h++)if(hand[h]===tk)have++;
        if(have<need)missing.push((tk==='pi'?'π':tk)+' ×'+(need-have));
      }
      if(missing.length){
        setMsg('缺少零件：'+missing.join('、')+' · 可跳过本次装配或使用已有零件',false);
        return;
      }
      for(var tk2 in extra){
        for(var n2=0;n2<extra[tk2];n2++){
          var hi=hand.indexOf(tk2);
          if(hi>=0)hand.splice(hi,1);
        }
      }
    }
    var keys=['axs_cf','axs_cf2','axs_cf3'];
    for(var a=0;a<3;a++){
      var fo=getFo(a),r=results[a];
      if(r.empty){
        fo.s='';fo.f=null;fo.par=[];fo.err='';fo.cm=0;
        try{localStorage.setItem(keys[a],'')}catch(e){}
        continue;
      }
      parseFx(r.o.s,fo);
      for(var q=0;q<fo.par.length;q++){
        var pp=fo.par[q];
        if(ed.vals[a]&&typeof ed.vals[a][pp.k]==='number')pp.v=ed.vals[a][pp.k];
      }
      try{localStorage.setItem(keys[a],fo.s)}catch(e){}
    }
    try{if(typeof updTpl==='function')updTpl();if(typeof mkPar==='function')mkPar()}catch(e){}
    try{if(typeof pIdx==='number'&&typeof parTotal==='function'&&pIdx>=parTotal())pIdx=0;affCrossCache=null;affCrossKey=''}catch(e){}
    closeEditor(true);
  }

  function bind(){
    var top=document.getElementById('fxEditBtn');
    if(top&&!top.__fxBound){
      top.__fxBound=1;
      top.addEventListener('click',function(){
        if(typeof st==='undefined')return;
        if(st==='play'||st==='menu'||st==='pause'){
          var tab=typeof curFx==='number'?curFx:0;
          AXS_FX.openEditor(st,null,tab);
        }
      });
    }
    var el=document.getElementById('fxEd');
    if(el){
      el.addEventListener('click',function(e){
        if(e.target===el&&ed.mode!=='pick')closeEditor(false);
      });
      el.addEventListener('keydown',function(e){e.stopPropagation()});
    }
    document.addEventListener('keydown',function(e){
      if(!ed.open)return;
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        if(ed.mode==='pick')skipPick();else closeEditor(false);
      }else if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){
        e.preventDefault();applyAndClose();
      }
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();

  return {
    drawGraph:drawGraph,
    drawHud:drawHud,
    openEditor:openEditor,
    closeEditor:closeEditor,
    isOpen:function(){return ed.open},
    pickPars:pickPars,
    countCross:countCross
  };
})();
function axsOpenFxEditor(mode){
  if(typeof st==='undefined')return;
  var m=mode||st;
  if(m!=='play'&&m!=='menu'&&m!=='pause')return;
  if(m==='play'){try{firing=false;for(var k in kd)kd[k]=0}catch(e){}}
  AXS_FX.openEditor(m,null,typeof curFx==='number'?curFx:0);
}