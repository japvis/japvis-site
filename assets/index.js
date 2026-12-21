var LANG='ar';
function applyLang(l){
  LANG=l;
  var root=document.getElementById('root');
  root.lang=l; root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph']||el.dataset[l+'-ph']||el.placeholder;});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'JAPVIS جابفيس — مواقع وتطبيقات للشركات':'JAPVIS — Web & App Studio for Companies');
  var wf=document.getElementById('waFloat');
  if(wf){wf.href='https://wa.me/201009888012?text='+encodeURIComponent(l==='ar'?'أهلًا، عايز أبدأ مشروع مع JAPVIS':'Hello, I want to start a project with JAPVIS');}
  var v=document.getElementById('introVideo');
  if(v&&v.textTracks){for(var ti=0;ti<v.textTracks.length;ti++){v.textTracks[ti].mode=(v.textTracks[ti].language===l?'showing':'disabled');}}
  if(v){var ns=(l==='ar'?v.dataset.arSrc:v.dataset.enSrc),np=(l==='ar'?v.dataset.arPoster:v.dataset.enPoster);
    if(ns&&v.getAttribute('src')!==ns){var t=v.currentTime,wp=!v.paused&&!v.ended;if(np)v.poster=np;v.src=ns;v.load();v.addEventListener('loadedmetadata',function h(){try{v.currentTime=t;}catch(e){}if(wp)v.play().catch(function(){});v.removeEventListener('loadedmetadata',h);});}}
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
function tab(btn,id){
  document.querySelectorAll('.tabs button').forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');
  ['t-web','t-store','t-app','t-sys'].forEach(function(x){document.getElementById(x).style.display=(x===id?'block':'none')});
}
function sendWA(e){
  e.preventDefault();
  function selText(id){var el=document.getElementById(id),o=el.options[el.selectedIndex];return (o&&o.dataset[LANG])?o.dataset[LANG]:el.value;}
  var n=document.getElementById('f-name').value.trim(),t=selText('f-type'),c=selText('f-country'),s=selText('f-stage'),m=document.getElementById('f-msg').value.trim();
  var txt=(LANG==='ar')?('أهلًا JAPVIS، أنا '+n+' من '+c+'. عايز أبدأ مشروع: '+t+'. مرحلة الشركة: '+s+'. '+m):('Hello JAPVIS, I am '+n+' from '+c+'. I want to start a project: '+t+'. Company stage: '+s+'. '+m);
  window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');
}
