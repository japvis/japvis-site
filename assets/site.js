(function(){
function args(el){var a=[];if(el.dataset.self)a.push(el);for(var i=0;el.dataset['arg'+i]!==undefined;i++){var v=el.dataset['arg'+i];a.push(/^-?\d+(\.\d+)?$/.test(v)?Number(v):v);}return a;}
document.addEventListener('click',function(e){var el=e.target.closest('[data-action]');if(!el)return;if(el.dataset.selfTarget&&e.target!==el)return;var fn=window[el.dataset.action];if(typeof fn==='function'){fn.apply(el,args(el));if(el.dataset.action==='filterCat'||el.dataset.action==='tab'){document.querySelectorAll('[data-action="'+el.dataset.action+'"]').forEach(function(b){b.setAttribute('aria-pressed',b===el?'true':'false');});}}});
document.addEventListener('submit',function(e){var f=e.target.closest('[data-submit]');if(!f)return;var fn=window[f.dataset.submit];if(typeof fn==='function')fn(e);});
window.toggleMenu=function(btn){var n=document.getElementById('siteNav');if(!n)return;var open=n.classList.toggle('open');if(btn)btn.setAttribute('aria-expanded',open?'true':'false');};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){['modal','sgmodal'].forEach(function(id){var m=document.getElementById(id);if(m)m.classList.remove('show');});var d=document.getElementById('drawer');if(d&&d.classList.contains('show')){d.classList.remove('show');d.setAttribute('inert','');}}});
var v=document.getElementById('introVideo');
if(v&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){v.play().catch(function(){});}else{v.pause();}});},{threshold:.4}).observe(v);}
})();

// Phase 2: apply dynamic backgrounds declared via data-bg (CSP-safe CSSOM, no inline style attrs)
(function(){function applyBg(root){(root.querySelectorAll?root.querySelectorAll('[data-bg]'):[]).forEach(function(el){el.style.background=el.dataset.bg;});}
applyBg(document);
if('MutationObserver' in window){new MutationObserver(function(muts){muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.dataset&&n.dataset.bg)n.style.background=n.dataset.bg;applyBg(n);}});});}).observe(document.body,{childList:true,subtree:true});}})();
