function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var SERVICES=[
 {id:1,ar:'كشف وفحص شامل',en:'Check-up & full exam',dar:'فحص كامل وخطة علاج مكتوبة مع أشعة عند الحاجة.',den:'Full examination and a written treatment plan, X-ray if needed.'},
 {id:2,ar:'تنظيف وتلميع',en:'Cleaning & polishing',dar:'إزالة جير وتلميع وحماية من التسوس بالفلورايد.',den:'Scaling, polishing and fluoride protection.'},
 {id:3,ar:'تبييض بالليزر',en:'Laser whitening',dar:'تبييض بالليزر بإشراف طبيب الأسنان بعد فحص وتقييم الحالة.',den:'Laser whitening supervised by the dentist after an examination and assessment.'},
 {id:4,ar:'حشو تجميلي',en:'Cosmetic filling',dar:'حشو بلون السن بمادة تجميلية عالية الجودة.',den:'Tooth-coloured premium cosmetic filling.'},
 {id:5,ar:'تركيب زرعة',en:'Dental implant',dar:'زرعة تيتانيوم سويسرية مع تاج زيركون وضمان مكتوب.',den:'Swiss titanium implant with zirconia crown and written warranty.'},
 {id:6,ar:'تقويم شفاف',en:'Clear aligners',dar:'تقويم شفاف قابل للإزالة مع متابعة رقمية شهرية.',den:'Removable clear aligners with monthly digital follow-up.'}
];
var DOCTORS=[
 {id:1,ar:'د. سارة النجار',en:'Dr. Sara El Nagar',sar:'أخصائية تجميل الأسنان',sen:'Cosmetic dentistry specialist',dar:'خبرة واسعة في التبييض والتركيبات التجميلية، وخطط علاج مكتوبة لكل حالة.',den:'Wide experience in whitening and cosmetic restorations, with a written plan for every case.',g:'linear-gradient(135deg,#0e9f8a,#2f7fd0)',ini:'س'},
 {id:2,ar:'د. كريم عادل',en:'Dr. Karim Adel',sar:'استشاري زراعة الأسنان',sen:'Implantology consultant',dar:'خبرة واسعة في زراعة الأسنان مع ضمان مكتوب ومتابعة بعد التركيب.',den:'Wide experience in dental implants with a written warranty and post-fit follow-up.',g:'linear-gradient(135deg,#2f7fd0,#123a6e)',ini:'ك'},
 {id:3,ar:'د. مريم سامي',en:'Dr. Mariam Samy',sar:'أخصائية تقويم الأسنان',sen:'Orthodontics specialist',dar:'متخصصة في التقويم الشفاف للأطفال والبالغين مع متابعة رقمية.',den:'Specialist in clear aligners for teens and adults, with digital follow-up.',g:'linear-gradient(135deg,#7c5cd6,#3b2a6e)',ini:'م'}
];
var TIMES=['10:00','11:00','12:00','13:00','15:00','16:00','17:00','18:00','19:00','20:00'];
var sel={svc:null,doc:null,day:0,slot:null};
var lastBooking=null;
var appBooked=false;
function priceTxt(){return LANG==='ar'?'•• ج.م':'•• EGP';}
function durTxt(){return LANG==='ar'?'•• دقيقة':'•• min';}
function dayLabel(off){
  var d=new Date();d.setDate(d.getDate()+off);
  var names={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
  return names[LANG][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);
}
function bookedSlots(dayIdx,docId){
  var seed=(dayIdx*7+(docId||1)*3)%TIMES.length;var out={};
  out[TIMES[seed]]=1;out[TIMES[(seed+4)%TIMES.length]]=1;return out;
}
function nextSlotFor(docId){
  for(var d=0;d<5;d++){var b=bookedSlots(d,docId);for(var i=0;i<TIMES.length;i++){if(!b[TIMES[i]])return{day:d,time:TIMES[i]};}}
  return null;
}
function nextChip(docId){
  var n=nextSlotFor(docId);if(!n)return'';
  var when=n.day===0?(LANG==='ar'?'اليوم':'Today'):dayLabel(n.day);
  return (LANG==='ar'?'أقرب موعد: ':'Next: ')+when+' '+n.time;
}
function refocus(id){var el=document.getElementById(id);var b=el&&el.querySelector('.sel,.on');if(b)b.focus();}
function svcName(s){return LANG==='ar'?s.ar:s.en;}
function docName(d){return LANG==='ar'?d.ar:d.en;}
function renderServices(){
  var el=document.getElementById('services');el.innerHTML='';
  SERVICES.forEach(function(s){
    var b=document.createElement('button');b.className='svc'+(sel.svc===s.id?' sel':'');b.type='button';
    b.innerHTML='<span class="svc-title">'+svcName(s)+'</span><p>'+(LANG==='ar'?s.dar:s.den)+'</p><div class="row"><span class="price">'+priceTxt()+'</span><span class="dur">'+durTxt()+'</span></div>';
    b.setAttribute('aria-pressed',sel.svc===s.id?'true':'false');b.onclick=function(){sel.svc=s.id;renderServices();renderSummary();markSteps();renderApp();refocus('services');};
    el.appendChild(b);
  });
}
function renderDoctors(){
  var el=document.getElementById('doctors');el.innerHTML='';
  DOCTORS.forEach(function(d){
    var card=document.createElement('article');card.className='doc'+(sel.doc===d.id?' sel':'');
    card.innerHTML='<div class="doc-head"><div class="avatar" data-bg="'+d.g+'">'+(LANG==='ar'?d.ini:d.en.split(' ')[1][0])+'</div><div><b>'+docName(d)+'</b><span class="doc-spec">'+(LANG==='ar'?d.sar:d.sen)+'</span></div></div>'+
      '<p>'+(LANG==='ar'?d.dar:d.den)+'</p>'+
      '<div class="doc-meta"><span class="mchip">'+(LANG==='ar'?'تقييم المرضى: ••':'Patient rating: ••')+'</span><span class="mchip">عربي</span><span class="mchip">English</span><span class="mchip mchip-next">'+nextChip(d.id)+'</span></div>';
    var cta=document.createElement('button');cta.type='button';cta.className='btn doc-cta';
    cta.textContent=LANG==='ar'?'احجز مع الدكتور':'Book with this doctor';
    cta.setAttribute('aria-pressed',sel.doc===d.id?'true':'false');
    cta.onclick=function(){
      sel.doc=d.id;sel.slot=null;renderDoctors();renderSlots();renderSummary();markSteps();renderApp();
      var h=document.getElementById('days-h');var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(h){h.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});h.focus({preventScroll:true});}
    };
    card.appendChild(cta);
    el.appendChild(card);
  });
}
function renderDays(){
  var el=document.getElementById('days');el.innerHTML='';
  for(var i=0;i<5;i++){(function(i){var b=document.createElement('button');b.textContent=dayLabel(i);if(sel.day===i)b.className='on';b.setAttribute('aria-pressed',sel.day===i?'true':'false');b.onclick=function(){sel.day=i;sel.slot=null;renderDays();renderSlots();renderSummary();markSteps();renderApp();refocus('days');};el.appendChild(b);})(i);}
}
function renderSlots(){
  var el=document.getElementById('slots');el.innerHTML='';
  var booked=bookedSlots(sel.day,sel.doc);
  TIMES.forEach(function(t){
    var b=document.createElement('button');b.textContent=t;b.type='button';
    if(booked[t]){b.className='slot booked';b.disabled=true;}
    else{b.className='slot'+(sel.slot===t?' sel':'');b.setAttribute('aria-pressed',sel.slot===t?'true':'false');b.onclick=function(){sel.slot=t;renderSlots();renderSummary();markSteps();renderApp();refocus('slots');};}
    el.appendChild(b);
  });
}
function markSteps(){
  document.getElementById('sb1').className=sel.svc?'on':'';
  document.getElementById('sb2').className=sel.doc?'on':'';
  document.getElementById('sb3').className=sel.slot?'on':'';
  document.getElementById('sb4').className=(sel.svc&&sel.doc&&sel.slot)?'on':'';
}
function renderSummary(){
  var s=SERVICES.find(function(x){return x.id===sel.svc});var d=DOCTORS.find(function(x){return x.id===sel.doc});
  var none=LANG==='ar'?'لسه ما اخترتش':'Not chosen yet';
  document.getElementById('summary').innerHTML=
   '<div class="line"><span>'+(LANG==='ar'?'الخدمة':'Service')+'</span><b>'+(s?svcName(s):none)+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'الدكتور':'Doctor')+'</span><b>'+(d?docName(d):none)+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'الموعد':'Appointment')+'</span><b>'+dayLabel(sel.day)+(sel.slot?' — '+sel.slot:'')+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'السعر':'Price')+'</span><b>'+(s?priceTxt():'—')+'</b></div>';
}
function confirmBooking(e){
  e.preventDefault();
  if(!sel.svc||!sel.doc||!sel.slot){toast(LANG==='ar'?'اختار الخدمة والدكتور والموعد الأول':'Please choose service, doctor and time first');return;}
  var n=document.getElementById('p-name').value,ph=document.getElementById('p-phone').value;
  var s=SERVICES.find(function(x){return x.id===sel.svc});var d=DOCTORS.find(function(x){return x.id===sel.doc});
  var when=dayLabel(sel.day)+' '+sel.slot;
  lastBooking={svc:sel.svc,doc:sel.doc,day:sel.day,slot:sel.slot,name:n};
  var c=document.getElementById('confirm');
  var waMsg=(LANG==='ar')?('أهلًا '+n+'، تم تأكيد حجزك في عيادة النور.\nالخدمة: '+s.ar+'\nالدكتور: '+d.ar+'\nالموعد: '+when+'\nهنبعتلك تذكير قبل الموعد بوقت كافٍ. نورتنا!'):('Hello '+n+', your booking at Al Noor Clinic is confirmed.\nService: '+s.en+'\nDoctor: '+d.en+'\nWhen: '+when+'\nWe will remind you well before your visit. See you soon!');
  c.innerHTML='<h3 class="u-13076d">'+(LANG==='ar'?'تم الحجز بنجاح':'Booking confirmed')+'</h3><p class="u-d38315">'+(LANG==='ar'?'دي رسالة التأكيد اللي هتوصل للمريض على واتساب:':'This is the confirmation the patient receives on WhatsApp:')+'</p><div class="wa-preview"><div class="bubble">'+esc(waMsg).replace(/\n/g,'<br>')+'<small>'+sel.slot+' ✓✓</small></div></div><div class="u-69ac03"><button class="btn" data-action="sendWA">'+(LANG==='ar'?'عايز نظام حجز زي ده لعيادتي':'I want a booking system like this')+'</button></div>';
  c.classList.add('show');c.scrollIntoView({behavior:'smooth'});
  window._waMsg=waMsg;window._phone=ph;window._leadInfo=(LANG==='ar'?s.ar:s.en)+' — '+(LANG==='ar'?d.ar:d.en)+' — '+when+' — '+n+' / '+ph;
  saveClinic();renderApp();
}
function sendWA(){if(!guardSend())return;var lead=(LANG==='ar')?('أهلًا JAPVIS، جرّبت نموذج حجز العيادة على موقعكم وعايز نظام حجز زي ده لعيادتي.\n(حجز تجريبي: '+(window._leadInfo||'')+')'):('Hello JAPVIS, I tried the clinic booking demo on your site and I want a booking system like this for my clinic.\n(Demo booking: '+(window._leadInfo||'')+')');window.open('https://wa.me/201009888012?text='+encodeURIComponent(lead),'_blank','noopener,noreferrer');}

