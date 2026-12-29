/* 轴数回战 · 核心引擎（由原单文件页面拆出，依赖 data.js 与 ui.js） */
var cv=$('cv'),ctx=cv.getContext('2d'),W=0,H=0,D=14,D2=9;
var c=70,cm=100,f=0,fm=100,hp=100,hpm=100,wv=1,fn=0,kl=0,tm=0,dm=1,cMul=1,fGain=0.3,skUp=0,kl2=0,exp=0,permD=1,permSk=0,bm=null,mv=1,hpReg=0,critB=0,expGain=1,lastLvl=1;
var gm=1,gs=1,gt=0,fxPow=1,parLmt=0,cycBo=0,segUn=0,pages=0,pg=[],eb=[],skSlot=[-1,-1,-1],wvSpawn=0,sp1=0,pe1=0,rt1=0,spdB=0,rf1=0,cyc2=0,ov1=0,sl1=0,lng=0,iron=0,cnt=0,cntT=0,skcd=0,skc2=0,skcT=0,sksp=0,fam=0,domBo=0,pup=0,petB=0,cqB=0,blkB=0,axB=0,pg2=0,ptM=0,exp2=0,wlR=0,wlC=0,kl3=0,cBk=0,cBkT=0,fBm=0,st2=0,per2=0,per2F=0,cn2=0;
var es=[],ws=[],es2=[],es3=[],pt=[],tb=[],pets=[],obj=[],st='menu',sel=4,pr={},ovT=null,domT=0,dom2T=0,domW=0,relT=0,hitT=0,fireCd=0,firing=false,rng=9.4,rto=1,dbl=0,hsT=0,shk=0,slowT=0,mute=0,eid=1,mimic=0,blackT=0,suT=0,huT=0,slT=0,slk=null,skX=0,skY=0,rev=0;
var dashT=0,dashCd=0,inv=0,dashA=0,dashBuf=0,wvCd=0,TH=0,lmx=-1,lmy=-1,pIdx=0,atkCd=0,skSel=-1,skCd=[0,0,0],skT=0,fGainT=0,att=-1,combo=0,comboT=0,atkT=0,spT=0,mimicT=0,comboMax=0,cFl=0,domC=0,infT=0,amU=0,izT=0,surgT=0,shadowDomT=0,autoC=0;var blk=[],axis=[],curse=0,curseQ=[],axisCd=0;var rock=null,stT=0;function mA(){if(lmx<0)return TH*Math.PI/180;return Math.atan2(sy(py)-lmy,lmx-sx(px))}
var domCol=['#4D9FFF','#FF6B35','#22D3EE','#FF4D4D','#E74C3C','#FF4D4D','#E8F0FF','#EC4899','#A78BFA','#FFA94D','#8E6BF0','#2ECC71','#E67E22','#7F8C8D','#1ABC9C','#F1C40F','#8E44AD','#16A085','#E74C3C','#D35400','#3498DB','#27AE60'];
var isT=('ontouchstart'in window)||(navigator.maxTouchPoints||0)>0;
var DIF=0,pts=[0,0,0],ms=1,mh=1,mn=1,selC=0;
var px=0,py=0,th=0,kd={},AC=null;
var CRC=['#C44DFF','#FF6B35','#22D3EE','#FF4D4D','#E040FB','#FF4D4D','#E8F0FF','#EC4899','#A78BFA','#FFD84D','#8E6BF0','#2ECC71','#E67E22','#7F8C8D','#1ABC9C','#F1C40F','#8E44AD','#16A085','#E74C3C','#3498DB','#D35400','#27AE60'];
try{var _csel=parseInt(localStorage.getItem('axs_char')||'0',10);if(_csel>=0&&_csel<CH.length)selC=_csel}catch(e){}
var DOMAIN_NAMES=['无量空处','伏魔御厨子','嵌合暗翳','天与咒缚 · 解放','赤鳞跃动 · 血雨','共鸣 · 大咒术','禁言领域','真赝相爱','自闭圆顿裹','黑闪百连','加班地狱','极之番 · 漩涡','兄弟之领域','黑鸟之海','时胞月宫殿','新阴流奥义','傀儡炮阵','大净化','血之海','坐杀博徒','诛伏赐死','幻兽琥珀 · 大放电'];
var CH_FILTER='全部';
function escH(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pickChar(i){var _cl=document.getElementById('charList');if(_cl)window._axsCharScroll=_cl.scrollTop;selC=((i%CH.length)+CH.length)%CH.length;try{localStorage.setItem('axs_char',String(selC))}catch(e){}mkPar();render();menu()}
function charStars(n){n=Math.max(1,Math.min(3,n||1));return '★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n)}


























function $(x){return document.getElementById(x)}
/* 战斗场地固定为以原点为中心的封闭矩形，镜头固定不再随玩家无限滚动 */
var ARX=20,ARY=12,wallHitT=0,wallSide=0;
var loot=[],lootSeq=0,lastExpToast=null,lastExpN=0,lastExpTimer=null;
/* 平衡改动：等级阈值、精英词条、强化刷新、清波奖励状态 */
var LV_MAX=20,LV_T=[0],expOver=0,dmgPoolN=0,rerolls=2,pickMode='tal',wcWv=0;
(function(){for(var li=1;li<LV_MAX;li++){var nd=8+2*(li-1);LV_T.push(LV_T[li-1]+nd)}})();
var ELITE_AF=[{id:'fast',n:'迅捷',c:'#7DF9FF'},{id:'hard',n:'铁壁',c:'#FFD84D'},{id:'split',n:'分裂',c:'#FF9F43'},{id:'burn',n:'咒燃',c:'#FF6B6B'},{id:'magnet',n:'磁暴',c:'#B388FF'}];
function sx(x){return W/2+x*sc}
function sy(y){return H/2-y*sc}
var sc=1;
function init(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W;cv.height=H;sc=Math.min(W/(ARX*2+4),H/(ARY*2+4))}
window.addEventListener('resize',function(){init();draw()});
init();

/* ================= 房间式肉鸽：无节点树小地图，玩家实际走到门洞切换房间 ================= */
var DOOR_HALF=2.2;
var ROOM_NAMES={start:'起始房',battle:'战斗房',elite:'精英房',workshop:'工坊房',rest:'休整房',event:'事件房',shop:'商店房',boss:'Boss 房',hidden:'隐藏房'};
var ROOM_DESC={start:'安全区 · 选择一扇门开始探索',battle:'肃清咒灵 · 解锁全部门洞',elite:'精英镇守 · 必掉零件与残页',workshop:'函数工坊 · 调整函数与术式',rest:'休整 · 回复或强化',event:'未知事件 · 做出选择',shop:'黑市 · 用宿傩手指交换强化',boss:'层主区域 · 击败后开启下一层裂隙',hidden:'隐藏宝藏 · 领取残秽馈赠'};
var ROOM_SIZE={normal:{x:20,y:12},small:{x:16,y:9},boss:{x:24,y:14}};
var ROOM_TINT={start:'rgba(77,159,255,.055)',battle:'rgba(155,89,245,.05)',elite:'rgba(255,159,67,.06)',workshop:'rgba(34,211,238,.06)',rest:'rgba(52,211,153,.06)',event:'rgba(236,72,153,.055)',shop:'rgba(255,216,77,.055)',boss:'rgba(230,69,69,.07)',hidden:'rgba(255,176,46,.07)'};
var RM_AFFIXES=[
 {id:'calm',name:'平稳回廊',desc:'本层无额外异变',hp:1,spd:1,cnt:1,reward:1},
 {id:'swift',name:'疾风回廊',desc:'敌人移速 +14%',hp:1,spd:1.14,cnt:1,reward:1},
 {id:'vital',name:'厚土回响',desc:'敌人生命 +18%',hp:1.18,spd:1,cnt:1,reward:1},
 {id:'swarm',name:'拥挤回廊',desc:'每波敌人 +15%',hp:1,spd:1,cnt:1.15,reward:1},
 {id:'greed',name:'贪欲回响',desc:'清房咒力 +35%，敌人生命 +10%',hp:1.10,spd:1,cnt:1,reward:1.35}
];
function rmPickAffix(layer){if(layer<=1)return RM_AFFIXES[0];return RM_AFFIXES[1+Math.floor(Math.random()*(RM_AFFIXES.length-1))]}
function rmAffixTag(){var a=RM.affix;return a&&a.id!=='calm'?' · '+a.name:''}
var RM={active:false,layer:1,affix:null,rooms:{},curKey:'0,0',startKey:'0,0',transT:0,fade:0,portal:null,portalDelay:0,battleCleared:0,pendingPick:0,visited:0,seq:0,fight:false,wave:0,waveTotal:0,waveCd:0,waveSpawned:0,waitingClear:false,hazT:0};
function rmKey(gx,gy){return gx+','+gy}
function rmRoomAt(gx,gy){return RM.rooms[rmKey(gx,gy)]||null}
function rmCurRoom(){return RM.curKey?RM.rooms[RM.curKey]:null}
function rmDelta(dir){return dir==='left'?[-1,0]:dir==='right'?[1,0]:dir==='down'?[0,-1]:[0,1]}
function rmNeighbor(room,dir){if(!room)return null;var d=rmDelta(dir);return rmRoomAt(room.gx+d[0],room.gy+d[1])}
function rmPreset(type){return type==='boss'?ROOM_SIZE.boss:(type==='workshop'||type==='rest'||type==='event'||type==='shop'||type==='hidden')?ROOM_SIZE.small:ROOM_SIZE.normal}
function rmDeg(rooms,r){var n=0,all=['left','right','up','down'];for(var i=0;i<4;i++){var d=rmDelta(all[i]);if(rooms[rmKey(r.gx+d[0],r.gy+d[1])])n++}return n}
function rmNbrCountAt(rooms,x,y){var n=0,off=[[-1,0],[1,0],[0,-1],[0,1]];for(var i=0;i<4;i++)if(rooms[rmKey(x+off[i][0],y+off[i][1])])n++;return n}
function rmDiagBlocked(rooms,x,y){var off=[[-1,-1],[-1,1],[1,-1],[1,1]];for(var i=0;i<4;i++)if(rooms[rmKey(x+off[i][0],y+off[i][1])])return true;return false}
function rmNeighborIn(rooms,room,dir){var d=rmDelta(dir);return rooms[rmKey(room.gx+d[0],room.gy+d[1])]||null}
function rmAddHazard(room){
 var psz=rmPreset(room.type),x=0,y=0,ok=false;
 for(var t=0;t<24;t++){
  x=(Math.random()*2-1)*(psz.x*0.56);y=(Math.random()*2-1)*(psz.y*0.5);
  ok=true;
  for(var i=0;i<room.haz.length;i++){var h=room.haz[i];if(Math.sqrt((h.x-x)*(h.x-x)+(h.y-y)*(h.y-y))<3.4){ok=false;break}}
  if(ok)break;
 }
 if(!ok)return;
 var kinds=['burn','slow','spike'],kind=kinds[Math.floor(Math.random()*kinds.length)];
 room.haz.push({kind:kind,x:x,y:y,r:kind==='slow'?1.9:kind==='spike'?1.35:1.5,ph:Math.random()*2.4,hit:false});
}
function rmGenFloor(layer){
 RM.layer=layer;RM.affix=rmPickAffix(layer);RM.rooms={};RM.curKey='';RM.startKey='0,0';RM.portal=null;RM.portalDelay=0;RM.pendingPick=0;
 var rooms={},list=[];
 function addRoom(gx,gy,type){var r={gx:gx,gy:gy,key:rmKey(gx,gy),type:type||'battle',state:'new',done:false,visited:false,haz:[],crackSide:null};rooms[r.key]=r;list.push(r);return r}
 var start=addRoom(0,0,'start');
 start.state='cleared';start.done=true;
 var target=Math.min(12,9+Math.floor((layer-1)/2));
 var tries=0,dirs=['left','right','up','down'];
 while(list.length<target&&tries<900){
  tries++;
  var base=list[Math.floor(Math.random()*list.length)];
  if(rmDeg(rooms,base)>=4)continue;
  var cand=[];
  for(var di=0;di<4;di++){
   var d=dirs[di],v=rmDelta(d),nx=base.gx+v[0],ny=base.gy+v[1];
   if(nx<-3||nx>3||ny<0||ny>5)continue;
   if(ny===0&&d==='down')continue;
   if(rooms[rmKey(nx,ny)])continue;
   var w=d==='up'?4:(d==='left'||d==='right'?2.2:0.5);
   if(base===start&&d==='up')w=7;
   for(var k=0;k<Math.max(1,Math.round(w));k++)cand.push([nx,ny]);
  }
  if(!cand.length)continue;
  var pickC=cand[Math.floor(Math.random()*cand.length)];
  if(Math.random()<0.6){
   var best=cand[0];
   for(var ci=1;ci<cand.length;ci++){
    if(cand[ci][1]>best[1]||(cand[ci][1]===best[1]&&Math.random()<0.5))best=cand[ci];
   }
   pickC=best;
  }
  addRoom(pickC[0],pickC[1],'battle');
 }
 function bfs(){
  var q=[start],seen={},parent={},depth={};seen[start.key]=1;depth[start.key]=0;
  while(q.length){
   var cur=q.shift();
   for(var i=0;i<4;i++){
    var d=dirs[i],v=rmDelta(d),nb=rooms[rmKey(cur.gx+v[0],cur.gy+v[1])];
    if(nb&&!seen[nb.key]){seen[nb.key]=1;parent[nb.key]=cur.key;depth[nb.key]=depth[cur.key]+1;q.push(nb)}
   }
  }
  return{seen:seen,parent:parent,depth:depth};
 }
 var bi=bfs();
 var boss=start;
 for(var li=0;li<list.length;li++){
  var lr=list[li];if(lr===start)continue;
  if(boss===start||(bi.depth[lr.key]||0)>(bi.depth[boss.key]||0)||((bi.depth[lr.key]||0)===(bi.depth[boss.key]||0)&&lr.gy>boss.gy))boss=lr;
 }
 function buildPath(){
  var p=[],k=boss.key,guard=0;
  while(k&&guard++<60){p.unshift(rooms[k]);if(k===start.key)break;k=bi.parent[k]}
  return p;
 }
 var path=buildPath(),extTries=0;
 while(path.length<3&&extTries++<24){
  var opts=[];
  for(var di2=0;di2<4;di2++){
   var d2=dirs[di2],v2=rmDelta(d2),nx2=boss.gx+v2[0],ny2=boss.gy+v2[1];
   if(nx2<-3||nx2>3||ny2<0||ny2>5)continue;
   if(rooms[rmKey(nx2,ny2)])continue;
   opts.push([nx2,ny2]);
  }
  if(!opts.length)break;
  opts.sort(function(a,b){return b[1]-a[1]});
  addRoom(opts[0][0],opts[0][1],'battle');
  bi=bfs();
  for(var lj=0;lj<list.length;lj++){
   var l2=list[lj];if(l2===start)continue;
   if((bi.depth[l2.key]||0)>(bi.depth[boss.key]||0)||(l2.key!==boss.key&&(bi.depth[l2.key]||0)===(bi.depth[boss.key]||0)))boss=l2;
  }
  path=buildPath();
 }
 if(path.length>=2)boss=path[path.length-1];
 for(var ri=0;ri<list.length;ri++){list[ri].type='battle';list[ri].state='new';list[ri].done=false}
 start.type='start';start.state='cleared';start.done=true;
 boss.type='boss';
 var restNode=path.length>=2?path[path.length-2]:null;
 if(restNode&&restNode!==start&&restNode!==boss)restNode.type='rest';
 var pathSet={};for(var pi=0;pi<path.length;pi++)pathSet[path[pi].key]=1;
 var flex=list.filter(function(r){return r!==start&&r!==boss&&r!==restNode});
 flex.sort(function(a,b){
  var al=(rmDeg(rooms,a)<=1&&!pathSet[a.key])?0:1,bl=(rmDeg(rooms,b)<=1&&!pathSet[b.key])?0:1;
  if(al!==bl)return al-bl;
  return (bi.depth[b.key]||0)-(bi.depth[a.key]||0);
 });
 var specials=['elite','workshop','shop','event'];
 if(flex.length>=7)specials.push('hidden');
 var needBattle=Math.min(2,Math.max(0,flex.length-specials.length));
 var order=specials.slice(0,Math.max(0,flex.length-needBattle));
 while(order.length<flex.length)order.push('battle');
 for(var fi=0;fi<flex.length;fi++)flex[fi].type=order[fi]||'battle';
 if(!list.some(function(r){return r.type==='elite'})){
  for(var ei=0;ei<flex.length;ei++){if(flex[ei].type==='battle'){flex[ei].type='elite';break}}
 }
 for(var hi=0;hi<list.length;hi++){
  var rr=list[hi];
  if(rr.type==='battle'){if(Math.random()<0.5)rmAddHazard(rr)}
  else if(rr.type==='elite'){rmAddHazard(rr)}
  if(rr.type==='battle'||rr.type==='elite'||rr.type==='boss'){
   var doors=[];for(var dj=0;dj<4;dj++)if(rmNeighborIn(rooms,rr,dirs[dj]))doors.push(dirs[dj]);
   if(doors.length<2){
    var avail=[];for(var dj2=0;dj2<4;dj2++)if(doors.indexOf(dirs[dj2])<0)avail.push(dirs[dj2]);
    if(avail.length)rr.crackSide=avail[Math.floor(Math.random()*avail.length)];
   }
  }
 }
 RM.rooms=rooms;RM.startKey=start.key;RM.visited=0;
 return start;
}
function rmResetRuntime(room){
 RM.fight=false;RM.wave=0;RM.waveTotal=0;RM.waveCd=0;RM.waveSpawned=0;RM.waitingClear=false;RM.hazT=0;
 if(room&&room.haz){for(var i=0;i<room.haz.length;i++)room.haz[i].hit=false}
}
function rmShowRoomCards(title,cards,footHtml){
 st='roomui';tuiV();
 var ov=$('ov');if(!ov)return;
 var hd=$('ovhead');hd.className='';hd.innerHTML='<h2>'+escH(title)+'</h2>';
 var box=$('picks');box.style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:680px';box.innerHTML='';
 for(var i=0;i<cards.length;i++){
  (function(cd){
   var d=document.createElement('div');d.className='pick';d.setAttribute('data-r',cd.r||2);
   if(cd.disabled)d.style.cssText='opacity:.4;cursor:not-allowed;filter:grayscale(.6)';
   d.innerHTML='<h3>'+escH(cd.t)+'</h3><p>'+escH(cd.d)+'</p>';
   if(!cd.disabled)d.onclick=function(){if(cd.fn)cd.fn()};
   box.appendChild(d);
  })(cards[i]);
 }
 $('ovfoot').innerHTML=footHtml||'<div style="margin-top:10px;font-size:11px;color:#B9C6DA">选择后门洞解锁 · 走到发光门洞进入相邻房间</div>';
 var rst=$('rst');if(rst)rst.style.display='none';
 ov.classList.add('show');
}
function rmCloseOverlay(){var ov=$('ov');if(ov)ov.classList.remove('show')}
function rmFinishSpecial(room){
 room=room||rmCurRoom();if(!room)return;
 room.done=true;room.state='cleared';
 if(st==='roomui'){st='play';tuiV();rmCloseOverlay()}
 updHud();flash(ROOM_NAMES[room.type]+' 已完成 · 门已解锁');tone(760,0.09,'sine',0.06,1140);
}
function rmPage(n){
 n=n||1;pages+=n;var pu=Math.min(5,Math.floor(pages/5)),pp0=pg.length;while(pg.length<pu)pg.push(pg.length);svPg();var ul=pg.length-pp0;
 flash('函数残页 +'+n+(ul?' · 模板解锁×'+ul:''));tone(760,0.1,'triangle',0.07,1140);updHud();
}
function rmPart(n){
 n=n||1;for(var i=0;i<n;i++){var pn=rollPart();if(pn!==undefined)spawnDrop('part',px+(Math.random()-.5)*1.4,py+(Math.random()-.5)*1.4,pn)}
 flash('获得零件 ×'+n);tone(660,0.08,'triangle',0.07,990);updHud();
}
function rmOpenShop(room,bought){
 bought=bought||{};
 var list=[
  {id:'heal',t:'反转术式',cost:2,d:'回复 50% 最大防壁。',r:1,fn:function(){hp=Math.min(hpm,hp+hpm*0.5)}},
  {id:'power',t:'术式研磨',cost:3,d:'术式威力永久 +10%。',r:2,fn:function(){skUp+=0.1}},
  {id:'page',t:'函数残页×2',cost:2,d:'获得 2 张函数残页，可解锁残页模板。',r:2,fn:function(){rmPage(2)}},
  {id:'maxhp',t:'防壁扩容',cost:2,d:'最大防壁 +15 并回复 15 点。',r:2,fn:function(){hpm+=15;hp=Math.min(hpm,hp+15)}}
 ];
 var cards=[];
 for(var i=0;i<list.length;i++){
  (function(it){
   var used=!!bought[it.id],can=!used&&fn>=it.cost;
   cards.push({t:it.t+(used?' · 已兑换':''),d:it.d+'（'+it.cost+' 根宿傩手指）'+(used?'':fn<it.cost?' · 手指不足':''),r:it.r,disabled:!can,fn:function(){
     fn-=it.cost;it.fn();bought[it.id]=1;updHud();tone(820,0.1,'triangle',0.07,1240);rmOpenShop(room,bought);
   }});
  })(list[i]);
 }
 rmShowRoomCards('商店房 · 黑市残秽（宿傩手指 ×'+Math.min(20,fn)+'）',cards,'<div style="margin-top:10px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap"><span style="font-size:11px;color:#B9C6DA">兑换后离开 · 当前手指 '+Math.min(20,fn)+'</span><button class="cbtn" id="shopLeave" type="button">离开商店 →</button></div>');
 var lb=$('shopLeave');if(lb)lb.onclick=function(){rmFinishSpecial(room)};
}
function rmOpenEvent(room){
 var idx=Math.abs(room.gx*3+room.gy*5+RM.layer*7)%4;
 if(idx===0){
  rmShowRoomCards('事件房 · 残秽侵蚀',[
   {t:'以血换页',d:'最大防壁 -10%（不低于 30），获得函数残页 ×2。',r:2,fn:function(){hpm=Math.max(30,Math.round(hpm*0.9));hp=Math.min(hp,hpm);rmPage(2);rmFinishSpecial(room)}},
   {t:'稳住阵脚',d:'回复 25% 最大防壁后离开。',r:1,fn:function(){hp=Math.min(hpm,hp+hpm*0.25);rmFinishSpecial(room)}}
  ]);
 }else if(idx===1){
  rmShowRoomCards('事件房 · 十划残谱',[
   {t:'拆解残谱',d:'获得随机零件 ×2。',r:2,fn:function(){rmPart(2);rmFinishSpecial(room)}},
   {t:'凝聚咒核',d:'最大咒力 +10 并立刻回满。',r:2,fn:function(){cm+=10;c=cm;updHud();rmFinishSpecial(room)}}
  ]);
 }else if(idx===2){
  rmShowRoomCards('事件房 · 低语交易',[
   {t:'接受低语',d:'最大防壁 -15%，伤害永久 +12%。',r:3,fn:function(){hpm=Math.max(25,Math.round(hpm*0.85));hp=Math.min(hp,hpm);permD*=1.12;updHud();flash('低语入脑 · 伤害永久 +12%');rmFinishSpecial(room)}},
   {t:'拒绝交易',d:'回复 15% 防壁，咒力 +10。',r:1,fn:function(){hp=Math.min(hpm,hp+hpm*0.15);c=Math.min(cm,c+10);updHud();rmFinishSpecial(room)}}
  ]);
 }else{
  rmShowRoomCards('事件房 · 咒灵宝库',[
   {t:'取走残页',d:'获得函数残页 ×2。',r:2,fn:function(){rmPage(2);rmFinishSpecial(room)}},
   {t:'取走零件',d:'获得随机零件 ×2 并回复 15 点防壁。',r:2,fn:function(){rmPart(2);hp=Math.min(hpm,hp+15);updHud();rmFinishSpecial(room)}}
  ]);
 }
}
function rmOpenSpecial(room){
 var t=room.type;
 if(t==='workshop'){
  if(window.AXS_FX&&AXS_FX.openEditor){
   st='pick';tuiV();rmCloseOverlay();
   AXS_FX.openEditor('pick',function(){st='play';tuiV();updHud();rmFinishSpecial(room);rmPart(1)},curFx);
  }else{
   rmShowRoomCards('工坊房 · 函数工坊',[
    {t:'完成改造',d:'打开函数编辑器调整弹丸/近战/术式；离开后获得零件 ×1，门洞解锁。',r:2,fn:function(){rmFinishSpecial(room);rmPart(1)}}
   ]);
  }
  return;
 }
 if(t==='rest'){
  rmShowRoomCards('休整房 · 调整呼吸',[
   {t:'反转术式',d:'回复 45% 最大防壁。',r:1,fn:function(){hp=Math.min(hpm,hp+hpm*0.45);updHud();rmFinishSpecial(room)}},
   {t:'咒力淬炼',d:'最大咒力 +12 并立刻回满。',r:2,fn:function(){cm+=12;c=cm;updHud();rmFinishSpecial(room)}},
   {t:'术式研磨',d:'术式威力永久 +10%。',r:2,fn:function(){skUp+=0.1;updHud();rmFinishSpecial(room)}}
  ]);
  return;
 }
 if(t==='shop'){rmOpenShop(room,{});return}
 if(t==='hidden'){
  rmShowRoomCards('隐藏房 · 咒术高专残秽',[
   {t:'术式残页',d:'术式威力永久 +10%，并获得宿傩手指 ×1。',r:3,fn:function(){permSk+=0.1;fn=Math.min(20,fn+1);rmFinishSpecial(room);flash('术式残页 · 术式威力 +10%')}},
   {t:'函数残页匣',d:'获得函数残页 ×4（累计解锁残页模板）。',r:2,fn:function(){rmPage(4);rmFinishSpecial(room)}},
   {t:'零件匣',d:'获得随机零件 ×4 并回复 25% 防壁。',r:2,fn:function(){rmPart(4);hp=Math.min(hpm,hp+hpm*0.25);updHud();rmFinishSpecial(room)}}
  ]);
  return;
 }
 if(t==='event'){rmOpenEvent(room);return}
 rmFinishSpecial(room);
}
function rmEnterRoom(room,fromDir,newFloor){
 if(!room)return;
 RM.curKey=room.key;RM.seq++;
 var psz=rmPreset(room.type);ARX=psz.x;ARY=psz.y;
 es.length=0;es2.length=0;es3.length=0;eb.length=0;ws.length=0;pets.length=0;obj.length=0;blk.length=0;axis.length=0;loot.length=0;rock=null;bm=null;tb.length=0;pt.length=0;
 px=0;py=0;
 if(fromDir==='right'){px=-ARX+2.2;py=0}
 else if(fromDir==='left'){px=ARX-2.2;py=0}
 else if(fromDir==='up'){px=0;py=-ARY+2.2}
 else if(fromDir==='down'){px=0;py=ARY-2.2}
 inv=Math.max(inv,0.7);wallHitT=0;
 init();
 RM.transT=0.32;RM.fade=1;RM.portal=null;RM.portalDelay=0;RM.pendingPick=0;
 wv=RM.layer;
 rmResetRuntime(room);
 if(!room.visited){room.visited=true;RM.visited++}
 if(room.state==='cleared'||room.done){
  room.state='cleared';room.done=true;
 }else if(room.type==='battle'||room.type==='elite'||room.type==='boss'){
  room.state='fighting';
  RM.fight=true;RM.wave=0;RM.waveTotal=room.type==='battle'?(RM.layer>=4?3:2):1;RM.waveCd=0.65;RM.waitingClear=false;
 }else{
  RM.fight=false;
  rmOpenSpecial(room);
 }
 updHud();
 flash('第 '+RM.layer+' 层 · '+ROOM_NAMES[room.type]+' · '+ROOM_DESC[room.type]);
}
var RM_BASE_HP={w:20,b:26,o:18,s:24,x:12,g:34,r:16,d:16,q:30,v:22,m:34,y:20,z:22,h:52,n:20,u:26,i:24,c:46,j:28};
function rmPickType(){
 var r=Math.random(),w=wv;
 if(w>=10&&r<0.06)return'j';if(w>=9&&r<0.11)return'c';if(w>=8&&r<0.16)return'i';if(w>=8&&r<0.21)return'u';
 if(w>=7&&r<0.27)return'n';if(w>=7&&r<0.33)return'h';if(w>=6&&r<0.39)return'z';if(w>=7&&r<0.46)return'y';
 if(w>=6&&r<0.53)return'm';if(w>=5&&r<0.60)return'v';if(w>=4&&r<0.67)return'q';if(w>=3&&r<0.74)return'd';
 if(w>=6&&r<0.80)return'r';if(w>=5&&r<0.87)return'g';if(w>=4&&r<0.92)return'x';if(w>=3&&r<0.96)return's';
 if(w>=3&&r<0.98)return'o';if(w>=2&&r<0.99)return'b';return'w';
}
function rmWaveCount(){var af=RM.affix&&RM.affix.cnt?RM.affix.cnt:1;return Math.min(12,Math.max(1,Math.round((2.4+1.1*Math.pow(wv,0.8))*mn*af)))}
function rmEdgePoint(){
 var room=rmCurRoom(),all=['up','down','left','right'],dirs=[];
 if(room){
  for(var i=0;i<4;i++)if(rmNeighbor(room,all[i]))dirs.push(all[i]);
  if(room.crackSide&&dirs.indexOf(room.crackSide)<0)dirs.push(room.crackSide);
 }
 if(!dirs.length)dirs=all;
 var d=dirs[Math.floor(Math.random()*dirs.length)],off=(Math.random()*2-1)*(DOOR_HALF-0.55);
 if(d==='up')return{x:off,y:ARY+0.9};
 if(d==='down')return{x:off,y:-ARY-0.9};
 if(d==='left')return{x:-ARX-0.9,y:off};
 return{x:ARX+0.9,y:off};
}
function rmSpawnWave(room){
 RM.wave++;
 var wvI=RM.wave;
 if(room.type==='boss'){
  var bt=RM.layer%20===0?'k':RM.layer%15===0?'f':RM.layer%10===0?'l':'t';
  spawnBoss(bt);RM.waveSpawned=1;
  if(RM.layer>=3){for(var bi=0;bi<2;bi++)spawnEdge('w',RM_BASE_HP.w*hpScale(wv)*mh)}
  flash('层主现身 · '+({t:'特级咒灵',l:'领域展开者',f:'宿傩手指分身',k:'两面宿傩'}[bt]||'层主')+' · 击败后开启下一层裂隙');
  return;
 }
 if(room.type==='elite'){
  var en=Math.max(1,Math.round((2+0.5*RM.layer)*mn));
  var ep=rmEdgePoint();
  var etPool=['g','s','b','q','h','z','m','v','c','j'];
  var et=etPool[Math.min(etPool.length-1,Math.floor(RM.layer/2)+Math.floor(Math.random()*2))];
  var eEl=mkE(et,ep.x,ep.y,(RM_BASE_HP[et]||26)*hpScale(wv)*mh*2.2);
  applyElite(eEl);eEl.p=Math.atan2(py-eEl.y,px-eEl.x);boom(eEl.x,eEl.y,'#FF4D4D',8);ring(eEl.x,eEl.y,'#FF4D4D',0.7,7,0.4);
  for(var ei=0;ei<en-1;ei++){var mk=rmPickType();spawnEdge(mk,RM_BASE_HP[mk]*hpScale(wv)*mh)}
  RM.waveSpawned=en;
  flash('精英房 · 击败精英解锁房门');
  return;
 }
 var tn=rmWaveCount(),cnt=0;
 for(var i=0;i<tn;i++){var mk2=rmPickType();spawnEdge(mk2,RM_BASE_HP[mk2]*hpScale(wv)*mh);cnt++}
 if(RM.layer>=3&&wvI===RM.waveTotal&&Math.random()<0.45){
  var ep2=rmEdgePoint();
  var eE=mkE('g',ep2.x,ep2.y,RM_BASE_HP.g*hpScale(wv)*mh*2.0);applyElite(eE);eE.p=Math.atan2(py-eE.y,px-eE.x);cnt++;
 }
 RM.waveSpawned=cnt;
 flash('战斗房 · 第 '+wvI+'/'+RM.waveTotal+' 波');
}
function rmClearRoom(room){
 RM.fight=false;RM.waitingClear=false;RM.waveCd=0;
 room.state='cleared';room.done=true;
 var rmRew=RM.affix&&RM.affix.reward?RM.affix.reward:1,rwC=Math.round(15*rmRew);
 c=Math.min(cm,c+rwC);f=Math.min(fm,f+8);
 for(var gi=0;gi<3;gi++){var ga=Math.random()*6.28,gr=0.8+Math.random()*1.6;var gx=Math.max(-ARX+0.6,Math.min(ARX-0.6,px+Math.cos(ga)*gr)),gy=Math.max(-ARY+0.6,Math.min(ARY-0.6,py+Math.sin(ga)*gr));spawnDrop('exp',gx,gy,expGain)}
 ring(px,py,'#7DF9FF',0.9,14,0.6);boom(px,py,'#7DF9FF',12);tone(720,0.1,'sine',0.06,1080);
 if(room.type==='boss'){
  RM.portal={x:0,y:0};RM.portalDelay=0.65;
  permSk+=0.1;fn=Math.min(20,fn+1);rmPage(2);rmPart(2);
  flash('层主已肃清 · 踏入中央裂隙进入下一层');
 }else if(room.type==='elite'){
  rmPart(2);rmPage(1);RM.pendingPick=0.5;
  flash('精英房肃清 · 门已解锁 · 奖励 +'+rwC+'咒力 +8领域');
 }else if(room.type==='battle'){
  RM.battleCleared++;
  if(RM.battleCleared%2===0)RM.pendingPick=0.5;
  flash('战斗房肃清 · 门已解锁 · 奖励 +'+rwC+'咒力 +8领域');
 }
 updHud();
}
function rmAfterPick(){updHud();flash('强化完成 · 继续探索');tone(560,0.06,'triangle',0.05,760)}
function rmNextFloor(){
 RM.layer++;wv=RM.layer;
 rmGenFloor(RM.layer);
 var stR=RM.rooms[RM.startKey];
 rmEnterRoom(stR,null,true);
 ring(px,py,'#FFD84D',1.2,18,0.75);shk=Math.max(shk,3.5);tone(520,0.2,'sine',0.08,1040);
 flash('进入第 '+RM.layer+' 层 · 楼层词缀：'+(RM.affix?RM.affix.name+'（'+RM.affix.desc+'）':'无')+' · 房间已展开');
}
function rmGo(dir){
 var room=rmCurRoom();if(!room||room.state!=='cleared'||RM.transT>0.05)return false;
 var nb=rmNeighbor(room,dir);if(!nb)return false;
 tone(420,0.08,'triangle',0.05,640);
 rmEnterRoom(nb,dir,false);
 return true;
}
function rmHazSlow(){
 var room=rmCurRoom();if(!room||!room.haz.length)return false;
 for(var i=0;i<room.haz.length;i++){var h=room.haz[i];if(h.kind==='slow'&&Math.sqrt((px-h.x)*(px-h.x)+(py-h.y)*(py-h.y))<h.r)return true}
 return false;
}
function rmHazUpdate(dt){
 var room=rmCurRoom();if(!room||!room.haz.length)return;
 RM.hazT+=dt;
 for(var i=0;i<room.haz.length;i++){
  var h=room.haz[i],dx=px-h.x,dy=py-h.y,dist=Math.sqrt(dx*dx+dy*dy);
  if(h.kind==='burn'){
   if(dist<h.r){hp-=5*dt;cFl=Math.max(cFl,0.15);if(hp<=0){hp=0;gameOver();return}}
  }else if(h.kind==='spike'){
   var t=(RM.hazT+h.ph)%2.4;
   if(t<0.35){if(dist<h.r&&!h.hit){h.hit=true;if(inv<=0)hurt(9)}}
   else if(t>0.55)h.hit=false;
  }
 }
}
function rmUpdate(dt){
 var room=rmCurRoom();if(!room)return;
 rmHazUpdate(dt);if(st!=='play')return;
 if(RM.pendingPick>0){RM.pendingPick-=dt;if(RM.pendingPick<=0){RM.pendingPick=0;pick();return}}
 if(room.state==='fighting'&&RM.fight){
  if(es.length===0){
   if(!RM.waitingClear){RM.waitingClear=true;RM.waveCd=RM.wave<RM.waveTotal?0.8:0.45}
   if(RM.waveCd>0)RM.waveCd-=dt;
   if(RM.waveCd<=0){
    if(RM.wave<RM.waveTotal){RM.waitingClear=false;rmSpawnWave(room)}
    else rmClearRoom(room);
   }
  }else RM.waitingClear=false;
 }
 if(RM.portal&&room.state==='cleared'&&room.type==='boss'){
  if(RM.portalDelay>0){RM.portalDelay-=dt;return}
  var pd=Math.sqrt((px-RM.portal.x)*(px-RM.portal.x)+(py-RM.portal.y)*(py-RM.portal.y));
  if(pd<1.25)rmNextFloor();
 }
}
function rmDrawHazards(){
 var room=rmCurRoom();if(!room||!room.haz.length)return;
 for(var i=0;i<room.haz.length;i++){
  var h=room.haz[i],X=sx(h.x),Y=sy(h.y),R=h.r*sc;
  if(X<-R-24||X>W+R+24||Y<-R-24||Y>H+R+24)continue;
  ctx.save();
  if(h.kind==='burn'){
   var a=0.12+0.05*Math.sin(tm*5+h.ph);
   ctx.fillStyle='rgba(255,107,53,'+a+')';ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.fill();
   ctx.strokeStyle='rgba(255,159,67,.85)';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle='rgba(255,190,140,.9)';ctx.font='10px "Segoe UI"';ctx.textAlign='center';ctx.fillText('咒火陷阱',X,Y+3);ctx.textAlign='left';
  }else if(h.kind==='slow'){
   ctx.fillStyle='rgba(34,211,238,.10)';ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.fill();
   ctx.strokeStyle='rgba(34,211,238,.75)';ctx.lineWidth=2;ctx.setLineDash([3,5]);ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle='rgba(165,243,252,.9)';ctx.font='10px "Segoe UI"';ctx.textAlign='center';ctx.fillText('迟滞泥潭 · 移速↓',X,Y+3);ctx.textAlign='left';
  }else{
   var t=(RM.hazT+h.ph)%2.4,active=t<0.35,warn=t>1.65;
   ctx.fillStyle=active?'rgba(255,77,77,.28)':warn?'rgba(255,168,76,'+(0.08+0.08*Math.sin(tm*16))+')':'rgba(255,77,77,.06)';
   ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.fill();
   ctx.strokeStyle=active?'#FF4D4D':warn?'#FFA84C':'rgba(255,120,120,.45)';ctx.lineWidth=active?2.5:2;
   ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.stroke();
   if(active||warn){for(var k=0;k<6;k++){var a2=k*1.047+t*0.3,ix=X+Math.cos(a2)*R*0.62,iy=Y+Math.sin(a2)*R*0.62;ctx.fillStyle=active?'#FF6B6B':'rgba(255,168,76,.75)';ctx.beginPath();ctx.moveTo(ix,iy-5);ctx.lineTo(ix+4,iy+4);ctx.lineTo(ix-4,iy+4);ctx.closePath();ctx.fill()}}
   ctx.fillStyle='rgba(255,220,200,.9)';ctx.font='10px "Segoe UI"';ctx.textAlign='center';ctx.fillText(active?'地刺触发':warn?'地刺预警':'地刺机关',X,Y+3);ctx.textAlign='left';
  }
  ctx.restore();
 }
}
function rmDrawDoor(room,side,ax0,ay0,ax1,ay1){
 var open=room.state==='cleared'||room.done;
 var col=open?(room.type==='boss'||room.type==='hidden'?'#FFD84D':'#34D399'):'#FF6B6B';
 var sxL=sx(-DOOR_HALF),sxR=sx(DOOR_HALF),syT=sy(DOOR_HALF),syB=sy(-DOOR_HALF);
 ctx.save();ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=open?10:7;ctx.lineWidth=3;
 if(side==='up'||side==='down'){
  var y=side==='up'?ay0:ay1,dirY=side==='up'?-1:1;
  ctx.beginPath();ctx.moveTo(sxL,y-6);ctx.lineTo(sxL,y+6);ctx.moveTo(sxR,y-6);ctx.lineTo(sxR,y+6);ctx.stroke();
  if(open){
   ctx.globalAlpha=0.55+0.3*Math.sin(tm*4+room.gx+room.gy);ctx.lineWidth=2;ctx.setLineDash([6,5]);
   ctx.beginPath();ctx.moveTo(sxL+5,y);ctx.lineTo(sxR-5,y);ctx.stroke();ctx.setLineDash([]);
   ctx.globalAlpha=0.95;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(sx(0),y+dirY*11);ctx.lineTo(sx(-0.55),y+dirY*3);ctx.lineTo(sx(0.55),y+dirY*3);ctx.closePath();ctx.fill();
  }else{
   ctx.globalAlpha=0.9;ctx.lineWidth=3;
   for(var b=-1;b<=1;b++){ctx.beginPath();ctx.moveTo(sx(b*1.15),y-7);ctx.lineTo(sx(b*1.15),y+7);ctx.stroke()}
   ctx.beginPath();ctx.arc(sx(0),y,5,0,6.29);ctx.stroke();
  }
 }else{
  var x=side==='left'?ax0:ax1,dirX=side==='left'?-1:1;
  ctx.beginPath();ctx.moveTo(x-6,syT);ctx.lineTo(x+6,syT);ctx.moveTo(x-6,syB);ctx.lineTo(x+6,syB);ctx.stroke();
  if(open){
   ctx.globalAlpha=0.55+0.3*Math.sin(tm*4+room.gx+room.gy);ctx.lineWidth=2;ctx.setLineDash([6,5]);
   ctx.beginPath();ctx.moveTo(x,syT+5);ctx.lineTo(x,syB-5);ctx.stroke();ctx.setLineDash([]);
   ctx.globalAlpha=0.95;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x+dirX*11,sy(0));ctx.lineTo(x+dirX*3,sy(-0.55));ctx.lineTo(x+dirX*3,sy(0.55));ctx.closePath();ctx.fill();
  }else{
   ctx.globalAlpha=0.9;ctx.lineWidth=3;
   for(var b2=-1;b2<=1;b2++){ctx.beginPath();ctx.moveTo(x-7,sy(b2*1.15));ctx.lineTo(x+7,sy(b2*1.15));ctx.stroke()}
   ctx.beginPath();ctx.arc(x,sy(0),5,0,6.29);ctx.stroke();
  }
 }
 ctx.restore();
}
function rmDrawCrack(side,ax0,ay0,ax1,ay1){
 ctx.save();ctx.strokeStyle='rgba(244,114,182,.85)';ctx.shadowColor='#F472B6';ctx.shadowBlur=8;ctx.lineWidth=2;
 var cx=(ax0+ax1)/2,cy=(ay0+ay1)/2;
 ctx.beginPath();
 if(side==='up'||side==='down'){
  var y=side==='up'?ay0:ay1;
  ctx.moveTo(cx-22,y);ctx.lineTo(cx-14,y-5);ctx.lineTo(cx-6,y+4);ctx.lineTo(cx+2,y-5);ctx.lineTo(cx+10,y+4);ctx.lineTo(cx+22,y);
 }else{
  var x=side==='left'?ax0:ax1;
  ctx.moveTo(x,cy-22);ctx.lineTo(x-5,cy-14);ctx.lineTo(x+4,cy-6);ctx.lineTo(x-5,cy+2);ctx.lineTo(x+4,cy+10);ctx.lineTo(x,cy+22);
 }
 ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='rgba(244,114,182,.9)';ctx.font='9px "Segoe UI"';ctx.textAlign='center';
 if(side==='up')ctx.fillText('裂隙',cx,y+13);else if(side==='down')ctx.fillText('裂隙',cx,y-7);else if(side==='left')ctx.fillText('裂隙',x+22,cy+3);else ctx.fillText('裂隙',x-22,cy+3);
 ctx.textAlign='left';ctx.restore();
}
function rmDrawWalls(room,ax0,ay0,ax1,ay1,wcol){
 var sxL=sx(-DOOR_HALF),sxR=sx(DOOR_HALF),syT=sy(DOOR_HALF),syB=sy(-DOOR_HALF);
 function seg(x1,y1,x2,y2){ctx.moveTo(x1,y1);ctx.lineTo(x2,y2)}
 function wallPath(){
  ctx.beginPath();
  if(room&&rmNeighbor(room,'up')){seg(ax0,ay0,sxL,ay0);seg(sxR,ay0,ax1,ay0)}else seg(ax0,ay0,ax1,ay0);
  if(room&&rmNeighbor(room,'right')){seg(ax1,ay0,ax1,syT);seg(ax1,syB,ax1,ay1)}else seg(ax1,ay0,ax1,ay1);
  if(room&&rmNeighbor(room,'down')){seg(ax1,ay1,sxR,ay1);seg(sxL,ay1,ax0,ay1)}else seg(ax1,ay1,ax0,ay1);
  if(room&&rmNeighbor(room,'left')){seg(ax0,ay1,ax0,syB);seg(ax0,syT,ax0,ay0)}else seg(ax0,ay1,ax0,ay0);
 }
 ctx.save();
 ctx.strokeStyle='rgba(77,159,255,.14)';ctx.lineWidth=14;wallPath();ctx.stroke();
 ctx.strokeStyle=wcol;ctx.globalAlpha=.94;ctx.lineWidth=2.5;ctx.shadowColor=wcol;ctx.shadowBlur=wallHitT>0?18:9;wallPath();ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1;
 var cl=26;ctx.strokeStyle='#A8D8FF';ctx.lineWidth=4;ctx.beginPath();
 ctx.moveTo(ax0,ay0+cl);ctx.lineTo(ax0,ay0);ctx.lineTo(ax0+cl,ay0);
 ctx.moveTo(ax1-cl,ay0);ctx.lineTo(ax1,ay0);ctx.lineTo(ax1,ay0+cl);
 ctx.moveTo(ax1,ay1-cl);ctx.lineTo(ax1,ay1);ctx.lineTo(ax1-cl,ay1);
 ctx.moveTo(ax0+cl,ay1);ctx.lineTo(ax0,ay1);ctx.lineTo(ax0,ay1-cl);
 ctx.stroke();
 if(room){
  var sides=['up','right','down','left'];
  for(var i=0;i<4;i++){
   var side=sides[i];
   if(rmNeighbor(room,side))rmDrawDoor(room,side,ax0,ay0,ax1,ay1);
   else if(room.crackSide===side)rmDrawCrack(side,ax0,ay0,ax1,ay1);
  }
 }
 if(wallHitT>0){ctx.strokeStyle='rgba(255,216,77,'+Math.min(1,wallHitT*5)+')';ctx.lineWidth=6;ctx.beginPath();if(wallSide===1){ctx.moveTo(ax0,ay0);ctx.lineTo(ax0,ay1)}else if(wallSide===2){ctx.moveTo(ax1,ay0);ctx.lineTo(ax1,ay1)}else if(wallSide===3){ctx.moveTo(ax0,ay1);ctx.lineTo(ax1,ay1)}else{ctx.moveTo(ax0,ay0);ctx.lineTo(ax1,ay0)}ctx.stroke()}
 ctx.textAlign='right';ctx.font='10px Consolas,monospace';ctx.fillStyle='#93C5FD';
 ctx.fillText('第 '+RM.layer+' 层 · '+ROOM_NAMES[room?room.type:'battle']+' · '+(ARX*2)+'×'+(ARY*2),ax1-8,ay0+16);
 var cleared=room&&(room.state==='cleared'||room.done);
 ctx.fillStyle=cleared?'#86EFAC':(room&&room.state==='fighting'?'#FCA5A5':'#FDE68A');
 ctx.fillText(cleared?'门已解锁 · 走到发光门洞进入相邻房间':(room&&room.state==='fighting'?'战斗中 · 门洞封锁':'房间事件进行中'),ax1-8,ay0+29);
 ctx.textAlign='left';ctx.font='10px "Segoe UI"';ctx.fillStyle='rgba(147,197,253,.55)';
 if(room)ctx.fillText(ROOM_DESC[room.type]||'',ax0+10,ay1-10);
 ctx.restore();
}
function rmDrawPortal(){
 if(!RM.portal)return;
 var X=sx(RM.portal.x),Y=sy(RM.portal.y),ready=RM.portalDelay<=0;
 ctx.save();ctx.translate(X,Y);ctx.globalAlpha=ready?1:0.42;ctx.strokeStyle='#FFD84D';ctx.shadowColor='#FFD84D';ctx.shadowBlur=16;
 for(var k=0;k<3;k++){ctx.globalAlpha=(ready?1:0.42)*(0.55-k*0.13);ctx.lineWidth=3-k*0.5;ctx.beginPath();ctx.arc(0,0,(0.72+k*0.34+0.07*Math.sin(tm*4+k))*sc,0,6.29);ctx.stroke()}
 ctx.globalAlpha=ready?1:0.42;ctx.fillStyle='rgba(255,216,77,'+(0.16+0.06*Math.sin(tm*5))+')';ctx.beginPath();ctx.arc(0,0,0.72*sc,0,6.29);ctx.fill();
 ctx.shadowBlur=0;ctx.fillStyle='#FFE9A8';ctx.font='bold 11px "Segoe UI"';ctx.textAlign='center';
 ctx.fillText(ready?'踏入裂隙 · 进入下一层':'裂隙正在展开…',0,-1.25*sc);
 ctx.textAlign='left';ctx.restore();
}

function ch(){return CH[selC]}
function isFix(c,i){if(c===2||c===17)return true;if(c===0)return i<2;if(c===3||c===5||c===6||c===10||c===13||c===15||c===21)return i===0;if(c===7||c===8)return i!==1;if(c===12)return i===0;if(c===14)return i===1;if(c===20)return i!==2;return false}
function lvl(){var l=1;while(l<LV_MAX&&exp>=LV_T[l])l++;return l}
function lvlD(){return 1+0.12*(lvl()-1)}
function lvlS(){return 1+0.06*(lvl()-1)}
var CF={s:'',f:null,par:[],err:''};
var CA={s:'',f:null,par:[],err:''},CS={s:'',f:null,par:[],err:''};
var caPr={},csPr={};
var FB=[];try{FB=JSON.parse(localStorage.getItem('axs_fav')||'[]')}catch(e){FB=[]}
try{pg=JSON.parse(localStorage.getItem('axs_pg')||'[]')}catch(e){pg=[]}
try{var skd=JSON.parse(localStorage.getItem('axs_sk')||'null');if(skd&&skd.length===3)skSlot=skd}catch(e){}
function svPg(){try{localStorage.setItem('axs_pg',JSON.stringify(pg))}catch(e){}}
function svSk(){try{localStorage.setItem('axs_sk',JSON.stringify(skSlot))}catch(e){}}
function svFav(){try{localStorage.setItem('axs_fav',JSON.stringify(FB))}catch(e){}}
var prt=[];try{prt=JSON.parse(localStorage.getItem('axs_prt')||'[]')}catch(e){prt=[]}
var hand=[],newPk=[];



function svPrt(){try{localStorage.setItem('axs_prt',JSON.stringify(prt))}catch(e){}}
function tkS(s){var a=[],t='',i=0;while(i<s.length){var c=s[i];if((c>='a'&&c<='z')||(c>='A'&&c<='Z')){t+=c;i++;continue}if((c>='0'&&c<='9')||c==='.'){t+=c;i++;continue}a.push(t);t='';a.push(c);i++}if(t)a.push(t);return a.filter(function(z){return z!==''})}
function chkPrt(s){var m=[],ts=tkS(s);for(var i=0;i<ts.length;i++){var z=ts[i];if(z==='x')continue;var dz=z.replace(/[0-9.]/g,'');if(!dz){for(var k=0;k<z.length;k++){var c=z[k];if(c==='.')continue;if(BS.indexOf(c)>=0||hand.indexOf(c)>=0||prt.indexOf(c)>=0)continue;if(m.indexOf(c)<0)m.push(c)}continue}if(BS.indexOf(z)>=0||hand.indexOf(z)>=0||prt.indexOf(z)>=0)continue;if(m.indexOf(z)<0)m.push(z)}return m}
function tk(s){var t=[],i=0,n=s.length;while(i<n){var c=s[i];if(c===' '||c==='\t'){i++;continue}if('+-*/^()<>=!|:'.indexOf(c)>=0){if((c==='<'||c==='>'||c==='='||c==='!')&&i+1<n&&(s[i+1]==='=')){t.push([s[i]+'=',0]);i+=2}else{t.push([c,0]);i++}continue}if(c>='0'&&c<='9'){var j=i;while(j<n&&((s[j]>='0'&&s[j]<='9')||s[j]==='.'))j++;t.push(['n',parseFloat(s.slice(i,j))]);i=j;continue}if((c>='a'&&c<='z')||(c>='A'&&c<='Z')){var k=i;while(k<n&&((s[k]>='a'&&s[k]<='z')||(s[k]>='A'&&s[k]<='Z')))k++;t.push(['v',s.slice(i,k)]);i=k;continue}return null}t.push(['e',0]);return t}
function pe(t,o){var a=pm(t,o);while(t[o[0]]&&(t[o[0]][0]==='+'||t[o[0]][0]==='-')){var q=t[o[0]][0];o[0]++;a=[q,a,pm(t,o)]}return a}
function pm(t,o){var a=pw(t,o);while(t[o[0]]&&(t[o[0]][0]==='*'||t[o[0]][0]==='/')){var q=t[o[0]][0];o[0]++;a=[q,a,pw(t,o)]}return a}
function pw(t,o){var a=un(t,o);if(t[o[0]]&&t[o[0]][0]==='^'){o[0]++;return['^',a,un(t,o)]}return a}
function un(t,o){if(t[o[0]]&&t[o[0]][0]==='-'){o[0]++;return['-',un(t,o)]}return at(t,o)}
function at(t,o){var q=t[o[0]];if(!q)return['e',0];if(q[0]==='n'){o[0]++;return['N',q[1]]}if(q[0]==='('){o[0]++;var e=pe(t,o);if(t[o[0]]&&t[o[0]][0]===')')o[0]++;return e}if(q[0]==='v'){o[0]++;var w=q[1];if(w==='x')return['X'];if(w==='e')return['N',Math.E];if(w==='pi'||w==='π')return['N',Math.PI];var fn={'sin':'sin','cos':'cos','tan':'tan','abs':'abs','sqrt':'sqrt','log':'log','exp':'exp'};if(fn[w]){var a=pe(t,o);return['F',w,a]}return['P',w]}return['e',0]}
function rc(t,o){var a=pe(t,o);if(t[o[0]]&&(t[o[0]][0]==='>'||t[o[0]][0]==='<'||t[o[0]][0]==='>='||t[o[0]][0]==='<='||t[o[0]][0]==='='||t[o[0]][0]==='!=')){var q=t[o[0]][0];o[0]++;return[q,a,pe(t,o)]}return a}
function ev(a,p,x){if(!a)return 0;var q=a[0];if(q==='N')return a[1];if(q==='X')return x;if(q==='P')return p[a[1]]!==undefined?p[a[1]]:0;if(q==='e')return 0;if(q==='+')return ev(a[1],p,x)+ev(a[2],p,x);if(q==='-'){if(a.length===2)return -ev(a[1],p,x);return ev(a[1],p,x)-ev(a[2],p,x)}if(q==='*')return ev(a[1],p,x)*ev(a[2],p,x);if(q==='/')return ev(a[1],p,x)/ev(a[2],p,x);if(q==='^')return Math.pow(ev(a[1],p,x),ev(a[2],p,x));if(q==='F'){var v=ev(a[2],p,x),fn=a[1];if(fn==='sin')return Math.sin(v);if(fn==='cos')return Math.cos(v);if(fn==='tan')return Math.tan(v);if(fn==='abs')return Math.abs(v);if(fn==='sqrt')return v>=0?Math.sqrt(v):NaN;if(fn==='log')return Math.log(v);if(fn==='exp')return Math.exp(v)}if(q==='>')return ev(a[1],p,x)>ev(a[2],p,x)?1:0;if(q==='<')return ev(a[1],p,x)<ev(a[2],p,x)?1:0;if(q==='>=')return ev(a[1],p,x)>=ev(a[2],p,x)?1:0;if(q==='<=')return ev(a[1],p,x)<=ev(a[2],p,x)?1:0;if(q==='=')return ev(a[1],p,x)===ev(a[2],p,x)?1:0;if(q==='!=')return ev(a[1],p,x)!==ev(a[2],p,x)?1:0;return 0}
function splitTop(s,ch){var r=[],d=0,st=0;for(var i=0;i<s.length;i++){var c=s[i];if(c==='(')d++;if(c===')')d--;if(d===0&&c===ch){r.push(s.slice(st,i));st=i+1}}r.push(s.slice(st));return r}
function colP(a,p){if(!a)return;var q=a[0];if(q==='P'&&!p[a[1]])p[a[1]]=1;for(var i=1;i<a.length;i++)if(a[i] instanceof Array)colP(a[i],p)}
function parseFx(s,o){o=o||CF;o.s=s;o.err='';o.f=null;var _oldPv={};for(var _op=0;_op<(o.par||[]).length;_op++)_oldPv[o.par[_op].k]=o.par[_op].v;o.par=[];o.cm=0;if(!s||!s.trim()){o.err='输入表达式，如 y = x^2';return null}
 var segs=splitTop(s,'|');var fs=[],pars={},def=null;
 for(var i=0;i<segs.length;i++){var seg=segs[i].trim();if(!seg)continue;var parts=splitTop(seg,':');var condA=null,expA;
  if(parts.length>=2&&parts[0].trim()!==''&&parts[1].trim()!==''){var ct=tk(parts[0].trim());if(!ct){o.err='条件语法错误: '+parts[0].trim();return null}var co=[0];condA=rc(ct,co);colP(condA,pars);expA=pa(parts.slice(1).join(':'))}else{expA=pa(seg);def=i}
  if(!expA){o.err='表达式语法错误: '+seg;return null}colP(expA,pars);fs.push({c:condA,f:expA})}
 if(!fs.length){o.err='表达式为空';return null}
 if(def===null&&fs[fs.length-1].c)def=fs.length-1;
 var fn=function(p,x){for(var i=0;i<fs.length;i++){var g=fs[i];if(!g.c||ev(g.c,p,x)>0.5)return ev(g.f,p,x)}return ev(fs[fs.length-1].f,p,x)};
 var ks=Object.keys(pars);for(var j=0;j<ks.length;j++)o.par.push({k:ks[j],l:-5,h:5,v:(_oldPv[ks[j]]!==undefined?_oldPv[ks[j]]:pars[ks[j]]),s:0.1});
 for(var t3=-2;t3<=2;t3+=2){var vv=fn({},t3);if(!isFinite(vv)){o.err='表达式无法计算（除零/开方负数）';return null}}
 for(var ci=0;ci<fs.length;ci++){var cmv=colC(fs[ci].f);if(fs[ci].c)cmv=Math.max(cmv,colC(fs[ci].c));if(cmv>o.cm)o.cm=cmv}
 o.f=fn;return fn}
function colC(a){if(!a)return 0;if(a[0]==='N')return Math.abs(a[1]);var m=0,hi=a.length;if(a[0]==='^')hi=2;for(var i=1;i<hi;i++)if(a[i] instanceof Array){var v=colC(a[i]);if(v>m)m=v}return m}
function pa(s){var t=tk(s);if(!t)return null;var o=[0];var a=pe(t,o);if(t[o[0]]&&t[o[0]][0]!=='e')return null;if(he(a))return null;return a}
function he(a){if(!a)return false;var q=a[0];if(q==='e')return true;for(var i=1;i<a.length;i++)if(a[i] instanceof Array&&he(a[i]))return true;return false}
function fxProp(o){var k='';if(o&&o.s)k=o.s+'|'+(o.par?o.par.map(function(v){return Math.round(v.v*10)}).join(','):'');if(o&&o._fc===k)return o._fr;var r={cyc:0,m:0,ext:0,cn:0,q2:0,area:0,seg:0};if(!o||!o.f)return r;var p={};for(var i=0;i<o.par.length;i++)p[o.par[i].k]=o.par[i].v;var ys=[],xg=-3;for(var k2=0;k2<61;k2++){var y=o.f(p,xg);if(!isFinite(y))y=0;ys.push(y);xg+=0.1}var dn=0,sg=0,fl=0;for(var k2=1;k2<60;k2++){var d=ys[k2]-ys[k2-1];if(d>0.0001)sg=1;else if(d<-0.0001)sg=-1;if(sg>0)dn++;else if(sg<0)dn--;if((ys[k2-1]<ys[k2]&&ys[k2]>ys[k2+1])||(ys[k2-1]>ys[k2]&&ys[k2]<ys[k2+1]))fl++}r.m=dn>48?1:dn<-48?-1:0;r.ext=fl;r.cn=Math.abs(ys[60]-ys[0])<0.05?1:0;var a2=ys[40]-2*ys[30]+ys[20];r.q2=a2>0.02?1:a2<-0.02?-1:0;r.area=0;for(var k2=0;k2<60;k2++)r.area+=Math.abs(ys[k2])*0.1;var srt=''+o.f+(o.s||'');r.cyc=(srt.indexOf('sin')>=0||srt.indexOf('cos')>=0||srt.indexOf('tan')>=0)?1:0;r.seg=srt.indexOf('g.c')>=0?1:0;r.m=r.cn?0:r.m;o._fc=k;o._fr=r;return r}
function fxBon(o,s,wl){if(!o||!o.f)return{b:fxPow*(ov1?0.85:1),cn:0,q2:0,area:0,ext:0,cyc:0,seg:0};var p=fxProp(o),b=1;if(p.m>0)b*=1+0.3*Math.min(1,s/wl);if(p.m<0)b*=1+0.2*Math.min(1,(wl-s)/wl);if(p.cyc)b*=1+0.4*Math.abs(Math.sin(s*2));if(p.seg&&segUn)b*=1.2;b*=fxPow*(ov1?0.85:1);return{b:b,cn:p.cn,q2:p.q2,area:p.area,ext:p.ext,cyc:p.cyc,seg:p.seg}}
function fxMul(o){if(!o||!o.f)return 1;var n=o.par.length,cm=o.cm||0;return Math.max(0.3,1/(1+0.3*n/(1+0.5*parLmt)+0.05*cm))}
function fxCost(o){if(!o||!o.f)return 0;return Math.round(o.par.length*2+(o.cm||0)*0.5)}
function spdMul(o,p){if(!o||!o.f)return 1;var s=0,cm=o.cm||0;if(p)for(var i=0;i<o.par.length;i++){var k=o.par[i].k,v=p[k];if(typeof v==='number')s+=Math.abs(v)}return Math.min(1.8,1+0.08*s+0.05*cm)}
function perB(){var b=1;if(skcT>0)b*=1.5;if(st2&&stT>0)b*=1.5;if(per2&&hp<hpm*0.3){b*=1.4;if(!per2F){per2F=1;flash('濒死决意 · 伤害+40%')}}if(cntT>0)b*=2;return b}
var aff=[];
try{var _affRaw=JSON.parse(localStorage.getItem('axs_aff')||'[]');if(Array.isArray(_affRaw)){var _valid={};AFFIXES.forEach(function(a){_valid[a.id]=1});aff=_affRaw.filter(function(id){return _valid[id]}).slice(0,3)}}catch(e){aff=[]}
var affTanCd=0,affIntCd=0,affResCd=0,affChainCd=0,affIntN=0,affResN=0,affCrossCache=null,affCrossKey='';
function hasAff(id){return aff.indexOf(id)>=0}
function svAff(){try{localStorage.setItem('axs_aff',JSON.stringify(aff))}catch(e){}}
function toggleAffix(id){
 var idx=aff.indexOf(id);
 if(idx>=0){aff.splice(idx,1);svAff();return {ok:true,msg:'已取消装备'}}
 if(aff.length>=3)return {ok:false,msg:'最多装备 3 个词条，请先取消一个'};
 aff.push(id);svAff();return {ok:true,msg:'已装备 '+id}
}
function affNames(){return aff.map(function(id){var a=AFFIXES.filter(function(x){return x.id===id})[0];return a?a.n:id}).join('·')}
function affShort(){return aff.map(function(id){var a=AFFIXES.filter(function(x){return x.id===id})[0];return a?(a.sn||a.n):id}).join('·')}
function fxSlope(o,p,x){if(!o||!o.f)return 0;var y1=o.f(p,x+0.08),y0=o.f(p,x-0.08);if(!isFinite(y1)||!isFinite(y0))return 0;return (y1-y0)/0.16}
function fxIsExt(o,p,x){if(!o||!o.f)return false;var y0=o.f(p,x-0.14),y1=o.f(p,x),y2=o.f(p,x+0.14);if(!isFinite(y0)||!isFinite(y1)||!isFinite(y2))return false;return (y1>y0+0.005&&y1>y2+0.005)||(y1<y0-0.005&&y1<y2-0.005)}
function fxCrossCount(){
 if(!CF.f)return 0;
 var key=[CF.s||'',CA.s||'',CS.s||'',JSON.stringify(pr||{}),JSON.stringify(caPr||{}),JSON.stringify(csPr||{})].join('|');
 if(affCrossKey===key&&affCrossCache!==null)return affCrossCache;
 var tot=0,pairs=[[CF,pr,CA,caPr],[CF,pr,CS,csPr]];
 for(var pi=0;pi<pairs.length;pi++){
  var a=pairs[pi][0],ap=pairs[pi][1],b=pairs[pi][2],bp=pairs[pi][3];
  if(!b.f)continue;
  var prev=null;
  for(var x=-3;x<=3.001;x+=0.15){
   var ya=a.f(ap,x),yb=b.f(bp,x);
   if(!isFinite(ya)||!isFinite(yb)){prev=null;continue}
   var d=ya-yb;
   if(d===0){tot++;}
   else if(prev!==null&&prev*d<0&&Math.abs(d-prev)>0.08){tot++;}
   prev=d;
  }
 }
 affCrossKey=key;affCrossCache=Math.min(9,tot);return affCrossCache;
}
function affixOnHit(e,baseDmg,x,y,th2,s,crit,isExt){
 if(!aff.length||!e)return;
 var prop=fxProp(CF);
 if(hasAff('tangent')&&affTanCd<=0){
  var sl=fxSlope(CF,pr,s),ang=th2+Math.atan(sl*gs*gm);
  es2.push({x:x,y:y,vx:Math.cos(ang)*9,vy:Math.sin(ang)*9,tt:0.55,kind:'pen',w:0.8,d:Math.max(3,baseDmg*0.35),r:1.1,cc:'#7DD3FC',last:{}});
  affTanCd=0.35;spark(x,y,'#7DD3FC',8,6,2.2);ring(x,y,'#7DD3FC',0.18,5,0.22);
 }
 if(hasAff('integral')){
  affIntN++;
  if(affIntN>=6&&affIntCd<=0){
   affIntN=0;affIntCd=0.25;
   var rr=2.1+Math.min(1.4,prop.area*0.025);
   var idmg=(10+Math.min(46,prop.area*0.85))*fxMul(CF);
   blast(x,y,rr,idmg);ring(x,y,'#34D399',0.35,12,0.42);dmgTxt(x,y,'积分爆发','#34D399');
  }
 }
 if(hasAff('resonance')&&prop.cyc){
  affResN++;
  if(affResN>=3&&affResCd<=0){
   affResN=0;affResCd=0.45;
   var rdmg=Math.max(4,baseDmg*0.45);
   blast(x,y,2.3,rdmg);ring(x,y,'#F472B6',0.3,16,0.45);
   for(var ri=es.length-1;ri>=0;ri--){var RE=es[ri];if((RE.x-x)*(RE.x-x)+(RE.y-y)*(RE.y-y)<2.8*2.8)RE.slow=Math.max(RE.slow||0,0.65)}
   dmgTxt(x,y,'周期共振','#F472B6');tone(560,0.12,'sine',0.05,880);
  }
 }
 if(hasAff('intersect')&&affChainCd<=0){
  var cn=fxCrossCount();
  if(cn>0){
   affChainCd=0.4;var hops=Math.min(3,cn),cur=e,used={};used[e.id]=1;
   for(var ci=0;ci<hops;ci++){
    var best=null,bd=1e9;
    for(var ei=es.length-1;ei>=0;ei--){var TE=es[ei];if(used[TE.id]||TE===cur)continue;var ddx=TE.x-cur.x,ddy=TE.y-cur.y,dd=ddx*ddx+ddy*ddy;if(dd<bd&&dd<25){bd=dd;best=TE}}
    if(!best)break;
    used[best.id]=1;
    var cdmg=baseDmg*0.45;best.hp-=cdmg;best.fl=0.1;
    dmgTxt(best.x,best.y,Math.round(cdmg),'#FBBF24');spark(best.x,best.y,'#FBBF24',10,7,2.4);ring(best.x,best.y,'#FBBF24',0.22,8,0.28);
    if(best.hp<=0)kill(best);
    cur=best;
   }
   dmgTxt(x,y,'交点连锁','#FBBF24');
  }
 }
 if(isExt&&hasAff('extremum')&&crit){ring(x,y,'#FFD84D',0.35,12,0.45);dmgTxt(x,y,'极值暴击','#FFD84D')}
}
function updTpl(){if(pIdx>=parTotal())pIdx=0;if(!CF.f){if(!TPL[4])TPL[4]={n:'自定义',c:'#C44DFF',s:'',f:function(x){return x},par:[],cost:function(p){return 6},dmg:14,spd:3.5};return}
 TPL[4]={n:'自定义',c:'#C44DFF',s:CF.s,f:CF.f,par:CF.par,cost:function(p){return 6+Math.round(Object.keys(p).length*2+CF.cm*0.5)},dmg:14,spd:3.5}}
function mkPar(){pr={};var t=TPL[sel];for(var i=0;i<t.par.length;i++)pr[t.par[i].k]=t.par[i].v;
 caPr={};for(var i2=0;i2<CA.par.length;i2++)caPr[CA.par[i2].k]=CA.par[i2].v;
 csPr={};for(var i3=0;i3<CS.par.length;i3++)csPr[CS.par[i3].k]=CS.par[i3].v}
function skDom(){var b=$('skpanel');b.innerHTML='';var skk=ch().sk;
 $('chnm2').textContent=ch().n+' · '+ch().j;
 for(var i=0;i<skk.length;i++){(function(i){var d=document.createElement('div');d.className='skbtn';d.setAttribute('data-n',i+1);d.innerHTML=skk[i].n+'<small>'+skk[i].d+' · 咒'+skk[i].c+'</small>';
  d.onclick=function(){if(st==='play'&&att===i){forceSk(i)}else if(st==='play'){aim(i)}};
  b.appendChild(d)})(i)}}
function updSk(){var skk=ch().sk,b=$('skpanel');
 for(var i=0;i<b.children.length;i++){var d=b.children[i],cd=skCd[i];
  d.className='skbtn'+(skSel===i?' aim':'');
  if(cd>0){d.className+=' cd';d.querySelector('small').textContent=skk[i].d+' · '+cd.toFixed(1)+'s'}
  else if(skSel!==i){d.querySelector('small').textContent=skk[i].d+' · 咒'+skk[i].c}}
 for(var i=0;i<3;i++)if(skCd[i]>0)skCd[i]-=(selC===12&&domT>0?0.032:0.016)*(skcd?1.25:1)}
function updHud(){$('chnm').textContent=ch().n;$('chl').style.background=CRC[selC];
 $('curse').querySelector('b').textContent=selC===3?'—':Math.floor(c)+'/'+cm;$('curse').querySelector('i').style.width=(selC===3?0:c/cm*100)+'%';$('curse').classList.toggle('lowc',cFl>0);
 var rnEl=$('roomn');if(rnEl){var rr=RM.active?rmCurRoom():null;if(rr){var rl=ROOM_NAMES[rr.type]||'房间';if(rr.state==='fighting'&&RM.fight)rl+=' '+(RM.wave||1)+'/'+(RM.waveTotal||1);else if(rr.state==='cleared')rl+=' · 已肃清';else rl+=' · 探索';rl+=rmAffixTag();rnEl.textContent=rl;var rbEl=$('roomb');if(rbEl)rbEl.title=(ROOM_DESC[rr.type]||'')+(RM.affix&&RM.affix.id!=='calm'?' · 楼层词缀：'+RM.affix.name+'（'+RM.affix.desc+'）':'')}else rnEl.textContent='—'}
 $('libc').style.display=selC===11?'':'none';$('libc').querySelector('b').textContent=curse+'/12';$('libc').querySelector('i').style.width=(curse/12*100)+'%';
 $('fieldb').querySelector('b').textContent=Math.floor(f)+'/'+fm;$('fieldb').querySelector('i').style.width=(f/fm*100)+'%';$('fbn').textContent=selC===3?'解放':'领域';
 $('wall').querySelector('b').textContent=Math.floor(hp)+'/'+hpm;$('wall').querySelector('i').style.width=(hp/hpm*100)+'%';$('wall').classList.toggle('low',hp<hpm*0.3&&st==='play');
 $('wvn').textContent=wv;$('fngb').querySelector('b').textContent=Math.min(20,fn)+'/20';$('fngb').querySelector('i').style.width=(Math.min(20,fn)/20*100)+'%';
 $('fLv').textContent=lvl()>=LV_MAX?'20+':lvl();$('kll').textContent=kl;
 var fs2=TPL[sel].s||'';if(fs2.length>16)fs2=fs2.slice(0,14)+'…';var fnb=$('fnm').querySelector('b');fnb.textContent=(rev?'↔ ':'')+(fs2||TPL[sel].n);fnb.style.color=rev?'#FFB02E':'';var afb=$('affn');if(afb){afb.textContent=aff.length?affShort():'无';afb.title=aff.length?affNames():'未装备函数词条'}
 var t=TPL[sel],cost=selC===3?-1:t.cost(pr);$('cost').textContent=selC===3?'天与咒缚 · 无咒力':'消耗 '+cost+' 咒力';
 $('fire').disabled=st!=='play'||selC===3||c<cost;
 $('pstat').textContent=(rev?'反输出 · ':'')+(hand.length?('零件×'+hand.length+' · '):'')+(gm<0||gs!==1||gt!==0?('几何 '+(gm<0?'镜':'')+(gs!==1?'×'+gs:'')+(gt>0?'+1':gt<0?'-1':'')+' · '):'')+(pages>0?'残页×'+pages+' · ':'')+(att>=0?('术式附着 · 下一发 '+ch().sk[att].n+' · 发射触发 · Esc 取消'):(skSel>=0?(ch().sk[skSel].n+' · 再按 1/2/3 释放 · Esc 取消'):(suT>0?'宿傩解放 '+suT.toFixed(1)+'s · ':'')+(blackT>0?'黑闪 '+blackT.toFixed(1)+'s · ':'')+(pIdx===0?'θ='+Math.round(TH)+'°':'参数 '+parKey()+' = '+parVal())));updSk();if(window.AXS_FX&&AXS_FX.drawHud)AXS_FX.drawHud()}
function parTotal(){var t=TPL[4],a=(t&&t.par)?t.par.length:0;return 1+a+CA.par.length+CS.par.length}
function parLoc(){var n=pIdx-1;if(n<0)return null;var t=TPL[4];
 if(n<t.par.length)return{pr:pr,o:t.par[n],g:'主'};n-=t.par.length;
 if(n<CA.par.length)return{pr:caPr,o:CA.par[n],g:'近'};n-=CA.par.length;
 if(n<CS.par.length)return{pr:csPr,o:CS.par[n],g:'术'};return null}
function parKey(){var q=parLoc();return q?q.g+'·'+q.o.k:'θ'}
function parVal(){var q=parLoc();return q?q.pr[q.o.k].toFixed(1):Math.round(TH)+'°'}
function update(){updHud();draw()}
function render(){skDom();updHud()}
function initAC(){if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}
function tone(f,d,ty,vo,slide){if(!AC||mute)return;try{var o=AC.createOscillator(),g=AC.createGain();o.type=ty||'square';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);g.gain.value=vo||0.1;g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function noise(d,vo){if(!AC||mute)return;try{var n=AC.createBufferSource(),bf=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),dd=bf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=bf;var g=AC.createGain();g.gain.value=vo||0.14;n.connect(g);g.connect(AC.destination);n.start()}catch(e){}}
function mkE(t,x,y,hp2){var e={id:eid++,t:t,x:x,y:y,hp:hp2,hm:hp2,p:Math.random()*6.28,sp:0,R:9+Math.random()*4,y0:y,rt:2+Math.random()*2,fl:0,inA:(x>-ARX+0.2&&x<ARX-0.2&&y>-ARY+0.2&&y<ARY-0.2)?1:0};
 if(t==='w')e.sp=(1.25+0.12*wv)*ms;
 if(t==='b'){e.sp=(0.6+0.05*wv)*ms;e.R=11+Math.random()*6}
 if(t==='o')e.sp=(0.85+0.08*wv)*ms;
 if(t==='s')e.sp=(1.1+0.10*wv)*ms;
 if(t==='x')e.sp=(1.4+0.13*wv)*ms;
 if(t==='g')e.sp=(0.75+0.06*wv)*ms;
 if(t==='r')e.sp=(0.9+0.08*wv)*ms;
 if(t==='d'){e.dt=1.2+Math.random()*0.5;e.hd=0;e.tw=0;e.tx=0;e.ty=0}
 if(t==='q'){e.ch=0.9;e.qa=Math.atan2(py-y,px-x);e.ch2=0;e.qx=x;e.qy=y}
 if(t==='v'){e.sp=(0.7+0.05*wv)*ms;e.vt=2.6+Math.random()*1.2}
 if(t==='m'){e.sp=(0.75+0.06*wv)*ms;e.ms=0}
 if(t==='y'){e.sp=(0.65+0.05*wv)*ms;e.yt=2.6+Math.random()*0.8}
 if(t==='z'){e.sp=(0.9+0.08*wv)*ms}
 if(t==='h'){e.sp=(0.55+0.05*wv)*ms}
 if(t==='n'){e.sp=(1.0+0.09*wv)*ms;e.nd=0}
 if(t==='u'){e.sp=(0.7+0.06*wv)*ms}
 if(t==='i'){e.sp=(0.9+0.08*wv)*ms;e.it=0}
 if(t==='c'){e.sp=(0.6+0.05*wv)*ms}
 if(t==='j'){e.sp=(0.8+0.07*wv)*ms;e.jt=0.9+Math.random()*0.35;e.jw=0;e.ja=0}
 e.sp=Math.min(e.sp*1.85,3.3*ms);
 if(RM.active&&RM.affix){var afx=RM.affix;if(afx.hp&&afx.hp!==1){e.hm=Math.round(e.hm*afx.hp);e.hp=e.hm}if(afx.spd&&afx.spd!==1&&e.sp>0)e.sp*=afx.spd}
 if(Math.random()<0.3&&t!=='t'&&t!=='l'&&t!=='f'&&t!=='k'&&t!=='b')e.fx=1;
 if(es.length<130||t==='t'||t==='l'||t==='f'||t==='k')es.push(e);return e}
function mkBoss(t,x,y){var h2={t:30+13*wv+Math.pow(wv,1.7)*0.5,l:60+15*wv+Math.pow(wv,1.7)*0.7,f:110+16*wv+Math.pow(wv,1.7)*1.0,k:200+12*wv+Math.pow(wv,1.7)*1.4}[t]||30+15*wv+Math.pow(wv,1.7)*0.6;
 h2*=mh;
 var e=mkE(t,x,y,h2);e.boss=1;
 if(t==='t')e.sp=0.2;
 if(t==='l')e.sp=0.16;
 if(t==='f')e.sp=0.15;
 if(t==='k'){e.sp=0.18;e.r=16;e.k=1}
 e.bsT=1.5;
 return e}
function arenaEdgePoint(){if(RM.active&&rmCurRoom())return rmEdgePoint();var w=ARX*2,h=ARY*2,p=Math.random()*(w+h)*2;
 if(p<w)return{x:-ARX+p,y:ARY+0.9};
 if(p<w+h)return{x:ARX+0.9,y:ARY-(p-w)};
 if(p<w*2+h)return{x:ARX-(p-w-h),y:-ARY-0.9};
 return{x:-ARX-0.9,y:-ARY+(p-2*w-h)}}
function spawnEdge(mk,h2){var pt=arenaEdgePoint();var e=mkE(mk,pt.x,pt.y,h2);e.p=Math.atan2(py-e.y,px-e.x);e.sp=Math.min(e.sp*1.25,3.3*ms);boom(e.x,e.y,'#FF4D4D',6);ring(e.x,e.y,'#FF4D4D',0.6,7,0.35);return e}
function spawnBoss(t){var pt=arenaEdgePoint();var e=mkBoss(t,pt.x,pt.y);e.p=Math.atan2(py-e.y,px-e.x);return e}
function clampPlayer(){
 var m=0.38,hit=0,room=RM.active?rmCurRoom():null;
 if(room&&room.state==='cleared'&&RM.transT<=0.05&&st==='play'){
  if(px>ARX-m&&Math.abs(py)<DOOR_HALF&&rmNeighbor(room,'right')){if(rmGo('right'))return}
  else if(px<-ARX+m&&Math.abs(py)<DOOR_HALF&&rmNeighbor(room,'left')){if(rmGo('left'))return}
  if(py>ARY-m&&Math.abs(px)<DOOR_HALF&&rmNeighbor(room,'up')){if(rmGo('up'))return}
  else if(py<-ARY+m&&Math.abs(px)<DOOR_HALF&&rmNeighbor(room,'down')){if(rmGo('down'))return}
 }
 if(px<-ARX+m){px=-ARX+m;hit=1;wallSide=1}else if(px>ARX-m){px=ARX-m;hit=1;wallSide=2}
 if(py<-ARY+m){py=-ARY+m;hit=1;wallSide=3}else if(py>ARY-m){py=ARY-m;hit=1;wallSide=4}
 if(hit){wallHitT=0.22}
}
function hpScale(w){return 1+0.13*w+0.006*w*w}
function rollPart(){var tw0=0;for(var i=0;i<PTW.length;i++)tw0+=PTW[i];var rv=Math.random()*tw0,w3=0;for(var i=0;i<PTL.length;i++){w3+=PTW[i];if(rv<w3)return PTL[i]}return PTL[0]}
function randDropPart(x,y){var pn=rollPart();if(pn!==undefined)spawnDrop('part',x,y,pn)}
function applyElite(e){var A=ELITE_AF[Math.floor(Math.random()*ELITE_AF.length)];e.el=1;e.af=A.id;e.afN=A.n;e.afC=A.c;e.r=8;e.sp=Math.min(e.sp*1.6,3.3*ms);if(A.id==='fast')e.sp=Math.min(e.sp*1.25,3.5*ms);else if(A.id==='hard'){e.hm=Math.round(e.hm*1.45)}else if(A.id==='magnet')e.mgT=1.5;e.hp=e.hm;return e}
function grantWaveClear(){
 c=Math.min(cm,c+15);f=Math.min(fm,f+8);
 for(var gi=0;gi<3;gi++){var ga=Math.random()*6.28,gr=0.8+Math.random()*1.6;var gx=Math.max(-ARX+0.6,Math.min(ARX-0.6,px+Math.cos(ga)*gr)),gy=Math.max(-ARY+0.6,Math.min(ARY-0.6,py+Math.sin(ga)*gr));spawnDrop('exp',gx,gy,expGain)}
 flash('第 '+wv+' 层清除 · 奖励 +15咒力 +8领域');ring(px,py,'#7DF9FF',0.9,14,0.6);boom(px,py,'#7DF9FF',12);tone(720,0.1,'sine',0.06,1080);
}
function beginWave(){wv++;if(wv>1&&wv%2===0){fxPick();return}wave()}
function waveCount(){return Math.min(Math.round((4+2.4*Math.pow(wv,0.82))*mn),28)}
function wave(){wvSpawn=0;var n=waveCount();
 for(var i=0;i<n;i++){var r=Math.random(),mk;
  if(wv>=10&&r<0.06)mk='j';else if(wv>=9&&r<0.11)mk='c';else if(wv>=8&&r<0.16)mk='i';else if(wv>=8&&r<0.21)mk='u';else if(wv>=7&&r<0.27)mk='n';else if(wv>=7&&r<0.33)mk='h';else if(wv>=6&&r<0.39)mk='z';else if(wv>=7&&r<0.46)mk='y';else if(wv>=6&&r<0.53)mk='m';else if(wv>=5&&r<0.60)mk='v';else if(wv>=4&&r<0.67)mk='q';else if(wv>=3&&r<0.74)mk='d';else if(wv>=6&&r<0.80)mk='r';else if(wv>=5&&r<0.87)mk='g';else if(wv>=4&&r<0.92)mk='x';else if(wv>=3&&r<0.96)mk='s';else if(wv>=3&&r<0.98)mk='o';else if(wv>=2&&r<0.99)mk='b';else mk='w';
  var h2=({w:20,b:26,o:18,s:24,x:12,g:34,r:16,d:16,q:30,v:22,m:34,y:20,z:22,h:52,n:20,u:26,i:24,c:46,j:28}[mk])*hpScale(wv)*mh;
  spawnEdge(mk,h2)}
 if(wv%5!==0&&wv>=2){var en=wv>15?2:1;
  for(var k=0;k<en;k++){var et=['w','b','o','s','x','g','r','d','q','v','m','y','z','h','n','u','i','c','j'][Math.floor(Math.random()*19)];
   var ep=arenaEdgePoint();
   var e2=mkE(et,ep.x,ep.y,({w:20,b:26,o:18,s:24,x:12,g:34,r:16,d:16,q:30,v:22,m:34,y:20,z:22,h:52,n:20,u:26,i:24,c:46,j:28}[et])*hpScale(wv)*mh*2.4);
   applyElite(e2);e2.p=Math.atan2(py-e2.y,px-e2.x);boom(e2.x,e2.y,'#FF4D4D',6);ring(e2.x,e2.y,'#FF4D4D',0.6,7,0.35)}}wvSpawn=n+2;
 if(wv%20===0){spawnBoss('k');flash('两面宿傩 降临');return}
 if(wv%15===0){spawnBoss('f');flash('宿傩手指分身');return}
 if(wv%10===0){spawnBoss('l');flash('领域展开者');return}
 if(wv%5===0){spawnBoss('t');flash('特级咒灵 来袭');return}
 flash('第 '+wv+' 波')}
function flash(t){var m=$('msg');m.textContent=t;m.style.opacity=1;clearTimeout(ovT);ovT=setTimeout(function(){m.style.opacity=0},900)}
function atk(){if(st!=='play'||atkCd>0)return;atkCd=selC===3?0.3:(selC===14?(domT>0?0.35:0.55):(selC===9&&combo>=5?0.5:0.8));
 var mk=sel;
 var th2=mA()+Math.PI*rev,wLen=1.8*(lng?1.5:1);
 if(relT>0){for(var i=0;i<3;i++)slash(mk,th2+(i-1)*0.24,wLen,i===0?att:-1)}else slash(mk,th2,wLen,att);
 att=-1;
 initAC();tone(300,0.07,'square',0.07,900);boom(px,py,'#FFFFFF',3);updHud()}
function slash(mk,th2,wLen,at){var t=TPL[mk],fn=CA.f||t.f,pr2=CA.f?caPr:{k:pr.k,b:pr.b,a:pr.a,h:pr.h,A:pr.A,w:pr.w,ph:pr.ph};
 slT=0.18;slk={th:th2,t:mk,pr:pr2,c:t.c,cc:selC===3?'#FF4D4D':(at>=0?'#FFD84D':t.c),f:fn};
 var hitE={},hitOnce=false;
 for(var s3=0.5;s3<=wLen;s3+=0.22){var X=wpx2({th:th2,t:mk,pr:pr2,f:fn},s3),Y=wpy2({th:th2,t:mk,pr:pr2,f:fn},t,s3),fbS=fxBon(CA.f?CA:CF,s3,wLen);
  for(var i=es.length-1;i>=0;i--){var e=es[i];if(Math.cos(th2)*(e.x-px)+Math.sin(th2)*(e.y-py)<0.55)continue;var r=(e.r||6)*(selC===15&&domT>0?0.4:0.25)+0.2+(e.cbw||0)+fbS.cn*0.2+fbS.q2*0.12;
   var dx4=e.x-X,dy4=e.y-Y;
   if(dx4*dx4+dy4*dy4<r*r&&!hitE[e.id]){hitE[e.id]=1;
    if(selC===3){f=Math.min(fm,f+3);if(f>=fm){f=0;relT=8;flash('天与咒缚 · 解放');tone(520,0.2,'sawtooth',0.1,180)}}
    var mg=e.t==='g'?0.5:e.t==='c'?0.45:1;var extHit=hasAff('extremum')&&fxIsExt(CF,pr,s3);var crit=selC===9&&(domT>0||suT>0)?1:(selC===10&&e.deb>0?Math.random()<0.6:(fbS.ext>0?Math.random()<0.25+critB:Math.random()<0.12+critB+(extHit?0.45:0)));var pm=(e.deb>0?e.deb:1)*(suT>0?1.6:1)*(blackT>0&&selC===9?1.5:1)*(e.vul>0?1.1:1)*(selC===5&&e.mb>0?1.15:1)*((selC===2||selC===11)?1+0.04*pets.length:1)*(atkT>0?1.5:1)*(selC===9&&combo>=5?1.15:1);
    var izM=izT>0?2.5:1;if(izT>0)izT=0;var pB3=perB();if(cntT>0)cntT=0;var dmg=(selC===3?(relT>0?20:15):7*izM)*fxMul(CA.f?CA:CF)*dm*permD*lvlD()*mg*(crit?(extHit?1.85:2):1)*pm*fbS.b*(e.t==='c'&&iron?2:1)*pB3;if(sl1){es2.push({x:e.x,y:e.y,vx:Math.cos(th2)*7,vy:Math.sin(th2)*7,tt:1.4,kind:'pen',w:0.5,d:dmg*0.2,r:0.9,cc:'#FFFFFF',fn:null})}
    e.hp-=dmg;e.fl=0.09;e.x+=Math.cos(th2)*0.35;e.y+=Math.sin(th2)*0.35;e.fl=0.14;affixOnHit(e,dmg,e.x,e.y,th2,s3,crit,extHit);
    if(selC===0)e.slow=0.5;var hb1=hitAx(px,py,th2);if(hb1>=0)doAxis(hb1);if(selC===6){e.jy=(e.jy||0)+1;if(e.jy>=3){e.jy=0;var jd=e.boss?e.hm*0.15:e.hp;e.hp-=jd;e.fl=0.15;dmgTxt(e.x,e.y,'咒杀','#E8F0FF');boom(e.x,e.y,'#E8F0FF',16);ring(e.x,e.y,'#E8F0FF',0.5,8,0.4)}}if(selC===4&&fGainT>0){e.bleed=2;spark(e.x,e.y,'#E040FB',6,5,2)}
    if(selC===9){combo++;comboT=1.5;if(combo>comboMax)comboMax=combo;if(blackT>0&&Math.random()<0.12)blast(e.x,e.y,1.6,14);if(suT>0)blast(e.x,e.y,1.8,10)}
    if(selC===8&&huT>0)hp=Math.min(hpm,hp+dmg*0.3);
    shk=Math.max(shk,crit?2.2:1.2);tone(crit?520:320,crit?0.09:0.06,'square',crit?0.09:0.06,crit?260:180);
    dmgTxt(e.x,e.y,Math.round(dmg),crit?'#FFA94D':(e.t==='g'?'#9FDCFF':'#E8F0FF'));
    spark(e.x,e.y,'#FFFFFF',5,5,1.6);ring(e.x,e.y,'#FFFFFF',0.15,4,0.2);
    if(cBk)cBkT=2;if(crit){ring(e.x,e.y,'#FFD84D',0.32,9,0.42);boom(e.x,e.y,'#FFD84D',9);spark(e.x,e.y,'#FFD84D',14,9,2.8);flashX(e.x,e.y,'#FFD84D',4);smoke(e.x,e.y,'rgba(60,45,20,.4)',2)}
    boom(e.x,e.y,t.c,crit?7:4);
    if(e.t==='m'){e.ms=(e.ms||0)+1;if(e.ms>=3){e.ms=0;var mh2=e.hm*0.25;mkE('w',e.x+0.6,e.y,mh2).sp=1.8;mkE('w',e.x-0.6,e.y,mh2).sp=1.8;boom(e.x,e.y,'#E040FB',10);shk=Math.max(shk,2)}}
    if(at>=0&&!hitOnce){skHit(at,e.x,e.y,th2);hitOnce=true}
    if(e.hp<=0)kill(e)
   }}}}
function fire(){if(selC===3||fireCd>0)return;var t=TPL[sel],mkMimic=mimicT>0?1:0,cost=mimicT>0||infT>0?0:t.cost(pr);if(st!=='play'||c<cost){if(st==='play'&&cFl<=0){cFl=0.35;initAC();tone(110,0.12,'square',0.06,55);shk=Math.max(shk,.6)}return;}c-=cost;if(rf1&&Math.random()<0.3)c=Math.min(cm,c+cost);fireCd=0.55*rto*(cycBo&&fxProp(CF).cyc?0.75:1)*(ov1?0.8:1);if(mimicT>0)mimicT=0;
 initAC();tone(160+Math.random()*80,0.09,'sawtooth',0.07,520);
 var th2=mA()+Math.PI*rev,pr2={k:pr.k,b:pr.b,a:pr.a,h:pr.h,A:pr.A,w:pr.w,ph:pr.ph},m2=mkMimic?mimic:0;mimic=0;
 cn2++;ws.push({t:sel,pr:pr2,sk:0,s:0,th:th2,hs:{},last:{},bt:0,m2:m2,at:att,sm:spdM[selC]*1.35*spdMul(CF,pr)*(spdB?1.5:1),mk:selC===7&&mkMimic?1:0,rt:rt1?0.5:0,rx:Math.random()*6.28,pul:(cyc2&&fxProp(CF).cyc&&cn2%2===0)?1:0});att=-1;
 px-=Math.cos(th2)*0.08;py-=Math.sin(th2)*0.08;
 boom(px,py,t.c,5);ring(px,py,t.c,0.18,5,0.3);spark(px,py,t.c,7,6,2.2);shk=Math.max(shk,1);
 if(dbl>0){var dblEff=dbl<=2?dbl:2+(dbl-2)*0.5;var dbN=Math.floor(dblEff)+(Math.random()<dblEff-Math.floor(dblEff)?1:0);for(var dv=1;dv<=dbN;dv++){var th3=th2+(dv-(dbN+1)/2)*0.09;ws.push({t:sel,pr:pr2,sk:0,s:0,th:th3,hs:{},last:{},bt:0,m2:m2,at:-1,sm:spdM[selC]*1.35*spdMul(CF,pr)*(spdB?1.5:1),mk:selC===7&&mkMimic?1:0,rt:rt1?0.5:0,rx:Math.random()*6.28})}}}
function dom(){if(f<fm||st!=='play')return;f=0;inv=Math.max(inv,0.3);domC=0;initAC();var dT=[220,180,320,440,260,300,520,200,240,560,340,280,460,240,680,420,300,360,200,260,180,480];tone(dT[selC],0.5,'sine',0.09,dT[selC]*2);tone(dT[selC]*1.5,0.5,'sine',0.07,dT[selC]*3);shk=5;ring(px,py,domCol[selC],0.5,18,0.7);flashX(px,py,domCol[selC],7);boom(px,py,domCol[selC],26);debris(px,py,domCol[selC],10);
 switch(selC){
  case 0:domT=3.5;for(var v0=es.length-1;v0>=0;v0--){var V0=es[v0];V0.stun=Math.max(V0.stun,0.8)}ring(px,py,'#4D9FFF',1,20,0.7);flash('无量空处');break;
  case 1:domT=2.5;domW=0;for(var v1=0;v1<8;v1++){var a1=v1*0.785;es2.push({x:px,y:py,vx:Math.cos(a1)*10,vy:Math.sin(a1)*10,tt:1.2,kind:'sk',d:24,cc:'#FF6B35',sp:7*1.35})}ring(px,py,'#FF6B35',0.8,16,0.6);flash('伏魔御厨子');break;
  case 2:shadowDomT=30;for(var j=0;j<6;j++){pets.push({t:'d',x:px+Math.cos(j)*2,y:py+Math.sin(j)*2,hp:34,hm:34,d:16,sp:3.4,t2:0,life:30})}for(var j2=0;j2<4;j2++){pets.push({t:'r',x:px,y:py,hp:3,hm:3,d:5,sp:5,t2:0,life:30,ad:Math.random()*6.28})}pets.push({t:'n',x:px,y:py,hp:60,hm:60,d:40,r:3,sp:0,t2:0,life:30,p:Math.random()*6.28});spark(px,py,'#22D3EE',30,12,3.4);flash('嵌合暗翳 · 按T与式神换位');break;
  case 3:relT=8;spark(px,py,'#FF4D4D',34,13,3.6);ring(px,py,'#FF4D4D',0.7,12,0.6);flash('天与咒缚 · 解放');break;
  case 4:domT=3;for(var v4=0;v4<obj.length;v4++){var O4=obj[v4];O4.sp=7;O4.atk=2;O4.t=Math.max(O4.t,3);var tg4=-1,td4=1e9;for(var te4=0;te4<es.length;te4++){var TE4=es[te4],tdd4=(TE4.x-O4.x)*(TE4.x-O4.x)+(TE4.y-O4.y)*(TE4.y-O4.y);if(tdd4<td4){td4=tdd4;tg4=te4}}if(tg4>=0){var TX4=es[tg4],tdx4=TX4.x-O4.x,tdy4=TX4.y-O4.y,tdl4=Math.sqrt(tdx4*tdx4+tdy4*tdy4)||1;O4.vx=tdx4/tdl4*O4.sp;O4.vy=tdy4/tdl4*O4.sp}else{O4.vx=0;O4.vy=-O4.sp}boom(O4.x,O4.y,'#FF4D4D',8)}ring(px,py,'#FF4D4D',0.8,16,0.6);flash('赤鳞跃动 · 血雨');break;
  case 5:domT=2.5;domW=0;for(var v5=es.length-1;v5>=0;v5--){var V5=es[v5];if(V5.mb>0){V5.mb=0;var md5=30*dm*permD*lvlD()*(1+0.3*skUp+permSk);V5.hp-=md5;V5.fl=0.1;dmgTxt(V5.x,V5.y,Math.round(md5),'#FF4D4D');boom(V5.x,V5.y,'#FF4D4D',12);if(V5.hp<=0)kill(V5)}}ring(px,py,'#FF4D4D',0.8,18,0.6);flash('共鸣 · 大咒术');break;
  case 6:domT=2.5;domW=0;for(var v6=es.length-1;v6>=0;v6--){var V6=es[v6];V6.stun=1}ring(px,py,'#E8F0FF',0.8,18,0.6);flash('禁言领域');break;
  case 7:domT=2.5;pets.push({t:'z',x:px+2,y:py,hp:80,hm:80,d:36,sp:4,t2:0,life:30});spark(px,py,'#EC4899',30,12,3.4);ring(px,py,'#EC4899',0.8,16,0.6);flash('真赝相爱');break;
  case 8:domT=2.5;for(var v8=es.length-1;v8>=0;v8--){var V8=es[v8];V8.deb=Math.max(V8.deb||0,1.8);V8.debT=3;V8.slow=0.6}ring(px,py,'#A78BFA',0.8,18,0.6);flash('自闭圆顿裹');break;
  case 9:domT=2.5;domW=0;blackT=10;spark(px,py,'#FFA94D',34,13,3.6);ring(px,py,'#FFA94D',0.8,14,0.6);flash('黑闪百连');break;
  case 10:domT=3;atkT=5;for(var v10=es.length-1;v10>=0;v10--){var V10=es[v10];V10.deb=Math.max(V10.deb||0,1.6);V10.debT=3}ring(px,py,'#8E6BF0',0.8,18,0.6);flash('加班地狱 · 十划全开');break;
  case 11:var vy11=10+1.5*pets.length,vc11=1+pets.length*0.4+curse*0.15;es2.push({x:px,y:py,vx:Math.cos(mA())*vy11,vy:Math.sin(mA())*vy11,tt:3.4,kind:'pen',w:2.6,d:55*vc11,r:2.4,cc:'#2ECC71'});for(var hz=0;hz<10;hz++){es2.push({x:px,y:py,vx:Math.cos(hz*0.628)*8*1.35,vy:Math.sin(hz*0.628)*8*1.35,tt:2,kind:'bl',sp:8})}var nlb=curseQ.length;for(var lb=0;lb<curseQ.length;lb++){libSum(curseQ[lb],px+Math.cos(lb*0.63)*1.5,py+Math.sin(lb*0.63)*1.5)}curseQ.length=0;curse=0;ring(px,py,'#2ECC71',0.9,18,0.6);flash('极之番 · 漩涡'+(nlb?' ×'+nlb:''));break;
  case 12:for(var tz2=es.length-1;tz2>=0;tz2--){var TZ2=es[tz2],tdz=Math.sqrt((TZ2.x-px)*(TZ2.x-px)+(TZ2.y-py)*(TZ2.y-py))||1;if(tdz<6){var tzv=(TZ2.x-px)/tdz*5,tzv2=(TZ2.y-py)/tdz*5;TZ2.x+=tzv;TZ2.y+=tzv2;TZ2.hp-=25*dm*permD*lvlD();TZ2.fl=0.1;dmgTxt(TZ2.x,TZ2.y,Math.round(25*dm*permD*lvlD()),'#E67E22');if(TZ2.hp<=0)kill(TZ2)}}ring(px,py,'#E67E22',0.8,16,0.6);flash('兄弟之领域');break;
  case 13:for(var hz2=0;hz2<10;hz2++){pets.push({t:'r',x:px,y:py,hp:3,hm:3,d:7,sp:6.5,t2:0,life:30,ad:Math.random()*6.28})}ring(px,py,'#7F8C8D',0.8,16,0.6);flash('黑鸟之海');break;
  case 14:domT=2.5;for(var v14=0;v14<8;v14++){var a14=v14*0.785;es2.push({x:px,y:py,vx:Math.cos(a14)*13,vy:Math.sin(a14)*13,tt:1.1,kind:'pen',w:0.7,d:20,r:1.2,cc:'#1ABC9C'})}ring(px,py,'#1ABC9C',0.8,16,0.6);flash('时胞月宫殿');break;
  case 15:for(var tz3=es.length-1;tz3>=0;tz3--){var TZ3=es[tz3],tdz2=Math.sqrt((TZ3.x-px)*(TZ3.x-px)+(TZ3.y-py)*(TZ3.y-py))||1;if(tdz2<5){TZ3.hp-=26*dm*permD*lvlD();TZ3.fl=0.1;if(TZ3.hp<=0)kill(TZ3)}}ring(px,py,'#F1C40F',0.9,16,0.6);flash('新阴流奥义');break;
  case 16:for(var mz=0;mz<12;mz++){var mza=Math.random()*6.28;es2.push({x:px,y:py,vx:Math.cos(mza)*9*1.35,vy:Math.sin(mza)*9*1.35,tt:2,kind:'pen',w:0.5,d:16,r:1,cc:'#8E44AD'})}ring(px,py,'#8E44AD',0.8,16,0.6);flash('傀儡炮阵');break;
  case 17:for(var tz4=es.length-1;tz4>=0;tz4--){var TZ4=es[tz4];TZ4.deb=1;TZ4.debT=3;TZ4.stun=0.5;TZ4.hp-=18*dm*permD*lvlD();TZ4.fl=0.1;if(TZ4.hp<=0)kill(TZ4)}hp=Math.min(hpm,hp+40);ring(px,py,'#16A085',0.8,16,0.6);flash('大净化');break;
  case 18:for(var tz5=es.length-1;tz5>=0;tz5--){var TZ5=es[tz5],tdz3=Math.sqrt((TZ5.x-px)*(TZ5.x-px)+(TZ5.y-py)*(TZ5.y-py))||1;if(tdz3<4.5){TZ5.hp-=20*dm*permD*lvlD();TZ5.bleed=3;TZ5.fl=0.1;if(TZ5.hp<=0)kill(TZ5)}}ring(px,py,'#E74C3C',0.8,16,0.6);flash('血之海');break;
  case 19:for(var bz=0;bz<12;bz++){var bza=Math.random()*6.28,bzs=4+Math.random()*5;es2.push({x:px,y:py,vx:Math.cos(bza)*bzs*1.35,vy:Math.sin(bza)*bzs*1.35,tt:2.6,kind:'pen',w:0.5,d:20,r:1,cc:'#D35400'})}var bj=Math.random();if(bj<0.34){atkT=8;infT=6;flash('坐杀博徒 · 头奖: 无限咒力+普攻与函数强化')}else if(bj<0.67){f=Math.min(fm,f+60);flash('坐杀博徒 · 二奖: 领域再充')}else{hp=Math.min(hpm,hp+40);flash('坐杀博徒 · 三奖: 防壁恢复')}ring(px,py,'#D35400',0.8,16,0.6);break;
  case 20:var bd2=-1,br2=1e9;for(var qz9=0;qz9<es.length;qz9++){var QZ9=es[qz9];if(QZ9.hp<br2){br2=QZ9.hp;bd2=qz9}}if(bd2>=0){var EX=es[bd2];EX.hp-=Math.max(40,EX.hm*0.35)*dm*permD*lvlD();EX.fl=0.15;EX.stun=1.2;dmgTxt(EX.x,EX.y,'处刑','#3498DB');boom(EX.x,EX.y,'#3498DB',18);ring(EX.x,EX.y,'#3498DB',0.7,10,0.5);if(EX.hp<=0)kill(EX)}for(var tz6=es.length-1;tz6>=0;tz6--){var TZ6=es[tz6];TZ6.deb=Math.max(TZ6.deb||0,1.4);TZ6.debT=3;TZ6.slow=Math.max(TZ6.slow,0.4)}flash('诛伏赐死');break;
  case 21:for(var tz7=es.length-1;tz7>=0;tz7--){var TZ7=es[tz7],tdz5=Math.sqrt((TZ7.x-px)*(TZ7.x-px)+(TZ7.y-py)*(TZ7.y-py))||1;if(tdz5<5.5){TZ7.hp-=26*dm*permD*lvlD();TZ7.fl=0.12;TZ7.stun=0.8;spark(TZ7.x,TZ7.y,'#27AE60',12,7,2.6);dmgTxt(TZ7.x,TZ7.y,Math.round(26*dm*permD*lvlD()),'#27AE60');if(TZ7.hp<=0)kill(TZ7)}}ring(px,py,'#27AE60',1,16,0.6);flash('幻兽琥珀 · 大放电');break;}}
function p2seg(px0,py0,ex1,ey1,px2,py2){var vx=ex1-px0,vy=ey1-py0,wx=px2-px0,wy=py2-py0,c1=vx*wx+vy*wy,c2=vx*vx+vy*vy,b2=c1/Math.max(1e-5,c2);b2=Math.max(0,Math.min(1,b2));var bx=px0+b2*vx,by=py0+b2*vy;return (bx-px2)*(bx-px2)+(by-py2)*(by-py2)}
function axisDmg(HX,dm2){var eA=null,eB=null,eAd=1e9,eBd=1e9;for(var axq=0;axq<es.length;axq++){var AXQ=es[axq],ddA=(AXQ.x-HX.x1)*(AXQ.x-HX.x1)+(AXQ.y-HX.y1)*(AXQ.y-HX.y1),ddB=(AXQ.x-HX.x2)*(AXQ.x-HX.x2)+(AXQ.y-HX.y2)*(AXQ.y-HX.y2);if(ddA<eAd){eAd=ddA;eA=AXQ}if(ddB<eBd){eBd=ddB;eB=AXQ}}if(eA){var axd1=dm2*dm*permD*lvlD()*(axB?1.3:1);eA.hp-=axd1;eA.fl=0.12;dmgTxt(eA.x,eA.y,Math.round(axd1),'#8E6BF0');if(eA.hp<=0)kill(eA);if(eB&&eB!==eA){var axd2=dm2*dm*permD*lvlD()*(axB?1.3:1);eB.hp-=axd2;eB.fl=0.12;dmgTxt(eB.x,eB.y,Math.round(axd2),'#8E6BF0');if(eB.hp<=0)kill(eB)}}}
function hitAx(x0,y0,th0){var hb=-1,hd=1e9;for(var hax=0;hax<axis.length;hax++){var HAX=axis[hax];if(HAX.c>0)continue;var dd2=p2seg(x0,y0,x0+Math.cos(th0)*3.5,y0+Math.sin(th0)*3.5,HAX.px,HAX.py);if(dd2<hd){hd=dd2;hb=hax}}if(hb>=0&&hd<0.55)return hb;return -1}
function doAxis(hb){var HX=axis[hb];axisDmg(HX,64*(HX.hi?2.5:1));boom(HX.px,HX.py,'#8E6BF0',22);spark(HX.px,HX.py,'#8E6BF0',24,11,3.2);ring(HX.px,HX.py,'#8E6BF0',0.8,14,0.5);shk=Math.max(shk,3.5);tone(300,0.2,'square',0.1,150);HX.c=0.5}
function swapPet(){if(st!=='play'||selC!==2||shadowDomT<=0){flash('仅领域·嵌合暗翳期间可用');return}var pi=-1,pd=1e9;for(var i2=0;i2<pets.length;i2++){var pe2=pets[i2],pd2=(pe2.x-px)*(pe2.x-px)+(pe2.y-py)*(pe2.y-py);if(pd2>0.04&&pd2<pd){pd=pd2;pi=i2}}if(pi<0){flash('无式神可换位');return}var SX=pets[pi],tmpX=px,tmpY=py;px=SX.x;py=SX.y;SX.x=tmpX;SX.y=tmpY;inv=Math.max(inv,0.5);SX.hp=Math.min(SX.hm,SX.hp+10);spark(px,py,'#22D3EE',22,10,3);spark(SX.x,SX.y,'#22D3EE',22,10,3);ring(px,py,'#22D3EE',0.6,10,0.45);ring(SX.x,SX.y,'#22D3EE',0.6,10,0.45);flash('影法 · 式神换位');tone(880,0.16,'sine',0.09,440)}
function tryDash(){if(st!=='play'||dashT>0||dashCd>0)return;if(selC!==3&&c<10)return;if(selC!==3)c-=10;
 initAC();tone(480,0.13,'sine',0.07,180);var mkx=(kd[68]?1:0)-(kd[65]?1:0),mky=(kd[87]?1:0)-(kd[83]?1:0);
 if(mkx!==0||mky!==0)dashA=Math.atan2(mky,mkx);else dashA=mA();
 dashT=0.2;dashCd=0.7;inv=0.3;dashBuf=0.22;boom(px,py,'#E8F0FF',7)}
function aim(i){if(st!=='play')return;var skk=ch().sk;if(skCd[i]>0)return;var s=skk[i];
 if(s.t==='self'){skUse(i);return}
 if(selC!==3&&infT<=0&&c<s.c+fxCost(CS))return;if(selC!==3&&infT<=0)c-=Math.ceil((s.c+fxCost(CS))*(fam&&(pets.length>0||curse>0)?0.7:1));skCd[i]=s.cd;att=i;skSel=i;updHud()}
function forceSk(i){if(st!=='play'||att!==i)return;var s=ch().sk[i];att=-1;skSel=-1;skCd[i]=s.cd;initAC();tone(340,0.15,'sawtooth',0.09,120);var tpa=mA();skHit(i,px+Math.cos(tpa)*4,py+Math.sin(tpa)*4,tpa);updHud();flash(ch().n+' · '+s.n)}
function cancelSk(){if(att>=0){att=-1;skSel=-1;updHud()}else if(st==='sk'){skSel=-1;st='play';updHud()}}
function skUse(i){if(st!=='play')return;var skk=ch().sk,s=skk[i];if(selC===21&&i===0&&amU>0){flash('幻兽琥珀 · 已消耗');tone(160,0.2,'square',0.08,80);updHud();return}
 if(selC!==3&&infT<=0&&!(selC===20&&i===2))c-=Math.ceil((s.c+fxCost(CS))*(fam&&(pets.length>0||curse>0)?0.7:1));skCd[i]=s.cd;initAC();tone(340,0.15,'sawtooth',0.09,120);
 var tpa=mA(),dx=Math.cos(tpa),dy=Math.sin(tpa),uMul=1+0.3*skUp+permSk;
 switch(selC){
  case 0:skT=2;skX=px;skY=py;spark(px,py,'#4D9FFF',30,10,3.2);ring(px,py,'#4D9FFF',0.4,7,0.5);boom(px,py,'#4D9FFF',20);shk=3;tone(520,0.4,'sine',0.12,880);break;
  case 4:if(i===1){var nb2=findNear();if(blk.length>0){var nbs=blk.length;for(var bm=0;bm<blk.length;bm++){var BK2=blk[bm];es2.push({x:BK2.x,y:BK2.y,vx:0,vy:0,tt:2,kind:'sk',d:20,cc:'#E040FB',sp:6*1.35});spark(BK2.x,BK2.y,'#E040FB',10,6,2)}blk.length=0;shk=Math.max(shk,2);flash('血操 · 血块冲击 ×'+nbs);tone(200,0.25,'sawtooth',0.09,80)}else{flash('血操 · 无血液可操纵');tone(160,0.15,'square',0.08,80)}}
   else{var nbh=blk.length;if(nbh>0){for(var bm2=0;bm2<nbh;bm2++){hp=Math.min(hpm,hp+5)}blk.length=0}spT=2.6;atkT=3;fGainT=2.6;spark(px,py,'#E040FB',22,8,2.8);ring(px,py,'#E040FB',0.5,6,0.4);flash('赤鳞跃动 · 血刃疾走'+(nbh>0?' 吸收×'+nbh:''))}
  break;
  case 5:if(i===1){var hitM=0;for(var m0=es.length-1;m0>=0;m0--){var M=es[m0];if(M.mb>0){var mbN=M.mb;M.mb=0;var md=(30+22*mbN)*dm*permD*lvlD()*uMul;M.hp-=md;M.fl=0.1;spark(M.x,M.y,'#FF4D4D',18,9,3);ring(M.x,M.y,'#FF4D4D',0.6,9,0.4);dmgTxt(M.x,M.y,Math.round(md),'#FF4D4D');boom(M.x,M.y,'#FF4D4D',16);hitM++;
    for(var m1=es.length-1;m1>=0;m1--){var M2=es[m1];if(M2!==M&&Math.sqrt((M2.x-M.x)*(M2.x-M.x)+(M2.y-M.y)*(M2.y-M.y))<2){M2.hp-=15*dm*permD*lvlD();M2.fl=0.09;dmgTxt(M2.x,M2.y,Math.round(15*dm*permD*lvlD()),'#FFA94D');if(M2.hp<=0)kill(M2)}}if(M.hp<=0)kill(M)}}
   if(hitM){shk=3}else{flash('无标记 · 先用术式1刻印');noise(0.15,0.12);tone(160,0.15,'square',0.08,90)}}
  break;
  case 6:if(i===1){for(var r0=es.length-1;r0>=0;r0--){var R0=es[r0],rv=Math.sqrt((R0.x-px)*(R0.x-px)+(R0.y-py)*(R0.y-py))||1,rdmg=30*dm*permD*lvlD()*uMul;R0.hp-=rdmg;R0.fl=0.09;spark(R0.x,R0.y,'#E8F0FF',8,6,2);dmgTxt(R0.x,R0.y,Math.round(rdmg),'#E8F0FF');R0.x+=((R0.x-px)/rv)*4;R0.y+=((R0.y-py)/rv)*4;if(R0.hp<=0)kill(R0)}shk=2.5;ring(px,py,'#E8F0FF',1,11,0.5);boom(px,py,'#E8F0FF',18);es3.push({x:px,y:py,r:2.2,t:2,kind:'slow'});tone(300,0.25,'sine',0.1,120)}
   else{blast(px,py,4,65);spark(px,py,'#E8F0FF',30,11,3.4);ring(px,py,'#E8F0FF',0.6,12,0.55);for(var s1=es.length-1;s1>=0;s1--){es[s1].stun=1}setTimeout(function(){blast(px,py,2.6,32);ring(px,py,'#E8F0FF',0.4,8,0.4);for(var s2=es.length-1;s2>=0;s2--){es[s2].stun=0.5}},350)}
  break;
  case 7:if(i===1){mimic=1;mimicT=3;spark(px,py,'#EC4899',20,7,2.6);flash('模仿 · 里香之眼: 函数追踪×2')}else{blast(px,py,3,60);spark(px,py,'#EC4899',34,12,3.6);ring(px,py,'#EC4899',0.6,13,0.5);shk=4;boom(px,py,'#EC4899',26);setTimeout(function(){blast(px,py,2,30);ring(px,py,'#EC4899',0.4,9,0.4)},400)}
  break;
  case 8:if(i===1){fGainT=2.6;huT=3;spark(px,py,'#A78BFA',22,8,2.8);ring(px,py,'#A78BFA',0.5,7,0.4);flash('魂变 · 受击-40%')}
  break;
  case 9:if(i===0){blackT=8;spark(px,py,'#FF4D4D',18,8,2.6);tone(720,0.25,'sawtooth',0.1,160);flash('黑闪 · 普攻强化')}else{suT=6;spark(px,py,'#FF2D2D',26,10,3);ring(px,py,'#FF2D2D',0.6,10,0.5);tone(120,0.4,'sawtooth',0.1,60);flash('宿傩解放')}
  break;
  case 10:if(i===1){fGainT=2.6;atkT=3;for(var axz=0;axz<axis.length;axz++){axisDmg(axis[axz],16)}spark(px,py,'#8E6BF0',22,8,2.8);ring(px,py,'#8E6BF0',0.5,7,0.4);flash('加班 · 数轴共振')}break;
  case 12:if(i===1){atkT=4;spT=1.6;spark(px,py,'#E67E22',20,8,2.8);ring(px,py,'#E67E22',0.5,7,0.4);flash('兄弟连携 · 伤害与移速强化')}break;
  case 14:if(i===2){dashT=0.35;dashA=mA();inv=Math.max(inv,0.2);spark(px,py,'#1ABC9C',20,8,2.8);ring(px,py,'#1ABC9C',0.5,7,0.4);flash('瞬步 · 投射突进')}break;
  case 15:if(i===2){izT=5;spark(px,py,'#F1C40F',20,8,2.8);ring(px,py,'#F1C40F',0.5,7,0.4);flash('居合 · 蓄势 5s')}break;
  case 16:if(i===2){atkT=10;spT=1.8;spark(px,py,'#8E44AD',26,10,3.4);ring(px,py,'#8E44AD',0.6,9,0.5);ring(px,py,'#F1C40F',0.9,14,0.7);flash('傀儡强化 · 10秒');tone(520,0.3,'square',0.09,260)}break;
  case 17:if(i===0){hp=Math.min(hpm,hp+30);ring(px,py,'#16A085',0.6,9,0.45);spark(px,py,'#16A085',20,8,2.8);flash('反转术式 · 回复')}else if(i===1){huT=3;surgT=4;fGainT=2;spark(px,py,'#16A085',22,8,2.8);ring(px,py,'#16A085',0.5,7,0.4);flash('手术 · 治疗翻倍')}break;
  case 18:if(i===2){var bnn=blk.length;if(bnn>0){for(var bx0=blk.length-1;bx0>=0;bx0--){var BX0=blk[bx0];for(var gx0=0;gx0<es.length;gx0++){var GX0=es[gx0],bx2d=(GX0.x-BX0.x)*(GX0.x-BX0.x)+(GX0.y-BX0.y)*(GX0.y-BX0.y);if(bx2d<6.25){GX0.hp-=22*(blkB?1.5:1)*dm*permD*lvlD()*uMul;GX0.fl=0.1;dmgTxt(GX0.x,GX0.y,Math.round(22*(blkB?1.5:1)*dm*permD*lvlD()*uMul),'#E74C3C');if(GX0.hp<=0)kill(GX0)}}boom(BX0.x,BX0.y,'#E74C3C',12);spark(BX0.x,BX0.y,'#E74C3C',10,7,2.4)}blk.length=0;ring(px,py,'#E74C3C',0.7,12,0.5);shk=Math.max(shk,2);tone(200,0.25,'sawtooth',0.1,100);flash('超新星 · 引爆血块×'+bnn)}else{flash('无血块可引爆');tone(160,0.15,'square',0.08,80)}}break;
  case 19:if(i===1){var gb=Math.random()<0.5;if(gb){blast(px,py,3.6,95);c=Math.min(cm,c+20);flash('一掷 · 押中! 大爆+返还')}else{blast(px,py,1.6,18);hp=Math.max(1,hp-10);flash('一掷 · 押失! 反噬')}spark(px,py,'#D35400',30,11,3.4);ring(px,py,'#D35400',0.7,12,0.5);shk=3;tone(240,0.3,'square',0.1,120)}else if(i===2){var rk=Math.random();if(rk<0.33){atkT=3;flash('拉霸机 · 攻击!')}else if(rk<0.66){huT=3;flash('拉霸机 · 防御!')}else{f=Math.min(fm,f+30);flash('拉霸机 · 领域充能!')}spark(px,py,'#D35400',16,7,2.4)}break;
  case 20:if(i===2){var jg=-1,jgD=1e9;for(var gg=0;gg<es.length;gg++){var GG=es[gg],gdd=(GG.x-px)*(GG.x-px)+(GG.y-py)*(GG.y-py);if(gdd<jgD){jgD=gdd;jg=gg}}if(jg>=0){var GX=es[jg],gA={h:9,j:5,z:10,n:8,w:5,b:14,g:6,c:6,d:5,q:4}[GX.t]||4,gDmg=Math.round(gA*12*dm*permD*lvlD()*uMul);GX.hp-=gDmg;GX.fl=0.15;GX.stun=1.2;dmgTxt(GX.x,GX.y,'判决·'+gDmg,'#3498DB');boom(GX.x,GX.y,'#3498DB',18);ring(GX.x,GX.y,'#3498DB',0.7,10,0.5);flash('处刑人之剑 · 以攻判决');tone(220,0.3,'sawtooth',0.09,110);shk=Math.max(shk,2);if(GX.hp<=0)kill(GX)}else{flash('处刑人之剑 · 无对象')}}break;
  case 21:if(i===0){if(amU>0){flash('幻兽琥珀 · 已消耗');tone(160,0.2,'square',0.08,80)}else{amU=1;suT=8;spark(px,py,'#27AE60',26,10,3);ring(px,py,'#27AE60',0.6,10,0.5);tone(140,0.4,'sawtooth',0.1,70);flash('幻兽琥珀 · 生涯一次的变身')}}else if(i===2){for(var lz=0;lz<es.length;lz++){var LZ=es[lz],ldz=Math.sqrt((LZ.x-px)*(LZ.x-px)+(LZ.y-py)*(LZ.y-py))||1;if(ldz<4){LZ.hp-=20*dm*permD*lvlD()*uMul;LZ.fl=0.09;spark(LZ.x,LZ.y,'#27AE60',12,7,2.4);dmgTxt(LZ.x,LZ.y,Math.round(20*dm*permD*lvlD()*uMul),'#27AE60');if(LZ.hp<=0)kill(LZ)}}ring(px,py,'#27AE60',0.7,12,0.5);blast(px,py,4,30);flash('放电')}break}
 flash(ch().n+' · '+s.n);updHud()}
function skHit(i,x,y,th2){var uMul=1+0.3*skUp+permSk;if(skc2)skcT=2;
 switch(selC){
  case 0:if(i===0){skT=2;skX=x;skY=y;spark(x,y,'#4D9FFF',30,10,3.2);ring(x,y,'#4D9FFF',0.4,7,0.5);boom(x,y,'#4D9FFF',20);shk=3;tone(520,0.4,'sine',0.12,880)}
   else if(i===1){blast(x,y,2.6,50);spark(x,y,'#FFA94D',26,11,3.2);ring(x,y,'#FFA94D',0.6,10,0.45);tone(620,0.2,'sawtooth',0.1,180);boom(x,y,'#FFA94D',22);for(var p3=es.length-1;p3>=0;p3--){var P3=es[p3],pd3=Math.sqrt((P3.x-x)*(P3.x-x)+(P3.y-y)*(P3.y-y))||1;if(pd3<2.6){P3.x+=(P3.x-x)/pd3*2.2;P3.y+=(P3.y-y)/pd3*2.2}}}
   else{es2.push({x:x,y:y,vx:Math.cos(th2)*10*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*10*1.35*spdMul(CS,csPr),tt:2.8,kind:'zi',w:2.4,d:48,r:3.2,cc:'#9B59F5',last:{}});spark(x,y,'#9B59F5',26,12,3.4);ring(x,y,'#9B59F5',0.7,9,0.5);boom(x,y,'#9B59F5',14);tone(140,0.4,'sawtooth',0.1,600)}
  break;
  case 1:if(i===0){es2.push({x:x,y:y,vx:Math.cos(th2)*14,vy:Math.sin(th2)*14,tt:3.2,kind:'pen',w:1.3,d:42,r:2,cc:'#FFFFFF',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});ring(x,y,'#FFFFFF',0.7,9,0.45);setTimeout(function(){var sx3=x+Math.cos(th2)*2.8,sy3=y+Math.sin(th2)*2.8;blast(sx3,sy3,1.7,26);spark(sx3,sy3,'#FFFFFF',14,7,2.4)},150);setTimeout(function(){var sx4=x+Math.cos(th2)*5.6,sy4=y+Math.sin(th2)*5.6;blast(sx4,sy4,1.9,22);spark(sx4,sy4,'#FFFFFF',14,7,2.4);tone(240,0.18,'square',0.08,480)},340);flash('空间斩 · 长刀光三段')}else if(i===1){es2.push({x:x,y:y,vx:Math.cos(th2)*7,vy:Math.sin(th2)*7,tt:3,kind:'sk',d:70,cc:'#FF6B35',sp:7*1.35});spark(x,y,'#FF6B35',16,8,2.8);tone(400,0.2,'square',0.09,200)}else{bm={th:th2,fn:CS.f||null,pr:csPr,tt:0.6,ox:x,oy:y,d:80,R:85,w:5,cc:'#FF8C00',last:{}};for(var w3=0;w3<6;w3++){var w3x=x+Math.cos(th2)*((w3+1)*1.7),w3y=y+Math.sin(th2)*((w3+1)*1.7);es3.push({x:w3x,y:w3y,r:2.6,t:4.5,kind:'fire'});spark(w3x,w3y,'#FF8C00',10,7,2.4);boom(w3x,w3y,'#FF8C00',8)}ring(x,y,'#FF8C00',0.9,12,0.5);flash('开 · 大光柱');tone(70,0.5,'sawtooth',0.12,35)}
  break;
  case 2:if(i===0){pets.push({t:'d',x:x,y:y,hp:30,hm:30,d:20,sp:3.2,t2:0,life:30});pets.push({t:'d',x:x+0.4,y:y+0.4,hp:30,hm:30,d:20,sp:3.2,t2:0});spark(x,y,'#22D3EE',14,7,2.4);boom(x,y,'#22D3EE',10);tone(560,0.12,'square',0.08,280)}
   else if(i===1){for(var j=0;j<5;j++){pets.push({t:'r',x:x,y:y,hp:3,hm:3,d:8,sp:5,t2:0,life:30,ad:Math.random()*6.28});boom(x,y,'#AEEA00',3)}spark(x,y,'#AEEA00',16,7,2.4);tone(620,0.12,'square',0.07,310)}
   else{pets.push({t:'n',x:x,y:y,hp:40,hm:40,d:28,r:3,sp:0,t2:0,life:30,p:Math.random()*6.28});spark(x,y,'#EAB308',20,9,3);ring(x,y,'#EAB308',0.6,8,0.45);tone(300,0.3,'sawtooth',0.1,600);boom(x,y,'#EAB308',12)}
  break;
  case 3:if(i===0){blast(x,y,3.2,75);spark(x,y,'#FF4D4D',28,11,3.4);ring(x,y,'#FF4D4D',0.8,12,0.5);tone(340,0.3,'sawtooth',0.12,120);for(var k3=es.length-1;k3>=0;k3--){var K3=es[k3],kd3=Math.sqrt((K3.x-x)*(K3.x-x)+(K3.y-y)*(K3.y-y))||1;if(kd3<3.2){K3.x+=(K3.x-x)/kd3*2.6;K3.y+=(K3.y-y)/kd3*2.6}}}
   else if(i===1){for(var a3=0;a3<3;a3++){setTimeout(function(){blast(x,y,1.3,20);spark(x,y,'#FF4D4D',10,7,2)},a3*80)}tone(260,0.2,'square',0.09,500)}else{es2.push({x:x,y:y,vx:Math.cos(th2)*10*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*10*1.35*spdMul(CS,csPr),tt:2.5,kind:'pen',w:0.7,d:45,r:1.2,deb:1,cc:'#FF4D4D',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});spark(x,y,'#FF4D4D',12,8,2.4);tone(240,0.15,'square',0.08,720)}
  break;
  case 4:var bk0=-1,bkd0=1e9;for(var bkq=0;bkq<blk.length;bkq++){var BKQ=blk[bkq],bkdq=(BKQ.x-px)*(BKQ.x-px)+(BKQ.y-py)*(BKQ.y-py);if(bkdq<bkd0){bkd0=bkdq;bk0=bkq}}if(bk0>=0){var BK0=blk[bk0];blk.splice(bk0,1);es2.push({x:BK0.x,y:BK0.y,vx:Math.cos(th2)*7.5*spdMul(CS,csPr),vy:Math.sin(th2)*7.5*spdMul(CS,csPr),tt:4,kind:'bl'});spark(BK0.x,BK0.y,'#E040FB',14,7,2.4);flash('穿血 · 血弹')}else{hp=Math.max(1,hp-5);es2.push({x:x,y:y,vx:Math.cos(th2)*7.5*spdMul(CS,csPr),vy:Math.sin(th2)*7.5*spdMul(CS,csPr),tt:4,kind:'bl'});spark(x,y,'#FF4D4D',14,7,2.4);flash('穿血 · 自损发射')}break;
  case 5:if(i===0){var ng=-1,nd=1e9;for(var q0=0;q0<es.length;q0++){var Q=es[q0],dq=(Q.x-x)*(Q.x-x)+(Q.y-y)*(Q.y-y);if(dq<nd){nd=dq;ng=q0}}if(ng>=0){es[ng].mb=Math.min(3,(es[ng].mb||0)+1);spark(es[ng].x,es[ng].y,'#FF4D4D',14,7,2.4);dmgTxt(es[ng].x,es[ng].y,'标记 ×'+es[ng].mb,'#FF4D4D');boom(es[ng].x,es[ng].y,'#FF4D4D',8)}}
   else{es2.push({x:x,y:y,vx:Math.cos(th2)*10*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*10*1.35*spdMul(CS,csPr),tt:2.5,kind:'pen',w:0.8,d:45,r:1.6,mb:1,cc:'#FF4D4D',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});spark(x,y,'#FF4D4D',12,8,2.4);boom(x,y,'#FF4D4D',10);tone(300,0.2,'sawtooth',0.09,600);tone(600,0.12,'sine',0.06,300)}
  break;
  case 6:blast(x,y,2.4,22);ring(x,y,'#E8F0FF',0.5,9,0.4);spark(x,y,'#E8F0FF',16,8,2.6);tone(660,0.2,'square',0.09,220);for(var s0=es.length-1;s0>=0;s0--){var S0=es[s0];if(Math.sqrt((S0.x-x)*(S0.x-x)+(S0.y-y)*(S0.y-y))<2.4){S0.stun=1.5;S0.slow=1}}break;
  case 7:pets.push({t:'z',x:x,y:y,hp:60,hm:60,d:26,sp:3.5,t2:0,life:30});spark(x,y,'#EC4899',20,8,2.8);ring(x,y,'#EC4899',0.6,8,0.45);tone(280,0.3,'sawtooth',0.1,140);boom(x,y,'#EC4899',14);break;
  case 8:if(i===0){var nd0=-1,ndd=1e9;for(var q1=0;q1<es.length;q1++){var N1=es[q1],d1=(N1.x-x)*(N1.x-x)+(N1.y-y)*(N1.y-y);if(d1<ndd){ndd=d1;nd0=q1}}if(nd0>=0){es[nd0].deb=Math.min(2.2,(es[nd0].deb||0)+0.3);es[nd0].debT=3;spark(es[nd0].x,es[nd0].y,'#22D3EE',14,7,2.4);dmgTxt(es[nd0].x,es[nd0].y,'弱化 ×'+((es[nd0].deb*10)|0)/10,'#22D3EE');boom(es[nd0].x,es[nd0].y,'#22D3EE',8)}}
   else{var np=-1,ndd2=1e9;for(var q2=0;q2<es.length;q2++){var N2=es[q2],d2=(N2.x-x)*(N2.x-x)+(N2.y-y)*(N2.y-y);if(d2<ndd2){ndd2=d2;np=q2}}if(np>=0){var NP2=es[np];es.splice(np,1);pets.push({t:'p',x:NP2.x,y:NP2.y,hp:NP2.hm,hm:NP2.hm,d:18,sp:3,t2:0,life:30});spark(NP2.x,NP2.y,'#A78BFA',22,9,3);boom(NP2.x,NP2.y,'#A78BFA',16);flash('傀儡化');tone(200,0.25,'sawtooth',0.09,80)}}
  break;
  case 9:for(var h0=0;h0<5;h0++){var hx=x+Math.cos(th2)*(1.2+h0*0.55),hy=y+Math.sin(th2)*(1.2+h0*0.55);blast(hx,hy,1.4,16);spark(hx,hy,'#FFD84D',10,7,2.2);boom(hx,hy,'#FFD84D',5);for(var h9=es.length-1;h9>=0;h9--){var H9=es[h9],hd9=Math.sqrt((H9.x-hx)*(H9.x-hx)+(H9.y-hy)*(H9.y-hy))||1;if(hd9<1.4){H9.x+=(H9.x-hx)/hd9*1.8;H9.y+=(H9.y-hy)/hd9*1.8}}}ring(x,y,'#FFD84D',0.6,9,0.4);shk=2.5;tone(320,0.2,'square',0.09,640);break;
  case 10:if(i===0){var nq=-1,nqd=1e9;for(var qz=0;qz<es.length;qz++){var QZ=es[qz],dz0=(QZ.x-x)*(QZ.x-x)+(QZ.y-y)*(QZ.y-y);if(dz0<nqd){nqd=dz0;nq=qz}}if(nq>=0){var S10=es[nq],s10i=-1,s10d=1e9;for(var qz2=0;qz2<es.length;qz2++){if(qz2===nq)continue;var QZ2=es[qz2],dz2=(QZ2.x-S10.x)*(QZ2.x-S10.x)+(QZ2.y-S10.y)*(QZ2.y-S10.y);if(dz2<s10d&&dz2<49){s10d=dz2;s10i=qz2}}if(s10i>=0){axis.push({id1:S10.id,id2:es[s10i].id,x1:S10.x,y1:S10.y,x2:es[s10i].x,y2:es[s10i].y,px:S10.x+(es[s10i].x-S10.x)*0.3,py:S10.y+(es[s10i].y-S10.y)*0.3,c:0,hi:1,t:5});boom(S10.x,S10.y,'#8E6BF0',12);spark(S10.x,S10.y,'#8E6BF0',14,7,2.4);flash('十划 · 刻印数轴');tone(380,0.2,'square',0.09,190)}else{es[nq].deb=Math.min(2,(es[nq].deb||0)+0.5);es[nq].debT=3;spark(es[nq].x,es[nq].y,'#8E6BF0',14,7,2.4);dmgTxt(es[nq].x,es[nq].y,'弱点 ×'+es[nq].deb,'#8E6BF0');boom(es[nq].x,es[nq].y,'#8E6BF0',8)}}}else{var hc=-1,hcd=1e9;for(var hci=0;hci<axis.length;hci++){var HCI=axis[hci],hcdd=(HCI.px-x)*(HCI.px-x)+(HCI.py-y)*(HCI.py-y);if(hcdd<hcd){hcd=hcdd;hc=hci}}if(hc>=0&&hcd<6){var HZ=axis[hc];axisDmg(HZ,46);axis.splice(hc,1);boom(x,y,'#8E6BF0',14);spark(x,y,'#8E6BF0',18,9,2.8);ring(x,y,'#8E6BF0',0.6,9,0.45);flash('追击 · 斩断数轴');tone(520,0.16,'square',0.09,260)}else{for(var zz=0;zz<5;zz++){var zxx=x+Math.cos(th2)*(1+zz*0.7),zyy=y+Math.sin(th2)*(1+zz*0.7);blast(zxx,zyy,1.3,18);spark(zxx,zyy,'#8E6BF0',8,6,2);boom(zxx,zyy,'#8E6BF0',4)}ring(x,y,'#8E6BF0',0.5,8,0.4);tone(440,0.15,'square',0.08,220)}}break;
  case 11:if(i===0){es2.push({x:x,y:y,vx:Math.cos(th2)*11*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*11*1.35*spdMul(CS,csPr),tt:2.4,kind:'pen',w:1,d:40,r:1.7,cc:'#2ECC71',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});spark(x,y,'#2ECC71',14,8,2.6);ring(x,y,'#2ECC71',0.5,7,0.4);tone(520,0.15,'square',0.08,260)}else if(i===1){var csn=Math.min(4,curseQ.length);if(csn>0){for(var qw=0;qw<csn;qw++){var LT1=curseQ.pop();libSum(LT1,x,y)}curse=curseQ.length;flash('咒灵群 · 释放库存×'+csn);spark(x,y,'#2ECC71',14,7,2.4)}else{flash('咒灵库已空');tone(160,0.15,'square',0.08,80)}}else{pets.push({t:'z',x:x,y:y,hp:70,hm:70,d:32,r:2.2,sp:3.6,t2:0,life:30});spark(x,y,'#2ECC71',20,9,3);ring(x,y,'#2ECC71',0.6,8,0.45);tone(280,0.3,'sawtooth',0.1,140);boom(x,y,'#2ECC71',12)}break;
  case 12:if(i===0){var ng2=-1,nd2=1e9;for(var q5=0;q5<es.length;q5++){var Q5=es[q5],dq2=(Q5.x-x)*(Q5.x-x)+(Q5.y-y)*(Q5.y-y);if(dq2<nd2){nd2=dq2;ng2=q5}}if(ng2>=0){var SW=es[ng2],sx0=SW.x,sy0=SW.y;SW.x=px;SW.y=py;px=sx0;py=sy0;SW.hp-=18*dm*permD*lvlD()*uMul;SW.fl=0.1;spark(px,py,'#E67E22',20,9,3);ring(px,py,'#E67E22',0.6,9,0.45);dmgTxt(SW.x,SW.y,Math.round(18*dm*permD*lvlD()*uMul),'#E67E22');boom(px,py,'#E67E22',12);tone(420,0.2,'square',0.09,210)}}else{if(!rock){var rl=Math.sqrt((x-px)*(x-px)+(y-py)*(y-py))||1,rvy=(y-py)/rl*12;es2.push({x:px,y:py,vx:(x-px)/rl*12,vy:rvy,tt:0.6,kind:'pen',w:0.9,d:12,r:1.2,cc:'#E67E22'});rock={x:x,y:y};spark(x,y,'#E67E22',12,7,2.4);flash('掌击 · 石块待发 再按与石块换位');tone(280,0.18,'square',0.09,140)}else{var rkx=rock.x,rky=rock.y;px=rkx;py=rky;rock=null;inv=Math.max(inv,0.3);spark(px,py,'#E67E22',22,10,3);ring(px,py,'#E67E22',0.6,10,0.45);flash('不义游戏 · 石块换位');tone(420,0.2,'square',0.09,210);shk=Math.max(shk,2)}}break;
  case 13:if(i===0){for(var q6=0;q6<6;q6++){pets.push({t:'r',x:x,y:y,hp:3,hm:3,d:7,sp:6,t2:0,ad:Math.random()*6.28});boom(x,y,'#7F8C8D',2)}spark(x,y,'#7F8C8D',14,7,2.4)}else if(i===1){es2.push({x:x,y:y,vx:Math.cos(th2)*10*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*10*1.35*spdMul(CS,csPr),tt:2.5,kind:'pen',w:0.8,d:42,r:1.6,cc:'#7F8C8D',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});spark(x,y,'#7F8C8D',12,8,2.4)}else{var ok0=findNear();if(ok0>=0){es2.push({x:x,y:y,vx:0,vy:0,tt:2.2,kind:'sk',d:70,cc:'#7F8C8D',sp:9*1.35});spark(x,y,'#7F8C8D',18,9,2.8);tone(320,0.2,'square',0.09,160)}else{blast(x,y,2,20)}}tone(300,0.15,'square',0.08,450);break;
  case 14:
    if(i===0){stT=1;flash('投射 · 时停一秒');ring(px,py,'#1ABC9C',0.6,9,0.45);spark(px,py,'#1ABC9C',16,8,2.6);tone(880,0.12,'square',0.07,220)}else if(i===1){
      for(var z3=0;z3<es.length;z3++){var Z3=es[z3],z3d=Math.sqrt((Z3.x-x)*(Z3.x-x)+(Z3.y-y)*(Z3.y-y));
        if(z3d<2.5){Z3.stun=Math.max(Z3.stun,1);Z3.deb=Math.min(2,(Z3.deb||0)+0.6);Z3.debT=3;spark(Z3.x,Z3.y,'#1ABC9C',12,7,2.4);dmgTxt(Z3.x,Z3.y,'易伤','#1ABC9C');boom(Z3.x,Z3.y,'#1ABC9C',8)}
      }
      ring(x,y,'#1ABC9C',0.7,9,0.45);tone(380,0.18,'square',0.08,190)
    }
    break;
  case 15:if(i===0){for(var q8=0;q8<es.length;q8++){var Q8=es[q8],qdx=Q8.x-x,qdy=Q8.y-y,qd8=Math.sqrt(qdx*qdx+qdy*qdy)||1;if(qd8<3){Q8.x+=qdx/qd8*2.6;Q8.y+=qdy/qd8*2.6}}blast(x,y,3,30);ring(x,y,'#F1C40F',0.6,10,0.45);spark(x,y,'#F1C40F',18,9,2.8);tone(520,0.15,'square',0.08,260)}else if(i===1){for(var z4=0;z4<3;z4++){var z4x=x+Math.cos(th2)*(1+z4*0.7),z4y=y+Math.sin(th2)*(1+z4*0.7);blast(z4x,z4y,1.4,14);spark(z4x,z4y,'#F1C40F',8,6,2)}ring(x,y,'#F1C40F',0.5,8,0.4);tone(390,0.15,'square',0.08,195)}break;
  case 16:if(i===0){es2.push({x:x,y:y,vx:Math.cos(th2)*14*1.35*spdMul(CS,csPr),vy:Math.sin(th2)*14*1.35*spdMul(CS,csPr),tt:1.8,kind:'pen',w:1.1,d:48,r:1.8,cc:'#8E44AD',fn:CS.f||null,ox:x,oy:y,th:th2,pr2:csPr,s2:0,hm:CS.f?fxMul(CS):1});spark(x,y,'#8E44AD',16,9,2.8);ring(x,y,'#8E44AD',0.6,8,0.45);tone(640,0.14,'square',0.08,160)}else if(i===1){bm={th:th2,fn:CS.f||null,pr:csPr,tt:0.5,ox:px,oy:py,d:70,R:26,w:3.2,cc:'#8E44AD',last:{}};for(var lk=1;lk<=10;lk++){spark(px+Math.cos(th2)*lk*1.6,py+Math.sin(th2)*lk*1.6,'#8E44AD',5,4,0.5)}ring(x,y,'#8E44AD',0.7,9,0.5);boom(x,y,'#8E44AD',12);flash('三重大祓炮 · 激光');tone(980,0.25,'square',0.08,490);tone(490,0.2,'sine',0.06,980)}break;
  case 17:for(var q9=es.length-1;q9>=0;q9--){var Q9=es[q9],qd9=Math.sqrt((Q9.x-x)*(Q9.x-x)+(Q9.y-y)*(Q9.y-y));if(qd9<3){Q9.deb=1;Q9.debT=2;Q9.hp-=14*dm*permD*lvlD()*uMul;Q9.fl=0.1;dmgTxt(Q9.x,Q9.y,Math.round(14*dm*permD*lvlD()*uMul),'#16A085');spark(Q9.x,Q9.y,'#16A085',12,7,2.4);if(Q9.hp<=0)kill(Q9)}}ring(x,y,'#16A085',0.6,9,0.45);blast(x,y,3,20);tone(660,0.2,'square',0.08,330);break;
  case 18:if(i===0){es2.push({x:x,y:y,vx:Math.cos(th2)*8*spdMul(CS,csPr),vy:Math.sin(th2)*8*spdMul(CS,csPr),tt:3,kind:'bl'});spark(x,y,'#E74C3C',14,7,2.4);tone(320,0.15,'sawtooth',0.08,900)}else if(i===1){bm={th:th2,fn:CS.f||null,pr:csPr,tt:0.5,ox:px,oy:py,d:70,R:26,w:3.2,cc:'#E74C3C',last:{}};for(var xl=1;xl<=10;xl++){spark(px+Math.cos(th2)*xl*1.6,py+Math.sin(th2)*xl*1.6,'#E74C3C',5,4,0.5)}ring(x,y,'#E74C3C',0.7,9,0.5);boom(x,y,'#E74C3C',12);flash('穿血 · 激光');tone(980,0.25,'square',0.08,490);tone(490,0.2,'sine',0.06,980)}break;
  case 19:if(i===0){for(var z5=0;z5<5;z5++){var z5a=Math.random()*6.28,z5s=5+Math.random()*4;es2.push({x:x,y:y,vx:Math.cos(z5a)*z5s*1.35,vy:Math.sin(z5a)*z5s*1.35,tt:2.4,kind:'pen',w:0.5,d:18,r:1,cc:'#D35400'});spark(x,y,'#D35400',4,5,1.6)}ring(x,y,'#D35400',0.5,8,0.4);tone(480,0.14,'square',0.08,240)}break;
  case 20:if(i===0){var nq2=-1,nqd2=1e9;for(var qz2=0;qz2<es.length;qz2++){var QZ2=es[qz2],dz2=(QZ2.x-x)*(QZ2.x-x)+(QZ2.y-y)*(QZ2.y-y);if(dz2<nqd2){nqd2=dz2;nq2=qz2}}if(nq2>=0){var TZ=es[nq2];TZ.hp-=48*dm*permD*lvlD()*uMul;TZ.fl=0.12;TZ.stun=1;dmgTxt(TZ.x,TZ.y,Math.round(48*dm*permD*lvlD()*uMul),'#3498DB');ring(TZ.x,TZ.y,'#3498DB',0.6,8,0.4);boom(TZ.x,TZ.y,'#3498DB',16);tone(220,0.2,'sawtooth',0.09,110);if(TZ.hp<=0)kill(TZ)}}else if(i===1){var nq3=-1,nqd3=1e9;for(var qz3=0;qz3<es.length;qz3++){var QZ3=es[qz3],dz3=(QZ3.x-x)*(QZ3.x-x)+(QZ3.y-y)*(QZ3.y-y);if(dz3<nqd3){nqd3=dz3;nq3=qz3}}if(nq3>=0){es[nq3].deb=Math.min(2,(es[nq3].deb||0)+0.6);es[nq3].debT=3;es[nq3].stun=0.5;spark(es[nq3].x,es[nq3].y,'#3498DB',14,7,2.4);dmgTxt(es[nq3].x,es[nq3].y,'没收', '#3498DB');boom(es[nq3].x,es[nq3].y,'#3498DB',8);tone(260,0.16,'sawtooth',0.08,130)}}break;
  case 21:if(i===1){for(var qa=es.length-1;qa>=0;qa--){var QA=es[qa],qda=Math.sqrt((QA.x-x)*(QA.x-x)+(QA.y-y)*(QA.y-y))||1;if(qda<2){QA.hp-=30*dm*permD*lvlD()*uMul*(suT>0?1.5:1);QA.fl=0.12;QA.stun=0.4;dmgTxt(QA.x,QA.y,Math.round(30*dm*permD*lvlD()*uMul*(suT>0?1.5:1)),'#27AE60');spark(QA.x,QA.y,'#27AE60',16,8,2.6);if(QA.hp<=0)kill(QA)}}ring(x,y,'#27AE60',0.5,7,0.4);tone(540,0.18,'square',0.09,270);shk=2}break;
 }
 flash('术式 · '+ch().sk[i].n);updHud()}
function findNear(){var b=-1,bd=1e9;for(var i=0;i<es.length;i++){var e=es[i],d=(e.x-px)*(e.x-px)+(e.y-py)*(e.y-py);if(d<bd){bd=d;b=i}}return b}
function findObj(){var b=-1,bd=1e9;for(var i=0;i<obj.length;i++){var e=obj[i],d=Math.sqrt((px-e.x)*(px-e.x)+(py-e.y)*(py-e.y));if(d<bd){bd=d;b=i}}return b}
function blast(x,y,r,dmg){boom(x,y,'#FFD84D',14);smoke(x,y,'rgba(70,55,30,.5)',4);shk=Math.max(shk,2.5);noise(0.25,0.16);
 for(var i=es.length-1;i>=0;i--){var e=es[i],dx=e.x-x,dy=e.y-y;if(dx*dx+dy*dy<r*r){var bd=Math.round(dmg*dm*permD*lvlD()*(1+0.3*skUp+permSk));e.hp-=dmg*dm*permD*lvlD()*(1+0.3*skUp+permSk);e.fl=0.09;dmgTxt(e.x,e.y,bd,'#FFD84D');if(e.hp<=0)kill(e)}}if(sksp){for(var i2=es.length-1;i2>=0;i2--){var e2=es[i2],dx2=e2.x-x,dy2=e2.y-y;if(dx2*dx2+dy2*dy2<(r*2.2)*(r*2.2)&&!(dx2*dx2+dy2*dy2<r*r)){e2.hp-=dmg*0.3*dm*permD*lvlD()*(1+0.3*skUp+permSk);e2.fl=0.07;dmgTxt(e2.x,e2.y,Math.round(dmg*0.3*dm*permD*lvlD()*(1+0.3*skUp+permSk)),'#FFD84D');if(e2.hp<=0)kill(e2)}}}}
function pen(w,dmg,r){boom(px,py,'#FFFFFF',10);
 es2.push({x:px,y:py,vx:Math.cos(th)*10,vy:Math.sin(th)*10,tt:2.5,kind:'pen',w:w,d:dmg,r:r,cc:'#EC4899'})}
function dropColor(kind){return kind==='exp'?'#7DF9FF':kind==='part'?'#2ECC71':kind==='finger'?'#FF8C00':kind==='page'?'#FFB02E':'#FF6B6B'}
function armExpToast(){clearTimeout(lastExpTimer);lastExpTimer=setTimeout(function(){var el=lastExpToast;if(!el)return;el.classList.add('out');setTimeout(function(){if(el&&el.parentNode)el.parentNode.removeChild(el);if(lastExpToast===el)lastExpToast=null},380)},1600)}
function makeToast(kind,text,color){var box=$('lootFeed');if(!box)return null;while(box.children.length>=5)box.removeChild(box.firstChild);var d=document.createElement('div');d.className='lootToast';d.style.setProperty('--lc',color||'#2ECC71');d.textContent=text;box.appendChild(d);setTimeout(function(){d.classList.add('out');setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},380)},1900);return d}
function lootToast(kind,text,color,inc){var box=$('lootFeed');if(!box)return;
 if(kind==='exp'){
  if(lastExpToast&&lastExpToast.parentNode===box&&!lastExpToast.classList.contains('out')){lastExpN+=(inc||1);lastExpToast.textContent='✦ 经验 +'+lastExpN;armExpToast();return}
  while(box.children.length>=5)box.removeChild(box.firstChild);
  var ed=document.createElement('div');ed.className='lootToast';ed.style.setProperty('--lc',color||'#7DF9FF');ed.textContent='✦ 经验 +'+(inc||1);box.appendChild(ed);lastExpToast=ed;lastExpN=(inc||1);armExpToast();return}
 makeToast(kind,text,color)}
