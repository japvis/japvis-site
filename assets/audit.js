var LANG='ar';
var WA_NUMBER='201009888012';
function applyLang(l){
  LANG=l;
  var root=document.getElementById('root');
  root.lang=l; root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph']||el.dataset[l+'-ph']||el.placeholder;});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'نتيجة موقعك — فحص مجاني خلال ٢٤ ساعة | JAPVIS جابفيس':'Your Site Result — Free Audit Within 24 Hours | JAPVIS');
  var msg=(l==='ar')?'أهلًا JAPVIS، عايز أطلب فحص «نتيجة موقعك» المجاني. رابط موقعي/إنستجرام: ':'Hello JAPVIS, I would like to request the free “Your Site Result” audit. My website/Instagram link: ';
  var wf=document.getElementById('waFloat');
  if(wf){wf.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(msg);}
  var wd=document.getElementById('waDirect');
  if(wd){wd.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(msg);}
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
function selLabel(id,lang){
  var el=document.getElementById(id);
  if(!el||!el.options)return '';
  var o=el.options[el.selectedIndex];
  if(!o)return '';
  return (o.dataset&&o.dataset[lang])?o.dataset[lang]:o.textContent;
}
function buildAuditMessage(f,lang){
  if(lang==='en'){
    var lines=['Hello JAPVIS, I would like to request the free “Your Site Result” audit.'];
    lines.push('Business name: '+f.biz);
    lines.push('City & country: '+f.city);
    lines.push('Website / Instagram: '+f.link);
    lines.push('Business type: '+f.type);
    if(f.phone)lines.push('WhatsApp for my result: '+f.phone);
    lines.push('Biggest problem: '+f.problem);
    return lines.join('\n');
  }
  var lines=['أهلًا JAPVIS، عايز أطلب فحص «نتيجة موقعك» المجاني.'];
  lines.push('اسم النشاط: '+f.biz);
  lines.push('المدينة والدولة: '+f.city);
  lines.push('رابط الموقع / إنستجرام: '+f.link);
  lines.push('نوع النشاط: '+f.type);
  if(f.phone)lines.push('واتساب لاستلام النتيجة: '+f.phone);
  lines.push('أكبر مشكلة: '+f.problem);
  return lines.join('\n');
}
function buildAuditUrl(f,lang){
  return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(buildAuditMessage(f,lang));
}
function setErr(id,bad){
  var el=document.getElementById(id),err=document.getElementById('err-'+id);
  if(el)el.classList.toggle('bad',!!bad);
  if(err)err.hidden=!bad;
  return !bad;
}
function sendAudit(e){
  e.preventDefault();
  var biz=document.getElementById('a-biz').value.trim();
  var city=document.getElementById('a-city').value.trim();
  var link=document.getElementById('a-link').value.trim();
  var typeEl=document.getElementById('a-type');
  var phone=document.getElementById('a-phone').value.trim();
  var probEl=document.getElementById('a-problem');
  var ok=true,firstBad=null;
  function check(id,valid){var r=setErr(id,!valid);if(!r){ok=false;if(!firstBad)firstBad=id;}}
  check('a-biz',biz.length>0);
  check('a-city',city.length>0);
  check('a-link',link.length>0&&/[.@]/.test(link));
  check('a-type',typeEl.value!=='');
  check('a-phone',phone===''||phone.replace(/\D/g,'').length>=7);
  check('a-problem',probEl.value!=='');
  if(!ok){
    var fb=document.getElementById(firstBad);
    if(fb){fb.focus();if(fb.scrollIntoView)fb.scrollIntoView({behavior:'smooth',block:'center'});}
    return;
  }
  var f={biz:biz,city:city,link:link,type:selLabel('a-type',LANG),phone:phone,problem:selLabel('a-problem',LANG)};
  window.open(buildAuditUrl(f,LANG),'_blank','noopener,noreferrer');
}
['a-biz','a-city','a-link','a-type','a-phone','a-problem'].forEach(function(id){
  var el=document.getElementById(id);
  if(el)el.addEventListener('input',function(){setErr(id,false);});
  if(el)el.addEventListener('change',function(){setErr(id,false);});
});
applyLang('ar');