/* ---------- Before/after sliders ---------- */
function initBA(){
  document.querySelectorAll('.ba-range').forEach(function(r){
    var box=r.closest('.ba-compare');if(!box)return;
    var set=function(){box.style.setProperty('--split',r.value+'%');};
    r.addEventListener('input',set);set();
  });
}

/* ---------- App view ---------- */
function bookingLine(b){
  var s=SERVICES.find(function(x){return x.id===b.svc});var d=DOCTORS.find(function(x){return x.id===b.doc});
  return{svc:s?svcName(s):'',doc:d?docName(d):'',when:dayLabel(b.day)+' — '+b.slot};
}
function chipBtn(label,on,fn,disabled){
  var b=document.createElement('button');b.type='button';b.className='app-selchip'+(on?' on':'');b.textContent=label;
  b.setAttribute('aria-pressed',on?'true':'false');if(disabled)b.disabled=true;b.onclick=fn;return b;
}
function renderApp(){
  var next=document.getElementById('app-next');if(!next)return;
  /* Home: next appointment */
  if(lastBooking){
    var L=bookingLine(lastBooking);
    next.innerHTML='<div class="app-row"><h3>'+(LANG==='ar'?'موعدك الجاي':'Your next visit')+'</h3><span class="app-chip app-chip-live">'+(LANG==='ar'?'مؤكد':'Confirmed')+'</span></div>'+
      '<p class="app-next-line"><b>'+esc(L.svc)+'</b> — '+esc(L.doc)+'</p><p>'+esc(L.when)+'</p>'+
      '<p class="app-queue">'+(LANG==='ar'?'دورك: •• — هنبعتلك تنبيه لما يقرب دورك':'Your queue: •• — we will alert you as your turn nears')+'</p>';
  }else{
    next.innerHTML='<div class="app-row"><h3>'+(LANG==='ar'?'موعدك الجاي':'Your next visit')+'</h3></div>'+
      '<p>'+(LANG==='ar'?'لا يوجد موعد قادم بعد — احجز أول زيارة في دقيقة.':'No upcoming visit yet — book your first in a minute.')+'</p>';
    var go=document.createElement('button');go.type='button';go.className='app-cta app-next-cta';go.setAttribute('data-app-target','book');
    go.textContent=LANG==='ar'?'احجز موعد':'Book a visit';next.appendChild(go);
  }
  /* Home: doctor rail */
  var rail=document.getElementById('app-doctors');rail.innerHTML='';
  DOCTORS.forEach(function(d){
    var b=document.createElement('button');b.type='button';b.className='app-doc';b.setAttribute('data-app-target','book');
    b.innerHTML='<span class="app-doc-av" data-bg="'+d.g+'">'+(LANG==='ar'?d.ini:d.en.split(' ')[1][0])+'</span><b>'+docName(d)+'</b><small>'+(LANG==='ar'?d.sar:d.sen)+'</small><span class="app-doc-next">'+nextChip(d.id)+'</span>';
    b.onclick=function(){sel.doc=d.id;sel.slot=null;renderDoctors();renderSlots();renderSummary();markSteps();renderApp();};
    rail.appendChild(b);
  });
  /* Book screen */
  var body=document.getElementById('app-book-body');body.innerHTML='';
  function group(title){var h=document.createElement('p');h.className='app-gtitle';h.textContent=title;body.appendChild(h);var g=document.createElement('div');g.className='app-chips';body.appendChild(g);return g;}
  var g1=group(LANG==='ar'?'الخدمة':'Service');
  SERVICES.forEach(function(s){g1.appendChild(chipBtn(svcName(s),sel.svc===s.id,function(){sel.svc=s.id;appBooked=false;syncAll();}));});
  var g2=group(LANG==='ar'?'الدكتور':'Doctor');
  DOCTORS.forEach(function(d){g2.appendChild(chipBtn(docName(d),sel.doc===d.id,function(){sel.doc=d.id;sel.slot=null;appBooked=false;syncAll();}));});
  var g3=group(LANG==='ar'?'اليوم':'Day');
  for(var i=0;i<5;i++){(function(i){g3.appendChild(chipBtn(dayLabel(i),sel.day===i,function(){sel.day=i;sel.slot=null;appBooked=false;syncAll();}));})(i);}
  var g4=group(LANG==='ar'?'الموعد':'Time');
  var booked=bookedSlots(sel.day,sel.doc);
  TIMES.forEach(function(t){g4.appendChild(chipBtn(t,sel.slot===t,function(){sel.slot=t;appBooked=false;syncAll();},!!booked[t]));});
  var sum=document.createElement('p');sum.className='app-book-sum';
  var cs=SERVICES.find(function(x){return x.id===sel.svc});var cd=DOCTORS.find(function(x){return x.id===sel.doc});
  sum.textContent=(cs?svcName(cs):'—')+' · '+(cd?docName(cd):'—')+' · '+dayLabel(sel.day)+(sel.slot?' — '+sel.slot:'');
  body.appendChild(sum);
  var confirmBtn=document.createElement('button');confirmBtn.type='button';confirmBtn.className='app-cta app-book-confirm';
  confirmBtn.textContent=LANG==='ar'?'تأكيد الحجز':'Confirm booking';
  confirmBtn.onclick=function(){
    if(!sel.svc||!sel.doc||!sel.slot){sum.textContent=LANG==='ar'?'اختار الخدمة والدكتور والموعد الأول':'Please choose service, doctor and time first';sum.classList.add('app-book-warn');return;}
    var nameEl=document.getElementById('p-name');
    lastBooking={svc:sel.svc,doc:sel.doc,day:sel.day,slot:sel.slot,name:nameEl?nameEl.value:''};
    appBooked=true;saveClinic();renderApp();
  };
  body.appendChild(confirmBtn);
  if(appBooked&&lastBooking){
    var L2=bookingLine(lastBooking);
    var ok=document.createElement('div');ok.className='app-success';ok.setAttribute('role','status');
    ok.innerHTML='<b>'+(LANG==='ar'?'تم الحجز بنجاح ✓':'Booking confirmed ✓')+'</b><p>'+esc(L2.svc)+' — '+esc(L2.doc)+'<br>'+esc(L2.when)+'</p><p>'+(LANG==='ar'?'التأكيد والتذكير هيوصلوك واتساب. شوف موعدك في «مواعيدي».':'Confirmation and reminder will arrive on WhatsApp. See it under Visits.')+'</p>';
    var see=document.createElement('button');see.type='button';see.className='app-cta secondary';see.setAttribute('data-app-target','visits');
    see.textContent=LANG==='ar'?'شوف مواعيدي':'View my visits';ok.appendChild(see);
    body.appendChild(ok);
  }
  /* Visits screen */
  var vb=document.getElementById('app-visits-body');vb.innerHTML='';
  if(lastBooking){
    var L3=bookingLine(lastBooking);
    vb.innerHTML='<div class="app-card"><div class="app-row"><h3>'+(LANG==='ar'?'زيارة قادمة':'Upcoming visit')+'</h3><span class="app-chip app-chip-live">'+(LANG==='ar'?'مؤكدة':'Confirmed')+'</span></div>'+
      '<p class="app-next-line"><b>'+esc(L3.svc)+'</b> — '+esc(L3.doc)+'</p><p>'+esc(L3.when)+'</p>'+
      '<div class="app-queue-box"><span>'+(LANG==='ar'?'دورك: ••':'Your queue: ••')+'</span><span>'+(LANG==='ar'?'قدامك: ••':'Ahead of you: ••')+'</span></div></div>';
  }else{
    vb.innerHTML='<div class="app-card"><h3>'+(LANG==='ar'?'زياراتك':'Your visits')+'</h3><p>'+(LANG==='ar'?'لا توجد زيارة قادمة بعد. احجز من شاشة «احجز» وهتظهر هنا مع رقم دورك.':'No upcoming visit yet. Book from the Book screen and it will appear here with your queue number.')+'</p>'+
      '<div class="app-queue-box"><span>'+(LANG==='ar'?'دورك: ••':'Your queue: ••')+'</span><span>'+(LANG==='ar'?'قدامك: ••':'Ahead of you: ••')+'</span></div></div>';
  }
  var past=document.createElement('div');past.className='app-card';
  past.innerHTML='<h3>'+(LANG==='ar'?'زيارات سابقة ونتائج':'Past visits & results')+'</h3>'+
    '<p class="app-past-line">'+(LANG==='ar'?'زيارة سابقة — ••':'Past visit — ••')+'</p>'+
    '<p class="app-past-line">'+(LANG==='ar'?'نتيجة فحص — ••':'Check-up result — ••')+'</p>'+
    '<p>'+(LANG==='ar'?'نتائجك وخطة علاجك بيظهروا هنا بعد كل زيارة.':'Your results and care plan appear here after every visit.')+'</p>';
  vb.appendChild(past);
  /* Profile name from web form if typed */
  var pn=document.getElementById('app-patient-name');var nameInput=document.getElementById('p-name');
  if(pn&&nameInput&&nameInput.value.trim())pn.textContent=nameInput.value.trim();
  syncToggles();
}
function syncAll(){renderServices();renderDoctors();renderDays();renderSlots();renderSummary();markSteps();renderApp();}
function syncToggles(){
  document.querySelectorAll('.rem-toggle').forEach(function(t){
    var on=t.getAttribute('aria-pressed')==='true';
    t.textContent=LANG==='ar'?(on?'مفعّل':'متوقف'):(on?'On':'Off');
    t.classList.toggle('on',on);
  });
}
document.addEventListener('click',function(e){
  var t=e.target.closest('.rem-toggle');if(!t)return;
  t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')==='true'?'false':'true');syncToggles();
});