function spawnDrop(kind,x,y,val){
 if(loot.length>90)return null;
 var a=Math.random()*6.283,sp=kind==='exp'?1.2+Math.random()*1.6:1.9+Math.random()*1.6;
 var L={kind:kind,x:x,y:y,z:0.35,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,vz:kind==='exp'?4.4+Math.random()*1.8:5.3+Math.random()*2,val:val==null?1:val,age:0,magDelay:kind==='exp'?0.38:0.5,rot:(Math.random()-.5)*7,id:++lootSeq};
 loot.push(L);
 if(kind!=='exp')ring(x,y,dropColor(kind),0.28,6,0.34);
 return L}
function updLoot(dt){
 for(var i=loot.length-1;i>=0;i--){var L=loot[i];L.age+=dt;
  if(L.age<L.magDelay){
   L.x+=L.vx*dt;L.y+=L.vy*dt;L.z+=L.vz*dt;L.vz-=18*dt;
   if(L.z<=0){L.z=0;if(L.vz<-1.2){L.vz=-L.vz*0.42;L.vx*=0.6;L.vy*=0.6}else{L.vz=0;L.vx*=0.78;L.vy*=0.78}}
   if(L.x<-ARX+0.3){L.x=-ARX+0.3;L.vx*=-0.4}if(L.x>ARX-0.3){L.x=ARX-0.3;L.vx*=-0.4}
   if(L.y<-ARY+0.3){L.y=-ARY+0.3;L.vy*=-0.4}if(L.y>ARY-0.3){L.y=ARY-0.3;L.vy*=-0.4}
  }else{
   var dx=px-L.x,dy=py-L.y,dd=Math.sqrt(dx*dx+dy*dy)||1,pull=Math.min(26,7+(L.age-L.magDelay)*24);
   L.x+=dx/dd*pull*dt;L.y+=dy/dd*pull*dt;L.z+=(0.55-L.z)*Math.min(1,12*dt);
   if(dd<0.55+pull*dt*1.2){collectDrop(L);loot.splice(i,1);continue}
  }
  if(L.age>25)loot.splice(i,1)}
}
function checkLvl(){var lv3=lvl();if(lv3>lastLvl){lastLvl=lv3;if(st==='play')talPick()}}
function collectDrop(L){
 var k=L.kind,cc=dropColor(k);
 if(k==='exp'){
  var gain=L.val||1,oldExp=exp,added=0,ov=0;
  if(oldExp<LV_T[LV_MAX-1]){added=Math.min(gain,LV_T[LV_MAX-1]-oldExp);exp=oldExp+added;ov=gain-added}else{ov=gain}
  if(ov>0){expOver+=ov;dm*=Math.pow(1.005,ov);lootToast('over','✦ 经验溢出 +'+ov+' → 伤害 +'+(ov*0.5).toFixed(1)+'%','#FFD84D');flash('经验溢出 · 伤害 +'+(ov*0.5).toFixed(1)+'%')}
  if(added>0){spark(px,py,'#7DF9FF',5,4,1.8);tone(900+Math.min(280,added*70),0.05,'sine',0.04,1280);lootToast('exp','',cc,added);var le=$('fLv');if(le){le.classList.remove('pulse');void le.offsetWidth;le.classList.add('pulse')}}
  checkLvl();
 }else if(k==='part'){
  var pn=L.val;hand.push(pn);newPk.push(pn);dmgTxt(px,py+0.8,'获得零件 '+pn,'#2ECC71');ring(px,py,'#2ECC71',0.25,8,0.35);spark(px,py,'#2ECC71',12,6,2.2);tone(660,0.08,'triangle',0.08,990);
  lootToast('part','◆ 获得零件 '+pn,'#2ECC71');
 }else if(k==='finger'){
  fn=Math.min(20,fn+1);dmgTxt(px,py+0.8,'宿傩手指 +1','#FF8C00');ring(px,py,'#FF8C00',0.3,8,0.4);spark(px,py,'#FF8C00',12,7,2.3);tone(880,0.12,'sine',0.07,1320);
  lootToast('finger','◆ 宿傩手指 +1','#FF8C00');
 }else if(k==='page'){
  pages++;dmgTxt(px,py+0.8,'函数残页','#FFB02E');boom(px,py,'#FFB02E',8);tone(760,0.1,'triangle',0.07,1140);
  var pu=Math.min(5,Math.floor(pages/5)),pp0=pg.length;while(pg.length<pu)pg.push(pg.length);svPg();var ul=pg.length-pp0;
  if(ul>0){flash('函数模板解锁 ×'+ul);ring(px,py,'#FFB02E',0.4,8,0.4)}
  lootToast('page','◆ 函数残页 +1'+(ul?' · 模板解锁×'+ul:''),'#FFB02E');
 }else if(k==='scroll'){
  fn=Math.min(20,fn+3);permSk+=0.1;flash('术式残页 · 术式威力 +10%');boom(px,py,'#FF4D4D',34);ring(px,py,'#FF4D4D',0.4,12,0.5);noise(0.5,0.22);slowT=Math.max(slowT,0.65);shk=Math.max(shk,6);tone(90,0.5,'triangle',0.1,36);
  lootToast('scroll','★ 术式残页 · 威力 +10%','#FF6B6B');
 }
}
function kill(e){var i=es.indexOf(e);if(i<0)return;es.splice(i,1);kl++;spawnDrop('exp',e.x,e.y,expGain);if(exp2&&Math.random()<0.1)spawnDrop('exp',e.x+0.4,e.y,expGain);hsT=Math.max(hsT||0,0.045);
 if(pup&&Math.random()<0.08)pets.push({t:'p',x:e.x,y:e.y,hp:20,hm:20,d:10,sp:3,t2:0,life:30});if(selC===1)spT=2;if(selC===11&&!e.boss&&curse<12+cqB*4&&Math.random()<0.12){curseQ.push(e.t);curse=curseQ.length;dmgTxt(e.x,e.y,'咒灵入库','#2ECC71');boom(e.x,e.y,'#2ECC71',8)}if(selC===8&&(e.deb>0||e.t==='p'))hp=Math.min(hpm,hp+3);if(selC===13)c=Math.min(cm,c+4);if(selC===17)hp=Math.min(hpm,hp+(surgT>0?4:2));if(selC===7&&domT>0)hp=Math.min(hpm,hp+3);if(selC===11&&domT>0)c=Math.min(cm,c+6);
 if(e.el){spawnDrop('exp',e.x-0.4,e.y,2);randDropPart(e.x+0.3,e.y);if(Math.random()<0.15)spawnDrop('finger',e.x,e.y,1);boom(e.x,e.y,'#FFD84D',18);slowT=Math.max(slowT,0.2);shk=Math.max(shk,2.5);
  if(e.af==='split'){var shp=Math.max(5,e.hm*0.22);for(var spk=0;spk<2;spk++){var se=mkE('w',e.x+(spk?0.55:-0.55),e.y,shp);se.sp=Math.min(3.3*ms,Math.max(se.sp,1.9))}boom(e.x,e.y,'#FF9F43',10)}
  if(e.af==='burn'){es3.push({x:e.x,y:e.y,r:1.6,t:3.2,kind:'burn'});boom(e.x,e.y,'#FF6B35',14);ring(e.x,e.y,'#FF6B35',1.2,8,0.5)}}
 if(e.t==='s'){var h=e.hm*0.35;mkE('w',e.x+0.5,e.y,h).sp=1.9;mkE('w',e.x-0.5,e.y,h).sp=1.9}
 if(e.boss){spawnDrop('scroll',e.x,e.y,1);boom(e.x,e.y,'#FF4D4D',30);noise(0.5,0.22);slowT=Math.max(slowT,0.65);shk=Math.max(shk,6)}
 if(e.k){kD=1;fn=0;permD=1.5;flash('两面宿傩 封印 · 伤害+50%')}
 if(Math.random()<(selC===4?0.5:0.25)){obj.push({x:e.x,y:e.y,t:5})}
 if(Math.random()<0.06){spawnDrop('finger',e.x+0.25,e.y,1)}
 if(!e.boss&&Math.random()<(pg2?0.18:0.09)){spawnDrop('page',e.x,e.y,1)}
 if(!e.boss&&Math.random()<(ptM?0.25:0.15)){randDropPart(e.x,e.y)}
 boom(e.x,e.y,e.boss?'#FF4D4D':(e.t==='r'?'#F472B6':e.t==='x'?'#FFA94D':e.t==='g'?'#9FDCFF':'#C44DFF'),e.boss?24:10);
 spark(e.x,e.y,'#FFFFFF',10,9,2.6);ring(e.x,e.y,e.boss?'#FF4D4D':'#C44DFF',0.3,7,0.32);
 debris(e.x,e.y,e.boss?'#FF4D4D':'#C44DFF',e.boss?16:7);flashX(e.x,e.y,'#FFFFFF',4.5);smoke(e.x,e.y,'rgba(26,20,40,.7)',e.boss?4:2,0.04);
 c=Math.min(cm,c+8+(kl2||0)+(kl3||0));if(wlR){wlC=(wlC||0)+1;if(wlC>=5){wlC=0;hp=Math.min(hpm,hp+5)}}f=Math.min(fm,f+Math.max(2,5*(1-0.02*wv)))}
