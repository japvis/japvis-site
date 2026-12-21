function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var SERVICES=[
 {id:1,ar:'كشف وفحص شامل',en:'Check-up & full exam',dar:'فحص كامل وخطة علاج مكتوبة مع أشعة عند الحاجة.',den:'Full examination and a written treatment plan, X-ray if needed.',price:300,dur:30},
 {id:2,ar:'تنظيف وتلميع',en:'Cleaning & polishing',dar:'إزالة جير وتلميع وحماية من التسوس بالفلورايد.',den:'Scaling, polishing and fluoride protection.',price:600,dur:45},
 {id:3,ar:'تبييض بالليزر',en:'Laser whitening',dar:'تبييض فوري في جلسة واحدة بنتيجة حتى ٨ درجات.',den:'Instant whitening in one session, up to 8 shades brighter.',price:3500,dur:60},
 {id:4,ar:'حشو تجميلي',en:'Cosmetic filling',dar:'حشو بلون السن بمادة تجميلية عالية الجودة.',den:'Tooth-coloured premium cosmetic filling.',price:900,dur:40},
 {id:5,ar:'تركيب زرعة',en:'Dental implant',dar:'زرعة تيتانيوم سويسرية مع تاج زيركون وضمان مكتوب.',den:'Swiss titanium implant with zirconia crown and written warranty.',price:15000,dur:90},
 {id:6,ar:'تقويم شفاف',en:'Clear aligners',dar:'تقويم شفاف قابل للإزالة مع متابعة رقمية شهرية.',den:'Removable clear aligners with monthly digital follow-up.',price:22000,dur:30}
];
var DOCTORS=[
 {id:1,ar:'د. سارة النجار',en:'Dr. Sara El Nagar',sar:'أخصائية تجميل الأسنان',sen:'Cosmetic dentistry specialist',dar:'خبرة ١٢ سنة في التبييض والتركيبات التجميلية.',den:'12 years in whitening and cosmetic restorations.',stars:5,g:'linear-gradient(135deg,#0e9f8a,#2f7fd0)',ini:'س'},
 {id:2,ar:'د. كريم عادل',en:'Dr. Karim Adel',sar:'استشاري زراعة الأسنان',sen:'Implantology consultant',dar:'أكثر من ٢٠٠٠ زرعة ناجحة وضمان مكتوب.',den:'Over 2,000 successful implants with written warranty.',stars:5,g:'linear-gradient(135deg,#2f7fd0,#123a6e)',ini:'ك'},
 {id:3,ar:'د. مريم سامي',en:'Dr. Mariam Samy',sar:'أخصائية تقويم الأسنان',sen:'Orthodontics specialist',dar:'متخصصة في التقويم الشفاف للأطفال والبالغين.',den:'Specialist in clear aligners for teens and adults.',stars:4,g:'linear-gradient(135deg,#7c5cd6,#3b2a6e)',ini:'م'}
];
var TIMES=['10:00','11:00','12:00','13:00','15:00','16:00','17:00','18:00','19:00','20:00'];
var sel={svc:null,doc:null,day:0,slot:null};
function stars(n){var s='';for(var i=0;i<5;i++)s+=(i<n?'★':'☆');return '<span aria-hidden="true">'+s+'</span><span class="sr-only">'+(LANG==='ar'?('التقييم '+n+' من 5'):('Rated '+n+' of 5'))+'</span>';}
function money(n){return n.toLocaleString(LANG==='ar'?'ar-EG':'en-US')+' '+(LANG==='ar'?'ج.م':'EGP');}
function dayLabel(off){
  var d=new Date();d.setDate(d.getDate()+off);
  var names={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
  return names[LANG][d.getDay()]+' '+d.getDate()+'/'+(d.getMonth()+1);
}
function bookedSlots(dayIdx,docId){
  var seed=(dayIdx*7+(docId||1)*3)%TIMES.length;var out={};
  out[TIMES[seed]]=1;out[TIMES[(seed+4)%TIMES.length]]=1;return out;
}
function refocus(id){var el=document.getElementById(id);var b=el&&el.querySelector('.sel,.on');if(b)b.focus();}
function renderServices(){
  var el=document.getElementById('services');el.innerHTML='';
  SERVICES.forEach(function(s){
    var b=document.createElement('button');b.className='svc'+(sel.svc===s.id?' sel':'');b.type='button';
    b.innerHTML='<span class="svc-title">'+(LANG==='ar'?s.ar:s.en)+'</span><p>'+(LANG==='ar'?s.dar:s.den)+'</p><div class="row"><span class="price">'+money(s.price)+'</span><span class="dur">'+s.dur+' '+(LANG==='ar'?'دقيقة':'min')+'</span></div>';
    b.setAttribute('aria-pressed',sel.svc===s.id?'true':'false');b.onclick=function(){sel.svc=s.id;renderServices();renderSummary();markSteps();refocus('services');};
    el.appendChild(b);
  });
}
function renderDoctors(){
  var el=document.getElementById('doctors');el.innerHTML='';
  DOCTORS.forEach(function(d){
    var b=document.createElement('button');b.className='doc'+(sel.doc===d.id?' sel':'');b.type='button';
    b.innerHTML='<div class="avatar" data-bg="'+d.g+'">'+(LANG==='ar'?d.ini:d.en.split(' ')[1][0])+'</div><b>'+(LANG==='ar'?d.ar:d.en)+'</b><span>'+(LANG==='ar'?d.sar:d.sen)+'</span><div class="stars">'+stars(d.stars)+'</div><p>'+(LANG==='ar'?d.dar:d.den)+'</p>';
    b.setAttribute('aria-pressed',sel.doc===d.id?'true':'false');b.onclick=function(){sel.doc=d.id;sel.slot=null;renderDoctors();renderSlots();renderSummary();markSteps();refocus('doctors');};
    el.appendChild(b);
  });
}
function renderDays(){
  var el=document.getElementById('days');el.innerHTML='';
  for(var i=0;i<5;i++){(function(i){var b=document.createElement('button');b.textContent=dayLabel(i);if(sel.day===i)b.className='on';b.setAttribute('aria-pressed',sel.day===i?'true':'false');b.onclick=function(){sel.day=i;sel.slot=null;renderDays();renderSlots();renderSummary();markSteps();refocus('days');};el.appendChild(b);})(i);}
}
function renderSlots(){
  var el=document.getElementById('slots');el.innerHTML='';
  var booked=bookedSlots(sel.day,sel.doc);
  TIMES.forEach(function(t){
    var b=document.createElement('button');b.textContent=t;b.type='button';
    if(booked[t]){b.className='slot booked';b.disabled=true;}
    else{b.className='slot'+(sel.slot===t?' sel':'');b.setAttribute('aria-pressed',sel.slot===t?'true':'false');b.onclick=function(){sel.slot=t;renderSlots();renderSummary();markSteps();refocus('slots');};}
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
   '<div class="line"><span>'+(LANG==='ar'?'الخدمة':'Service')+'</span><b>'+(s?(LANG==='ar'?s.ar:s.en):none)+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'الدكتور':'Doctor')+'</span><b>'+(d?(LANG==='ar'?d.ar:d.en):none)+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'الموعد':'Appointment')+'</span><b>'+dayLabel(sel.day)+(sel.slot?' — '+sel.slot:'')+'</b></div>'+
   '<div class="line"><span>'+(LANG==='ar'?'السعر':'Price')+'</span><b>'+(s?money(s.price):'—')+'</b></div>';
}
function confirmBooking(e){
  e.preventDefault();
  if(!sel.svc||!sel.doc||!sel.slot){alert(LANG==='ar'?'اختار الخدمة والدكتور والموعد الأول':'Please choose service, doctor and time first');return;}
  var n=document.getElementById('p-name').value,ph=document.getElementById('p-phone').value;
  var s=SERVICES.find(function(x){return x.id===sel.svc});var d=DOCTORS.find(function(x){return x.id===sel.doc});
  var when=dayLabel(sel.day)+' '+sel.slot;
  var c=document.getElementById('confirm');
  var waMsg=(LANG==='ar')?('أهلًا '+n+'، تم تأكيد حجزك في عيادة النور.\nالخدمة: '+s.ar+'\nالدكتور: '+d.ar+'\nالموعد: '+when+'\nهنبعتلك تذكير قبل الموعد بيوم وبساعتين. نورتنا!'):('Hello '+n+', your booking at Al Noor Clinic is confirmed.\nService: '+s.en+'\nDoctor: '+d.en+'\nWhen: '+when+'\nWe will remind you a day and two hours before. See you soon!');
  c.innerHTML='<h3 class="u-13076d">'+(LANG==='ar'?'تم الحجز بنجاح':'Booking confirmed')+'</h3><p class="u-d38315">'+(LANG==='ar'?'دي رسالة التأكيد اللي هتوصل للمريض على واتساب:':'This is the confirmation the patient receives on WhatsApp:')+'</p><div class="wa-preview"><div class="bubble">'+esc(waMsg).replace(/\n/g,'<br>')+'<small>'+sel.slot+' ✓✓</small></div></div><div class="u-69ac03"><button class="btn" data-action="sendWA">'+(LANG==='ar'?'ابعت التأكيد واتساب':'Send confirmation on WhatsApp')+'</button></div>';
  c.classList.add('show');c.scrollIntoView({behavior:'smooth'});
  window._waMsg=waMsg;window._phone=ph;
}
function sendWA(){window.open('https://wa.me/201009888012?text='+encodeURIComponent(window._waMsg||''),'_blank','noopener,noreferrer');}
function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph'];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'عيادة النور — نموذج JAPVIS':'Al Noor Clinic — JAPVIS Demo');
  renderServices();renderDoctors();renderDays();renderSlots();renderSummary();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
renderServices();renderDoctors();renderDays();renderSlots();renderSummary();
