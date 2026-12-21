(function(){
function args(el){var a=[];if(el.dataset.self)a.push(el);for(var i=0;el.dataset['arg'+i]!==undefined;i++){var v=el.dataset['arg'+i];a.push(/^-?\d+(\.\d+)?$/.test(v)?Number(v):v);}return a;}
document.addEventListener('click',function(e){var el=e.target.closest('[data-action]');if(!el)return;if(el.dataset.selfTarget&&e.target!==el)return;var fn=window[el.dataset.action];if(typeof fn==='function'){fn.apply(el,args(el));if(el.dataset.action==='filterCat'||el.dataset.action==='tab'){document.querySelectorAll('[data-action="'+el.dataset.action+'"]').forEach(function(b){b.setAttribute('aria-pressed',b===el?'true':'false');});}}});
document.addEventListener('submit',function(e){var f=e.target.closest('[data-submit]');if(!f)return;var fn=window[f.dataset.submit];if(typeof fn==='function')fn(e);});
window.toggleMenu=function(btn){var n=document.getElementById('siteNav');if(!n)return;var open=n.classList.toggle('open');if(btn)btn.setAttribute('aria-expanded',open?'true':'false');};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){['modal','sgmodal'].forEach(function(id){var m=document.getElementById(id);if(m)m.classList.remove('show');});var d=document.getElementById('drawer');if(d&&d.classList.contains('show')){d.classList.remove('show');d.setAttribute('inert','');}}});
var v=document.getElementById('introVideo');
/* Video plays only on explicit user action (no autoplay data cost). */
})();

// Phase 2: apply dynamic backgrounds declared via data-bg (CSP-safe CSSOM, no inline style attrs)
(function(){function applyBg(root){(root.querySelectorAll?root.querySelectorAll('[data-bg]'):[]).forEach(function(el){el.style.background=el.dataset.bg;});}
applyBg(document);
if('MutationObserver' in window){new MutationObserver(function(muts){muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.dataset&&n.dataset.bg)n.style.background=n.dataset.bg;applyBg(n);}});});}).observe(document.body,{childList:true,subtree:true});}})();

// JAPVIS demo view switcher + app bottom navigation (shared)
(function(){
  var params=new URLSearchParams(window.location.search);
  var isEmbed=params.get('embed')==='mobile';
  if(isEmbed)document.body.classList.add('is-embed');
  function syncHeaderHeight(){var h=document.querySelector('header');if(h)document.documentElement.style.setProperty('--demo-header-h',h.offsetHeight+'px');var bar=document.querySelector('.viewbar');if(bar)document.documentElement.style.setProperty('--demo-viewbar-h',bar.offsetHeight+'px');}
  syncHeaderHeight();window.addEventListener('resize',syncHeaderHeight);window.addEventListener('load',syncHeaderHeight);
  var tabs=[].slice.call(document.querySelectorAll('[data-view-target]'));
  var panels=[].slice.call(document.querySelectorAll('[data-view-panel]'));
  if(!tabs.length||!panels.length)return;
  var frame=document.querySelector('.mobile-frame');
  function currentLang(){return document.documentElement.lang==='en'?'en':'ar';}
  function syncFrameLang(){
    if(!frame||!frame.contentWindow)return;
    try{
      var w=frame.contentWindow;
      if(w.LANG&&w.LANG!==currentLang()&&typeof w.toggleLang==='function')w.toggleLang();
    }catch(e){}
  }
  function syncFrameState(){
    if(!frame||!frame.contentWindow)return;
    try{var w=frame.contentWindow;if(typeof w.__japvisSyncState==='function')w.__japvisSyncState();}catch(e){}
  }
  function ensureFrame(){
    if(!frame||frame.getAttribute('src')){syncFrameLang();syncFrameState();return;}
    var src=frame.getAttribute('data-src');if(!src)return;
    frame.setAttribute('src',src+(currentLang()==='en'?'&lang=en':''));
  }
  if(frame)frame.addEventListener('load',function(){syncFrameLang();syncFrameState();});
  function applyView(view,moveFocus){
    if(['web','mobile','app'].indexOf(view)<0)view='web';
    document.body.setAttribute('data-view',view);
    tabs.forEach(function(tab){
      var on=tab.getAttribute('data-view-target')===view;
      tab.setAttribute('aria-selected',on?'true':'false');
      tab.setAttribute('tabindex',on?'0':'-1');
      if(on&&moveFocus)tab.focus();
    });
    panels.forEach(function(panel){panel.hidden=panel.getAttribute('data-view-panel')!==view;});
    if(typeof window.__japvisSyncState==='function')window.__japvisSyncState();
    if(view==='mobile')ensureFrame();
    if(!isEmbed&&window.history&&history.replaceState){
      var url=new URL(window.location.href);url.searchParams.set('view',view);history.replaceState(null,'',url.pathname+url.search+url.hash);
    }
    var bar=document.querySelector('.viewbar');if(bar&&moveFocus)bar.scrollIntoView({block:'start'});
    syncHeaderHeight();
  }
  window.setDemoView=function(view,moveFocus){
    var run=function(){applyView(view,moveFocus);};
    try{
      if(document.startViewTransition&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.startViewTransition(run);}else{run();}
    }catch(e){run();}
  };
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){window.setDemoView(tab.getAttribute('data-view-target'),false);});
  });
  var tablist=document.querySelector('.viewtabs');
  if(tablist)tablist.addEventListener('keydown',function(e){
    var keys=['ArrowRight','ArrowLeft','Home','End'];if(keys.indexOf(e.key)<0)return;
    e.preventDefault();
    var current=tabs.findIndex(function(t){return t.getAttribute('aria-selected')==='true';});
    var rtl=document.documentElement.dir==='rtl';var next=current;
    if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;
    else if(e.key==='ArrowRight')next=rtl?current-1:current+1;
    else if(e.key==='ArrowLeft')next=rtl?current+1:current-1;
    next=(next+tabs.length)%tabs.length;
    window.setDemoView(tabs[next].getAttribute('data-view-target'),true);
  });
  document.addEventListener('click',function(e){
    var btn=e.target.closest('[data-app-target]');if(!btn)return;
    var shell=btn.closest('.app-shell');if(!shell)return;
    var target=btn.getAttribute('data-app-target');
    shell.querySelectorAll('[data-app-screen]').forEach(function(screen){screen.hidden=screen.getAttribute('data-app-screen')!==target;});
    shell.querySelectorAll('.app-bottomnav [data-app-target]').forEach(function(nav){
      if(nav.getAttribute('data-app-target')===target)nav.setAttribute('aria-current','page');else nav.removeAttribute('aria-current');
    });
    var scroller=shell.querySelector('.app-scroll');if(scroller)scroller.scrollTop=0;
  });
  var langBtn=document.getElementById('langBtn');
  if(langBtn)langBtn.addEventListener('click',function(){setTimeout(syncFrameLang,60);});
  if(isEmbed){
    applyView('web',false);
    if(params.get('lang')==='en'&&typeof window.applyLang==='function')window.applyLang('en');
  }else{
    applyView(params.get('view')||'web',false);
  }
})();

document.addEventListener('DOMContentLoaded',function(){
  var sb=document.querySelector('.salesbar');
  if(sb){document.body.classList.add('has-salesbar');
    if(document.body.classList.contains('is-embed')){sb.querySelectorAll('a').forEach(function(a){a.target='_top';});}
  }
});