function hurt(n){if(inv>0)return;hp-=n*(suT>0?0.7:1)*(huT>0?0.6:1);hitT=0.4;shk=Math.max(shk,2.5);noise(0.18,0.16);boom(px,py,'#FF4D4D',12);ring(px,py,'#FF4D4D',0.24,8,0.34);spark(px,py,'#FFFFFF',6,7,2);debris(px,py,'#FF4D4D',5);inv=Math.max(inv,0.45);if(cnt)cntT=3;if(selC===3)atkT=3;if(selC===4&&blk.length<10){blk.push({x:px,y:py,r:Math.random()*1.2*(blkB?1.5:1),t:25});boom(px,py,'#E040FB',10);dmgTxt(px,py,'血液','#E040FB')}if(selC===18&&blk.length<10){blk.push({x:px,y:py,r:Math.random()*1.2*(blkB?1.5:1),t:25,cc:'#E74C3C'});boom(px,py,'#E74C3C',10);dmgTxt(px,py,'血液','#E74C3C')}if(hp<=0){hp=0;gameOver()}}
function dmgTxt(x,y,txt,cc){if(tb.length>80)return;tb.push({x:x,y:y,t:txt,cc:cc||'#E8F0FF',a:0.75,vy:1.6})}
function boom(x,y,cc,n){if(pt.length>600)return;for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=2+Math.random()*5;pt.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:0.5,cc:cc,sz:1+Math.random()*2.2})}}
function spark(x,y,cc,n,sp,maxSz){if(pt.length>600)return;for(var i=0;i<n;i++){var a=Math.random()*6.28,s=(sp||6)*(0.4+Math.random()*0.8);pt.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0.4+Math.random()*0.3,cc:cc,sz:(maxSz||3)*(0.5+Math.random())})}}
function ring(x,y,cc,r,vr,t){if(pt.length>600)return;pt.push({x:x,y:y,vx:0,vy:0,ring:1,r:r,vr:vr,t:t,cc:cc})}
function debris(x,y,cc,n){if(pt.length>600)return;for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=3+Math.random()*7;pt.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2.5,t:0.6+Math.random()*0.5,cc:cc,sz:1.2+Math.random()*1.8,g:26,rot:Math.random()*6.28,rv:(Math.random()-0.5)*14,sq:1})}}
function smoke(x,y,cc,n,m){if(pt.length>600)return;for(var i=0;i<n;i++){var a=Math.random()*6.28,sp=(0.4+Math.random()*1.1)*(m||1);pt.push({x:x+Math.cos(a)*1.6*(m||1),y:y+Math.sin(a)*1.6*(m||1),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-1.1*(m||1),t:0.5+Math.random()*0.6,cc:cc,sz:(2.2+Math.random()*2.6)*(m||1),g:-4,fad:1})}}
function flashX(x,y,cc,sz){pt.push({x:x,y:y,vx:0,vy:0,t:0.16,cc:cc,cx:1,cw:sz||3})}
function upPt(dt){for(var i=pt.length-1;i>=0;i--){var p=pt[i];p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.ring){p.r+=p.vr*dt}else{if(p.g)p.vy+=p.g*dt;p.vx*=0.86;p.vy*=0.86;if(p.rv)p.rot=(p.rot||0)+p.rv*dt}if(p.t<=0)pt.splice(i,1)}
 for(var j=tb.length-1;j>=0;j--){var q=tb[j];q.a-=dt*1.5;q.y-=q.vy*dt;if(q.a<=0)tb.splice(j,1)}}
