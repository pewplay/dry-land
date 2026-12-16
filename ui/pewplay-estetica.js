/* PewPlay Estetica — fullscreen rosso in-game + ping mini corto. */
(function(){'use strict';
var doc=document,root=doc.documentElement;
var req=root.requestFullscreen||root.webkitRequestFullscreen;
var exit=doc.exitFullscreen||doc.webkitExitFullscreen;
var lastExit=0;
/* Esc in fullscreen: esce solo dal fullscreen, non mette in pausa */
doc.addEventListener('keydown',function(e){
  if(e.key!=='Escape')return;
  if(doc.fullscreenElement||doc.webkitFullscreenElement||Date.now()-lastExit<400){
    e.stopImmediatePropagation();e.preventDefault();
  }
},true);
doc.addEventListener('fullscreenchange',function(){if(!doc.fullscreenElement)lastExit=Date.now();sync();});
doc.addEventListener('webkitfullscreenchange',function(){if(!doc.webkitFullscreenElement)lastExit=Date.now();sync();});
var btn=null;
function sync(){
  if(!btn)return;
  var on=!!(doc.fullscreenElement||doc.webkitFullscreenElement);
  btn.setAttribute('aria-label',on?'Exit fullscreen':'Fullscreen');
  btn.innerHTML=on
    ?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>'
    :'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
}
function init(){
  if(!req||!exit)return; /* iPhone Safari: niente pulsante morto */
  if(doc.querySelector('.pp-fs'))return;
  btn=doc.createElement('button');
  btn.type='button';btn.className='pp-iconbtn pp-fs';
  btn.addEventListener('click',function(){
    try{
      var p=(doc.fullscreenElement||doc.webkitFullscreenElement)?exit.call(doc):req.call(root);
      if(p&&p.catch)p.catch(function(){btn.style.display='none';});
    }catch(e){btn.style.display='none';}
  });
  var bar=doc.querySelector('.topbar');
  var barVisible=bar&&bar.offsetParent!==null&&getComputedStyle(bar).visibility!=='hidden';
  if(barVisible){bar.insertBefore(btn,bar.firstChild);}
  else{btn.classList.add('pp-fs-float');doc.body.classList.add('pp-fs-floating');doc.body.appendChild(btn);}
  sync();
  /* ping corto "● NN ms" */
  var ping=doc.getElementById('ping');
  if(ping&&window.MutationObserver){
    var fix=function(){
      var m=/(\d+)\s*ms/.exec(ping.textContent||'');
      if(m){var t='\u25CF '+m[1]+' ms';if(ping.textContent!==t)ping.textContent=t;}
    };
    new MutationObserver(fix).observe(ping,{childList:true,characterData:true,subtree:true});fix();
  }
}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init);else init();
})();
