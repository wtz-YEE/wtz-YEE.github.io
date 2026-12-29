/* 轴数回战 · 收藏/仓库界面与新手引导模块
 * 仅负责展示与交互转发；战斗与存档细节仍由 game.js 处理。
 */
var AXS_UI = (function(){
  var guideIdx = 0;
  var GUIDE = [
    {t:'房间式肉鸽 · 自己走出来的路', b:'你是原点上的术师。用 <kbd>WASD</kbd> 移动、鼠标瞄准，左键近战、右键发射函数。<br><br>每一层由若干<strong>真实相邻的房间</strong>组成，没有节点树小地图：清完当前房间的咒灵后，四周墙上的门洞会亮起，<strong>走到发光门洞</strong>就会进入相邻房间；战斗中门洞封锁，并会从门洞或墙上裂隙涌入咒灵。<br><br>房间类型：战斗房、精英房、工坊房、休整房、事件房、商店房、Boss 房与隐藏房；清房会奖励咒力与领域，Boss 房肃清后中央出现裂隙，踏入即可进入下一层。屏幕顶部显示层数与当前房间；底部是术式与函数编辑入口。'},
    {t:'函数就是你的弹道', b:'菜单右侧或顶部“函数编辑”可输入任意表达式作为弹丸：<code>y = x^2+1</code>、<code>sin(x)*2</code>、分段 <code>x&lt;0:0|x</code> 等。<br><br>战斗中左上角实时显示当前函数曲线、极值/交点/切线点；按 <kbd>G</kbd> 或顶部“函数编辑”可暂停并打开完整编辑器：实时曲线、参数滑块、<kbd>R/F</kbd> 增减预览曲线、零件仓库与残页模板。<br><br>快捷键：<kbd>右键</kbd> 连续发射函数，<kbd>Q/E</kbd> 切换参数，<kbd>R/F</kbd> 调参数值，<kbd>V</kbd> 反向，<kbd>C</kbd> 镜像，<kbd>B</kbd> 缩放，<kbd>N</kbd> 平移。'},
    {t:'术式与领域', b:'<kbd>1 / 2 / 3</kbd> 选择并释放角色术式，<kbd>空格</kbd> 领域展开，<kbd>Shift</kbd> 闪避，<kbd>Esc</kbd> 暂停或取消瞄术式。<br><br>右侧点击“连射函数”可持续发射，鼠标左键普通攻击。术式槽可在菜单的“术式”页绑定函数弹命中时触发。'},
    {t:'识别敌人前摇与危险区', b:'红色/橙色虚线圆圈表示自爆、星爆、重击或引力场范围；带箭头的预警条表示冲刺/蓄力冲方向；<code>降临</code> 标记是传送落点，<code>弹幕预警</code>/<code>领域波</code>/<code>召唤</code>/<code>分裂前兆</code> 提示 Boss 即将出手。<br><br>房间里还要注意地面陷阱：橙色「咒火陷阱」会持续灼烧，蓝色「迟滞泥潭」会降低移速，红色「地刺机关」会先显示预警再触发；墙上的粉色「裂隙」也会涌入咒灵。<br><br>护甲怪带“甲”标记、分裂怪上方有分裂次数圆点；屏幕边缘的三角箭头指示场外敌人的方向（Boss/精英更大更亮）。'},
    {t:'房间奖励、成长与 Boss', b:'击杀咒灵会掉落经验结晶，并有概率掉落函数零件、宿傩手指、函数残页；精英房必掉零件与残页，Boss 房肃清直接获得术式残页、函数残页与零件。每个战斗/精英房清场立刻奖励 +15 咒力、+8 领域与 3 颗经验结晶，并解锁门洞。<br><br>每清 2 间战斗房或 1 间精英房会触发强化三选一；升级选择天赋；工坊房可打开函数编辑器；休整房回血或强化；事件房与隐藏房做出选择；商店房用宿傩手指兑换强化。三选一按稀有度加权且必含 1 项当前构筑定向选项，每局可免费刷新 2 次。满级 20 后溢出的经验会自动转为微量伤害加成。<br><br>战斗房与精英房可能出现咒火陷阱、迟滞泥潭（移速下降）和周期地刺机关，进入范围前看清地面提示；Boss 在 60% / 30% 血量进入新阶段前有 1 秒全屏警报。'},
    {t:'函数词条与收藏', b:'菜单下方可装备最多 3 个函数词条：导数切线、积分面积爆发、周期共振、多曲线交点连锁、极值处暴击。<br><br>顶部“仓库”按钮可随时打开可视化收藏页，查看零件仓库、残页模板、已收藏函数与词条图鉴；“指引”按钮可再次打开本说明。'}
  ];

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

  /* ---------- 新手引导 ---------- */
  function renderGuide(){
    var g=GUIDE[guideIdx];
    var body=document.getElementById('guideBody');
    if(!body)return;
    body.innerHTML='<div class="gstepno">'+(guideIdx+1)+' / '+GUIDE.length+'</div><h3>'+g.t+'</h3><p>'+g.b+'</p>';
    var dots=document.getElementById('guideDots');
    if(dots){var h='';for(var i=0;i<GUIDE.length;i++)h+='<i class="'+(i===guideIdx?'on':'')+'"></i>';dots.innerHTML=h}
    var prev=document.getElementById('guidePrev'),next=document.getElementById('guideNext');
    if(prev)prev.disabled=(guideIdx===0);
    if(next)next.textContent=(guideIdx===GUIDE.length-1?'完成':'下一步');
  }
  function showGuide(){
    guideIdx=0;
    var el=document.getElementById('guide');
    if(!el)return;
    renderGuide();el.classList.add('show');
  }
  function closeGuide(){
    var el=document.getElementById('guide');
    if(el)el.classList.remove('show');
    try{localStorage.setItem('axs_guide_v1','1')}catch(e){}
  }
  function guideNext(){
    if(guideIdx>=GUIDE.length-1){closeGuide();return}
    guideIdx++;renderGuide();
  }
  function guidePrev(){if(guideIdx>0){guideIdx--;renderGuide()}}

  /* ---------- 曲线预览 ---------- */
  function drawCurve(cv, expr){
    if(!cv)return;
    var ctx=cv.getContext('2d'),w=cv.width,h=cv.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#B9C2D0';ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(w/2,0);ctx.lineTo(w/2,h);ctx.stroke();
    var o={s:'',f:null,par:[],err:''};
    try{parseFx(expr,o)}catch(e){o.f=null}
    if(!o.f){
      ctx.fillStyle='#7A2B2B';ctx.font='12px sans-serif';ctx.fillText('表达式暂不可计算',12,22);return;
    }
    var pv={};for(var i=0;i<o.par.length;i++)pv[o.par[i].k]=o.par[i].v;
    var x0=-4,x1=4,y0=-3,y1=3;
    var mx=function(x){return 8+(x-x0)/(x1-x0)*(w-16)};
    var my=function(y){return h-8-(y-y0)/(y1-y0)*(h-16)};
    ctx.strokeStyle='#C44DFF';ctx.lineWidth=2.2;ctx.shadowColor='#C44DFF';ctx.shadowBlur=3;
    ctx.beginPath();var st=true;
    for(var x=-4;x<=4;x+=0.05){
      var yy=o.f(pv,x);
      if(!isFinite(yy)||Math.abs(yy)>10){st=true;continue}
      var X=mx(x),Y=my(yy);
      if(Y<-10||Y>h+10){st=true;continue}
      if(st){ctx.moveTo(X,Y);st=false}else ctx.lineTo(X,Y);
    }
    ctx.stroke();ctx.shadowBlur=0;
  }

  /* ---------- 收藏页：零件仓库 / 残页模板 / 收藏函数 / 词条图鉴 ---------- */
  var PART_GROUPS=[
    {n:'数字',keys:['0','1','2','3','4','5','6','7','8','9']},
    {n:'运算符',keys:['+','-','*','/','^','(',')']},
    {n:'函数',keys:['sin','cos','tan','abs','sqrt','log','exp']},
    {n:'变量 / 参数',keys:['x','a','b','c','e','pi']}
  ];
  function renderCol(){
    var body=document.getElementById('colBody');
    if(!body)return;
    var counts={};
    BS.forEach(function(k){counts[k]=(counts[k]||0)+1});
    prt.forEach(function(k){counts[k]=(counts[k]||0)+1});
    var allKeys=[];PART_GROUPS.forEach(function(g){g.keys.forEach(function(k){if(allKeys.indexOf(k)<0)allKeys.push(k)})});
    var ownedUnique=allKeys.filter(function(k){return counts[k]>0});
    var h='';
    h+='<div class="colsec"><div class="colhead"><h3>零件仓库</h3><span>已拥有 '+ownedUnique.length+' / '+allKeys.length+' 种 · 仓库共 '+prt.length+' 个额外零件（本局零件 '+hand.length+' 个）</span></div>';
    PART_GROUPS.forEach(function(g){
      h+='<div class="pgroup"><div class="pglabel">'+g.n+'</div><div class="pgrid">';
      g.keys.forEach(function(k){
        var n=counts[k]||0;
        h+='<div class="ptile'+(n>0?' owned':'')+'" title="'+esc(k)+' ×'+n+'">'+
           '<b>'+esc(k==='pi'?'π':k)+'</b><i>'+(n>0?('×'+n):'未获得')+'</i></div>';
      });
      h+='</div></div>';
    });
    h+='<p class="colnote">基础件 x a + - ( 1 始终可用；击杀掉落更多零件，每 2 层可在装配界面拼入函数，死亡时随机保留 1~2 个本局新零件。</p></div>';

    var nextNeed=(pg.length+1)*5;
    var pct=Math.min(100,Math.round((pages/Math.max(1,nextNeed))*100));
    h+='<div class="colsec"><div class="colhead"><h3>残页模板</h3><span>残页总数 '+pages+' · 已解锁 '+pg.length+' / '+TPL_LIST.length+'</span></div>';
    h+='<div class="resbar"><i style="width:'+pct+'%"></i></div>';
    h+='<div class="tplgrid">';
    for(var i=0;i<TPL_LIST.length;i++){
      (function(i){
        var unlocked=pg.indexOf(i)>=0;
        var need=(i+1)*5-pages;
        h+='<div class="tplcard'+(unlocked?' unlocked':'')+'">'+
           '<div class="tplnum">模板 '+(i+1)+'</div>'+
           '<div class="tplview"><canvas id="colTplCv'+i+'" width="280" height="104"></canvas>'+(unlocked?'':'<div class="lockmask">🔒 未解锁</div>')+'</div>'+
           '<div class="tplexp">'+esc(TPL_LIST[i])+'</div>'+
           (unlocked
             ? '<button class="cbtn" onclick="axsApplyTpl('+i+')">设为弹丸函数</button>'
             : '<div class="tpllock">还差 '+(need>0?need:0)+' 张残页（累计 '+(i+1)*5+' 张解锁）</div>')+
           '</div>';
      })(i);
    }
    h+='</div></div>';

    h+='<div class="colsec"><div class="colhead"><h3>常用收藏函数</h3><span>'+FB.length+' / 8</span></div>';
    if(!FB.length){h+='<p class="colnote">暂无收藏。在菜单函数输入框输入表达式后点“+收藏当前”，即可在这里快速载入。</p>'}
    else{
      h+='<div class="favgrid">';
      FB.forEach(function(expr,i){
        h+='<div class="favcard"><code>'+esc(expr)+'</code><div class="favops"><button class="cbtn" onclick="axsApplyFav('+i+')">设为弹丸</button><button class="cbtn danger" onclick="axsDelFav('+i+')">删除</button></div></div>';
      });
      h+='</div>';
    }
    h+='</div>';

    h+='<div class="colsec"><div class="colhead"><h3>函数词条图鉴</h3><span>已装备 <b id="colAffCount">'+aff.length+'</b> / 3 · 点击卡片直接切换 <b id="colAffHint" style="color:#FFB4B4;margin-left:5px"></b></span></div><div class="affgrid">';
    AFFIXES.forEach(function(a){
      var on=aff.indexOf(a.id)>=0;
      h+='<div class="affcard'+(on?' on':'')+'" style="--ac:'+a.c+'" onclick="axsColToggleAff(\''+a.id+'\')" title="点击切换装备"><div class="afftop"><span class="affic" style="color:'+a.c+'">'+a.ic+'</span><b>'+a.n+'</b><span class="afftag">'+(on?'已装备':'未装备')+'</span></div><p>'+a.d+'</p></div>';
    });
    h+='</div></div>';

    body.innerHTML=h;
    for(var j=0;j<TPL_LIST.length;j++){
      drawCurve(document.getElementById('colTplCv'+j),TPL_LIST[j]);
    }
  }
  function openCol(){
    var el=document.getElementById('col');
    if(!el)return;
    renderCol();el.classList.add('show');
  }
  function closeCol(){var el=document.getElementById('col');if(el)el.classList.remove('show')}

  function applyExpr(expr){
    CF.s=expr;
    parseFx(expr,CF);
    try{localStorage.setItem('axs_cf',expr)}catch(e){}
    if(typeof updTpl==='function')updTpl();
    if(typeof mkPar==='function')mkPar();
    closeCol();
    if(st==='menu'){
      if(typeof menu==='function')menu();
    }else{
      if(typeof updHud==='function')updHud();
      if(typeof flash==='function')flash('已载入弹丸函数：'+expr);
    }
  }
  function axsApplyTpl(i){
    if(pg.indexOf(i)<0)return;
    applyExpr(TPL_LIST[i]);
  }
  function axsApplyFav(i){
    if(!FB[i])return;
    applyExpr(FB[i]);
  }
  function axsDelFav(i){
    if(i<0||i>=FB.length)return;
    FB.splice(i,1);
    try{svFav()}catch(e){}
    renderCol();
    if(st==='menu'&&typeof menu==='function')menu();
  }
  function colToggleAff(id){
    var res=toggleAffix(id);
    renderCol();
    var hint=document.getElementById('colAffHint');
    if(hint){hint.textContent=res.ok?'':res.msg}
    if(typeof updHud==='function')updHud();
    if(st==='menu'&&typeof menu==='function')menu();
  }

  /* ---------- 初始化绑定 ---------- */
  function initUi(){
    function bind(id,fn){var el=document.getElementById(id);if(el&&!el.__axsBound){el.__axsBound=1;el.addEventListener('click',fn)}}
    bind('guideBtn',showGuide);
    bind('colBtn',openCol);
    bind('guideClose',closeGuide);
    bind('guideSkip',closeGuide);
    bind('guidePrev',guidePrev);
    bind('guideNext',guideNext);
    bind('colClose',closeCol);
    var g=document.getElementById('guide'),c=document.getElementById('col');
    if(g)g.addEventListener('click',function(e){if(e.target===g)closeGuide()});
    if(c)c.addEventListener('click',function(e){if(e.target===c)closeCol()});
    document.addEventListener('keydown',function(e){
      var gOpen=g&&g.classList.contains('show'),cOpen=c&&c.classList.contains('show');
      if(!gOpen&&!cOpen)return;
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        if(gOpen)closeGuide();else closeCol();
        return;
      }
      if(gOpen&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
        e.preventDefault();e.stopPropagation();
        if(e.key==='ArrowRight')guideNext();else guidePrev();
      }
    },true);
    try{
      if(!localStorage.getItem('axs_guide_v1')){
        setTimeout(function(){if(st==='menu')showGuide()},420);
      }
    }catch(e){}
  }

  return {init:initUi,showGuide:showGuide,closeGuide:closeGuide,openCol:openCol,closeCol:closeCol,renderCol:renderCol,drawCurve:drawCurve,applyTpl:axsApplyTpl,applyFav:axsApplyFav,delFav:axsDelFav,colToggleAff:colToggleAff};
})();
function axsInitUi(){AXS_UI.init()}
function showGuide(){AXS_UI.showGuide()}
function closeGuide(){AXS_UI.closeGuide()}
function openCol(){AXS_UI.openCol()}
function closeCol(){AXS_UI.closeCol()}
function axsApplyTpl(i){AXS_UI.applyTpl(i)}
function axsApplyFav(i){AXS_UI.applyFav(i)}
function axsDelFav(i){AXS_UI.delFav(i)}
function axsColToggleAff(id){AXS_UI.colToggleAff(id)}