function gameOver(){st='over';tuiV();var h=$('ovhead');h.className='';h.innerHTML='<div class="over">领域崩溃</div>';
 var mh3=Math.floor(tm/60),sh3=Math.floor(tm%60);
 $('picks').style.cssText='display:flex;gap:10px;flex-wrap:wrap;justify-content:center;max-width:520px';
 $('picks').innerHTML=[['抵达层数','层',wv,'#4D9FFF'],['存活时间','',mh3+'分'+sh3+'秒','#34D399'],['击杀','',kl,'#FF6B35'],['宿傩手指','',Math.min(20,fn),'#FF8C00'],['最高连击','',comboMax,'#FFD84D']].map(function(a){return '<div style="flex:1;min-width:120px;background:linear-gradient(180deg,#131A2C,#0F1524);border:1px solid #1E2A44;border-top:2px solid '+a[3]+';border-radius:8px;padding:10px;text-align:center"><div style="font-size:10px;color:#C7D2E8;letter-spacing:1px">'+a[0]+'</div><div style="font-size:22px;font-weight:700;color:'+a[3]+';margin-top:4px;font-variant-numeric:tabular-nums">'+a[2]+'</div></div>'}).join('');
 for(var i3=newPk.length-1;i3>=0;i3--){var j3=Math.floor(Math.random()*(i3+1));var tq=newPk[i3];newPk[i3]=newPk[j3];newPk[j3]=tq}var kn=Math.min(newPk.length,Math.ceil(Math.random()*2)),kp=[];for(var i4=0;i4<kn;i4++){prt.push(newPk[i4]);kp.push(newPk[i4])}svPrt();
 $('ovfoot').innerHTML='<h4>'+ch().n+' · '+ch().j+' · 战斗结束</h4>'+(kp.length?'<p style="margin:6px 0 0;font-size:12px;color:#2ECC71">保留零件 → 仓库: '+kp.join(' ')+'</p>':'<p style="margin:6px 0 0;font-size:12px;color:#B9C6DA">无新零件保留</p>');$('rst').style.display='block';$('ov').classList.add('show');updHud()}
