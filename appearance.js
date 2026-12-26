/* ===== 全站共用配色 · appearance.js =====
   - 任意页面引入即生效：读取 localStorage['wz_look']，把主题写到 <html data-look-theme="...">，
     由 appearance.css 的共享令牌驱动整站配色（纸白 / 墨黑 / 终端青 / 蓝图）。
   - 可在 <head> 中同步引入：先写 data-look-theme 再渲染页面，避免闪屏；DOM 就绪后再补 body 类与首页外观面板。
   - 首页存在 #lookModal 时自动接管外观面板；其它页面只跟随主题，修改后在所有标签页同步生效。
   - 预览：在地址后加 ?wzlook=paper|ink|terminal|blueprint 可临时预览某套配色（不写入本地记录）。
*/
(function(){
  'use strict';

  var KEY='wz_look';
  var DEF={t:'paper',l:'stack'};
  var THEMES=[
    {id:'paper',n:'纸白',d:'白底黑字 · 直角档案',light:1,sw:['#FFFFFF','#000000','#DCDCD8']},
    {id:'ink',n:'墨黑',d:'黑底米白 · 铜色批注',light:0,sw:['#08090A','#F0ECE2','#D0AF72']},
    {id:'terminal',n:'终端青',d:'墨绿底 · 荧光青',light:0,sw:['#06100E','#DFF7EF','#3FE0C8']},
    {id:'blueprint',n:'蓝图',d:'深蓝底 · 工程线框',light:0,sw:['#07131D','#DDECF9','#5AB4FF']}
  ];
  var LAYS=[
    {id:'stack',n:'经典纵排',d:'封面 · 四卡 · 视频依次向下'},
    {id:'split',n:'双栏工作台',d:'左侧入口与四卡，右侧视频'},
    {id:'compact',n:'紧凑目录',d:'压缩封面，四卡排成目录'}
  ];

  function findT(id){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===id)return THEMES[i];return null}
  function findL(id){for(var i=0;i<LAYS.length;i++)if(LAYS[i].id===id)return LAYS[i];return null}
  function preview(){
    try{
      var q=new URLSearchParams(location.search).get('wzlook');
      if(q&&findT(q))return q;
    }catch(e){}
    return '';
  }
  var cur={t:DEF.t,l:DEF.l};
  function read(){
    try{
      var x=JSON.parse(localStorage.getItem(KEY)||'null');
      if(x&&findT(x.t))cur.t=x.t;
      if(x&&findL(x.l))cur.l=x.l;
    }catch(e){}
    if(!findT(cur.t))cur.t=DEF.t;
    if(!findL(cur.l))cur.l=DEF.l;
    return cur;
  }

  function applyBody(t){
    var b=document.body;
    if(!b)return;
    b.classList.toggle('light',!!t.light);
    try{
      var m=document.querySelector('meta[name=theme-color]');
      if(m)m.setAttribute('content',t.sw[0]);
    }catch(e){}
  }

  function apply(persist){
    var p=preview();
    var tid=p||cur.t;
    var t=findT(tid)||THEMES[0], l=findL(cur.l)||LAYS[0];
    document.documentElement.setAttribute('data-look-theme',t.id);
    document.documentElement.setAttribute('data-look-lay',l.id);
    applyBody(t);
    if(persist&&!p){try{localStorage.setItem(KEY,JSON.stringify({t:cur.t,l:cur.l}))}catch(e){}}
    try{window.dispatchEvent(new CustomEvent('wzlookchange',{detail:{theme:t.id,layout:l.id,preview:!!p}}))}catch(e){}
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

  function render(){
    var t=findT(cur.t)||THEMES[0], l=findL(cur.l)||LAYS[0];
    var tt=$id('lookTheme'), tl=$id('lookLay');
    if(tt)tt.textContent=t.n;
    if(tl)tl.textContent=l.n;
    var themeBox=$id('lookThemes'), layBox=$id('lookLays');
    if(themeBox){
      var pv=preview();
      themeBox.innerHTML=THEMES.map(function(x){
        return '<button class="lk-theme'+((pv?pv:x.id)===x.id?' on':'')+'" type="button" data-t="'+x.id+'">'+
          '<span class="lk-sw"><i style="background:'+x.sw[0]+'"></i><i style="background:'+x.sw[1]+'"></i><i style="background:'+x.sw[2]+'"></i></span>'+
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
      if(t){cur.t=findT(t.getAttribute('data-t'))?t.getAttribute('data-t'):DEF.t;apply(true);render()}
      if(l){cur.l=findL(l.getAttribute('data-l'))?l.getAttribute('data-l'):DEF.l;apply(true);render()}
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$id('lookModal').classList.contains('on'))close()});
    var reset=$id('lookReset');
    if(reset)reset.addEventListener('click',function(){cur.t=DEF.t;cur.l=DEF.l;apply(true);render()});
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
    get:function(){var c=read();return {theme:document.documentElement.getAttribute('data-look-theme')||c.t,layout:c.l}},
    set:function(t,l){if(findT(t))cur.t=t;if(findL(l))cur.l=l;apply(true);render();return this.get()},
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