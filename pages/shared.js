/* ===== 独立页共享工具 · _shared.js ===== */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
window.esc=esc;
if(typeof $!=='function')window.$=function(i){return document.getElementById(i)};
if(typeof toast!=='function')window.toast=function(a,b){try{var d=document.getElementById('gTst');if(!d){d=document.createElement('div');d.id='gTst';d.style.cssText='position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:2147483647;border:1px solid rgba(255,255,255,.22);background:rgba(10,10,12,.96);color:#e6edef;font-family:Consolas,monospace;font-size:12px;letter-spacing:.16em;padding:10px 18px;box-shadow:0 0 24px rgba(255,255,255,.08);transition:opacity .25s;pointer-events:none';document.body.appendChild(d)}d.innerHTML='<b style="color:#ffd60a">'+esc(a)+'</b>'+(b?'<span style="color:#8a8a8a;margin-left:8px">'+esc(b)+'</span>':'');d.style.opacity='1';clearTimeout(d._t);d._t=setTimeout(function(){d.style.opacity='0'},2200)}catch(e){try{alert(a)}catch(x){}}};
function okApi(x){return /^https?:\/\//i.test(x)&&x.indexOf('280c01a7')<0&&x.indexOf('36c3116e')<0&&x.indexOf('7326f131')<0&&x.indexOf('5efbd0d')<0&&x.indexOf('45f188f2')<0&&x.indexOf('51f2b4ef')<0&&x.indexOf('59a035d9')<0}
function normList(t){return String(t||'').replace(/^\uFEFF/,'').replace(/\r/g,'').split(/[\n,;]+/).map(function(x){return String(x||'').trim().replace(/\/+$/,'')}).filter(okApi)}
function storedList(){try{return normList(localStorage.getItem('gb_api_url')||'')}catch(e){return[]}}
function apiList(){return storedList()}
window.apiList=apiList;
function apiBase(){var a=storedList();return a[0]||''}
window.apiBase=apiBase;
function apiToken(){try{var s=JSON.parse(localStorage.getItem('gb_session')||'null');return (s&&s.token)||''}catch(e){return''}}
window.apiToken=apiToken;
function getText(u,ms){
  var ctl=null,opt={cache:'no-store'};
  try{ctl=new AbortController();opt.signal=ctl.signal;setTimeout(function(){try{ctl.abort()}catch(e){}},ms||4000)}catch(e){}
  return fetch(u,opt).then(function(r){if(!r.ok)throw 0;return r.text()});
}
function probe(b){
  return getText(b+'/health',4000).then(function(t){var j=JSON.parse(t);return !!(j&&j.ok)}).catch(function(){return false});
}
var _refreshing=null;
function refreshCloud(){
  if(_refreshing)return _refreshing;
  var urls=[
    'https://fastly.jsdelivr.net/gh/wtz-YEE/wtz-YEE.github.io@latest/cloud.txt?t='+Date.now(),
    'https://wtz-yee.github.io/cloud.txt?t='+Date.now(),
    'https://raw.githubusercontent.com/wtz-YEE/wtz-YEE.github.io/main/cloud.txt?t='+Date.now()
  ];
  function next(i){
    if(i>=urls.length)return Promise.resolve(false);
    return getText(urls[i],4000).then(function(t){
      var a=normList(t);
      if(!a.length)throw 0;
      return probe(a[0]).then(function(ok){if(!ok)throw 0;return a});
    }).then(function(a){
      var old=storedList();
      var v=a.join('\n');
      try{if(localStorage.getItem('gb_api_url')!==v)localStorage.setItem('gb_api_url',v)}catch(e){}
      var changed=old[0]!==a[0]||old.length!==a.length;
      if(changed){try{window.dispatchEvent(new CustomEvent('gb-cloud-updated',{detail:{base:a[0]}}))}catch(e){}}
      return changed;
    })['catch'](function(){return next(i+1)});
  }
  _refreshing=next(0).then(function(c){_refreshing=null;return c},function(){_refreshing=null;return false});
  return _refreshing;
}
window.refreshCloud=refreshCloud;
window.call=function(path,payload){
  function once(){
    var bs=apiList();
    if(!bs.length)return Promise.reject('no-cloud');
    var i=0;
    function go(rn){
      if(i>=bs.length)return Promise.reject('all-fail');
      var b=bs[i];
      return fetch(b+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({token:apiToken()},payload||{}))}).then(function(r){
        if(r.status===404){i++;return go(0)}
        if(r.ok)return r.json();
        if(rn<3)return new Promise(function(res){setTimeout(function(){res(go(rn+1))},1200)});
        i++;return go(0)
      })['catch'](function(e){
        if(rn<3)return new Promise(function(res){setTimeout(function(){res(go(rn+1))},1200)});
        i++;return go(0)
      });
    }
    return go(0);
  }
  return once()['catch'](function(e){
    return refreshCloud().then(function(){return once()});
  });
};
(function(){
  try{
    if(!storedList().length){
      var urls=['https://fastly.jsdelivr.net/gh/wtz-YEE/wtz-YEE.github.io@latest/cloud.txt?t='+Date.now(),'https://wtz-yee.github.io/cloud.txt?t='+Date.now()];
      for(var i=0;i<urls.length;i++){
        var x=new XMLHttpRequest();
        x.open('GET',urls[i],false);
        x.send(null);
        if(x.status>=200&&x.status<300){
          var a=normList(x.responseText);
          if(a.length){localStorage.setItem('gb_api_url',a.join('\n'));break}
        }
      }
    }
  }catch(e){}
})();
try{refreshCloud();}catch(e){}
})();