function row(title,opts,cur,cb){var d=document.createElement('div');d.style.cssText='display:flex;align-items:center;gap:8px;background:#0E1530;border:1px solid #1E2A44;border-radius:8px;padding:8px 12px;flex-wrap:wrap';
 d.innerHTML='<span style="font-size:13px;color:#DCE5F2;width:64px;flex-shrink:0;font-weight:600">'+title+'</span>';
 for(var i=0;i<opts.length;i++){(function(i){var b=document.createElement('button');b.textContent=opts[i];b.style.cssText='border:1px solid #E64545;background:#E64545;color:#FFFFFF;border-radius:6px;padding:5px 10px;font-size:12px;cursor:pointer';if(i===cur)b.style.cssText='border:1px solid #2A54B8;background:#3B6FE0;color:#FFFFFF;border-radius:6px;padding:5px 10px;font-size:12px;cursor:pointer;box-shadow:0 0 8px rgba(130,130,130,.3)';
  b.onclick=function(){cb(i);menu()};d.appendChild(b)})(i)}
 return d}
var curFx=0,FOS=[CF,CA,CS],FNM=['弹丸','近战','术式'];
function fxPick(){
 st='pick';tuiV();
 var ov=$('ov');if(ov)ov.classList.remove('show');
 var of=$('ovfoot');if(of)of.innerHTML='';
 var rs=$('rst');if(rs)rs.style.display='none';
 if(window.AXS_FX&&AXS_FX.openEditor){
  AXS_FX.openEditor('pick',function(){st='play';tuiV();updHud();if(RM.active)rmAfterPick();else wave()},curFx);
 }else{st='play';tuiV();wave()}
}
function buildCharPanel(L){
 L.innerHTML='<div class="chead"><h3>角色选择</h3><small>'+CH.length+' 名术师</small></div>';
 var bar=document.createElement('div');bar.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap';
 var pb=document.createElement('button');pb.type='button';pb.id='charPrev';pb.className='cmini';pb.textContent='◀ 上一个';pb.onclick=function(){pickChar(selC-1)};
 var idx=document.createElement('span');idx.style.cssText='font-size:11px;color:#C7D2E8;padding:0 2px';idx.textContent=(selC+1)+' / '+CH.length;
 var nb=document.createElement('button');nb.type='button';nb.id='charNext';nb.className='cmini';nb.textContent='下一个 ▶';nb.onclick=function(){pickChar(selC+1)};
 var rb=document.createElement('button');rb.type='button';rb.id='charRand';rb.className='cmini';rb.style.marginLeft='auto';rb.textContent='随机';rb.title='随机选择一名术师';rb.onclick=function(){var n=selC;if(CH.length>1){while(n===selC)n=Math.floor(Math.random()*CH.length)}pickChar(n)};
 bar.appendChild(pb);bar.appendChild(idx);bar.appendChild(nb);bar.appendChild(rb);L.appendChild(bar);

 var flt=document.createElement('div');flt.className='cfilters';flt.id='charFilters';
 var filters=['全部','近战','远程','召唤','辅助','爆发'];
 for(var fi=0;fi<filters.length;fi++){
  (function(f){
   var fb=document.createElement('button');fb.type='button';fb.className='cfilter'+(CH_FILTER===f?' on':'');fb.textContent=f;
   fb.onclick=function(){CH_FILTER=f;var _l=document.getElementById('charList');if(_l)window._axsCharScroll=_l.scrollTop;menu()};
   flt.appendChild(fb);
  })(filters[fi]);
 }
 L.appendChild(flt);

 var sw=document.createElement('div');sw.id='charSel';sw.className='charwrap';
 var c=CH[selC];
 var cd=document.createElement('div');cd.id='charCard';
 cd.style.setProperty('--cc',CRC[selC]);
 var roles=c.roles||(CH_META[selC]&&CH_META[selC].r)||[];
 var tags='';
 for(var ri=0;ri<roles.length;ri++)tags+='<span class="chTag">'+escH(roles[ri])+'</span>';
 tags+='<span class="chTag diff">难度 '+charStars(c.diff)+'</span>';
 var skHtml='';
 for(var si=0;si<c.sk.length;si++){
  var s=c.sk[si];
  skHtml+='<div class="chSkill"><span class="num">'+(si+1)+'</span>'+
   '<div class="sMain"><div class="sname">'+escH(s.n)+'</div><div class="sdesc">'+escH(s.d)+'</div></div>'+
   '<div class="smeta">'+(s.c===0?'无消耗':'咒力 '+s.c)+'<br>CD '+s.cd+'s</div></div>';
 }
 cd.innerHTML='<div class="chTop"><div class="chAv">'+escH(c.n[0])+'</div><div class="chHeadTxt">'+
  '<div class="chName">'+escH(c.n)+'</div>'+
  '<div class="chJutsu">'+escH(c.j)+' · '+escH(c.d)+'</div>'+
  '<div class="chTags">'+tags+'</div></div></div>'+
  '<div class="chTip">'+(c.tip?'玩法：'+escH(c.tip):'')+'</div>'+
  '<div class="chSkills">'+skHtml+'</div>'+
  '<div class="chDomain">领域 · '+escH(DOMAIN_NAMES[selC]||'')+'</div>';
 sw.appendChild(cd);L.appendChild(sw);

 var list=document.createElement('div');list.id='charList';
 var shown=0;
 for(var ci=0;ci<CH.length;ci++){
  var cc=CH[ci];var rr=cc.roles||[];
  if(CH_FILTER!=='全部'&&rr.indexOf(CH_FILTER)<0)continue;
  shown++;
  (function(i){
   var item=document.createElement('button');item.type='button';item.className='chItem'+(i===selC?' on':'');
   item.style.setProperty('--cc',CRC[i]);item.title=CH[i].n+' · '+CH[i].j+' · 点击切换';
   item.innerHTML='<i>'+escH(CH[i].n[0])+'</i><span>'+escH(CH[i].n)+'</span>';
   item.onclick=function(){pickChar(i)};
   list.appendChild(item);
  })(ci);
 }
 if(!shown)list.innerHTML='<div class="fedEmpty" style="grid-column:1/-1">该分类暂无角色</div>';
 L.appendChild(list);
 setTimeout(function(){var ll=document.getElementById('charList');if(ll&&window._axsCharScroll!=null)ll.scrollTop=window._axsCharScroll},0);

 var pbk=document.createElement('div');pbk.style.cssText='font-size:10px;color:#AFC2DC;margin-top:1px;line-height:1.55;border-top:1px dashed rgba(242,242,242,.25);padding-top:7px';
 pbk.innerHTML='零件仓库 ×'+prt.length+' · 基础件: x a + - ( 1<br>战斗中掉落零件，每 2 层可装配；死亡随机保留 1~2 个<br><span style="color:#8CC3FF">顶部“仓库”查看全部收藏与残页模板</span>';
 L.appendChild(pbk);
 L.appendChild(row('难度',['简单','普通','困难'],DIF,function(i){DIF=i}));
}
function menu(){st='menu';RM.active=false;RM.fight=false;RM.portal=null;tuiV();try{var _ofx='0:x<0|x:x>=0',_nfx='x<0:0|x';var ls=localStorage.getItem('axs_cf');if(ls===_ofx){ls=_nfx;localStorage.setItem('axs_cf',ls)}if(ls&&ls!==CF.s){CF.s=ls;parseFx(ls)}
 var ls2=localStorage.getItem('axs_cf2');if(ls2===_ofx){ls2=_nfx;localStorage.setItem('axs_cf2',ls2)}if(ls2&&ls2!==CA.s){parseFx(ls2,CA)}
 var ls3=localStorage.getItem('axs_cf3');if(ls3===_ofx){ls3=_nfx;localStorage.setItem('axs_cf3',ls3)}if(ls3&&ls3!==CS.s){parseFx(ls3,CS)}}catch(e){}if(!CF.f){CF.s='x^2+1';parseFx(CF.s)}updTpl();
 if(!localStorage.getItem('axs_eco_done')){var ck0=chkPrt(CF.s).concat(chkPrt(CA.s)).concat(chkPrt(CS.s));if(ck0.length){for(var i0=0;i0<ck0.length;i0++)if(prt.indexOf(ck0[i0])<0)prt.push(ck0[i0]);svPrt()}localStorage.setItem('axs_eco_done','1')}
 var m=$('picks');m.style.cssText='';m.innerHTML='';
 var cfg=document.createElement('div');cfg.id='cfg';
 var L=document.createElement('div');L.id='cfgChar';
 buildCharPanel(L);
 cfg.appendChild(L);
 var R=document.createElement('div');R.id='cfgMain';
 var go=document.createElement('button');go.id='goBtn';go.textContent='开始游戏';go.onclick=start;R.appendChild(go);
 var tools=document.createElement('div');tools.id='cfgTools';var tg=document.createElement('button');tg.className='cbtn';tg.textContent='新手引导';tg.onclick=function(){showGuide()};tools.appendChild(tg);var tc=document.createElement('button');tc.className='cbtn';tc.textContent='仓库 / 残页模板 / 收藏';tc.onclick=function(){openCol()};tools.appendChild(tc);var tfx=document.createElement('button');tfx.className='cbtn';tfx.id='fxEdBtn';tfx.textContent='函数编辑器';tfx.title='实时曲线 · 参数滑块 · 零件/模板';tfx.onclick=function(){if(window.axsOpenFxEditor)axsOpenFxEditor('menu')};tools.appendChild(tfx);R.appendChild(tools);
 var hr=document.createElement('hr');hr.id='cfgHr';R.appendChild(hr);
 var tabs=document.createElement('div');tabs.id='fxTabs';
 for(var ti=0;ti<3;ti++){(function(k){var tb=document.createElement('button');tb.className='fxtab'+(curFx===k?' on':'');tb.textContent=FNM[k];tb.onclick=function(){curFx=k;menu()};tabs.appendChild(tb)})(ti)}
 R.appendChild(tabs);
 var fx=document.createElement('div');fx.style.cssText='display:flex;flex-direction:column;gap:6px';
 var rw=document.createElement('div');rw.id='fxRow';
 var lb=document.createElement('span');lb.id='fxLbl';lb.textContent=FNM[curFx];
 var ip=document.createElement('input');ip.id='fxIn';ip.spellcheck=false;ip.value=FOS[curFx].s;
 var statEl=document.createElement('div');statEl.id='fxStat';
 rw.appendChild(lb);rw.appendChild(ip);fx.appendChild(rw);fx.appendChild(statEl);
 var pv=document.createElement('canvas');pv.id='pvCv';pv.width=960;pv.height=200;
 fx.appendChild(pv);R.appendChild(fx);
 var fo=FOS[curFx];
 function ue(){if(fo.err){statEl.textContent='✕ '+fo.err;statEl.style.color='#FF9A9A';statEl.style.fontWeight='700'}else if(fo.f){var ks=[];for(var i2=0;i2<fo.par.length;i2++)ks.push(fo.par[i2].k);var md=chkPrt(fo.s);var meta=[];var prp=fxProp(fo);if(prp.cyc)meta.push('周期');if(prp.ext)meta.push('极值×'+prp.ext);if(fo===CF){var cc=fxCrossCount();if(cc)meta.push('交点×'+cc)}statEl.textContent='✓ 可计算'+(ks.length?' · 参数: '+ks.join(', '):' · 无参数')+(md.length?' · 缺零件: '+md.join(' '):'')+(meta.length?' · '+meta.join(' · '):'');statEl.style.color=md.length?'#FFB07A':'#8FE3B0';statEl.style.fontWeight='400'}else{statEl.textContent='留空 = 使用默认';statEl.style.color='#B0BCD0'}}
 ip.oninput=function(){parseFx(this.value,fo);try{localStorage.setItem(['axs_cf','axs_cf2','axs_cf3'][curFx],this.value)}catch(e){};if(curFx===0)updTpl();pvFx(pv,fo);ue()};
 pvFx(pv,fo);ue();
 var fav=document.createElement('div');fav.id='cfgFav';
 var fa=document.createElement('button');fa.textContent='+收藏当前';fa.style.cssText='border:2px dashed rgba(242,242,242,.55);background:#3A3A3A;color:#F2F2F2;border-radius:6px;padding:4px 10px;font-size:11px;cursor:pointer';
 fa.onclick=function(){var e2=(fo.s||'').trim();if(!e2||!fo.f)return;if(FB.indexOf(e2)<0){FB.push(e2);if(FB.length>8)FB.shift();svFav();menu()}};
 fav.appendChild(fa);
 for(var fi=0;fi<FB.length;fi++){(function(s2){var w=document.createElement('span');w.className='fv';
  var fbt=document.createElement('button');fbt.textContent=s2;fbt.title=s2;fbt.onclick=function(){ip.value=s2;fo.s=s2;parseFx(s2,fo);if(curFx===0)updTpl();pvFx(pv,fo);ue()};
  var fdx=document.createElement('button');fdx.className='fx';fdx.textContent='×';fdx.onclick=function(){var k=FB.indexOf(s2);if(k>=0){FB.splice(k,1);svFav();menu()}};
  w.appendChild(fbt);w.appendChild(fdx);fav.appendChild(w)})(FB[fi])}
 var TPLb=TPL_LIST;
 var tplr=document.createElement('div');tplr.style.cssText='display:flex;gap:5px;align-items:center;flex-wrap:wrap';
 var tpll=document.createElement('span');tpll.style.cssText='font-size:11px;color:#B9C6DA';tpll.textContent='模板('+(pg.length>0?(pg.length+'/'+TPLb.length+' 已解锁'):'残页 ×'+pages)+')';
 tplr.appendChild(tpll);
 for(var tpi=0;tpi<TPLb.length;tpi++){(function(tpi){var tb2=document.createElement('button');tb2.textContent=TPLb[tpi];tb2.style.cssText='border:1px solid '+(pg.indexOf(tpi)>=0?'#2A54B8':'#586377')+';background:'+(pg.indexOf(tpi)>=0?'#EAF2FF':'#383838')+';color:'+(pg.indexOf(tpi)>=0?'#163B7A':'#D0D8E6')+';border-radius:4px;padding:3px 7px;font-size:11px;cursor:'+(pg.indexOf(tpi)>=0?'pointer':'not-allowed');
  if(pg.indexOf(tpi)>=0){tb2.onclick=function(){ip.value=TPLb[tpi];fo.s=TPLb[tpi];parseFx(TPLb[tpi],fo);if(curFx===0)updTpl();pvFx(pv,fo);ue()}}
  tplr.appendChild(tb2)})(tpi)}
 fx.appendChild(tplr);
 if(curFx===2){var skr=document.createElement('div');skr.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap';var skl=document.createElement('span');skl.style.cssText='font-size:11px;color:#A8A8A8;width:56px';skl.textContent='术式槽';skr.appendChild(skl);var skk=ch().sk;for(var sk2i=0;sk2i<3;sk2i++){(function(sk2i){var sb=document.createElement('button');sb.textContent=skk[sk2i].n;sb.title='函数弹命中时触发';sb.style.cssText='border:1px dashed rgba(242,242,242,.55);background:'+(skSlot[2]===sk2i?'#D9E9FF':'#2E2E2E')+';color:#F2F2F2;border-radius:5px;padding:3px 8px;font-size:11px;cursor:pointer';sb.onclick=function(){skSlot[2]=skSlot[2]===sk2i?-1:sk2i;svSk();menu()};skr.appendChild(sb)})(sk2i)}var sbo=document.createElement('button');sbo.textContent='无';sbo.style.cssText='border:1px dashed rgba(242,242,242,.55);background:'+(skSlot[2]<0?'#FFE9E9':'#2E2E2E')+';color:#F2F2F2;border-radius:5px;padding:3px 8px;font-size:11px;cursor:pointer';sbo.onclick=function(){skSlot[2]=-1;svSk();menu()};skr.appendChild(sbo);fx.appendChild(skr)}
 fx.appendChild(fav);R.appendChild(fx);
 var afr=document.createElement('div');afr.id='affRow';
 var afh=document.createElement('div');afh.className='affhead';afh.innerHTML='<span>函数词条 <small>已装备 '+aff.length+' / 3 · 命中时触发</small></span><small>点击切换装备，最多 3 个</small>';afr.appendChild(afh);
 var afchips=document.createElement('div');afchips.className='affchips';
 for(var ai=0;ai<AFFIXES.length;ai++){(function(a){
  var ab2=document.createElement('button');ab2.className='affchip'+(hasAff(a.id)?' on':'');ab2.type='button';ab2.title=a.d;
  ab2.innerHTML='<span class="ci" style="color:'+a.c+'">'+a.ic+'</span>'+a.n;
  ab2.onclick=function(){var res=toggleAffix(a.id);if(!res.ok){var hh=$('affHint');if(hh)hh.textContent=res.msg;return}menu()};
  afchips.appendChild(ab2);
 })(AFFIXES[ai])}
 afr.appendChild(afchips);
 var afstat=document.createElement('div');afstat.className='affstat';
 var pst0=fxProp(CF),cc0=fxCrossCount();
 afstat.innerHTML='当前弹丸函数：<b>'+(pst0.cyc?'周期函数':(pst0.m>0?'单调递增':pst0.m<0?'单调递减':'普通函数'))+'</b> · 极值点 '+pst0.ext+' 个 · 与近战/术式交点 <b>'+cc0+'</b> 个'+(cc0?'（交点连锁可触发）':'（在 近战/术式 槽填入函数可产生交点）');
 afr.appendChild(afstat);
 var afleg=document.createElement('div');afleg.className='afflegend';
 for(var al=0;al<AFFIXES.length;al++){var aa=AFFIXES[al];var rowd=document.createElement('div');rowd.className=hasAff(aa.id)?'on':'';rowd.innerHTML='<span style="color:'+aa.c+'">'+aa.ic+' '+aa.n+'</span>：'+aa.d;afleg.appendChild(rowd)}
 afr.appendChild(afleg);
 var afhint=document.createElement('div');afhint.id='affHint';afr.appendChild(afhint);
 R.appendChild(afr);
 var left=6-pts[0]-pts[1]-pts[2];
 var pt=document.createElement('div');pt.id='cfgPts';
 pt.innerHTML='<span style="font-size:12px;color:#F2F2F2">咒术点</span><span style="font-size:12px;color:#F2F2F2;font-weight:bold">剩 '+left+'</span>';
 var items=[['咒力上限','+15/点',0],['防壁','+10/点',1],['术式','+8%伤/点',2]];
 for(var kk=0;kk<3;kk++){(function(k){var it=items[k],s=document.createElement('span');s.style.cssText='display:flex;align-items:center;gap:5px;margin-left:6px';
  s.innerHTML='<span style="font-size:12px;color:#DCE5F2;min-width:44px">'+it[0]+'</span><button class="pn" style="border:1px dashed rgba(242,242,242,.55);background:#2E2E2E;color:#F2F2F2;border-radius:5px;width:22px;height:22px;cursor:pointer;font-size:13px">−</button><b style="font-size:13px;color:#F2F2F2;min-width:16px;text-align:center">'+pts[it[2]]+'</b><button class="pp" style="border:1px dashed rgba(242,242,242,.55);background:#2E2E2E;color:#F2F2F2;border-radius:5px;width:22px;height:22px;cursor:pointer;font-size:13px">+</button><small style="color:#C9D4E6;font-size:11px">'+it[1]+'</small>';
  s.querySelector('.pn').onclick=function(){if(pts[it[2]]>0){pts[it[2]]--;menu()}};
  s.querySelector('.pp').onclick=function(){if(6-pts[0]-pts[1]-pts[2]>0){pts[it[2]]++;menu()}};
  pt.appendChild(s)})(kk)}
 R.appendChild(pt);
 cfg.appendChild(R);
 m.appendChild(cfg);
 $('ovfoot').innerHTML='';$('rst').style.display='none';$('ov').classList.add('show')}function pvFx(cv,o){o=o||CF;if(!cv)return;
 if(window.AXS_FX&&AXS_FX.drawGraph){
  var vals={};for(var i=0;i<(o.par||[]).length;i++)vals[o.par[i].k]=o.par[i].v;
  function mapOf(fo2){var m={};if(fo2&&fo2.par)for(var j=0;j<fo2.par.length;j++)m[fo2.par[j].k]=fo2.par[j].v;return m}
  var opts={compact:false,accent:o===CF?'#C44DFF':(o===CA?'#4D9FFF':'#FFB02E'),extrema:true,extremumHalo:o===CF&&hasAff('extremum'),area:o===CF&&hasAff('integral'),tangent:o===CF&&hasAff('tangent'),tangentT:1.2,emptyText:'等待输入…'};
  if(o.f){
   opts.intersections=[];
   if(o===CF){
    if(CA&&CA.f&&CA.s)opts.intersections.push({fo:CA,vals:mapOf(CA),color:'#4D9FFF'});
    if(CS&&CS.f&&CS.s)opts.intersections.push({fo:CS,vals:mapOf(CS),color:'#FFB02E'});
   }
  }
  AXS_FX.drawGraph(cv,o,vals,opts);return;
 }
 var c=cv.getContext('2d'),w=cv.width,h=cv.height;c.clearRect(0,0,w,h);
 if(!o.f){c.fillStyle='#5A6B8E';c.font='12px sans-serif';c.fillText('等待输入…',10,20);return}
 var pv={};for(var ip=0;ip<o.par.length;ip++)pv[o.par[ip].k]=o.par[ip].v;
 c.strokeStyle='#C44DFF';c.lineWidth=2;c.beginPath();var started=true;
 for(var x=-4;x<=4;x+=0.06){var yy=o.f(pv,x);if(!isFinite(yy)){started=true;continue}var px2=8+(x+4)/8*(w-16),py2=h-8-((yy>3?3:yy<-3?-3:yy)+3)/6*(h-16);if(started){c.moveTo(px2,py2);started=false}else c.lineTo(px2,py2)}
 c.stroke();
}
function updErr(el){if(!el)return;if(CF.err){el.textContent='✕ '+CF.err;el.style.color='#FF4D4D'}else if(CF.f){var ks=[];for(var i=0;i<CF.par.length;i++)ks.push(CF.par[i].k);el.textContent='✓ 可计算'+(ks.length?' · 参数: '+ks.join(', '):' · 无参数');el.style.color='#34D399'}else{el.textContent='';el.style.color='#5A6B8E'}}
function start(){var d=[{mh:.8,ms:.85,mn:.8,ic:120,ih:120},{mh:1,ms:1,mn:1,ic:100,ih:100},{mh:1.25,ms:1.15,mn:1.25,ic:80,ih:80}][DIF];hand=BS.slice().concat(prt);newPk=[];
 px=0;py=0;th=0;wallHitT=0;loot.length=0;lastExpToast=null;lastExpN=0;if($('lootFeed'))$('lootFeed').innerHTML='';
 rev=0;sel=4;mkPar();amU=0;infT=0;izT=0;surgT=0;mimic=0;mimicT=0;blackT=0;suT=0;huT=0;atkT=0;spT=0;fGainT=0;relT=0;domT=0;domW=0;shadowDomT=0;autoC=0;domC=0;blk.length=0;axis.length=0;curse=0;curseQ.length=0;rock=null;stT=0;dbl=0;rng=9.4;rto=1;kl2=0;cMul=1;fGain=0.3;skUp=0;permD=1;permSk=0;mv=1;hpReg=0;critB=0;expGain=1;lastLvl=1;wv=1;exp=0;expOver=0;dmgPoolN=0;rerolls=2;pickMode='tal';wcWv=0;kl=0;es.length=0;es2.length=0;es3.length=0;gm=1;gs=1;gt=0;fxPow=1;parLmt=0;cycBo=0;segUn=0;eb.length=0;wvSpawn=0;sp1=0;pe1=0;rt1=0;spdB=0;rf1=0;cyc2=0;ov1=0;sl1=0;lng=0;iron=0;cnt=0;cntT=0;skcd=0;skc2=0;skcT=0;sksp=0;fam=0;domBo=0;pup=0;petB=0;cqB=0;blkB=0;axB=0;pg2=0;ptM=0;exp2=0;wlR=0;wlC=0;kl3=0;cBkT=0;fBm=0;st2=0;per2=0;per2F=0;cn2=0;affTanCd=0;affIntCd=0;affResCd=0;affChainCd=0;affIntN=0;affResN=0;affCrossCache=null;affCrossKey='';
 mh=d.mh;ms=d.ms;mn=d.mn;cm=d.ic+15*pts[0];c=cm;hpm=d.ih+10*pts[1];hp=hpm;dm=1+0.08*pts[2];
 if(selC===3){cm=0;c=0}
 att=-1;skSel=-1;
 $('ov').classList.remove('show');RM.active=true;RM.layer=1;RM.battleCleared=0;RM.pendingPick=0;RM.portal=null;RM.portalDelay=0;RM.transT=0;RM.fade=1;RM.visited=0;RM.seq=0;wv=1;rmGenFloor(1);var stRoom=RM.rooms[RM.startKey];st='play';tuiV();rmEnterRoom(stRoom,null,true);updHud();flash('第 1 层 · 起始房 · 走到发光门洞探索相邻房间')}
function togglePause(){if(st==='play'){st='pause';tuiV();var h=$('ovhead');h.className='';h.innerHTML='<h2>已暂停</h2>';var b=$('picks');b.style.cssText='display:flex;gap:14px';b.innerHTML='';
  var c1=document.createElement('button');c1.textContent='继续';c1.style.cssText='border:1px solid #2A54B8;background:#3B6FE0;color:#FFFFFF;border-radius:8px;padding:10px 22px;font-size:14px;cursor:pointer';c1.onclick=function(){togglePause()};b.appendChild(c1);
  var c2=document.createElement('button');c2.textContent='重新开始';c2.style.cssText='border:1px solid #B03030;background:#E64545;color:#FFFFFF;border-radius:8px;padding:10px 22px;font-size:14px;cursor:pointer';c2.onclick=function(){location.reload()};b.appendChild(c2);
  var c4=document.createElement('button');c4.textContent='编辑函数';c4.title='暂停中直接编辑弹丸/近战/术式（实时曲线与参数滑块）';c4.style.cssText='border:1px solid #2A54B8;background:#3B6FE0;color:#FFFFFF;border-radius:8px;padding:10px 22px;font-size:14px;cursor:pointer';c4.onclick=function(){if(window.axsOpenFxEditor)axsOpenFxEditor('pause')};b.appendChild(c4);
  var c3=document.createElement('button');c3.textContent='改函数';c3.title='返回配置界面，重新编辑函数/角色/强化';c3.style.cssText='border:1px solid #1F7A46;background:#2EAF5E;color:#FFFFFF;border-radius:8px;padding:10px 22px;font-size:14px;cursor:pointer';c3.onclick=function(){menu()};b.appendChild(c3);
  $('ovfoot').innerHTML='<h4>按 Esc 继续</h4><div style="margin-top:8px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="cbtn" type="button" onclick="showGuide()">新手引导</button><button class="cbtn" type="button" onclick="openCol()">仓库 / 残页模板</button></div>';$('rst').style.display='none';$('ov').classList.add('show');updHud()}
 else if(st==='pause'){st='play';tuiV();$('ov').classList.remove('show')}
 else if(st==='sk'){cancelSk()}}




























































function tailTal(){
 var prp=fxProp(CF),c=[];
 if(prp.cyc)return [16,23,12,21];
 if(!CF.f&&!CA.f&&!CS.f)return [];
 var roles=(ch()&&ch().roles)||[];
 if(roles.indexOf('近战')>=0||CA.f)return [25,26,27,28,29,30];
 var fs=(CF.s||'');
 if(fs.indexOf('|')>=0||fs.indexOf(':')>=0)return [17,14,15];
 if(CF.par&&CF.par.length)return [15,14,16];
 if(CS.f||roles.indexOf('术式')>=0)return [29,30,31];
 if(roles.indexOf('召唤')>=0)return [34,35,36];
 if(roles.indexOf('远程')>=0)return [12,11,21,14];
 return [14,7,12];
}
function tailPool(){
 var prp=fxProp(CF);
 if(hp<hpm*0.55)return [4,0,6];
 if(prp.cyc)return [9,8,7];
 if(CA.f)return [3,7,8];
 if(CS.f)return [3,5,6];
 return [4,7,9];
}
function wpick3(pool,weights,prefer){
 var avail=[];for(var i=0;i<pool.length;i++)avail.push(i);
 var out=[];
 function one(fromPref){
  var cand=avail;
  if(fromPref){var pf=avail.filter(function(i){return prefer.indexOf(i)>=0});if(pf.length)cand=pf}
  if(!cand.length)return;
  var tw=0;for(var k=0;k<cand.length;k++)tw+=(weights[cand[k]]||1);
  var r=Math.random()*tw,acc=0,ch=cand[0];
  for(var k=0;k<cand.length;k++){acc+=(weights[cand[k]]||1);if(r<acc){ch=cand[k];break}}
  avail.splice(avail.indexOf(ch),1);out.push(ch);
 }
 if(prefer&&prefer.length)one(true);
 while(out.length<3&&avail.length)one(false);
 return out;
}
function showPick(isTal){
 pickMode=isTal?'tal':'pool';
 var pool=isTal?TAL:POOL,wt=isTal?(typeof TAL_W!=='undefined'?TAL_W:[]):(typeof POOL_W!=='undefined'?POOL_W:[]);
 var pref=isTal?tailTal():tailPool();
 var idx=wpick3(pool,wt,pref),s=[];for(var i=0;i<idx.length;i++)s.push(pool[idx[i]]);
 st='pick';var h=$('ovhead');h.className='';h.innerHTML=isTal?'<h2>升级 · 选择天赋</h2>':'<h2>选择强化</h2>';$('picks').style.cssText='';$('picks').innerHTML='';
 for(var i=0;i<s.length;i++){(function(o,pos){var d=document.createElement('div');d.className='pick';d.setAttribute('data-r',Math.floor(Math.random()*3)+1);var fit=pos===0&&pref&&pref.length;if(fit)d.setAttribute('data-fit','1');d.innerHTML='<h3>'+(fit?'★ ':'')+o.n+'</h3><p>'+o.d+'</p>';d.onclick=function(){o.go();$('ov').classList.remove('show');st='play';tuiV();if(isTal)updHud();else if(RM.active)rmAfterPick();else beginWave()};$('picks').appendChild(d)})(s[i],i)}
 var foot='<div style="margin-top:10px;font-size:11px;color:#B9C6DA;display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap"><span>稀有度加权 · ★为该构筑定向选项</span>';
 if(rerolls>0){foot+='<button id="rerollBtn" class="cbtn" type="button" style="padding:5px 12px;font-size:12px">刷新选项（剩余 '+rerolls+'）</button>'}else{foot+='<span style="color:#7A8699">刷新已用完</span>'}
 foot+='</div>';
 $('ovfoot').innerHTML=foot;var rb=$('rerollBtn');if(rb)rb.onclick=function(){if(rerolls<=0)return;rerolls--;tone(560,0.06,'triangle',0.05,760);if(isTal)talPick();else pick()};
 $('rst').style.display='none';$('ov').classList.add('show');
}
function talPick(){showPick(true)}
function pick(){showPick(false)}
function wpx2(w,s2){var y=t2f(w,s2);return px+Math.cos(w.th)*s2-Math.sin(w.th)*y}
function wpy2(w,t,s2){var y=t2f(w,s2);return py+Math.sin(w.th)*s2+Math.cos(w.th)*y}
function t2f(w,s2){return w.f?((w.f(w.pr,s2)*gs+gt)*gm):TPL[w.t].f(w.pr,s2)}
function fxPt(ox,oy,th,fn,pr2,s2){var y=(fn(pr2,s2)*gs+gt)*gm;return{x:ox+Math.cos(th)*s2-Math.sin(th)*y,y:oy+Math.sin(th)*s2+Math.cos(th)*y}}
function wpx(w){if(w.rt>0)return w.bx;return wpx2(w,w.s)}
function wpy(w,t){if(w.rt>0)return w.by;return wpy2(w,t,w.s)}
function upd(dt){tm+=dt;upPt(dt);if(hitT>0)hitT-=dt;if(wallHitT>0)wallHitT-=dt;if(RM.transT>0)RM.transT-=dt;if(RM.fade>0)RM.fade=Math.max(0,RM.fade-dt*2.4);if(st!=='play')return;updLoot(dt);
 if(affTanCd>0)affTanCd-=dt;if(affIntCd>0)affIntCd-=dt;if(affResCd>0)affResCd-=dt;if(affChainCd>0)affChainCd-=dt;
 if(atkCd>0)atkCd-=dt;
 if(slT>0)slT-=dt;
 if(fireCd>0)fireCd-=dt;
 if(skT>0){skT-=dt;if(selC===0){for(var i0=0;i0<es.length;i0++){var e0=es[i0],d0x=skX-e0.x,d0y=skY-e0.y,d0=Math.sqrt(d0x*d0x+d0y*d0y)||1;if(d0<3.2+skUp*0.4){e0.x-=d0x/d0*1.6*dt;e0.y-=d0y/d0*1.6*dt;e0.slow=0.4;if(d0<1)e0.hp-=12*dm*permD*dt*2*(e0.slow>0?2:1);if(e0.hp<=0)kill(e0)}}}}
 if(selC===21&&suT>0){autoC-=dt;if(autoC<=0){autoC=0.55;var ldmg=14*dm*permD*lvlD()*(1+0.3*skUp+permSk);for(var rz2=es.length-1;rz2>=0;rz2--){var RZ2=es[rz2],rzd=Math.sqrt((RZ2.x-px)*(RZ2.x-px)+(RZ2.y-py)*(RZ2.y-py))||1;if(rzd<5){RZ2.hp-=ldmg;RZ2.fl=0.08;RZ2.stun=Math.max(RZ2.stun,0.2);dmgTxt(RZ2.x,RZ2.y,Math.round(ldmg),'#27AE60');spark(RZ2.x,RZ2.y,'#27AE60',8,6,2.2);if(RZ2.hp<=0)kill(RZ2)}}ring(px,py,'#27AE60',0.5,8,0.4)}}
if(hpReg>0)hp=Math.min(hpm,hp+hpReg*dt);if(fGainT>0)fGainT-=dt;if(blackT>0)blackT-=dt;if(suT>0)suT-=dt;if(huT>0)huT-=dt;
 if(spT>0)spT-=dt;if(atkT>0)atkT-=dt;if(cntT>0)cntT-=dt;if(skcT>0)skcT-=dt;if(cBkT>0)cBkT-=dt;if(mimicT>0){mimicT-=dt;if(mimicT<=0){mimicT=0;mimic=0}}if(izT>0){izT-=dt;if(izT<0)izT=0}if(shadowDomT>0){shadowDomT-=dt;if(shadowDomT<0)shadowDomT=0}if(comboT>0){comboT-=dt;if(comboT<=0)combo=0}if(infT>0)infT-=dt;if(surgT>0)surgT-=dt;if(stT>0)stT-=dt;
 if(dashT>0){dashT-=dt;px+=Math.cos(dashA)*17*dt;py+=Math.sin(dashA)*17*dt;boom(px,py,'rgba(232,240,255,.5)',2);pt.push({x:px,y:py,cc:'rgba(232,240,255,.7)',t:.4});flashX(px,py,'rgba(232,240,255,.8)',1.8);if(selC===14){for(var dz7=es.length-1;dz7>=0;dz7--){var DZ7=es[dz7],dzd=Math.sqrt((DZ7.x-px)*(DZ7.x-px)+(DZ7.y-py)*(DZ7.y-py))||1;if(dzd<1.7){DZ7.hp-=18*dm*permD*lvlD()*dt*4;DZ7.stun=Math.max(DZ7.stun,0.35);spark(DZ7.x,DZ7.y,'#484848',8,6,2);if(DZ7.hp<=0)kill(DZ7)}}}}
 if(dashBuf>0)dashBuf-=dt;clampPlayer();
 if(dashCd>0)dashCd-=dt;if(inv>0)inv-=dt;if(cFl>0)cFl-=dt;
 var mx=(kd[68]?1:0)-(kd[65]?1:0),my=(kd[87]?1:0)-(kd[83]?1:0);if(mx!==0&&my!==0){mx*=.7071;my*=.7071}
 var slowF=1;if(RM.active&&rmHazSlow())slowF=0.62;
 var spm=(fGainT>0?1.6:1)*(suT>0?1.4:1)*(spT>0?1.3:1)*(dashBuf>0?1.3:1)*slowF;
 if(my>0)py+=3.6*spm*mv*(cBkT>0?1.3:1)*dt*my;if(my<0)py+=3.6*spm*mv*(cBkT>0?1.3:1)*dt*my;
 if(mx>0)px+=3.6*spm*mv*(cBkT>0?1.3:1)*dt*mx;if(mx<0)px+=3.6*spm*mv*(cBkT>0?1.3:1)*dt*mx;clampPlayer();
 th=mA();
 c=Math.min(cm,c+(selC===4&&obj.length>0?3:2.2)*(selC===7&&hp<hpm*0.5?2:1)*(selC===10?1.3:1)*dt);if(selC!==3)f=Math.min(fm,f+fGain*(selC===19?1.5:1)*dt);
 if(domT>0){domT-=dt*(domBo?0.666:1);domC-=dt}if(dom2T>0)dom2T-=dt;if(relT>0)relT-=dt;
 if(domW>0){domW-=dt;if(domW<=0){domW=selC===1?0.45:selC===5?0.5:selC===6?0.5:0.3;var dmgW=(selC===1?16:selC===5?12:selC===6?12:10)*dm*permD*lvlD()*(1+0.3*skUp+permSk);
  for(var zz2=es.length-1;zz2>=0;zz2--){var e5=es[zz2];e5.hp-=dmgW;e5.fl=0.09;dmgTxt(e5.x,e5.y,Math.round(dmgW),selC===9?'#FFA94D':'#FF4D4D');boom(e5.x,e5.y,selC===9?'#FFA94D':'#FF4D4D',5);if(e5.hp<=0)kill(e5)}
  if(selC===5){for(var m5=es.length-1;m5>=0;m5--){var M5=es[m5];if(M5.mb>0){M5.mb=0;var md5=30*dm*permD*lvlD()*(1+0.3*skUp+permSk);M5.hp-=md5;M5.fl=0.1;dmgTxt(M5.x,M5.y,Math.round(md5),'#FF4D4D');boom(M5.x,M5.y,'#FF4D4D',12);if(M5.hp<=0)kill(M5)}}}
  shk=Math.max(shk,2.5);tone(140,0.12,'square',0.08,60)}}
 if(firing&&fireCd<=0)fire()
 for(var i=es.length-1;i>=0;i--){var e=es[i];if(stT>0)e.stun=Math.max(e.stun,0.05);if(e.fl>0)e.fl-=dt;if(e.ct>0)e.ct-=dt;
  if(e.boss){if(e.phWarn>0){e.phWarn-=dt;if(e.phWarn<=0){e.phWarn=0;e.bsT=Math.min(e.bsT||0,0.35);flash('Boss 阶段 '+(e.ph||1)+' · 弹幕强化');boom(e.x,e.y,'#FF4D4D',26);ring(e.x,e.y,'#FF4D4D',2.2,22,0.7);shk=Math.max(shk,5);noise(0.4,0.2)}}
   if(e.hp>0){if(!e.ph1&&e.hp<=e.hm*0.6){e.ph1=1;e.ph=1;e.phWarn=1.0;e.sp*=0.82;flash('领域警报 · 第二阶段')}if(!e.ph2&&e.hp<=e.hm*0.3){e.ph2=1;e.ph=2;e.phWarn=1.0;e.sp*=0.82;flash('领域警报 · 最终阶段')}}}
  if(e.debT>0){e.debT-=dt;if(e.debT<=0)e.deb=0}
  if(e.stun>0)e.stun-=dt;if(e.slow>0)e.slow-=dt;if(e.vul>0)e.vul-=dt;
  if(e.bleed>0){e.bleed-=dt;e.hp-=3*dm*permD*lvlD()*dt;e.fl=0.05;if(e.hp<=0)kill(e)}
  var dx=px-e.x,dy=py-e.y,d2=Math.sqrt(dx*dx+dy*dy)||1;
  if(e.stun<=0&&e.el&&e.af==='magnet'){e.mgT=(e.mgT===undefined?1.5:e.mgT)-dt;if(e.mgT<=0){e.mgT=3.2;var mba0=Math.atan2(py-e.y,px-e.x);for(var mb2=0;mb2<4;mb2++){var mba=mba0+(mb2-1.5)*0.32;es2.push({x:e.x,y:e.y,vx:Math.cos(mba)*2.8,vy:Math.sin(mba)*2.8,tt:4.5,cc:'#B388FF'})}ring(e.x,e.y,'#B388FF',0.8,12,0.5);spark(e.x,e.y,'#B388FF',10,6,2.4)}}
  if(domT>0){
   switch(selC){
    case 0:var g0x=px-e.x,g0y=py-e.y,g0=Math.sqrt(g0x*g0x+g0y*g0y)||1;e.x+=g0x/g0*2.2*dt;e.y+=g0y/g0*2.2*dt;e.stun=Math.max(e.stun,0.05);e.hp-=9*dm*permD*dt;break;
    case 1:if(domC<=0){domC=0.3;var a1=Math.random()*6.28;es2.push({x:px,y:py,vx:Math.cos(a1)*9,vy:Math.sin(a1)*9,tt:0.8,kind:'sk',d:20,cc:'#FF6B35',sp:7*1.35});ring(px,py,'#FF6B35',0.4,7,0.4)}e.x+=dx/d2*e.sp*0.5*dt;e.y+=dy/d2*e.sp*0.5*dt;e.hp-=4*dm*permD*dt;break;
    case 4:e.x+=dx/d2*e.sp*0.5*dt;e.y+=dy/d2*e.sp*0.5*dt;e.hp-=8*dm*permD*dt;break;
    case 5:e.hp-=12*dm*permD*dt;e.mkc=(e.mkc===undefined?0:e.mkc)-dt;if(e.mkc<=0){e.mkc=0.8;e.mb=Math.min(3,(e.mb||0)+1);spark(e.x,e.y,'#FF4D4D',4,4,1.6)}break;
    case 6:if(e.stun<=0)e.stun=0.3;e.hp-=8*dm*permD*dt;break;
    case 7:e.hp-=6*dm*permD*dt;break;
    case 8:e.hp-=5*dm*permD*dt;e.deb=1.5;e.debT=1;e.slow=Math.max(e.slow,0.5);break;
    case 10:e.deb=Math.max(e.deb||0,1.5);e.debT=1;e.hp-=7*dm*permD*dt;break;
    case 11:e.hp-=6*dm*permD*dt;break;
    case 12:if(domC<=0){domC=0.5;var gx=px-e.x,gy=py-e.y,gd=Math.sqrt(gx*gx+gy*gy)||1;e.x+=gx/gd*3.2;e.y+=gy/gd*3.2;spark(e.x,e.y,'#E67E22',5,5,1.8)}break;
    case 14:e.hp-=7*dm*permD*dt;break;
    case 16:if(domC<=0){domC=0.4;for(var m6=0;m6<6;m6++){var m6a=Math.random()*6.28;es2.push({x:px,y:py,vx:Math.cos(m6a)*7,vy:Math.sin(m6a)*7,tt:1.4,kind:'pen',w:0.5,d:12,r:1,cc:'#8E44AD'})}}e.hp-=4*dm*permD*dt;break;
    case 17:e.hp-=6*dm*permD*dt;hp=Math.min(hpm,hp+4*dt);break;
    case 18:e.hp-=4*dm*permD*dt;e.bleed=2;e.fl=0.08;break;
    case 19:if(domC<=0){domC=0.6;var rk2=Math.random();if(rk2<0.4){var a19=Math.random()*6.28;es2.push({x:px,y:py,vx:Math.cos(a19)*8,vy:Math.sin(a19)*8,tt:1.8,kind:'sk',d:26,cc:'#D35400',sp:6})}else if(rk2<0.8){hp=Math.min(hpm,hp+3)}else{f=Math.min(fm,f+3)}}e.hp-=5*dm*permD*dt;break;
    case 20:e.hp-=8*dm*permD*dt;e.deb=Math.max(e.deb||0,1.3);e.debT=1;e.slow=Math.max(e.slow,0.3);break;
    case 21:if(domC<=0){domC=0.35;var r2x=px-e.x,r2y=py-e.y,r2=Math.sqrt(r2x*r2x+r2y*r2y)||1;blast(e.x-r2x/r2*1,e.y-r2y/r2*1,1.2,14);e.stun=Math.max(e.stun,0.2)}e.hp-=6*dm*permD*dt;break;
    default:e.hp-=e.boss?3*dm*permD*dt:8*dm*permD*dt*2;break;
   }
   if(e.hp<=0)kill(e);continue}
  if(e.fx){e.fxT=(e.fxT||0)+dt;e.y+=Math.sin(e.fxT*3.2+e.id)*1.2*dt;e.x+=Math.cos(e.fxT*2.2)*0.8*dt;e.hp+=Math.sin(tm*1.7+e.id)*0.5*dt}
  if(e.boss&&!(e.phWarn>0)){if(e.bsT>0)e.bsT-=dt;else if(eb.length<72){var phn=e.ph||0;e.bsT=Math.max(1.15,2-0.35*phn);var bta=Math.atan2(py-e.y,px-e.x),bsp=1+0.12*phn;eb.push({x:e.x,y:e.y,vx:Math.cos(bta)*3.4*bsp,vy:Math.sin(bta)*3.4*bsp,tt:5});eb.push({x:e.x,y:e.y,vx:Math.cos(bta)*5*bsp,vy:Math.sin(bta)*5*bsp,tt:4,cyc:1});eb.push({x:e.x,y:e.y,vx:Math.cos(bta)*2.2*bsp,vy:Math.sin(bta)*2.2*bsp,tt:6,acc:1});for(var exb=0;exb<phn*2;exb++){var aex=bta+(exb-(phn*2-1)/2)*0.22;eb.push({x:e.x,y:e.y,vx:Math.cos(aex)*3.8*bsp,vy:Math.sin(aex)*3.8*bsp,tt:5,cyc:exb%2})}boom(e.x,e.y,'#C44DFF',7);ring(e.x,e.y,'#C44DFF',0.4,6,0.4)}}
  if(e.stun>0||e.phWarn>0){}else{var sm=e.slow>0?0.5:1;
  if(e.t==='w'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='b'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='o'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='s'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='x'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;if(d2<1.8&&inv<=0){explode(e);continue}}
  else if(e.t==='g'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='r'){e.rt-=dt;e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   if(e.rt<=0){e.rt=2.2;var a=Math.atan2(py-e.y,px-e.x);es2.push({x:e.x,y:e.y,vx:Math.cos(a)*1.6,vy:Math.sin(a)*1.6,tt:4})}}
  else if(e.t==='d'){
   if(e.tw>0){e.tw-=dt;if(e.tw<=0){e.x=e.tx;e.y=e.ty;e.hd=0.55;boom(e.x,e.y,'#D32F2F',5);shk=Math.max(shk,1.5)}}
   else{if(e.dt>0)e.dt-=dt;if(e.dt<=0&&e.hd<=0){e.dt=1.5+Math.random()*0.6;var da=Math.atan2(py-e.y,px-e.x)+(Math.random()-.5)*1.2,dd2=3.2+Math.random()*0.8;e.tx=Math.max(-ARX+0.8,Math.min(ARX-0.8,px+Math.cos(da)*dd2));e.ty=Math.max(-ARY+0.8,Math.min(ARY-0.8,py+Math.sin(da)*dd2));e.tw=0.55}}
   if(e.hd>0)e.hd-=dt}
  else if(e.t==='q'){if(e.ch>0){e.ch-=dt;e.qa=Math.atan2(py-e.y,px-e.x);if(e.ch<=0){e.qa=Math.atan2(py-e.y,px-e.x);e.qv=6;e.ch2=0;e.qx=e.x;e.qy=e.y}}
   else{e.x+=Math.cos(e.qa)*e.qv*sm*dt;e.y+=Math.sin(e.qa)*e.qv*sm*dt;e.qv*=Math.pow(0.4,dt);e.ch2+=dt;if(e.ch2>0.9){e.ch=0.9;e.qa=Math.atan2(py-e.y,px-e.x)}}}  else if(e.t==='v'){e.vt-=dt;e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   if(e.vt<=0){e.vt=2.6+Math.random()*1.2;var va=Math.atan2(py-e.y,px-e.x);es2.push({x:e.x,y:e.y,vx:Math.cos(va)*1.3,vy:Math.sin(va)*1.3,tt:6,po:1})}}
  else if(e.t==='m'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='y'){e.yt-=dt;e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   if(e.yt<=0){e.yt=2.6+Math.random()*0.8;var ya=Math.atan2(py-e.y,px-e.x);es2.push({x:e.x,y:e.y,vx:Math.cos(ya)*2.7,vy:Math.sin(ya)*2.7,tt:6,yo:1})}}
  else if(e.t==='z'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;if(d2<3&&inv<=0){for(var zz3=0;zz3<6;zz3++){var zz3a=Math.random()*6.28;es2.push({x:e.x,y:e.y,vx:Math.cos(zz3a)*3.2,vy:Math.sin(zz3a)*3.2,tt:2})}explode(e);continue}}
  else if(e.t==='h'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;if(d2<1.6&&inv<=0&&!(e.ct>0)){e.ct=1.2;hurt(9);inv=0.4;px+=dx/d2*0.7;py+=dy/d2*0.7;shk=Math.max(shk,2);boom(e.x,e.y,'#E67E22',6)}}
  else if(e.t==='n'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;if(!e.nd&&e.hp<e.hm*0.5){e.nd=1;for(var nn=0;nn<3;nn++){var ne2=mkE('n',e.x+Math.cos(nn*2.1)*1.5,e.y+Math.sin(nn*2.1)*1.5,e.hm*0.4*(1+0.2*wv)*mh);ne2.R=5;ne2.sp*=1.15;ne2.nd=1}boom(e.x,e.y,'#EAB308',10);shk=Math.max(shk,1.6)}}
  else if(e.t==='u'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;if(d2<4&&inv<=0){px+=dx/d2*0.65*dt;py+=dy/d2*0.65*dt}}
  else if(e.t==='i'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='c'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt}
  else if(e.t==='j'){e.jt-=dt;
   if(e.jt<=0.45&&!e.jw){e.jw=1;e.ja=Math.atan2(py-e.y,px-e.x)}
   if(e.jt<=0){e.jt=1.0;e.jw=0;var ja=(typeof e.ja==='number'?e.ja:Math.atan2(py-e.y,px-e.x));e.x+=Math.cos(ja)*2.3;e.y+=Math.sin(ja)*2.3;boom(e.x,e.y,'#F39C12',6);shk=Math.max(shk,1.2);var jdx=px-e.x,jdy=py-e.y;if(Math.sqrt(jdx*jdx+jdy*jdy)<2.2&&inv<=0){hurt(5);inv=0.35}}}
  else if(e.t==='t'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   e.st=e.st||4;e.st-=dt;if(e.st<=0){e.st=4;mkE('w',e.x+1,e.y,8*(1+0.2*wv)).sp=2.4;mkE('w',e.x-1,e.y,8*(1+0.2*wv)).sp=2.4;boom(e.x,e.y,'#FF4D4D',8)}}
  else if(e.t==='l'){e.wt=e.wt||5.5;e.wt-=dt;e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   if(e.wt<=0){e.wt=5.5;dom2T=1.2;hurt(5);flash('领域波')}}
  else if(e.t==='f'){e.x+=dx/d2*e.sp*sm*dt;e.y+=dy/d2*e.sp*sm*dt;
   if(!e.sp2&&e.hp<e.hm*0.4){e.sp2=1;var h=e.hm*0.35;mkE('t',e.x+1.5,e.y,h).sp=0.5;mkE('t',e.x-1.5,e.y,h).sp=0.5;boom(e.x,e.y,'#FF4D4D',20);shk=4}}
  else if(e.t==='k'){var kk=e.hp<e.hm*0.5?0.5:0.28;e.x+=dx/d2*kk*sm*dt;e.y+=dy/d2*kk*sm*dt}
  }
  if(d2<1.05){
   var ux=dx/d2,uy=dy/d2,ov=Math.max(0,1.05-d2);
   px+=ux*ov*0.65;py+=uy*ov*0.65;e.x-=ux*ov*0.65;e.y-=uy*ov*0.65;
   if(!(e.ct>0)){e.ct=1.2;if(inv<=0){px+=ux*0.6;py+=uy*0.6;e.x-=ux*0.6;e.y-=uy*0.6;hurt(8);shk=Math.max(shk,2.2);ring(px,py,'#FFD84D',0.3,7,0.3)}clampPlayer()}
  }
  if(e.hp<=0)kill(e)}
 for(var a=0;a<es.length;a++){for(var b2=a+1;b2<es.length;b2++){var A=es[a],B=es[b2],ax=A.x-B.x,ay=A.y-B.y,ad=Math.sqrt(ax*ax+ay*ay)||0.001,rA=(A.r||(A.boss?13:6))/sc,rB=(B.r||(B.boss?13:6))/sc,min=(rA+rB)*0.85;
  if(ad<min){var push=(min-ad)/2;A.x+=ax/ad*push;B.x-=ax/ad*push;A.y+=ay/ad*push;B.y-=ay/ad*push}}}
 for(var ci=0;ci<es.length;ci++){var CE=es[ci];if(!CE.inA){if(CE.x>-ARX+0.2&&CE.x<ARX-0.2&&CE.y>-ARY+0.2&&CE.y<ARY-0.2)CE.inA=1;else continue}CE.x=Math.max(-ARX+0.25,Math.min(ARX-0.25,CE.x));CE.y=Math.max(-ARY+0.25,Math.min(ARY-0.25,CE.y))}
 clampPlayer();
 for(var j=es2.length-1;j>=0;j--){var b=es2[j];b.tt-=dt;
  if(b.fn){b.s2+=Math.sqrt(b.vx*b.vx+b.vy*b.vy)*dt;var FP=fxPt(b.ox,b.oy,b.th,b.fn,b.pr2,b.s2);b.x=FP.x;b.y=FP.y}else{b.x+=b.vx*dt;b.y+=b.vy*dt}
  if(b.yo){b.yt=(b.yt||0)+4.5*dt;if(b.yt>5){b.vx*=-1;b.vy*=-1;b.yt=0}}
  if(b.po&&b.tt<=4.5&&!b.ld){b.ld=1;es3.push({x:b.x,y:b.y,r:1.3,t:3.5,kind:'po'});boom(b.x,b.y,'#B7E329',8)}
  if(b.kind==='sk'){var bn=findNear();if(bn>=0){var bv=es[bn],ba=Math.atan2(bv.y-b.y,bv.x-b.x),bsp=b.sp||7;b.vx=Math.cos(ba)*bsp;b.vy=Math.sin(ba)*bsp;
   if(Math.sqrt((bv.x-b.x)*(bv.x-b.x)+(bv.y-b.y)*(bv.y-b.y))<0.7){bv.hp-=b.d*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(bv.t==='c'?0.45:1);bv.fl=0.1;blast(bv.x,bv.y,2,26);dmgTxt(bv.x,bv.y,Math.round(b.d*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(bv.t==='c'?0.45:1)),'#FF6B35');spark(bv.x,bv.y,'#FF6B35',14,8,2.6);boom(bv.x,bv.y,'#FF6B35',12);shk=Math.max(shk,2.5);if(bv.hp<=0)kill(bv);es2.splice(j,1);continue}}}
  if(b.kind==='bl'){for(var bn2=0;bn2<es.length;bn2++){var bv2=es[bn2];if(Math.sqrt((bv2.x-b.x)*(bv2.x-b.x)+(bv2.y-b.y)*(bv2.y-b.y))<0.6){bv2.hp-=45*(blkB?1.5:1)*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(bv2.t==='c'?0.45:1);bv2.fl=0.1;bv2.bleed=2;dmgTxt(bv2.x,bv2.y,Math.round(45*(blkB?1.5:1)*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(bv2.t==='c'?0.45:1)),'#FF4D4D');spark(bv2.x,bv2.y,'#FF4D4D',12,6,2.2);boom(bv2.x,bv2.y,'#FF4D4D',10);if(bv2.hp<=0)kill(bv2);es2.splice(j,1);continue}}}
  if(b.kind==='zi'){b.zc=(b.zc||0)+dt;if(b.zc>0.13){b.zc=0;for(var zi2=es.length-1;zi2>=0;zi2--){var ZI2=es[zi2],zr2=ZI2.boss?2.6:(ZI2.el?1.2:0.85),zdx=ZI2.x-b.x,zdy=ZI2.y-b.y;if(Math.sqrt(zdx*zdx+zdy*zdy)<b.r+zr2){var zid=b.d*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(ZI2.t==='c'?0.45:1);ZI2.hp-=zid;ZI2.fl=0.08;dmgTxt(ZI2.x,ZI2.y,Math.round(zid),'#9B59F5');spark(ZI2.x,ZI2.y,'#9B59F5',8,5,2);if(ZI2.hp<=0)kill(ZI2)}}}
 if(b.tt<=0){blast(b.x,b.y,b.r+2.5,38);boom(b.x,b.y,'#9B59F5',30);ring(b.x,b.y,'#9B59F5',1,22,0.7);shk=Math.max(shk,3.5);noise(0.45,0.22);for(var zi3=es.length-1;zi3>=0;zi3--){var ZI3=es[zi3];if((ZI3.x-b.x)*(ZI3.x-b.x)+(ZI3.y-b.y)*(ZI3.y-b.y)<(b.r+3)*(b.r+3)){var zid2=60*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(ZI3.t==='c'?0.45:1);ZI3.hp-=zid2;ZI3.fl=0.12;dmgTxt(ZI3.x,ZI3.y,Math.round(zid2),'#9B59F5');if(ZI3.hp<=0)kill(ZI3)}}es2.splice(j,1);continue}
 continue}
  var db=Math.sqrt((px-b.x)*(px-b.x)+(py-b.y)*(py-b.y));
  if(b.kind==='pen'){b.last=b.last||{};if(b.skn===undefined)b.skn=(b.fn&&skSlot[2]>=0)?skSlot[2]:-1;var fbCS=fxBon(CS,b.s2||0,3),bMul=fbCS.b;for(var p2=es.length-1;p2>=0;p2--){var e2=es[p2],d2p=Math.sqrt((e2.x-b.x)*(e2.x-b.x)+(e2.y-b.y)*(e2.y-b.y));if(d2p<0.8+b.w&&!b.last[e2.id]){b.last[e2.id]=1;if(b.mb)e2.mb=Math.min(3,(e2.mb||0)+1);if(b.deb){e2.deb=0.8;e2.debT=1.5}if(b.skn===0){for(var pz9=0;pz9<es.length;pz9++){var PZ9=es[pz9],pzd=Math.sqrt((PZ9.x-b.x)*(PZ9.x-b.x)+(PZ9.y-b.y)*(PZ9.y-b.y))||1;if(pzd<2.4){PZ9.x-=(PZ9.x-b.x)/pzd*1.4;PZ9.y-=(PZ9.y-b.y)/pzd*1.4}}spark(e2.x,e2.y,'#4D9FFF',10,6,2.2);boom(e2.x,e2.y,'#4D9FFF',6)}else if(b.skn===1){blast(e2.x,e2.y,2,26*(b.hm||1));spark(e2.x,e2.y,'#FFA94D',12,7,2.4)}else if(b.skn===2){bMul*=1.6;b.r=Math.min(6,b.r+0.5);spark(e2.x,e2.y,'#9B59F5',12,7,2.4)}var bDmg=b.d*(b.hm||1)*dm*permD*lvlD()*(1+0.3*skUp+permSk)*(e2.t==='c'?0.45:1)*bMul;e2.hp-=bDmg;e2.fl=0.09;dmgTxt(e2.x,e2.y,Math.round(bDmg),'#E8F0FF');boom(e2.x,e2.y,'#FFD84D',5);if(e2.hp<=0)kill(e2)}}}
  if(b.kind==='pen'&&b.tt<0.15){blast(b.x,b.y,b.r||2,30*(b.hm||1))}
  if(db<0.42&&b.kind!=='pen'&&b.kind!=='sk'&&b.kind!=='bl'&&b.kind!=='zi'){es2.splice(j,1);if(inv<=0){hurt(b.po?4:b.yo?3:3);px-=b.vx*0.12;py-=b.vy*0.12;boom(b.x,b.y,b.po?'#B7E329':b.yo?'#AEEA00':'#F472B6',6)}}
  else if(b.tt<=0||Math.abs(b.x)>ARX+1.8||Math.abs(b.y)>ARY+1.8){es2.splice(j,1)}}
 for(var z=es3.length-1;z>=0;z--){var zz=es3[z];zz.t-=dt;
  var dz=Math.sqrt((px-zz.x)*(px-zz.x)+(py-zz.y)*(py-zz.y));
  if(dz<zz.r&&inv<=0){hp-=(zz.kind==='fire'||zz.kind==='burn')?5*dt:(zz.kind==='slow'?0:3.5*dt);if(hp<=0){hp=0;gameOver()}}
  if(zz.kind==='slow'){for(var s9=es.length-1;s9>=0;s9--){var S9=es[s9];if(Math.sqrt((S9.x-zz.x)*(S9.x-zz.x)+(S9.y-zz.y)*(S9.y-zz.y))<zz.r)S9.slow=0.8}}
  for(var e9=es.length-1;e9>=0;e9--){var e9=es[e9],d9=Math.sqrt((e9.x-zz.x)*(e9.x-zz.x)+(e9.y-zz.y)*(e9.y-zz.y));if(d9<zz.r*(fBm?1.4:1)&&zz.kind==='fire'){e9.hp-=6*dm*permD*dt*(fBm?1.5:1);e9.fl=0.06;if(e9.hp<=0)kill(e9)}}
  if(zz.t<=0)es3.splice(z,1)}
 for(var eb2=eb.length-1;eb2>=0;eb2--){var EB=eb[eb2];if(EB.cyc){EB.p0=(EB.p0||0)+dt*3;EB.y+=Math.sin(EB.p0)*1.7*dt;EB.x+=Math.cos(EB.p0)*0.6*dt}if(EB.acc){EB.vx*=1+1.6*dt;EB.vy*=1+1.6*dt}EB.x+=EB.vx*dt;EB.y+=EB.vy*dt;EB.tt-=dt;var ebd=Math.sqrt((EB.x-px)*(EB.x-px)+(EB.y-py)*(EB.y-py));if(ebd<0.45){hurt(6);eb.splice(eb2,1);boom(px,py,'#FF4D4D',8);spark(px,py,'#FFFFFF',6,6,2);continue}if(EB.tt<=0||Math.abs(EB.x)>ARX+2||Math.abs(EB.y)>ARY+2)eb.splice(eb2,1)}
 if(bm){bm.tt-=dt;if(bm.tt<=0){bm=null}else{for(var bs=0.4;bs<bm.R;bs+=0.35){var BP=bm.fn?fxPt(bm.ox,bm.oy,bm.th,bm.fn,bm.pr,bs):{x:bm.ox+Math.cos(bm.th)*bs,y:bm.oy+Math.sin(bm.th)*bs};for(var bi=es.length-1;bi>=0;bi--){var BE=es[bi],bdx2=BE.x-BP.x,bdy2=BE.y-BP.y;if(bdx2*bdx2+bdy2*bdy2<(0.7+bm.w)*(0.7+bm.w)){var ls2=bm.last[BE.id];if(!ls2||tm-ls2>0.12){bm.last[BE.id]=tm;var bd=bm.d*dm*permD*lvlD()*(1+0.3*skUp+permSk)*0.3*(BE.t==='c'?0.45:1);BE.hp-=bd;BE.fl=0.08;dmgTxt(BE.x,BE.y,Math.round(bd),bm.cc);spark(BE.x,BE.y,bm.cc,6,4,1.8);if(BE.hp<=0)kill(BE)}}}}}}
 for(var bk1=blk.length-1;bk1>=0;bk1--){blk[bk1].t-=dt;if(blk[bk1].t<=0)blk.splice(bk1,1)}
 axisCd-=dt;if(axisCd<=0){axisCd=0.4;for(var ax4=axis.length-1;ax4>=0;ax4--){var AX4=axis[ax4],e1i=-1,e2i=-1;for(var axq1=0;axq1<es.length;axq1++){if(es[axq1].id===AX4.id1)e1i=axq1;if(es[axq1].id===AX4.id2)e2i=axq1}if(e1i<0||e2i<0)axis.splice(ax4,1);else{AX4.x1=es[e1i].x;AX4.y1=es[e1i].y;AX4.x2=es[e2i].x;AX4.y2=es[e2i].y;AX4.px=AX4.x1+(AX4.x2-AX4.x1)*0.3;AX4.py=AX4.y1+(AX4.y2-AX4.y1)*0.3}}if(selC===10){while(axis.length<10+axB){var ax5i=-1,ax5j=-1;for(var ax5=0;ax5<es.length;ax5++){var AX5=es[ax5],ax5j2=-1,ax5dd=1e9;for(var ax6=0;ax6<es.length;ax6++){if(ax6===ax5)continue;var AX6=es[ax6],ax6dd=(AX6.x-AX5.x)*(AX6.x-AX5.x)+(AX6.y-AX5.y)*(AX6.y-AX5.y);if(ax6dd<ax5dd&&ax6dd<49){ax5dd=ax6dd;ax5j2=ax6}}if(ax5j2>=0){var dup=axis.some(function(z){return (z.id1===AX5.id&&z.id2===es[ax5j2].id)||(z.id1===es[ax5j2].id&&z.id2===AX5.id)});if(!dup){ax5i=ax5;ax5j=ax5j2;break}}}if(ax5i<0)break;axis.push({id1:es[ax5i].id,id2:es[ax5j].id,x1:es[ax5i].x,y1:es[ax5i].y,x2:es[ax5j].x,y2:es[ax5j].y,px:es[ax5i].x+(es[ax5j].x-es[ax5i].x)*0.3,py:es[ax5i].y+(es[ax5j].y-es[ax5i].y)*0.3,c:0,hi:0,t:0})}}}
 for(var ax3=axis.length-1;ax3>=0;ax3--){var AX3=axis[ax3];AX3.c=Math.max(0,AX3.c-dt);if(AX3.hi){AX3.t-=dt;if(AX3.t<=0){AX3.hi=0;AX3.t=0}}}
 function libSum(a,x,y){if(a==='t'||a==='l'||a==='f'||a==='k'){pets.push({t:'z',x:x,y:y,hp:70,hm:70,d:30,sp:3.8,t2:0,life:30});spark(x,y,'#2ECC71',20,9,3)}else if(a==='c'||a==='m'){pets.push({t:'d',x:x,y:y,hp:32,hm:32,d:18,sp:3.2,t2:0,life:30});spark(x,y,'#2ECC71',14,7,2.4)}else{pets.push({t:'r',x:x,y:y,hp:4,hm:4,d:8,sp:5.4,t2:0,life:30,ad:Math.random()*6.28});spark(x,y,'#2ECC71',8,5,2)}boom(x,y,'#2ECC71',6)}
 for(var p=0;p<pets.length;p++){var pe=pets[p];if(petB&&pe.hp===pe.hm){pe.hp=pe.hm=Math.round(pe.hm*1.5)}pe.t2-=dt;pe.life=(pe.life||30)-dt;
  var tg=-1;if(pe.tg!==undefined&&pe.tg>=0){for(var ti2=0;ti2<es.length;ti2++){if(es[ti2].id===pe.tg){tg=ti2;break}}}
  if(tg<0){pe.tg=-1;var bd=1e9,bj=-1,bd2=1e9,bj2=-1;for(var bi2=0;bi2<es.length;bi2++){var BE2=es[bi2];if(BE2.hp<=0)continue;var dd3=(BE2.x-pe.x)*(BE2.x-pe.x)+(BE2.y-pe.y)*(BE2.y-pe.y);if(dd3<bd2){bd2=dd3;bj2=bi2}var ok2=true;for(var pp2=0;pp2<pets.length;pp2++){if(pp2!==p&&pets[pp2].tg===BE2.id){ok2=false;break}}if(ok2&&dd3<bd){bd=dd3;bj=bi2}}var tgi=bj>=0?bj:bj2;if(tgi>=0){pe.tg=es[tgi].id;tg=tgi}}
  if(pe.t==='n'){pe.p+=3.5*dt;pe.x=px+Math.cos(pe.p)*2.4;pe.y=py+Math.sin(pe.p)*2.4;
   if(pe.t2<=0&&tg>=0){pe.t2=0.8;var ne=es[tg],nd=Math.sqrt((ne.x-pe.x)*(ne.x-pe.x)+(ne.y-pe.y)*(ne.y-pe.y));
    if(nd<4){var ndmg=pe.d*(petB?1.4:1)*dm*permD*lvlD()*(1+0.3*skUp+permSk);ne.hp-=ndmg;ne.fl=0.1;ne.bleed=2;dmgTxt(ne.x,ne.y,Math.round(ndmg),'#EAB308');boom(ne.x,ne.y,'#EAB308',8);shk=Math.max(shk,1.5);
     for(var e6=es.length-1;e6>=0;e6--){var e7=es[e6];if(e7!==ne&&Math.sqrt((e7.x-pe.x)*(e7.x-pe.x)+(e7.y-pe.y)*(e7.y-pe.y))<1.4){e7.hp-=6*dm*permD*lvlD();e7.fl=0.09;dmgTxt(e7.x,e7.y,Math.round(6*dm*permD*lvlD()),'#EAB308');if(e7.hp<=0)kill(e7)}}if(ne.hp<=0)kill(ne)}}}
  else if(pe.t==='s'||pe.t==='z'){if(tg>=0){var se=es[tg],sa=Math.atan2(se.y-pe.y,se.x-pe.x);pe.x+=Math.cos(sa)*pe.sp*dt;pe.y+=Math.sin(sa)*pe.sp*dt}
   if(pe.t2<=0&&tg>=0){var se2=es[tg],sd=Math.sqrt((se2.x-pe.x)*(se2.x-pe.x)+(se2.y-pe.y)*(se2.y-pe.y));if(sd<(pe.t==='z'?1.8:1.6)){pe.t2=0.7;var sdmg=pe.d*(petB?1.4:1)*dm*permD*lvlD()*(1+0.3*skUp+permSk);se2.hp-=sdmg;se2.fl=0.09;if(pe.t==='z')se2.bleed=2;dmgTxt(se2.x,se2.y,Math.round(sdmg),pe.t==='z'?'#EC4899':'#34D399');boom(se2.x,se2.y,pe.t==='z'?'#EC4899':'#34D399',6);if(se2.hp<=0)kill(se2)}}}
  else{if(tg>=0){var te=es[tg],ta=Math.atan2(te.y-pe.y,te.x-pe.x);pe.x+=Math.cos(ta)*pe.sp*dt;pe.y+=Math.sin(ta)*pe.sp*dt;
   if(pe.t2<=0){pe.t2=pe.t==='r'?0.25:0.6;var td=Math.sqrt((te.x-pe.x)*(te.x-pe.x)+(te.y-pe.y)*(te.y-pe.y));if(td<1.2){var pdmg=pe.d*(petB?1.4:1)*dm*permD*lvlD()*(1+0.3*skUp+permSk);te.hp-=pdmg;te.fl=0.09;if(pe.t==='r')te.slow=0.8;dmgTxt(te.x,te.y,Math.round(pdmg),pe.t==='r'?'#AEEA00':pe.t==='p'?'#A78BFA':'#22D3EE');boom(te.x,te.y,pe.t==='r'?'#AEEA00':pe.t==='p'?'#A78BFA':'#22D3EE',4);if(te.hp<=0)kill(te);if(pe.t==='r'){pets.splice(p,1);p--;boom(te.x,te.y,'#AEEA00',10)}}}}}
  if(pe.hp<=0||pe.life<=0){pets.splice(p,1);p--;if(pe.t==='p')blast(pe.x,pe.y,2,18);boom(pe.x,pe.y,pe.t==='z'?'#EC4899':'#22D3EE',10)}}
 for(var o=obj.length-1;o>=0;o--){var O=obj[o];O.t-=dt;
  if(O.atk){if(typeof O.vx!=='number'||typeof O.vy!=='number'){O.vx=0;O.vy=-7}O.x+=O.vx*dt;O.y+=O.vy*dt;boom(O.x,O.y,'rgba(129,129,129,.4)',1);
   var hit2=-1;for(var oe=0;oe<es.length;oe++){var Oe=es[oe];if(Math.sqrt((Oe.x-O.x)*(Oe.x-O.x)+(Oe.y-O.y)*(Oe.y-O.y))<0.9){hit2=oe;break}}
   if(hit2>=0){var Oe=es[hit2],odmg=50*dm*permD*lvlD()*(1+0.3*skUp+permSk);Oe.hp-=odmg;Oe.fl=0.1;dmgTxt(Oe.x,Oe.y,Math.round(odmg),'#FF4D4D');boom(Oe.x,Oe.y,'#FF4D4D',14);shk=Math.max(shk,2.5);blast(Oe.x,Oe.y,2,14);if(Oe.hp<=0)kill(Oe);obj.splice(o,1);continue}
   if(O.t<=0||Math.abs(O.x-px)>Math.max(W/(2*sc),H/(2*sc))*1.5||Math.abs(O.y-py)>Math.max(W/(2*sc),H/(2*sc))*1.5){obj.splice(o,1)}}
  else if(O.t<=0){obj.splice(o,1)}}
 for(var w=ws.length-1;w>=0;w--){var ww=ws[w],t=TPL[ww.t];if(ww.mk){var mk1=findNear();if(mk1>=0){var MK=es[mk1],mka=Math.atan2(MK.y-py,MK.x-px),da=((mka-ww.th)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;ww.th+=da*Math.min(1,4*dt)}}if(ww.rt>0){ww.rt-=dt;if(ww.rt<=0){ww.rt=0;ww.s=0}else{ww.rx+=dt*3.5;ww.bx=px+Math.cos(ww.rx)*1.4;ww.by=py+Math.sin(ww.rx)*1.4}}ww.s+=t.spd*dt*lvlS()*(ww.short?2.6:1)*(ww.sm||1);
  var wLen=ww.short?2.5:rng;
  for(var i4=0;i4<es.length;i4++){var e4=es[i4],fb4=fxBon(CF,ww.s,ww.short?2.5:rng),r=0.55+0.06*Math.min(4,wv)+(e4.cbw||0)+fb4.cn*0.22+fb4.q2*0.14;
   for(var q2=0;q2<5;q2++){var s5=ww.s+[0,-0.45,-0.9,0.45,0.9][q2];if(s5<0)continue;
    var dx4=e4.x-wpx2(ww,s5),dy4=e4.y-wpy2(ww,t,s5);
    if(dx4*dx4+dy4*dy4<r*r){var ls=ww.last[e4.id];if(!ls||tm-ls>0.28){ww.last[e4.id]=tm;if(ww.short&&selC===3){f=Math.min(fm,f+3);if(f>=fm){f=0;relT=8;flash('天与咒缚 · 解放');tone(520,0.2,'sawtooth',0.1,180)}}var mg=e4.t==='g'?0.5:e4.t==='c'?0.45:1;var extHit4=hasAff('extremum')&&fxIsExt(CF,pr,s5);var crit=selC===9&&(domT>0||suT>0)?1:(selC===10&&e4.deb>0?Math.random()<0.6:(fb4.ext>0&&!ww.short?Math.random()<0.2+critB+(extHit4?0.45:0):Math.random()<0.12+critB+(extHit4?0.45:0)));var pm=(e4.deb>0?e4.deb:1)*(suT>0?1.6:1)*(blackT>0&&selC===9?1.5:1)*(e4.vul>0?1.1:1)*(selC===5&&e4.mb>0?1.15:1)*((selC===2||selC===11)?1+0.04*pets.length:1)*(atkT>0?1.5:1)*(selC===9&&combo>=5?1.15:1);ww.pn=(ww.pn||0)+1;var pB4=perB();if(cntT>0)cntT=0;var dmg=(ww.short?(selC===3?(relT>0?30:22):9):t.dmg*(ww.m2?2:1)*(ww.pul?1.6:1)*fxMul(CF))*dm*permD*lvlD()*mg*(crit?(extHit4?1.85:2):1)*pm*fb4.b*(1+Math.min(1.2,0.12*pe1*ww.pn))*pB4;if(sp1&&!ww.short){var sa4=Math.atan2(dy4,dx4);es2.push({x:e4.x,y:e4.y,vx:Math.cos(sa4+0.35)*5,vy:Math.sin(sa4+0.35)*5,tt:1.3,kind:'pen',w:0.5,d:dmg*0.4,r:0.8,cc:'#C44DFF'});es2.push({x:e4.x,y:e4.y,vx:Math.cos(sa4-0.35)*5,vy:Math.sin(sa4-0.35)*5,tt:1.3,kind:'pen',w:0.5,d:dmg*0.4,r:0.8,cc:'#C44DFF'})}e4.hp-=dmg;e4.fl=0.09;affixOnHit(e4,dmg,e4.x,e4.y,ww.th,s5,crit,extHit4);if(fb4.area>8&&!ww.short){for(var sp9=es.length-1;sp9>=0;sp9--){var SP9=es[sp9];if(SP9===e4)continue;if(Math.sqrt((SP9.x-e4.x)*(SP9.x-e4.x)+(SP9.y-e4.y)*(SP9.y-e4.y))<0.8){var spd9=dmg*0.25;SP9.hp-=spd9;SP9.fl=0.07;dmgTxt(SP9.x,SP9.y,Math.round(spd9),'#9B8F6B')}}}if(ww.short){e4.x+=Math.cos(ww.th)*0.5;e4.y+=Math.sin(ww.th)*0.5;e4.fl=0.14}if(selC===0)e4.slow=0.5;var hb2=hitAx(wpx2(ww,s5),wpy2(ww,t,s5),ww.th);if(hb2>=0)doAxis(hb2);if(selC===6){e4.jy=(e4.jy||0)+1;if(e4.jy>=3){e4.jy=0;var jd=e4.boss?e4.hm*0.15:e4.hp;e4.hp-=jd;e4.fl=0.15;dmgTxt(e4.x,e4.y,'咒杀','#636363');boom(e4.x,e4.y,'#636363',16);ring(e4.x,e4.y,'#636363',0.5,8,0.4)}}if(selC===4&&fGainT>0){e4.bleed=2;spark(e4.x,e4.y,'#828282',6,5,2)}if(selC===9){combo++;comboT=1.5;if(combo>comboMax)comboMax=combo;if(blackT>0&&Math.random()<0.12)blast(e4.x,e4.y,1.6,14);if(suT>0)blast(e4.x,e4.y,1.8,10)}if(selC===8&&huT>0)hp=Math.min(hpm,hp+dmg*0.3);hsT=ww.short?0.02:0.03;shk=Math.max(shk,crit?2.2:1.2);tone(crit?520:320,crit?0.09:0.06,'square',crit?0.09:0.06,crit?260:180);dmgTxt(e4.x,e4.y,Math.round(dmg),crit?'#555555':(e4.t==='g'?'#5a5a5a':'#636363'));boom(e4.x,e4.y,t.c,crit?7:4);spark(e4.x,e4.y,'#666666',5,5,1.6);ring(e4.x,e4.y,'#666666',0.15,4,0.2);if(cBk)cBkT=2;if(crit){ring(e4.x,e4.y,'#FFD84D',0.32,9,0.42);boom(e4.x,e4.y,'#FFD84D',9);spark(e4.x,e4.y,'#FFD84D',14,9,2.8);flashX(e4.x,e4.y,'#FFD84D',4);smoke(e4.x,e4.y,'rgba(60,45,20,.4)',2)};if(e4.t==='m'){e4.ms=(e4.ms||0)+1;if(e4.ms>=3){e4.ms=0;var mh2=e4.hm*0.25;mkE('w',e4.x+0.6,e4.y,mh2).sp=1.8;mkE('w',e4.x-0.6,e4.y,mh2).sp=1.8;boom(e4.x,e4.y,'#828282',10);shk=Math.max(shk,2)}}if(ww.at>=0){if(isFix(selC,ww.at)){skHit(ww.at,e4.x,e4.y,ww.th)}else{skHit(ww.at,px+Math.cos(ww.th)*0.6,py+Math.sin(ww.th)*0.6,ww.th)}ww.at=-1}if(e4.hp<=0)kill(e4)}break}}}
  if(ww.s>wLen){if(ww.at>=0){if(isFix(selC,ww.at)){skHit(ww.at,wpx2(ww,wLen),wpy2(ww,t,wLen),ww.th)}else{skHit(ww.at,px+Math.cos(ww.th)*0.6,py+Math.sin(ww.th)*0.6,ww.th)}}ws.splice(w,1)}}
 if(st==='play'){
  if(RM.active){rmUpdate(dt)}
  else{
   if(es.length===0){
    if(wv>=1&&wcWv!==wv){wcWv=wv;grantWaveClear()}
    if(wvCd>0){wvCd-=dt}
    else{wvCd=0.5;
     if(fn>=20&&!kD){wv=Math.ceil(wv/20)*20;spawnBoss('k');flash('两面宿傩 降临')}
     else if(wv%5===0){pick()}
     else{beginWave()}}}
   else{var tn=waveCount();if(es.length<tn&&wvSpawn<tn){if(wvCd>0)wvCd-=dt;else{wvCd=0.35;var miss=Math.min(tn-es.length,6);for(var q3=0;q3<miss;q3++){var rr=Math.random(),mk3=rr<0.3?'w':rr<0.55?'b':rr<0.75?'o':rr<0.9?'s':'x';spawnEdge(mk3,({w:20,b:26,o:18,s:24,x:12}[mk3])*hpScale(wv)*mh);wvSpawn++}}}}}
 }
}
function explode(e){var i=es.indexOf(e);if(i<0)return;es.splice(i,1);hurt(10);boom(e.x,e.y,'#555555',14);debris(e.x,e.y,'#555555',6);smoke(e.x,e.y,'rgba(93,93,93,.55)',4,0.05);flashX(e.x,e.y,'#555555',4);shk=4;noise(0.3,0.18)}
function lose(e){var i=es.indexOf(e);if(i<0)return;es.splice(i,1);hurt(8)}
function draw(){ctx.clearRect(0,0,W,H);if(stT>0){ctx.fillStyle='rgba(72,72,72,.10)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(72,72,72,.8)';ctx.lineWidth=3;ctx.strokeRect(6,6,W-12,H-12);ctx.fillStyle='rgba(72,72,72,.9)';ctx.font='14px monospace';ctx.fillText('时停 1s',W-110,28);ctx.globalAlpha=1}
 ctx.save();if(shk>0.2){ctx.translate((Math.random()-.5)*shk*3.5,(Math.random()-.5)*shk*3.5);shk*=0.82}
 ctx.strokeStyle='#111A2E';ctx.lineWidth=1;
 var vh=Math.ceil(W/(2*sc))+1,vv=Math.ceil(H/(2*sc))+1;
 for(var gx=Math.ceil(-vh);gx<=Math.floor(vh);gx++){ctx.beginPath();ctx.moveTo(sx(gx),0);ctx.lineTo(sx(gx),H);ctx.stroke()}
 for(var gy=Math.ceil(-vv);gy<=Math.floor(vv);gy++){ctx.beginPath();ctx.moveTo(0,sy(gy));ctx.lineTo(W,sy(gy));ctx.stroke()}
 ctx.strokeStyle='#2E3A4E';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(sx(0),0);ctx.lineTo(sx(0),H);ctx.stroke();
 ctx.beginPath();ctx.moveTo(0,sy(0));ctx.lineTo(W,sy(0));ctx.stroke();
 ctx.fillStyle='#4A5A7E';ctx.font='11px monospace';
 for(var gx2=Math.ceil(-vh);gx2<=Math.floor(vh);gx2++){if(gx2===0)continue;ctx.fillText(gx2,sx(gx2)+3,sy(0)+12)}
 for(var gy2=Math.ceil(-vv);gy2<=Math.floor(vv);gy2++){if(gy2===0)continue;ctx.fillText(gy2,sx(0)+4,sy(gy2)-3)}
 // ---- 房间墙体 / 门洞 / 陷阱 / 裂隙（无节点树小地图） / 旧封闭赛场兜底 ----
 var ax0=sx(-ARX),ay0=sy(ARY),ax1=sx(ARX),ay1=sy(-ARY);
 ctx.save();
 ctx.fillStyle='rgba(9,13,21,.84)';
 ctx.fillRect(0,0,W,Math.max(0,ay0));
 ctx.fillRect(0,Math.min(H,ay1),W,H-Math.min(H,ay1));
 var my0=Math.max(0,ay0),my1=Math.min(H,ay1),mh0=Math.max(0,my1-my0);
 ctx.fillRect(0,my0,Math.max(0,ax0),mh0);
 ctx.fillRect(Math.min(W,ax1),my0,Math.max(0,W-Math.min(W,ax1)),mh0);
 if(RM.active){
  var roomNow=rmCurRoom();
  var rtypeNow=roomNow?roomNow.type:'battle';
  ctx.fillStyle=ROOM_TINT[rtypeNow]||'rgba(77,159,255,.04)';
  ctx.fillRect(ax0,ay0,ax1-ax0,ay1-ay0);
  var wcol=wallHitT>0?'#FFD84D':(rtypeNow==='boss'?'#FF6B6B':(rtypeNow==='hidden'?'#FFD84D':(rtypeNow==='elite'?'#FFA94D':'#4D9FFF')));
  rmDrawWalls(roomNow,ax0,ay0,ax1,ay1,wcol);
  rmDrawHazards();
  rmDrawPortal();
 }else{
  var wcol=wallHitT>0?'#FFD84D':'#4D9FFF';
  ctx.strokeStyle='rgba(77,159,255,.16)';ctx.lineWidth=14;ctx.strokeRect(ax0,ay0,ax1-ax0,ay1-ay0);
  ctx.strokeStyle=wcol;ctx.globalAlpha=.94;ctx.lineWidth=2.5;ctx.shadowColor=wcol;ctx.shadowBlur=wallHitT>0?18:9;ctx.strokeRect(ax0,ay0,ax1-ax0,ay1-ay0);ctx.shadowBlur=0;ctx.globalAlpha=1;
  var cl=26;ctx.strokeStyle='#A8D8FF';ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(ax0,ay0+cl);ctx.lineTo(ax0,ay0);ctx.lineTo(ax0+cl,ay0);
  ctx.moveTo(ax1-cl,ay0);ctx.lineTo(ax1,ay0);ctx.lineTo(ax1,ay0+cl);
  ctx.moveTo(ax1,ay1-cl);ctx.lineTo(ax1,ay1);ctx.lineTo(ax1-cl,ay1);
  ctx.moveTo(ax0+cl,ay1);ctx.lineTo(ax0,ay1);ctx.lineTo(ax0,ay1-cl);
  ctx.stroke();
  if(wallHitT>0){ctx.strokeStyle='rgba(255,216,77,'+Math.min(1,wallHitT*5)+')';ctx.lineWidth=6;ctx.beginPath();if(wallSide===1){ctx.moveTo(ax0,ay0);ctx.lineTo(ax0,ay1)}else if(wallSide===2){ctx.moveTo(ax1,ay0);ctx.lineTo(ax1,ay1)}else if(wallSide===3){ctx.moveTo(ax0,ay1);ctx.lineTo(ax1,ay1)}else{ctx.moveTo(ax0,ay0);ctx.lineTo(ax1,ay0)}ctx.stroke()}
  ctx.fillStyle='#2B5A8C';ctx.font='10px Consolas,monospace';ctx.textAlign='right';ctx.fillText('封闭领域 · '+(ARX*2)+'×'+(ARY*2)+' · 边界不可越过',ax1-8,ay0+16);ctx.textAlign='left';
 }
 ctx.restore();
 if(st==='play'){var cR=(TH+180*rev)*Math.PI/180,cs=Math.cos(cR),sn=Math.sin(cR),uc=TPL[sel].c;
  ctx.strokeStyle='rgba(99,99,99,.26)';ctx.lineWidth=1.2;
  for(var ax=-6;ax<=6;ax+=1){if(ax===0)continue;var axx=px+cs*ax,axy=py+sn*ax;ctx.beginPath();ctx.moveTo(sx(axx)-sn*0.3*sc,sy(axy)+cs*0.3*sc);ctx.lineTo(sx(axx)+sn*0.3*sc,sy(axy)-cs*0.3*sc);ctx.stroke()}
  for(var ay=-4;ay<=4;ay+=1){if(ay===0)continue;var ayx=px-sn*ay,ayy=py+cs*ay;ctx.beginPath();ctx.moveTo(sx(ayx)+cs*0.3*sc,sy(ayy)-sn*0.3*sc);ctx.lineTo(sx(ayx)-cs*0.3*sc,sy(ayy)+sn*0.3*sc);ctx.stroke()}
  ctx.strokeStyle='rgba(99,99,99,.5)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(sx(px+cs*6),sy(py+sn*6));ctx.lineTo(sx(px-cs*6),sy(py-sn*6));ctx.stroke();
  ctx.beginPath();ctx.moveTo(sx(px-sn*4),sy(py+cs*4));ctx.lineTo(sx(px+sn*4),sy(py-cs*4));ctx.stroke();
  ctx.strokeStyle=uc;ctx.globalAlpha=slT>0?0.95:0.3;ctx.lineWidth=slT>0?3:1.6;ctx.shadowColor=uc;ctx.shadowBlur=slT>0?14:6;
  ctx.beginPath();var fst=true;
  for(var fx2=-6;fx2<=6;fx2+=0.15){var fy2=TPL[sel].f(pr,fx2);if(!isFinite(fy2)||Math.abs(fy2)>8){fst=true;continue}var wx2=px+cs*fx2-sn*fy2,wy2=py+sn*fx2+cs*fy2;if(fst){ctx.moveTo(sx(wx2),sy(wy2));fst=false}else ctx.lineTo(sx(wx2),sy(wy2))}
  ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1;
  ctx.fillStyle='rgba(99,99,99,.55)';ctx.font='10px monospace';ctx.fillText('x→'+Math.round(TH)+'°',sx(px+cs*6),sy(py+sn*6)-6)}
 if(domT>0){ctx.globalAlpha=0.28+0.18*Math.sin(tm*8);ctx.strokeStyle=domCol[selC];ctx.lineWidth=3;
  for(var gx3=Math.ceil(-vh);gx3<=Math.floor(vh);gx3+=1.2){ctx.beginPath();ctx.moveTo(sx(gx3),0);ctx.lineTo(sx(gx3),H);ctx.stroke()}
  for(var gy3=Math.ceil(-vv);gy3<=Math.floor(vv);gy3+=1.2){ctx.beginPath();ctx.moveTo(0,sy(gy3));ctx.lineTo(W,sy(gy3));ctx.stroke()}
  ctx.globalAlpha=0.5+0.25*Math.sin(tm*6);ctx.strokeStyle=domCol[selC];ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(px),sy(py),28+Math.sin(tm*4)*3,0,6.29);ctx.stroke();ctx.globalAlpha=1}
 if(dom2T>0){var pr2=1-dom2T/1.2;ctx.globalAlpha=0.75*(1-pr2);ctx.strokeStyle=domCol[selC];ctx.lineWidth=6;ctx.beginPath();ctx.arc(sx(px),sy(py),pr2*38,0,6.29);ctx.stroke();ctx.globalAlpha=1}
 if(skT>0&&selC===0){ctx.strokeStyle='rgba(75,75,75,136)'+(0.5+0.2*Math.sin(tm*10))+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(sx(px),sy(py),(3.2+skUp*0.4)*sc,0,6.29);ctx.stroke()}
 if(relT>0){ctx.strokeStyle='rgba(129,129,129,129)'+(0.45+0.25*Math.sin(tm*12))+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(sx(px),sy(py),30+Math.sin(tm*9)*5,0,6.29);ctx.stroke();ctx.strokeStyle='rgba(129,129,129,.2)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(px),sy(py),44+Math.sin(tm*7)*7,0,6.29);ctx.stroke()}
 if(selC===4&&domT>0){for(var rn=0;rn<26;rn++){var rx=Math.random()*W,ry=(tm*220%(H+40))+(Math.random()*H);ctx.globalAlpha=0.5;ctx.fillStyle='#FF4D4D';ctx.fillRect(rx,ry,2,8);ctx.globalAlpha=1}}
 var iva=inv>0?0.5+0.3*Math.sin(tm*20):1;
 ctx.strokeStyle='rgba(99,99,99,180)'+(0.25*iva)+')';ctx.lineWidth=1;
 ctx.beginPath();ctx.arc(sx(px),sy(py),26,0,6.29);ctx.stroke();
 ctx.strokeStyle='rgba(99,99,99,180)'+(0.55*iva)+')';ctx.lineWidth=2;
 ctx.beginPath();ctx.arc(sx(px),sy(py),14,0,6.29);ctx.stroke();
 ctx.strokeStyle='#2E3A4E';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(sx(px)-10,sy(py));ctx.lineTo(sx(px)+10,sy(py));ctx.stroke();
 ctx.beginPath();ctx.moveTo(sx(px),sy(py)-10);ctx.lineTo(sx(px),sy(py)+10);ctx.stroke();
 var aimx=sx(px+Math.cos(th)*2.2),aimy=sy(py+Math.sin(th)*2.2);
 ctx.fillStyle='#C44DFF';ctx.beginPath();ctx.arc(aimx,aimy,4,0,6.29);ctx.fill();
 if(st==='play'&&CF.f){var pth=mA(),prv={};for(var pi3=0;pi3<CF.par.length;pi3++)prv[CF.par[pi3].k]=CF.par[pi3].v;ctx.strokeStyle='rgba(90,90,90,.4)';ctx.lineWidth=1.4;ctx.setLineDash([5,4]);ctx.beginPath();var pst=true;for(var pcx=0.5;pcx<rng;pcx+=0.25){var PP=fxPt(px,py,pth,CF.f,prv,pcx),PX=sx(PP.x),PY=sy(PP.y);if(PX<-40||PY<-40||PX>W+40||PY>H+40){pst=true;continue}if(pst){ctx.moveTo(PX,PY);pst=false}else ctx.lineTo(PX,PY)}ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(90,90,90,.5)';ctx.font='9px monospace';ctx.fillText('f(x)',sx(fxPt(px,py,pth,CF.f,prv,rng*0.7).x)+4,sy(fxPt(px,py,pth,CF.f,prv,rng*0.7).y))}
 if(att>=0){ctx.strokeStyle='rgba(92,92,92,167)'+(0.5+0.25*Math.sin(tm*7))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(px),sy(py),20+Math.sin(tm*7)*2,0,6.29);ctx.stroke();ctx.fillStyle='rgba(92,92,92,.9)';ctx.font='10px monospace';ctx.textAlign='center';ctx.fillText(ch().sk[att].n,sx(px),sy(py)-24);ctx.textAlign='left'}
 if(atkCd>0&&st==='play'){var atkm=selC===9&&combo>=5?0.5:0.8;ctx.strokeStyle='rgba(102,102,102,.18)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(sx(px),sy(py),30,0,6.29);ctx.stroke();ctx.strokeStyle='#5c5c5c';ctx.beginPath();ctx.arc(sx(px),sy(py),30,-1.57,-1.57+6.29*(1-atkCd/atkm));ctx.stroke()}
 if(blackT>0){ctx.strokeStyle='rgba(129,129,129,129)'+(0.4+0.3*Math.sin(tm*18))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(px),sy(py),30+Math.sin(tm*14)*3,0,6.29);ctx.stroke()}
 if(suT>0){ctx.strokeStyle='rgba(123,123,123,123)'+(0.35+0.2*Math.sin(tm*10))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(px),sy(py),38+Math.sin(tm*8)*4,0,6.29);ctx.stroke()}
 if(mimicT>0){ctx.strokeStyle='rgba(129,129,129,129)'+(0.4+0.25*Math.sin(tm*9))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(px),sy(py),24+Math.sin(tm*9)*3,0,6.29);ctx.stroke()}
 if(selC===9&&combo>=2){ctx.fillStyle='#5c5c5c';ctx.font='bold 16px "Segoe UI"';ctx.textAlign='center';ctx.fillText('×'+combo,sx(px),sy(py)-40);ctx.font='9px "Segoe UI"';ctx.fillStyle='rgba(92,92,92,.6)';ctx.fillText('连击',sx(px),sy(py)-29);ctx.textAlign='left'}
 if(st==='play'||st==='sk'){var t9=TPL[sel];ctx.setLineDash([4,6]);ctx.strokeStyle='rgba(130,130,130,.28)';ctx.lineWidth=1.5;ctx.beginPath();var f9=true;
  for(var s9=0.3;s9<=6.5;s9+=0.15){var y9=t9.f(pr,s9),X9=sx(px+Math.cos(th)*s9-Math.sin(th)*y9),Y9=sy(py+Math.sin(th)*s9+Math.cos(th)*y9);if(f9){ctx.moveTo(X9,Y9);f9=false}else ctx.lineTo(X9,Y9)}
  ctx.stroke();ctx.setLineDash([])}
 if(st==='sk'&&skSel>=0){var sks=ch().sk[skSel],tp=sks.t,cc='#FFD84D';
  ctx.strokeStyle=cc;ctx.lineWidth=2.5;ctx.setLineDash([6,6]);
  if(tp==='self'){ctx.beginPath();ctx.arc(sx(px),sy(py),sks.r*sc,0,6.29);ctx.stroke();ctx.fillStyle='rgba(92,92,92,.8)';ctx.fill()}
  else if(tp==='dir'){var cx2=px+Math.cos(th)*6,cy2=py+Math.sin(th)*6;ctx.beginPath();ctx.arc(sx(cx2),sy(cy2),sks.r*sc,0,6.29);ctx.stroke();ctx.fillStyle='rgba(92,92,92,.8)';ctx.fill();ctx.beginPath();ctx.moveTo(sx(px)+Math.cos(th)*20,sy(py)+Math.sin(th)*20);ctx.lineTo(sx(cx2),sy(cy2));ctx.stroke()}
  else if(tp==='pen'){ctx.beginPath();ctx.moveTo(sx(px),sy(py));ctx.lineTo(sx(px+Math.cos(th)*9),sy(py+Math.sin(th)*9));ctx.stroke();ctx.beginPath();ctx.arc(sx(px+Math.cos(th)*9),sy(py+Math.sin(th)*9),sks.r*sc,0,6.29);ctx.stroke()}
  else{ctx.beginPath();ctx.arc(sx(px+Math.cos(th)*2),sy(py+Math.sin(th)*2),14,0,6.29);ctx.stroke()}
  ctx.setLineDash([])}
function pol(x,y,r,n,rot){var X=sx(x),Y=sy(y);ctx.beginPath();for(var q0=0;q0<n;q0++){var q1=rot+q0*6.283/n,q2=X+Math.cos(q1)*r,q3=Y+Math.sin(q1)*r;if(q0===0)ctx.moveTo(q2,q3);else ctx.lineTo(q2,q3)}ctx.closePath()}
function star(x,y,r,n,rot){var X=sx(x),Y=sy(y);ctx.beginPath();for(var q0=0;q0<n*2;q0++){var q1=rot+q0*3.1416/n,qr=q0%2===0?r:r*0.45,q2=X+Math.cos(q1)*qr,q3=Y+Math.sin(q1)*qr;if(q0===0)ctx.moveTo(q2,q3);else ctx.lineTo(q2,q3)}ctx.closePath()}
function wrRing(x,y,rad,color,fillA,strokeA){
 var X=sx(x),Y=sy(y),R=rad*sc;
 if(X<-R-24||X>W+R+24||Y<-R-24||Y>H+R+24)return;
 ctx.save();ctx.globalAlpha=fillA;ctx.fillStyle=color;ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.fill();
 ctx.globalAlpha=strokeA;ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(X,Y,R,0,6.29);ctx.stroke();ctx.setLineDash([]);ctx.restore();
}
function wrLane(x,y,ang,len,wid,color,prog){
 var dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;
 var x1=x+dx*0.35,y1=y+dy*0.35,x2=x+dx*len,y2=y+dy*len;
 var a1x=x1+nx*wid/2,a1y=y1+ny*wid/2,b1x=x1-nx*wid/2,b1y=y1-ny*wid/2,b2x=x2-nx*wid/2,b2y=y2-ny*wid/2,a2x=x2+nx*wid/2,a2y=y2+ny*wid/2;
 var X1=sx(x1),Y1=sy(y1),X2=sx(x2),Y2=sy(y2);
 if((X1<-80&&X2<-80)||(X1>W+80&&X2>W+80)||(Y1<-80&&Y2<-80)||(Y1>H+80&&Y2>H+80))return;
 ctx.save();
 ctx.globalAlpha=0.13+0.12*Math.min(1,Math.max(0,prog||0));ctx.fillStyle=color;
 ctx.beginPath();ctx.moveTo(sx(a1x),sy(a1y));ctx.lineTo(sx(b1x),sy(b1y));ctx.lineTo(sx(b2x),sy(b2y));ctx.lineTo(sx(a2x),sy(a2y));ctx.closePath();ctx.fill();
 ctx.globalAlpha=0.82;ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.setLineDash([6,4]);
 ctx.beginPath();ctx.moveTo(sx(a1x),sy(a1y));ctx.lineTo(sx(a2x),sy(a2y));ctx.moveTo(sx(b1x),sy(b1y));ctx.lineTo(sx(b2x),sy(b2y));ctx.stroke();ctx.setLineDash([]);
 var angS=Math.atan2(Y2-Y1,X2-X1),ah=7+2*(prog||0.5);
 ctx.globalAlpha=0.9;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(X2+Math.cos(angS)*ah,Y2+Math.sin(angS)*ah);ctx.lineTo(X2+Math.cos(angS+2.45)*ah,Y2+Math.sin(angS+2.45)*ah);ctx.lineTo(X2+Math.cos(angS-2.45)*ah,Y2+Math.sin(angS-2.45)*ah);ctx.closePath();ctx.fill();
 ctx.restore();
}
function wrLine(x1,y1,x2,y2,color,alpha,dash){
 ctx.save();ctx.globalAlpha=alpha==null?0.5:alpha;ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.setLineDash(dash||[5,5]);
 ctx.beginPath();ctx.moveTo(sx(x1),sy(y1));ctx.lineTo(sx(x2),sy(y2));ctx.stroke();ctx.restore();
}
function wrMark(x,y,text,color,dy){
 var X=sx(x),Y=sy(y)-(dy||20);
 if(X<-40||X>W+40||Y<-30||Y>H+30)return;
 ctx.save();ctx.font='bold 10px "Segoe UI",sans-serif';ctx.textAlign='center';
 var w=Math.max(24,ctx.measureText(text).width+10);
 ctx.fillStyle='rgba(14,17,25,.84)';ctx.fillRect(X-w/2,Y-12,w,15);
 ctx.strokeStyle=color;ctx.lineWidth=1;ctx.strokeRect(X-w/2,Y-12,w,15);
 ctx.fillStyle=color;ctx.fillText(text,X,Y-1);ctx.restore();
}
 for(var i=0;i<es.length;i++){var e=es[i];var r=e.r||(e.boss?13:6),cc=e.boss?'#FF4D4D':e.t==='w'?'#7B2FBF':e.t==='b'?'#4D9FFF':e.t==='o'?'#34D399':e.t==='s'?'#22D3EE':e.t==='x'?'#FFA94D':e.t==='g'?'#9FDCFF':e.t==='r'?'#F472B6':e.t==='d'?'#D32F2F':e.t==='q'?'#FF6B35':e.t==='v'?'#B7E329':e.t==='m'?'#E040FB':e.t==='y'?'#AEEA00':e.t==='z'?'#F4D03F':e.t==='h'?'#E67E22':e.t==='n'?'#EAB308':e.t==='u'?'#5DADE2':e.t==='i'?'#B39DDB':e.t==='c'?'#95A5A6':e.t==='j'?'#F39C12':'#7B2FBF';
  var eDist=Math.sqrt((px-e.x)*(px-e.x)+(py-e.y)*(py-e.y));
  if(e.t==='b')wrRing(e.x,e.y,2.0,'#4D9FFF',0.035,0.25);
  // ---- 敌人攻击前摇与危险提示 ----
  if(e.t==='x'){var xn=eDist<4.2;wrRing(e.x,e.y,1.8,'#FF4D4D',(xn?0.17:0.045)+0.035*Math.sin(tm*11),xn?0.92:0.45);if(xn)wrMark(e.x,e.y,'自爆','#FF6B6B',r+14)}
  else if(e.t==='z'){var zn=eDist<5.5;wrRing(e.x,e.y,3.0,'#F4D03F',(zn?0.14:0.04)+0.03*Math.sin(tm*10),zn?0.9:0.42);if(zn)wrMark(e.x,e.y,'星爆','#F4D03F',r+14)}
  else if(e.t==='h'){var hn=eDist<3;wrRing(e.x,e.y,1.65,'#FF9F43',hn?0.12:0.035,hn?0.75:0.35);if(hn)wrMark(e.x,e.y,'重击','#FF9F43',r+12)}
  else if(e.t==='u'){wrRing(e.x,e.y,4.0,'#5DADE2',0.025,0.32);if(eDist<4.2)wrMark(e.x,e.y,'引力场','#5DADE2',r+12)}
  else if(e.t==='j'){if(e.jw){var jp=1-Math.max(0,e.jt)/0.45;wrLane(e.x,e.y,e.ja,3.2,0.8,'#F39C12',jp);wrMark(e.x,e.y,'突进','#F39C12',r+12)}}
  else if(e.t==='q'){
   if(e.ch>0){wrLane(e.x,e.y,e.qa,4.8,1.05,'#FF6B35',1-e.ch/0.9);wrMark(e.x,e.y,'蓄力冲','#FF6B35',r+12)}
   else if(e.ch2<0.55){wrLane(e.x,e.y,e.qa,4.4,0.85,'#FF6B35',0.18)}
  }
  else if(e.t==='d'){if(e.tw>0){var dp=1-e.tw/0.55;wrRing(e.tx,e.ty,1.1,'#D32F2F',0.12+0.14*dp,0.9);wrLine(e.x,e.y,e.tx,e.ty,'#D32F2F',0.38,[4,5]);wrMark(e.tx,e.ty,'降临','#FF6B6B',30)}}
  else if(e.t==='r'&&e.rt>0&&e.rt<0.55){wrLine(e.x,e.y,px,py,'#F472B6',0.42,[4,4]);wrRing(e.x,e.y,0.55,'#F472B6',0.09+0.08*Math.sin(tm*18),0.5)}
  else if(e.t==='v'&&e.vt>0&&e.vt<0.55){wrLine(e.x,e.y,px,py,'#B7E329',0.38,[4,4]);wrRing(e.x,e.y,0.55,'#B7E329',0.08,0.45)}
  else if(e.t==='y'&&e.yt>0&&e.yt<0.45){wrLine(e.x,e.y,px,py,'#AEEA00',0.45,[3,4]);wrRing(e.x,e.y,0.5,'#AEEA00',0.08,0.45)}
  if(e.boss&&e.bsT>0&&e.bsT<0.55){var bta2=Math.atan2(py-e.y,px-e.x);var bcols=['#C44DFF','#E040FB','#FF6B35'];for(var bwi=-1;bwi<=1;bwi++)wrLine(e.x,e.y,e.x+Math.cos(bta2+bwi*0.22)*7,e.y+Math.sin(bta2+bwi*0.22)*7,bcols[bwi+1],0.45,[6,4]);wrMark(e.x,e.y,'弹幕预警','#E0A4FF',r+16)}
  if(e.t==='t'&&e.st!==undefined&&e.st<1.0){wrRing(e.x,e.y,1.9,'#FF4D4D',0.1+0.05*Math.sin(tm*14),0.72);wrMark(e.x,e.y,'召唤 '+Math.max(0,e.st).toFixed(1)+'s','#FF6B6B',r+18)}
  if(e.t==='l'&&e.wt!==undefined&&e.wt<1.2){wrRing(e.x,e.y,3.2,'#C44DFF',0.11+0.07*Math.sin(tm*12),0.75);wrMark(e.x,e.y,'领域波 '+Math.max(0,e.wt).toFixed(1)+'s','#E0A4FF',r+18)}
  if(e.t==='f'&&!e.sp2&&e.hp<e.hm*0.46){wrRing(e.x,e.y,2.3,'#FF4D4D',0.09+0.04*Math.sin(tm*10),0.55);wrMark(e.x,e.y,'分裂前兆','#FF6B6B',r+16)}
  if(e.fl>0)cc='#FFFFFF';
  if(e.t==='q'&&e.ch>0){var qp=1-e.ch/0.9;ctx.strokeStyle='rgba(75,75,75,136)'+(0.4+qp*0.5)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+5+qp*7+Math.sin(tm*16)*1.5,0,6.29);ctx.stroke()}
  if(e.t==='d'&&e.hd>0)ctx.globalAlpha=0.7;
  if(e.t==='x'&&Math.sqrt((px-e.x)*(px-e.x)+(py-e.y)*(py-e.y))<3.2){ctx.fillStyle=Math.floor(tm*8)%2?'#FF4D4D':cc}else ctx.fillStyle=cc;
  if(e.t==='z')star(e.x,e.y,r,5,tm*2+e.id*0.7);
  else if(e.t==='h')pol(e.x,e.y,r,6,tm*0.6+e.id*0.8);
  else if(e.t==='n')star(e.x,e.y,r,4,tm*0.5+e.id);
  else if(e.t==='u')pol(e.x,e.y,r,4,tm*2.4+e.id);
  else if(e.t==='i'){pol(e.x,e.y,r*1.4,3,tm*3+e.id);}
  else if(e.t==='c')pol(e.x,e.y,r,4,tm*0.8+e.id);
  else if(e.t==='j')pol(e.x,e.y,r,3,tm*4+e.id);
  else {ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r,0,6.29)}
  ctx.fill();
  ctx.globalAlpha=1;
  if(e.mb>0){ctx.strokeStyle='#FF4D4D';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(sx(e.x)-r-5,sy(e.y));ctx.lineTo(sx(e.x)+r+5,sy(e.y));ctx.stroke();ctx.beginPath();ctx.moveTo(sx(e.x),sy(e.y)-r-5);ctx.lineTo(sx(e.x),sy(e.y)+r+5);ctx.stroke();if(e.mb>1){ctx.beginPath();ctx.moveTo(sx(e.x)-r-4,sy(e.y)-r-4);ctx.lineTo(sx(e.x)+r+4,sy(e.y)+r+4);ctx.stroke();ctx.beginPath();ctx.moveTo(sx(e.x)+r+4,sy(e.y)-r-4);ctx.lineTo(sx(e.x)-r-4,sy(e.y)+r+4);ctx.stroke()}if(e.mb>2){ctx.beginPath();ctx.moveTo(sx(e.x),sy(e.y)-r-8);ctx.lineTo(sx(e.x)-5,sy(e.y)+r+3);ctx.lineTo(sx(e.x)+5,sy(e.y)+r+3);ctx.closePath();ctx.stroke()}}
  if(e.slow>0){ctx.strokeStyle='rgba(86,86,86,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+3,0,6.29);ctx.stroke();ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+6,0,6.29);ctx.stroke()}
  if(e.bleed>0){ctx.fillStyle='rgba(129,129,129,.85)';ctx.beginPath();ctx.arc(sx(e.x)+r*0.5,sy(e.y),3,0,6.29);ctx.fill()}
  if(e.deb>0){ctx.strokeStyle='rgba(79,79,79,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+3,0,6.29);ctx.stroke()}
  if(e.el){ctx.strokeStyle=e.afC||'#FFD84D';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+4+Math.sin(tm*6)*1.5,0,6.29);ctx.stroke()}
  if(e.t==='g'){ctx.strokeStyle='rgba(90,90,90,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+5,0,6.29);ctx.stroke()}
  if(e.t==='l'){ctx.strokeStyle='rgba(130,130,130,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),r+8+Math.sin(tm*5)*2,0,6.29);ctx.stroke()}
  if(e.t==='f'){ctx.strokeStyle='#FF4D4D';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),18+Math.sin(tm*4)*3,0,6.29);ctx.stroke()}
  if(e.t==='k'){ctx.strokeStyle='#818181';ctx.lineWidth=3;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),22+Math.sin(tm*4)*4,0,6.29);ctx.stroke();ctx.strokeStyle='rgba(79,79,79,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(e.x),sy(e.y),12,0,6.29);ctx.stroke()}
  if(e.boss){var bw=40,bx=sx(e.x)-bw/2,by=sy(e.y)-r-12;ctx.fillStyle='#1A2138';ctx.fillRect(bx,by,bw,5);ctx.fillStyle=e.t==='k'?'#FF4D4D':'#C44DFF';ctx.fillRect(bx,by,bw*Math.max(0,e.hp/e.hm),5)}
  else{var bw=30,bx=sx(e.x)-bw/2,by=sy(e.y)-r-10;ctx.fillStyle='#1A2138';ctx.fillRect(bx,by,bw,4);ctx.fillStyle=e.el?'#FFD84D':'#C44DFF';ctx.fillRect(bx,by,bw*Math.max(0,e.hp/e.hm),4)}
  if(e.t==='c'||e.t==='g'){ctx.fillStyle='#9FDCFF';ctx.font='bold 9px "Segoe UI",sans-serif';ctx.fillText('甲',sx(e.x)+r+4,sy(e.y)+3)}
  if(e.t==='m'){var mpips=3-Math.min(3,e.ms||0);for(var mpi=0;mpi<mpips;mpi++){ctx.fillStyle='#E040FB';ctx.beginPath();ctx.arc(sx(e.x)-4+mpi*4,sy(e.y)-r-14,1.5,0,6.29);ctx.fill()}}
  if(e.t==='n'&&e.hp<e.hm*0.55){ctx.fillStyle='#EAB308';ctx.font='bold 9px "Segoe UI",sans-serif';ctx.fillText('裂',sx(e.x)+r+4,sy(e.y)+3)}
  if(e.el){var afT='精英·'+(e.afN||'强化');ctx.font='bold 10px "Segoe UI",sans-serif';var afW=ctx.measureText(afT).width,afX=sx(e.x),afY=sy(e.y)-r-20;ctx.fillStyle='rgba(12,16,26,.85)';ctx.fillRect(afX-afW/2-4,afY-10,afW+8,13);ctx.fillStyle=e.afC||'#FFD84D';ctx.textAlign='center';ctx.fillText(afT,afX,afY);ctx.textAlign='left'}
 }
 // 屏幕边缘敌人方向提示（boss/精英/自爆/冲刺更醒目）
 for(var oi=0;oi<es.length;oi++){
  var eo=es[oi],exo=sx(eo.x),eyo=sy(eo.y);
  if(exo>-14&&exo<W+14&&eyo>-14&&eyo<H+14)continue;
  var oa=Math.atan2(eyo-H/2,exo-W/2),otx=Math.cos(oa),oty=Math.sin(oa);
  var okx=Math.min((W/2-16)/(Math.abs(otx)||1e-6),(H/2-16)/(Math.abs(oty)||1e-6));
  var axp=W/2+otx*okx,ayp=H/2+oty*okx;
  var acol=eo.boss?'#FF4D4D':eo.el?'#FFD84D':(eo.t==='x'||eo.t==='z')?'#FF8A65':eo.t==='d'?'#D32F2F':eo.t==='q'?'#FF6B35':'rgba(196,77,255,.72)';
  var asz=eo.boss?10:eo.el?6.5:4.5;
  ctx.save();ctx.translate(axp,ayp);ctx.rotate(oa);ctx.fillStyle=acol;ctx.globalAlpha=eo.boss?0.95:0.78;
  ctx.beginPath();ctx.moveTo(asz,0);ctx.lineTo(-asz*.7,-asz*.68);ctx.lineTo(-asz*.7,asz*.68);ctx.closePath();ctx.fill();ctx.restore();
 }
 for(var j=0;j<es2.length;j++){var b=es2[j];
  if(b.kind==='zi'){ctx.globalAlpha=0.28;ctx.fillStyle=b.cc;ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),(b.r+1.6)*sc,0,6.29);ctx.fill();ctx.globalAlpha=0.55;ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),(b.r+0.8)*sc,0,6.29);ctx.fill();ctx.globalAlpha=1;ctx.shadowColor=b.cc;ctx.shadowBlur=18;ctx.fillStyle=b.cc;ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),b.r*sc,0,6.29);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(230,230,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),b.r*sc,0,6.29);ctx.stroke()}
  else{ctx.fillStyle=b.cc?b.cc:(b.po?'#575757':b.yo?'#565656':b.kind==='sk'?'#4b4b4b':b.kind==='bl'?'#818181':b.kind==='pen'?'#5c5c5c':'#4f4f4f');ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),b.kind==='pen'?5:3.4,0,6.29);ctx.fill();ctx.strokeStyle='rgba(102,102,102,.25)';ctx.beginPath();ctx.arc(sx(b.x),sy(b.y),b.kind==='pen'?9:6,0,6.29);ctx.stroke()}}
 for(var eb3=0;eb3<eb.length;eb3++){var EB3=eb[eb3];ctx.fillStyle=EB3.acc?'#8E44AD':EB3.cyc?'#4D9FFF':'#C44DFF';ctx.beginPath();ctx.arc(sx(EB3.x),sy(EB3.y),(EB3.acc?5:3.2),0,6.29);ctx.fill();ctx.strokeStyle='rgba(200,120,255,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(sx(EB3.x),sy(EB3.y),7,0,6.29);ctx.stroke()}
 if(bm){ctx.globalAlpha=0.3;ctx.strokeStyle=bm.cc;ctx.lineWidth=bm.w*4;ctx.shadowColor=bm.cc;ctx.shadowBlur=14;ctx.beginPath();var bf0=true;for(var bs3=0.3;bs3<bm.R;bs3+=0.25){var BP3=bm.fn?fxPt(bm.ox,bm.oy,bm.th,bm.fn,bm.pr,bs3):{x:bm.ox+Math.cos(bm.th)*bs3,y:bm.oy+Math.sin(bm.th)*bs3};var BX3=sx(BP3.x),BY3=sy(BP3.y);if(bf0){ctx.moveTo(BX3,BY3);bf0=false}else ctx.lineTo(BX3,BY3)}ctx.stroke();ctx.globalAlpha=0.95;ctx.lineWidth=bm.w*1.6;ctx.stroke();ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.fillStyle=bm.cc;ctx.beginPath();ctx.arc(sx(bm.ox),sy(bm.oy),1.5*sc,0,6.29);ctx.fill()}
 for(var z=0;z<es3.length;z++){var zz=es3[z],zc=(zz.kind==='fire'||zz.kind==='burn')?'#FF6B35':zz.kind==='slow'?'#7DD3FC':'#B7E329',zr=zz.r*sc*(fBm?1.4:1);ctx.globalAlpha=0.35;ctx.fillStyle=zc;ctx.beginPath();ctx.arc(sx(zz.x),sy(zz.y),zr,0,6.29);ctx.fill();ctx.globalAlpha=0.7;ctx.strokeStyle=zc;ctx.lineWidth=2;ctx.beginPath();ctx.arc(sx(zz.x),sy(zz.y),zr,0,6.29);ctx.stroke();ctx.globalAlpha=1}
if(rock){var rk3=Math.sin(tm*6)*0.08;ctx.save();ctx.translate(sx(rock.x),sy(rock.y));ctx.rotate(tm*2);ctx.fillStyle='#7b7b7b';ctx.beginPath();ctx.moveTo(-7*sc*rk3+0,6*sc);ctx.lineTo(-8*sc,0);ctx.lineTo(-3*sc,-8*sc);ctx.lineTo(6*sc,-7*sc);ctx.lineTo(9*sc,2*sc);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(102,102,102,.5)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();ctx.strokeStyle='rgba(75,75,75,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(rock.x),sy(rock.y),10*sc,0,6.29);ctx.stroke();ctx.fillStyle='rgba(75,75,75,.9)';ctx.font='10px monospace';ctx.textAlign='center';ctx.fillText('待发',sx(rock.x),sy(rock.y)-13*sc);ctx.textAlign='left'}
 for(var bk2=0;bk2<blk.length;bk2++){var BK2=blk[bk2],al2=BK2.t<3?0.35+0.3*Math.sin(tm*8):0.85,sq2=BK2.t<3?0.55:0.8;ctx.globalAlpha=al2;ctx.save();ctx.translate(sx(BK2.x),sy(BK2.y));ctx.rotate(BK2.r);ctx.fillStyle=BK2.cc||'#828282';ctx.fillRect(-0.6*sc*sq2,-0.6*sc*sq2,1.2*sc*sq2,1.2*sc*sq2);ctx.strokeStyle='rgba(102,102,102,.45)';ctx.lineWidth=1;ctx.strokeRect(-0.6*sc*sq2,-0.6*sc*sq2,1.2*sc*sq2,1.2*sc*sq2);ctx.restore();ctx.globalAlpha=1}
 for(var axd=0;axd<axis.length;axd++){var AXD=axis[axd],axl=Math.sqrt((AXD.x2-AXD.x1)*(AXD.x2-AXD.x1)+(AXD.y2-AXD.y1)*(AXD.y2-AXD.y1))||1,aux=(AXD.x2-AXD.x1)/axl,auy=(AXD.y2-AXD.y1)/axl;ctx.globalAlpha=AXD.hi?0.9:0.4;ctx.strokeStyle=AXD.hi?'#5c5c5c':'rgba(99,99,99,.6)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(sx(AXD.x1),sy(AXD.y1));ctx.lineTo(sx(AXD.x2),sy(AXD.y2));ctx.stroke();for(var tic=1;tic<10;tic++){ctx.globalAlpha=(AXD.hi?0.9:0.4)*0.6;ctx.fillStyle='#666666';ctx.beginPath();ctx.arc(sx(AXD.x1+aux*tic*0.1*axl),sy(AXD.y1+auy*tic*0.1*axl),1,0,6.29);ctx.fill()}ctx.globalAlpha=1;ctx.fillStyle=AXD.hi?'#5c5c5c':'#828282';ctx.beginPath();ctx.arc(sx(AXD.px),sy(AXD.py),AXD.hi?6:4,0,6.29);ctx.fill();ctx.strokeStyle='#666666';ctx.lineWidth=1;ctx.beginPath();ctx.arc(sx(AXD.px),sy(AXD.py),AXD.hi?6:4,0,6.29);ctx.stroke()}
 for(var p=0;p<pets.length;p++){var pe=pets[p],pr3=pe.t==='d'?'#4f4f4f':pe.t==='r'?'#565656':pe.t==='n'?'#525252':pe.t==='z'?'#818181':pe.t==='p'?'#4f4f4f':'#4e4e4e';ctx.fillStyle=pr3;ctx.beginPath();ctx.arc(sx(pe.x),sy(pe.y),pe.t==='z'?11:pe.t==='s'?10:pe.t==='r'?4:pe.t==='n'?6:7,0,6.29);ctx.fill();ctx.strokeStyle='rgba(102,102,102,.4)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(pe.x),sy(pe.y),(pe.t==='z'?11:pe.t==='s'?10:pe.t==='r'?4:pe.t==='n'?6:7)+2,0,6.29);ctx.stroke();
  if(pe.t==='s'||pe.t==='z'){ctx.fillStyle='#1A2138';ctx.fillRect(sx(pe.x)-12,sy(pe.y)-16,24,3);ctx.fillStyle=pe.t==='z'?'#EC4899':'#34D399';ctx.fillRect(sx(pe.x)-12,sy(pe.y)-16,24*Math.max(0,pe.hp/pe.hm),3)}}
 for(var o=0;o<obj.length;o++){var O=obj[o];ctx.globalAlpha=0.85;ctx.fillStyle=O.atk?'#767676':'#636363';ctx.beginPath();ctx.arc(sx(O.x),sy(O.y),O.atk?8:6,0,6.29);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='rgba(129,129,129,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(sx(O.x),sy(O.y),O.atk?11:9,0,6.29);ctx.stroke();ctx.fillStyle='#545454';ctx.fillRect(sx(O.x)-10,sy(O.y)-13,20,3);ctx.fillStyle='#818181';ctx.fillRect(sx(O.x)-10,sy(O.y)-13,20*Math.max(0,O.t/5),3)}
 // ---- 敌方掉落物：弹跳落地 → 磁吸飞向玩家 ----
 for(var li=0;li<loot.length;li++){var L=loot[li],lc=dropColor(L.kind),LX=sx(L.x),LY=sy(L.y),lz=L.z*sc,IY=LY-8-lz,mag=L.age>=L.magDelay;
  ctx.save();
  ctx.globalAlpha=mag?0.3:0.55;ctx.fillStyle=lc;ctx.beginPath();ctx.ellipse(LX,LY,L.kind==='exp'?8:12,L.kind==='exp'?3.2:4.5,0,0,6.29);ctx.fill();
  if(L.kind!=='exp'||mag){ctx.globalAlpha=0.26+0.1*Math.sin(tm*6+L.id);var lg=ctx.createLinearGradient(0,LY-52,0,LY);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(1,lc);ctx.fillStyle=lg;ctx.fillRect(LX-1.5,LY-52,3,52)}
  ctx.globalAlpha=1;
  if(mag){var mdx=px-L.x,mdy=py-L.y,mdd=Math.sqrt(mdx*mdx+mdy*mdy)||1;ctx.globalAlpha=.45;ctx.strokeStyle=lc;ctx.lineWidth=1.6;ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(LX,IY);ctx.lineTo(LX+mdx/mdd*14,IY-mdy/mdd*14);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
  if(L.kind==='exp'){
   var rr=4.6+Math.sin(tm*9+L.id)*0.8;ctx.shadowColor=lc;ctx.shadowBlur=10;ctx.fillStyle=lc;ctx.beginPath();ctx.moveTo(LX,IY-rr);ctx.lineTo(LX+rr*.72,IY);ctx.lineTo(LX,IY+rr);ctx.lineTo(LX-rr*.72,IY);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(LX-1,IY-1,1.2,0,6.29);ctx.fill();
  }else if(L.kind==='part'){
   var sz=11;ctx.shadowColor=lc;ctx.shadowBlur=12;ctx.fillStyle='#12351f';ctx.strokeStyle=lc;ctx.lineWidth=2;ctx.beginPath();ctx.rect(LX-sz/2,IY-sz/2,sz,sz);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle='#C8F7DC';ctx.font='bold 10px Consolas,monospace';ctx.textAlign='center';ctx.fillText(String(L.val),LX,IY+3.5);ctx.textAlign='left';
  }else if(L.kind==='finger'){
   ctx.shadowColor=lc;ctx.shadowBlur=14;ctx.fillStyle=lc;ctx.beginPath();ctx.moveTo(LX,IY-11);ctx.lineTo(LX+7,IY+1);ctx.lineTo(LX+4,IY+8);ctx.lineTo(LX-4,IY+8);ctx.lineTo(LX-7,IY+1);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#FFF3D6';ctx.font='bold 9px "Segoe UI",sans-serif';ctx.textAlign='center';ctx.fillText('指',LX,IY+4);ctx.textAlign='left';
  }else if(L.kind==='page'){
   ctx.save();ctx.translate(LX,IY);ctx.rotate(Math.sin(tm*3+L.id)*0.15);ctx.shadowColor=lc;ctx.shadowBlur=12;ctx.fillStyle='#402a0d';ctx.strokeStyle=lc;ctx.lineWidth=2;ctx.fillRect(-7,-9,14,18);ctx.strokeRect(-7,-9,14,18);ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,220,150,.7)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-4,-4);ctx.lineTo(4,-4);ctx.moveTo(-4,0);ctx.lineTo(4,0);ctx.moveTo(-4,4);ctx.lineTo(2,4);ctx.stroke();ctx.restore();
  }else{
   ctx.save();ctx.translate(LX,IY);ctx.rotate(tm*1.4);ctx.shadowColor=lc;ctx.shadowBlur=18;ctx.fillStyle=lc;ctx.beginPath();for(var lk=0;lk<8;lk++){var la=lk*0.785,rr2=lk%2?6:14;if(lk===0)ctx.moveTo(Math.cos(la)*rr2,Math.sin(la)*rr2);else ctx.lineTo(Math.cos(la)*rr2,Math.sin(la)*rr2)}ctx.closePath();ctx.fill();ctx.restore();ctx.shadowBlur=0;ctx.fillStyle='#FFE9C7';ctx.font='bold 10px "Segoe UI",sans-serif';ctx.textAlign='center';ctx.fillText('残页',LX,IY+4+Math.sin(tm*4)*1.5);ctx.textAlign='left';
  }
  if(L.kind!=='exp'){ctx.font='bold 9px "Segoe UI",sans-serif';ctx.fillStyle=lc;ctx.textAlign='center';var lbl=L.kind==='part'?'零件 '+L.val:L.kind==='finger'?'手指':L.kind==='page'?'残页':'术式残页';ctx.fillText(lbl,LX,LY+15);ctx.textAlign='left'}
  ctx.restore();
 }
 if(slT>0&&slk){var al=slT/0.18;ctx.globalAlpha=al*0.95;ctx.strokeStyle=slk.cc||slk.c;ctx.lineWidth=2+7*al;ctx.shadowColor=slk.cc||slk.c;ctx.shadowBlur=16;ctx.beginPath();var fst2=true;for(var s4=0.2;s4<=1.8;s4+=0.12){var X4=sx(wpx2({th:slk.th,t:slk.t,pr:slk.pr},s4)),Y4=sy(wpy2({th:slk.th,t:slk.t,pr:slk.pr},TPL[slk.t],s4));if(fst2){ctx.moveTo(X4,Y4);fst2=false}else ctx.lineTo(X4,Y4)}ctx.stroke();ctx.shadowBlur=0;ctx.globalAlpha=1}
 for(var w=0;w<ws.length;w++){var ww=ws[w],t=TPL[ww.t],cc=ww.short?'#FFFFFF':t.c;
  ctx.strokeStyle=cc;ctx.lineWidth=ww.short?2.5:3;ctx.shadowColor=cc;ctx.shadowBlur=ww.short?6:12;ctx.beginPath();
  var first=true;
  for(var s0=Math.max(ww.s-(ww.short?0.4:2.4),0);s0<=ww.s+0.2;s0+=0.12){var X=sx(wpx2(ww,s0)),Y=sy(wpy2(ww,t,s0));if(first){ctx.moveTo(X,Y);first=false}else ctx.lineTo(X,Y)}
  ctx.stroke();ctx.shadowBlur=0;
  var hx=sx(wpx(ww)),hy=sy(wpy(ww,t));ctx.fillStyle=cc;ctx.beginPath();ctx.arc(hx,hy,ww.short?4:5,0,6.29);ctx.fill()}
 for(var i=0;i<pt.length;i++){var p=pt[i];ctx.globalAlpha=Math.max(0,p.t*2.2);if(p.ring){ctx.strokeStyle=p.cc;ctx.lineWidth=2.5*p.t;ctx.shadowColor=p.cc;ctx.shadowBlur=9;ctx.beginPath();ctx.arc(sx(p.x),sy(p.y),p.r*sc,0,6.29);ctx.stroke();ctx.shadowBlur=0}else if(p.cx){var cw=p.cw*sc;ctx.strokeStyle=p.cc;ctx.lineWidth=2;ctx.shadowColor=p.cc;ctx.shadowBlur=8;ctx.beginPath();ctx.moveTo(sx(p.x)-cw,sy(p.y));ctx.lineTo(sx(p.x)+cw,sy(p.y));ctx.moveTo(sx(p.x),sy(p.y)-cw);ctx.lineTo(sx(p.x),sy(p.y)+cw);ctx.stroke();ctx.shadowBlur=0}else if(p.sq){var w2=(p.sz||2)*Math.max(.4,p.t*1.4)*sc;ctx.fillStyle=p.cc;ctx.save();ctx.translate(sx(p.x),sy(p.y));ctx.rotate(p.rot||0);ctx.fillRect(-w2/2,-w2/2,w2,w2);ctx.restore()}else if(p.fad){ctx.globalAlpha=Math.max(0,p.t*1.3);ctx.fillStyle=p.cc;ctx.beginPath();ctx.arc(sx(p.x),sy(p.y),(p.sz||3)*Math.max(.4,p.t)*sc*(1.9-p.t*0.9),0,6.29);ctx.fill()}else{ctx.fillStyle=p.cc;ctx.shadowColor=p.cc;ctx.shadowBlur=(p.sz||1.5)>1.9?8:0;ctx.beginPath();ctx.arc(sx(p.x),sy(p.y),(p.sz||1.5)*Math.max(.4,p.t*2),0,6.29);ctx.fill();ctx.shadowBlur=0}ctx.globalAlpha=1}
 ctx.globalAlpha=1;
 for(var i=0;i<tb.length;i++){var q=tb[i];ctx.globalAlpha=Math.max(0,q.a);ctx.font='bold 13px "Segoe UI"';ctx.textAlign='center';ctx.fillStyle=q.cc;ctx.fillText(q.t,sx(q.x),sy(q.y));ctx.globalAlpha=1}
 ctx.textAlign='left';
 var boss=null;for(var i=0;i<es.length;i++){if(es[i].boss){boss=es[i];break}}
 if(boss){var bw2=Math.min(W*0.56,560),bw2x=(W-bw2)/2,bh=10,bn=BNM[boss.t]||'特级咒灵';
  ctx.fillStyle='rgba(79,79,79,.85)';ctx.fillRect(bw2x-8,bh-6,bw2+16,34);
  ctx.font='bold 13px "Segoe UI"';ctx.fillStyle=boss.t==='k'?'#FF4D4D':'#E8D0FF';ctx.textAlign='center';ctx.fillText(bn+' · 第 '+wv+' 层'+(boss.ph?' · 阶段 '+boss.ph:''),W/2,bh-1);ctx.textAlign='left';
  ctx.fillStyle='#2A1010';ctx.fillRect(bw2x,bh+14,bw2,9);
  ctx.fillStyle=boss.t==='k'?'#FF4D4D':'#C44DFF';ctx.fillRect(bw2x,bh+14,bw2*Math.max(0,boss.hp/boss.hm),9);
  ctx.strokeStyle='rgba(102,102,102,.15)';ctx.strokeRect(bw2x-0.5,bh+14,bw2,9)}
 ctx.restore();
 var wb=null;for(var wi=0;wi<es.length;wi++){if(es[wi].boss&&es[wi].phWarn>0){wb=es[wi];break}}
 if(wb){var wa=(0.10+0.06*Math.sin(tm*16)).toFixed(3);ctx.fillStyle='rgba(255,45,70,'+wa+')';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(255,70,95,.95)';ctx.lineWidth=5;ctx.strokeRect(4,4,W-8,H-8);
  var wt='领域警报 · '+(wb.ph===2?'最终阶段':'第二阶段')+' · '+Math.max(0,wb.phWarn).toFixed(1)+'s';ctx.font='bold 18px "Segoe UI",sans-serif';var wtw=ctx.measureText(wt).width;
  ctx.fillStyle='rgba(40,6,14,.9)';ctx.fillRect(W/2-wtw/2-18,94,wtw+36,38);ctx.strokeStyle='rgba(255,90,110,.95)';ctx.lineWidth=2;ctx.strokeRect(W/2-wtw/2-18,94,wtw+36,38);
  ctx.fillStyle='#FFE6E6';ctx.textAlign='center';ctx.fillText(wt,W/2,119);ctx.textAlign='left'}
 ctx.fillStyle='rgba(102,102,102,.5)';ctx.font='10px "Segoe UI"';ctx.fillText(mute?'音效 OFF · 按 M 开启':'音效 ON · 按 M 静音',W-170,18);
 var bd='';if(relT>0)bd+='· 解放 '+relT.toFixed(1)+'s';if(suT>0)bd+='· 宿傩 '+suT.toFixed(1)+'s';if(blackT>0)bd+='· 黑闪 '+blackT.toFixed(1)+'s';if(mimicT>0)bd+='· 模仿';if(izT>0)bd+='· 居合 '+izT.toFixed(1)+'s';if(shadowDomT>0)bd+='· 嵌合暗翳 '+shadowDomT.toFixed(1)+'s';if(domT>0)bd+='· 领域 '+domT.toFixed(1)+'s';if(att>=0)bd+='· 附着 '+ch().sk[att].n;
 if(bd){ctx.fillStyle='rgba(79,79,79,.75)';ctx.fillRect(W/2-90,24,180,17);ctx.strokeStyle='rgba(130,130,130,.3)';ctx.strokeRect(W/2-90,24,180,17);ctx.fillStyle='#5e5e5e';ctx.font='bold 10px "Segoe UI"';ctx.textAlign='center';ctx.fillText(bd.slice(1),W/2,36);ctx.textAlign='left'}
 if(hitT>0){ctx.strokeStyle='rgba(129,129,129,129)'+(hitT*2)+')';ctx.lineWidth=10;ctx.strokeRect(0,0,W,H)}
 if(RM.active&&RM.fade>0){ctx.save();ctx.fillStyle='rgba(6,9,15,'+Math.min(.86,RM.fade)+')';ctx.fillRect(0,0,W,H);ctx.restore()}
 if(window.AXS_FX&&AXS_FX.drawHud)AXS_FX.drawHud();
 updHud()}
var lastT=0;
function loop(t){var raw=Math.min(0.05,(t-lastT)/1000||0.016);lastT=t;var dt=raw;
 if(hsT>0){hsT-=raw;dt*=0.25}
 if(slowT>0){slowT-=raw;dt*=0.3}
 upd(dt);draw();requestAnimationFrame(loop)}
updTpl();mkPar();render();menu();if(window.axsInitUi)axsInitUi();updHud();requestAnimationFrame(loop);
$('fire').onclick=function(){fire()};
$('domain').onclick=function(){dom()};
cv.addEventListener('mousedown',function(e){if(e.button===0){if(att>=0){var r2=cv.getBoundingClientRect(),mx=e.clientX-r2.left,my=e.clientY-r2.top;var wx=(mx-W/2)/sc,wy=-(my-H/2)/sc,ta2=mA();if(isFix(selC,att)){skHit(att,wx,wy,ta2)}else{skHit(att,px+Math.cos(ta2)*0.6,py+Math.sin(ta2)*0.6,ta2)}att=-1;skSel=-1;updHud()}else{atk()}}if(e.button===2){if(st==='play'){firing=true;fire()}}});
window.addEventListener('mouseup',function(){firing=false});
cv.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();lmx=e.clientX-r.left;lmy=e.clientY-r.top;if(st!=='play'&&st!=='sk')return;var mx=lmx,my=lmy;var a=Math.atan2(sy(py)-my,mx-sx(px))*180/Math.PI;TH=(a+360)%360});
window.addEventListener('contextmenu',function(e){e.preventDefault()});
window.addEventListener('keydown',function(e){var _tg=e.target;if(_tg&&(_tg.tagName==='INPUT'||_tg.tagName==='TEXTAREA'||_tg.tagName==='SELECT'||_tg.isContentEditable))return;
 if(window.AXS_FX&&AXS_FX.isOpen&&AXS_FX.isOpen())return;
 kd[e.keyCode]=1;
 if(e.key==='g'||e.key==='G'){if((st==='play'||st==='pause'||st==='menu')&&window.axsOpenFxEditor){e.preventDefault();axsOpenFxEditor(st);return}}
 if(e.key==='1'){if(st==='play'){if(att===0)forceSk(0);else aim(0)}};
 if(e.key==='2'){if(st==='play'){if(att===1)forceSk(1);else aim(1)}};
 if(e.key==='3'){if(st==='play'){if(att===2)forceSk(2);else aim(2)}};
 if(e.key==='Enter'){if(st==='play')fire()}
 if(e.key===' ')dom();if(e.keyCode===27){if(st==='play'&&att>=0)cancelSk();else togglePause()}if(e.keyCode===16)tryDash();
 if(e.key==='q'||e.key==='Q'){pIdx=(pIdx+1)%parTotal();render();update()}
 if(e.key==='e'||e.key==='E'){pIdx=(pIdx-1+parTotal())%parTotal();render();update()}
 if(e.key==='r'||e.key==='R'){stepPar(1);update()}
 if(e.key==='f'||e.key==='F'){stepPar(-1);update()}
 if(e.key==='t'||e.key==='T'){swapPet()}
 if(e.key==='m'||e.key==='M'){mute=!mute;if(!mute)initAC()}
 if(e.key==='v'||e.key==='V'){if(st==='play'){rev=rev?0:1;updHud();flash(rev?'反输出 · 反向发射':'正输出 · 正向发射')}}
 if(e.key==='c'||e.key==='C'){if(st==='play'){gm=-gm;updHud();flash(gm<0?'函数镜像 · 上下反演':'函数镜像 · 解除')}}
 if(e.key==='b'||e.key==='B'){if(st==='play'){gs=gs===0.5?1:gs===1?2:0.5;updHud();flash('函数缩放 ×'+gs)}}
 if(e.key==='n'||e.key==='N'){if(st==='play'){gt=gt===0?1:gt===1?-1:0;updHud();flash('函数平移 '+(gt>0?'+1':gt<0?'-1':'归零'))}}
 if(e.key===' '||e.keyCode===27||e.key.indexOf('Arrow')===0)e.preventDefault()});