function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph'];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'عيادة النور — نموذج JAPVIS':'Al Noor Clinic — JAPVIS Demo');
  renderServices();renderDoctors();renderDays();renderSlots();renderSummary();renderApp();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
renderServices();renderDoctors();renderDays();renderSlots();renderSummary();renderApp();initBA();

function toast(msg){var old=document.querySelector('.toast');if(old)old.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.setAttribute('aria-live','polite');var s=document.createElement('span');s.textContent=msg;d.appendChild(s);document.body.appendChild(d);setTimeout(function(){d.remove();},2600);}
var __sending=false;function guardSend(){if(__sending)return false;__sending=true;setTimeout(function(){__sending=false;},1600);return true;}

function saveClinic(){try{var next=JSON.stringify({sel:sel,lastBooking:lastBooking,appBooked:appBooked});if(localStorage.getItem('japvis-clinic-state')!==next)localStorage.setItem('japvis-clinic-state',next);}catch(e){}}
function loadClinic(){try{var raw=localStorage.getItem('japvis-clinic-state');if(!raw)return;var st=JSON.parse(raw);if(st.sel&&typeof st.sel==='object')sel={svc:st.sel.svc||null,doc:st.sel.doc||null,day:typeof st.sel.day==='number'?st.sel.day:0,slot:st.sel.slot||null};if(st.lastBooking&&typeof st.lastBooking==='object')lastBooking=st.lastBooking;appBooked=!!st.appBooked;}catch(e){}}
var __rs=renderSummary;renderSummary=function(){__rs();saveClinic();};
function syncClinicUI(){renderServices();renderDoctors();renderDays();renderSlots();renderSummary();markSteps();renderApp();}
function reloadClinicState(){loadClinic();syncClinicUI();}
window.__japvisSyncState=reloadClinicState;
window.addEventListener('storage',function(e){if(e.key==='japvis-clinic-state')reloadClinicState();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)reloadClinicState();});
window.addEventListener('focus',reloadClinicState);
window.addEventListener('pageshow',reloadClinicState);
reloadClinicState();
