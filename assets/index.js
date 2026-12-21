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
  function selText(id){var el=document.getElementById(id);if(!el)return '';var o=el.options[el.selectedIndex];return (o&&o.dataset[LANG])?o.dataset[LANG]:el.value;}
  function val(id){var el=document.getElementById(id);return el?el.value.trim():'';}
  var n=val('f-name'),ph=val('f-phone'),em=val('f-email'),t=selText('f-type'),c=selText('f-country'),s=selText('f-stage'),b=selText('f-budget'),tm=selText('f-timing'),m=val('f-msg');
  var src=window.__leadSource?(' '+(LANG==='ar'?'(وصلت من: ':'(Source: ')+window.__leadSource+')'):'';
  var txt=(LANG==='ar')
    ?('أهلًا JAPVIS، أنا '+n+' من '+c+'.\nنوع المشروع: '+t+'\nمرحلة الشركة: '+s+'\nالميزانية التقريبية: '+b+'\nبداية المشروع: '+tm+'\nرقمي: '+ph+(em?('\nبريدي: '+em):'')+(m?('\nعن المشروع: '+m):'')+src)
    :('Hello JAPVIS, I am '+n+' from '+c+'.\nProject type: '+t+'\nCompany stage: '+s+'\nApproximate budget: '+b+'\nStart timing: '+tm+'\nMy number: '+ph+(em?('\nMy email: '+em):'')+(m?('\nAbout the project: '+m):'')+src);
  var url='https://wa.me/201009888012?text='+encodeURIComponent(txt);
  var conf=document.getElementById('formConfirm');if(conf){conf.hidden=false;var cw=document.getElementById('confirmWa');if(cw)cw.href=url;conf.scrollIntoView({behavior:'smooth',block:'center'});}
  window.open(url,'_blank','noopener,noreferrer');
}
document.addEventListener('DOMContentLoaded',function(){
  var q=new URLSearchParams(location.search);
  if(q.get('lang')==='en'){applyLang('en');}
  var typeMap={website:0,store:1,booking:2,restaurant:1,app:3,system:4,care:5};
  var srcMap={store:'نموذج متجر الملابس',booking:'نموذج حجز العيادة',restaurant:'نموذج المطعم',website:'الموقع',app:'الموقع'};
  var tp=q.get('type');
  if(tp&&typeMap[tp]!==undefined){var sel=document.getElementById('f-type');if(sel)sel.selectedIndex=typeMap[tp];window.__leadSource=srcMap[tp]||'';}
  document.querySelectorAll('[data-type]').forEach(function(a){
    a.addEventListener('click',function(){
      var k=a.getAttribute('data-type');var sel=document.getElementById('f-type');
      if(sel&&typeMap[k]!==undefined)sel.selectedIndex=typeMap[k];
      window.__leadSource=srcMap[k]||'';
    });
  });
});