function stepPar(dir){var q=parLoc();
 if(!q){TH+=dir*5;if(TH>360)TH=0;if(TH<0)TH=360}
 else{var nv=q.pr[q.o.k]+dir*q.o.s;if(nv>q.o.h)nv=q.o.l;if(nv<q.o.l)nv=q.o.h;q.pr[q.o.k]=Math.round(nv*10)/10}
 updHud()}
window.addEventListener('keyup',function(e){kd[e.keyCode]=0});
$('rst').onclick=function(){location.reload()};
if(isT){document.body.classList.add('mob');$('hint').innerHTML='左摇杆 移动 · 右摇杆 瞄准/点按攻击 · 连射 发射函数 · 术式键 放技能 · 点按右摇杆释放'};
function tuiV(){if(!isT)return;var el=$('tui');el.style.display=(st==='play')?'block':'none'}
function tapFire(){if(st!=='play')return;if(att>=0){var ta=TH*Math.PI/180;skHit(att,px+Math.cos(ta)*4,py+Math.sin(ta)*4,ta);att=-1;skSel=-1;updHud()}else{atk()}}
function tS(i){if(st==='play'){if(att===i)forceSk(i);else aim(i)}}
(function(){var el=$('lsb'),kn=$('lsn'),sx=0,sy=0,on=0;
el.addEventListener('touchstart',function(e){e.preventDefault();on=1;sx=e.touches[0].clientX;sy=e.touches[0].clientY;kn.style.transform='translate(0px,0px)'},{passive:false});
el.addEventListener('touchmove',function(e){e.preventDefault();if(!on)return;var dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy,m=Math.hypot(dx,dy),mx=40;if(m>mx){dx*=mx/m;dy*=mx/m}kn.style.transform='translate('+dx+'px,'+dy+'px)';kd[68]=dx>9?1:0;kd[65]=dx<-9?1:0;kd[87]=dy<-9?1:0;kd[83]=dy>9?1:0},{passive:false});
el.addEventListener('touchend',function(e){e.preventDefault();on=0;kn.style.transform='translate(0px,0px)';kd[68]=0;kd[65]=0;kd[87]=0;kd[83]=0},{passive:false});
el.addEventListener('touchcancel',function(){on=0;kn.style.transform='translate(0px,0px)';kd[68]=0;kd[65]=0;kd[87]=0;kd[83]=0})})();
(function(){var el=$('rsb'),kn=$('rsn'),sx=0,sy=0,on=0,moved=0;
el.addEventListener('touchstart',function(e){e.preventDefault();on=1;moved=0;sx=e.touches[0].clientX;sy=e.touches[0].clientY;kn.style.transform='translate(0px,0px)'},{passive:false});
el.addEventListener('touchmove',function(e){e.preventDefault();if(!on)return;var dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy,m=Math.hypot(dx,dy),mx=60;if(m>9)moved=1;if(m>mx){dx*=mx/m;dy*=mx/m}kn.style.transform='translate('+dx+'px,'+dy+'px)';var a=Math.atan2(dy,dx)*180/Math.PI;TH=(a+360)%360},{passive:false});
el.addEventListener('touchend',function(e){e.preventDefault();kn.style.transform='translate(0px,0px)';if(on&&!moved)tapFire();on=0},{passive:false});
el.addEventListener('touchcancel',function(){on=0;kn.style.transform='translate(0px,0px)'})})();
(function(){var el=$('tf');el.addEventListener('touchstart',function(e){e.preventDefault();if(st==='play'){firing=true;fire()}},{passive:false});el.addEventListener('touchend',function(e){e.preventDefault();firing=false},{passive:false});el.addEventListener('touchcancel',function(){firing=false})})();
[['t1',0],['t2',1],['t3',2]].forEach(function(z){$(z[0]).addEventListener('touchstart',function(e){e.preventDefault();tS(z[1])},{passive:false})});
$('tdom').addEventListener('touchstart',function(e){e.preventDefault();dom()},{passive:false});
$('tdash').addEventListener('touchstart',function(e){e.preventDefault();tryDash()},{passive:false});
$('tswap').addEventListener('touchstart',function(e){e.preventDefault();swapPet()},{passive:false});
$('trev').addEventListener('touchstart',function(e){e.preventDefault();if(st==='play'){rev=rev?0:1;updHud();flash(rev?'反输出 · 反向发射':'正输出 · 正向发射')}},{passive:false});
$('tparR').addEventListener('touchstart',function(e){e.preventDefault();pIdx=(pIdx+1)%parTotal();render();update()},{passive:false});
$('tparL').addEventListener('touchstart',function(e){e.preventDefault();pIdx=(pIdx-1+parTotal())%parTotal();render();update()},{passive:false});
$('tstpR').addEventListener('touchstart',function(e){e.preventDefault();stepPar(1);update()},{passive:false});
$('tstpL').addEventListener('touchstart',function(e){e.preventDefault();stepPar(-1);update()},{passive:false});
