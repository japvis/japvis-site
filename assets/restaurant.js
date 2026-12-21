function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var DISHES=[
 {id:1,img:'assets/img/d-hummus.webp',cat:'starters',ar:'حمص بالطحينة والصنوبر',en:'Hummus with pine nuts',dar:'حمص كريمي بزيت زيتون بكر وصنوبر محمص وخبز ساخن.',den:'Silky hummus, virgin olive oil, toasted pine nuts, warm bread.',price:95,tag:'pop',g:'linear-gradient(135deg,#e8c97a,#b9842e)'},
 {id:2,img:'assets/img/d-salad.webp',cat:'starters',ar:'سلطة الذوق الخاصة',en:'Al Thawq signature salad',dar:'خضار موسمية وجبن ماعز وعسل وجوز محمص.',den:'Seasonal greens, goat cheese, honey and toasted walnuts.',price:120,tag:'chef',g:'linear-gradient(135deg,#7fae4c,#3d6b24)'},
 {id:3,img:'assets/img/d-soup.webp',cat:'starters',ar:'شوربة عدس بالليمون',en:'Lentil soup with lemon',dar:'عدس أصفر بكمون وليمون وخبز محمص بالثوم.',den:'Golden lentils, cumin, lemon and garlic croutons.',price:75,tag:null,g:'linear-gradient(135deg,#e67e22,#a34d12)'},
 {id:4,img:'assets/img/d-grilled-chicken.webp',cat:'mains',ar:'دجاج مشوي بالأرز والخضار',en:'Grilled chicken with rice & vegetables',dar:'صدر دجاج مشوي على الفحم مع أرز متبل وخضار مشوية.',den:'Charcoal-grilled chicken breast with spiced rice and grilled vegetables.',price:340,tag:'chef',g:'linear-gradient(135deg,#4f8cff,#274b8f)'},
 {id:5,img:'assets/img/d-oriental-rice.webp',cat:'mains',ar:'دجاج محشي بالأرز والمكسرات',en:'Stuffed chicken, rice & nuts',dar:'نصف دجاجة محشية أرز بالخلطة والمكسرات، صوص دبس رمان.',den:'Half chicken stuffed with spiced rice and nuts, pomegranate sauce.',price:280,tag:'pop',g:'linear-gradient(135deg,#c0392b,#6e1f16)'},
 {id:6,img:'assets/img/d-pasta.webp',cat:'mains',ar:'باستا الكريمة والفطر',en:'Creamy mushroom pasta',dar:'فيتوتشيني بصوص كريمة وفطر بري وبارميزان.',den:'Fettuccine, cream sauce, wild mushrooms, parmesan.',price:230,tag:null,g:'linear-gradient(135deg,#f3ead9,#b8a888)'},
 {id:7,img:'assets/img/d-skewers.webp',cat:'grill',ar:'مشويات مشكلة للعائلة',en:'Family mixed grill',dar:'كباب وكفتة وريش ودجاج مشوي، خبز وطحينة وسلطة. تكفي ٤ أفراد.',den:'Kebab, kofta, ribs and grilled chicken with bread, tahini and salad. Serves 4.',price:720,tag:'pop',g:'linear-gradient(135deg,#8e5b2f,#4a2d12)'},
 {id:8,img:'assets/img/d-platter.webp',cat:'grill',ar:'ستيك ريب آي ٣٠٠ جرام',en:'Ribeye steak 300g',dar:'ريب آي معتق على الفحم، زبدة أعشاب وبطاطس مهروسة.',den:'Dry-aged ribeye over charcoal, herb butter, mashed potatoes.',price:560,tag:'chef',g:'linear-gradient(135deg,#6e1f16,#2b0d08)'},
 {id:9,img:'assets/img/d-kunafa.webp',cat:'desserts',ar:'كنافة نابلسية',en:'Nablus kunafa',dar:'كنافة ناعمة بجبن عكاوي وقطر خفيف وفستق حلبي.',den:'Fine kunafa, Akkawi cheese, light syrup, Aleppo pistachio.',price:110,tag:'pop',g:'linear-gradient(135deg,#f1c40f,#b8860b)'},
 {id:10,img:'assets/img/d-juice.webp',cat:'desserts',ar:'عصير برتقال بالنعناع',en:'Orange mint juice',dar:'عصير برتقال طبيعي يُعصر عند الطلب مع نعناع طازج.',den:'Fresh-squeezed orange juice with fresh mint.',price:130,tag:'new',g:'linear-gradient(135deg,#9b59b6,#4a235a)'}
];
var COMBOS=[
 {id:'c1',ar:'كومبو العيلة',en:'Family combo',dar:'مشويات مشكلة + حمص + سلطة الذوق + كنافة — وليمة كاملة للعيلة.',den:'Mixed grill + hummus + signature salad + kunafa — a full family feast.',price:990,g:'linear-gradient(135deg,#8e5b2f,#4a2d12)'},
 {id:'c2',ar:'كومبو المشويات',en:'Grill combo',dar:'دجاج مشوي + شوربة عدس + كنافة — غداء متكامل.',den:'Grilled chicken + lentil soup + kunafa — a complete lunch.',price:540,g:'linear-gradient(135deg,#4f8cff,#274b8f)'},
 {id:'c3',ar:'كومبو الثنائي',en:'Duo combo',dar:'دجاج محشي + باستا كريمة + كنافة — عشاء لشخصين على ذوقكم.',den:'Stuffed chicken + creamy pasta + kunafa — dinner for two, your way.',price:610,g:'linear-gradient(135deg,#c0392b,#6e1f16)'}
];
var EXTRAS=[
 {id:'cheese',ar:'جبنة إضافية',en:'Extra cheese'},
 {id:'sauce',ar:'صوص خاص',en:'Special sauce'},
 {id:'fries',ar:'بطاطس',en:'Fries'}
];
var TAGS={pop:{ar:'الأكثر طلبًا',en:'Most ordered'},chef:{ar:'اختيار الشيف',en:"Chef's pick"},new:{ar:'جديد',en:'New'}};

var cartLines=[];
var trackStep=0;
var cust={id:null,size:'reg',qty:1};
var appSizes={};
var appCat='all';
var appQuery='';
var webQuery='';
window._cat='all';

function t(ar,en){return LANG==='ar'?ar:en;}
function num(n){var s=String(n);if(LANG!=='ar')return s;return s.replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
function priceTxt(){return LANG==='ar'?'•• ج.م':'•• EGP';}
function countTxt(n){
  if(LANG==='en')return n+(n===1?' item':' items');
  if(n===1)return 'صنف واحد';
  if(n===2)return 'صنفان';
  if(n>=3&&n<=10)return num(n)+' أصناف';
  return num(n)+' صنفًا';
}
function dishById(id){return DISHES.find(function(x){return x.id==id;});}
function comboById(id){return COMBOS.find(function(x){return x.id===id;});}
function sizeTxt(size){return size==='large'?t('كبير','Large'):t('عادي','Regular');}
function extraTxt(id){var e=EXTRAS.find(function(x){return x.id===id;});return e?(LANG==='ar'?e.ar:e.en):id;}
function lineTitle(line){
  if(line.kind==='combo'){var c=comboById(line.ref);return c?(LANG==='ar'?c.ar:c.en):'';}
  var d=dishById(line.ref);return d?(LANG==='ar'?d.ar:d.en):'';
}
function lineOpts(line){
  var parts=[];
  if(line.kind==='dish')parts.push(sizeTxt(line.size));
  (line.extras||[]).forEach(function(id){parts.push(extraTxt(id));});
  if(line.note)parts.push(t('ملاحظة: ','Note: ')+line.note);
  return parts.join(' · ');
}
function cartCount(){return cartLines.reduce(function(s,l){return s+l.qty;},0);}
function addLine(line){
  var key=[line.kind,line.ref,line.size||'',(line.extras||[]).slice().sort().join(','),line.note||''].join('|');
  var found=cartLines.find(function(l){return l.key===key;});
  if(found)found.qty+=line.qty;
  else{line.key=key;cartLines.push(line);}
  renderCart();
}

/* ---------- Web menu ---------- */
function renderDishes(){
  var el=document.getElementById('dishes');if(!el)return;el.innerHTML='';
  var shown=0;
  DISHES.forEach(function(d){
    if(window._cat&&window._cat!=='all'&&d.cat!==window._cat)return;
    if(webQuery){
      var hay=((LANG==='ar'?d.ar:d.en)+' '+(LANG==='ar'?d.dar:d.den)).toLowerCase();
      if(hay.indexOf(webQuery.toLowerCase())<0)return;
    }
    shown++;
    var div=document.createElement('div');div.className='dish';
    var tag=d.tag?'<span class="tag">'+esc(TAGS[d.tag][LANG])+'</span>':'';
    div.innerHTML='<img class="dimg" src="'+d.img+'" alt="'+esc(LANG==='ar'?d.ar:d.en)+'" loading="lazy" width="496" height="496">'+tag+'<h3>'+esc(LANG==='ar'?d.ar:d.en)+'</h3><p>'+esc(LANG==='ar'?d.dar:d.den)+'</p><div class="row"><button class="addbtn" data-action="openCustomize" data-arg0="'+d.id+'">'+t('خصّص واطلب','Customize & add')+'</button><span class="price">'+priceTxt()+'</span></div>';
    el.appendChild(div);
  });
  var nr=document.getElementById('noresults');if(nr)nr.hidden=shown>0;
}
function filterCat(btn,cat){
  document.querySelectorAll('.cats button').forEach(function(b){b.classList.remove('on');});
  btn.classList.add('on');window._cat=cat;renderDishes();
}

/* ---------- Customize panel ---------- */
function openCustomize(id){
  var d=dishById(id);if(!d)return;
  cust={id:d.id,size:'reg',qty:1};
  document.getElementById('cust-title').textContent=LANG==='ar'?d.ar:d.en;
  document.getElementById('cust-desc').textContent=LANG==='ar'?d.dar:d.den;
  document.getElementById('cust-price').textContent=priceTxt();
  var art=document.getElementById('cust-art');art.dataset.bg=d.g;art.style.background=d.g;
  document.querySelectorAll('#cust-sizes .chip').forEach(function(b){
    var on=b.dataset.arg0==='reg';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  EXTRAS.forEach(function(e){var cb=document.getElementById('cust-ex-'+e.id);if(cb)cb.checked=false;});
  document.getElementById('cust-note').value='';
  document.getElementById('cust-qty').textContent=num(1);
  var m=document.getElementById('modal');m.classList.add('show');
  var closeBtn=m.querySelector('.cust-close');if(closeBtn)closeBtn.focus();
}
function closeCustomize(){document.getElementById('modal').classList.remove('show');}
function custSize(btn,size){
  cust.size=size;
  document.querySelectorAll('#cust-sizes .chip').forEach(function(b){
    var on=b===btn;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
}
function custQty(delta){
  cust.qty=Math.max(1,Math.min(20,cust.qty+delta));
  document.getElementById('cust-qty').textContent=num(cust.qty);
}
function confirmCustomize(){
  if(!cust.id)return;
  var extras=EXTRAS.filter(function(e){var cb=document.getElementById('cust-ex-'+e.id);return cb&&cb.checked;}).map(function(e){return e.id;});
  var note=document.getElementById('cust-note').value.trim();
  addLine({kind:'dish',ref:cust.id,size:cust.size,extras:extras,note:note,qty:cust.qty});
  closeCustomize();
  var bar=document.getElementById('cartbar');
  bar.classList.remove('pulse');void bar.offsetWidth;bar.classList.add('pulse');
}

/* ---------- Combos ---------- */
function renderCombos(){
  var el=document.getElementById('combos');if(!el)return;el.innerHTML='';
  COMBOS.forEach(function(c){
    var div=document.createElement('div');div.className='combo';
    div.innerHTML='<div class="combo-art" data-bg="'+c.g+'" aria-hidden="true"></div><span class="combo-badge">'+t('وفّر مع الكومبو','Save with a combo')+'</span><h3>'+esc(LANG==='ar'?c.ar:c.en)+'</h3><p>'+esc(LANG==='ar'?c.dar:c.den)+'</p><div class="row"><button class="addbtn" data-action="addCombo" data-arg0="'+c.id+'">'+t('ضيف الكومبو','Add combo')+'</button><span class="price">'+priceTxt()+'</span></div>';
    el.appendChild(div);
  });
}
function addCombo(id){addLine({kind:'combo',ref:id,size:null,extras:[],note:'',qty:1});}

/* ---------- Cart ---------- */
function renderCart(){
  var bar=document.getElementById('cartbar'),items=document.getElementById('cartitems'),tot=document.getElementById('carttotal');
  var count=cartCount();
  if(bar){
    if(!cartLines.length){bar.classList.remove('show');}
    else{
      bar.classList.add('show');
      items.innerHTML=cartLines.map(function(l,i){
        var opts=lineOpts(l);
        return '<div class="cartline"><span class="cl-main"><b>'+esc(lineTitle(l))+'</b>'+(opts?' <span class="cl-opts">'+esc(opts)+'</span>':'')+'</span><span class="cl-ctl"><button data-action="lineQty" data-arg0="'+i+'" data-arg1="-1" aria-label="'+esc(t('تقليل كمية ','Decrease ')+lineTitle(l))+'">−</button><b>'+num(l.qty)+'</b><button data-action="lineQty" data-arg0="'+i+'" data-arg1="1" aria-label="'+esc(t('زيادة كمية ','Increase ')+lineTitle(l))+'">+</button><button class="cl-del" data-action="removeLine" data-arg0="'+i+'" aria-label="'+esc(t('حذف ','Remove ')+lineTitle(l))+'">×</button></span></div>';
      }).join('');
      tot.textContent=t('الإجمالي: ','Total: ')+priceTxt()+' — '+countTxt(count);
    }
  }
  var badge=document.getElementById('app-cartcount');if(badge)badge.textContent=num(count);
  var pc=document.getElementById('app-profile-count');if(pc)pc.textContent=countTxt(count);
  var sum=document.getElementById('app-track-summary');
  if(sum){
    if(!cartLines.length)sum.innerHTML='<p>'+t('لسه مفيش طلب — ضيف أطباق من القائمة.','No order yet — add dishes from the menu.')+'</p>';
    else sum.innerHTML=cartLines.map(function(l){
      var opts=lineOpts(l);
      return '<div class="app-sumline"><span><b>'+esc(lineTitle(l))+'</b>'+(opts?' <span class="cl-opts">'+esc(opts)+'</span>':'')+'</span><span>× '+num(l.qty)+'</span></div>';
    }).join('')+'<p class="app-sumtotal">'+t('الإجمالي: ','Total: ')+priceTxt()+' — '+countTxt(count)+'</p>';
  }
}
function lineQty(idx,delta){
  var l=cartLines[idx];if(!l)return;
  l.qty=Math.min(20,l.qty+delta);
  if(l.qty<=0)cartLines.splice(idx,1);
  renderCart();
}
function removeLine(idx){cartLines.splice(idx,1);renderCart();}
function sendOrder(){
  if(!cartLines.length)return;
  var lines=cartLines.map(function(l){
    var opts=lineOpts(l);
    return '- '+lineTitle(l)+(opts?' ('+opts+')':'')+' × '+l.qty+' = '+priceTxt();
  });
  var cname=((document.getElementById('coName')||{}).value||'').trim();var cphone=((document.getElementById('coPhone')||{}).value||'').trim();var caddr=((document.getElementById('coAddr')||{}).value||'').trim();
  var who=(cname?((LANG==='ar'?'الاسم: ':'Name: ')+cname+'\n'):'')+(cphone?((LANG==='ar'?'الهاتف: ':'Phone: ')+cphone+'\n'):'')+(caddr?((LANG==='ar'?'العنوان: ':'Address: ')+caddr+'\n'):'');
  var txt=(LANG==='ar')?('أهلًا مطعم الذوق، عايز أطلب:\n'+lines.join('\n')+'\nالإجمالي: •• ج.م ('+countTxt(cartCount())+')\n'+who+'(نموذج تجريبي من موقع JAPVIS)'):('Hello Al Thawq, I would like to order:\n'+lines.join('\n')+'\nTotal: •• EGP ('+countTxt(cartCount())+')\n'+who+'(Demo from the JAPVIS website)');
  if(!guardSend())return;window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');
  trackStep=0;renderTracking();showTrack();
}

/* ---------- Tracking ---------- */
function renderTracking(){
  document.querySelectorAll('[data-track-step]').forEach(function(s){
    var i=Number(s.getAttribute('data-track-step'));
    s.classList.toggle('done',i<trackStep);
    s.classList.toggle('on',i===trackStep);
    if(i===trackStep)s.setAttribute('aria-current','step');else s.removeAttribute('aria-current');
  });
}
function showTrack(){
  var sec=document.getElementById('tracking');
  if(sec){sec.hidden=false;sec.scrollIntoView({behavior:'smooth',block:'start'});}
}
function advanceTrack(){
  if(trackStep<2)trackStep++;
  renderTracking();
}

/* ---------- App view ---------- */
function renderApp(){
  var deals=document.getElementById('app-deals');
  if(deals){
    deals.innerHTML=COMBOS.map(function(c){
      return '<div class="app-deal"><div class="app-deal-art" data-bg="'+c.g+'" aria-hidden="true"></div><b>'+esc(LANG==='ar'?c.ar:c.en)+'</b><span class="app-price">'+priceTxt()+'</span><button class="app-add" data-action="addCombo" data-arg0="'+c.id+'">'+t('ضيف','Add')+'</button></div>';
    }).join('');
  }
  var list=document.getElementById('app-dishes');
  if(list){
    var html='';
    DISHES.forEach(function(d){
      if(appCat!=='all'&&d.cat!==appCat)return;
      if(appQuery){
        var hay=((LANG==='ar'?d.ar:d.en)+' '+(LANG==='ar'?d.dar:d.den)).toLowerCase();
        if(hay.indexOf(appQuery.toLowerCase())<0)return;
      }
      var size=appSizes[d.id]||'reg';
      var tag=d.tag?'<span class="app-tag">'+esc(TAGS[d.tag][LANG])+'</span>':'';
      html+='<div class="app-dish"><div class="app-dish-art" data-bg="'+d.g+'" aria-hidden="true"></div><div class="app-dish-body">'+tag+'<b>'+esc(LANG==='ar'?d.ar:d.en)+'</b><p>'+esc(LANG==='ar'?d.dar:d.den)+'</p><div class="app-sizes"><button class="chip sm'+(size==='reg'?' on':'')+'" data-action="appSize" data-arg0="'+d.id+'" data-arg1="reg" aria-pressed="'+(size==='reg')+'">'+t('عادي','Regular')+'</button><button class="chip sm'+(size==='large'?' on':'')+'" data-action="appSize" data-arg0="'+d.id+'" data-arg1="large" aria-pressed="'+(size==='large')+'">'+t('كبير','Large')+'</button></div></div><div class="app-dish-side"><span class="app-price">'+priceTxt()+'</span><button class="app-add" data-action="appAdd" data-arg0="'+d.id+'" aria-label="'+esc(t('ضيف ','Add ')+ (LANG==='ar'?d.ar:d.en))+'">+</button></div></div>';
    });
    list.innerHTML=html||'<div class="app-card"><p>'+t('مفيش أطباق مطابقة — جرّب كلمة تانية.','No matching dishes — try another word.')+'</p></div>';
  }
}
function appFilter(btn,cat){
  document.querySelectorAll('.app-chips .chip').forEach(function(b){b.classList.remove('on');b.setAttribute('aria-pressed','false');});
  btn.classList.add('on');btn.setAttribute('aria-pressed','true');
  appCat=cat;renderApp();
}
function appSize(id,size){appSizes[id]=size;renderApp();}
function appAdd(id){addLine({kind:'dish',ref:id,size:appSizes[id]||'reg',extras:[],note:'',qty:1});}
function reorder(){addLine({kind:'dish',ref:5,size:'reg',extras:[],note:'',qty:1});}

/* ---------- Reservation ---------- */
function reserve(e){
  e.preventDefault();
  var n=document.getElementById('r-name').value,d=document.getElementById('r-date').value,tm=document.getElementById('r-time').value,g=document.getElementById('r-guests').value,s=document.getElementById('r-seat').value;
  var c=document.getElementById('confirm');
  c.innerHTML=(LANG==='ar')?('<b>طلب الحجز جاهز يا '+esc(n)+'</b><br>'+d+' الساعة '+tm+' — '+g+' ضيوف ('+esc(s)+')<br>هنفتح واتساب دلوقتي لتأكيد الحجز.'):('<b>Reservation ready, '+esc(n)+'</b><br>'+d+' at '+tm+' — '+g+' guests ('+esc(s)+')<br>Opening WhatsApp to confirm.');
  c.classList.add('show');
  var txt=(LANG==='ar')?('أهلًا مطعم الذوق، أنا '+n+'. عايز أحجز طاولة يوم '+d+' الساعة '+tm+' لعدد '+g+' ضيوف ('+s+').'):('Hello Al Thawq, I am '+n+'. I would like to reserve a table on '+d+' at '+tm+' for '+g+' guests ('+s+').');
  setTimeout(function(){window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');},700);
}

/* ---------- Language ---------- */
function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph'];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'مطعم الذوق — نموذج JAPVIS':'Al Thawq Restaurant — JAPVIS Demo');
  document.getElementById('cust-qty').textContent=num(cust.qty);
  if(cust.id){var d=dishById(cust.id);document.getElementById('cust-title').textContent=l==='ar'?d.ar:d.en;document.getElementById('cust-desc').textContent=l==='ar'?d.dar:d.den;document.getElementById('cust-price').textContent=priceTxt();}
  renderDishes();renderCombos();renderCart();renderTracking();renderApp();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}

/* ---------- Init ---------- */
var webSearch=document.getElementById('menu-search');
if(webSearch)webSearch.addEventListener('input',function(){webQuery=webSearch.value.trim();renderDishes();});
var appSearch=document.getElementById('app-search');
if(appSearch)appSearch.addEventListener('input',function(){appQuery=appSearch.value.trim();renderApp();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeCustomize();});
renderDishes();renderCombos();renderCart();renderTracking();renderApp();

function toast(msg){var old=document.querySelector('.toast');if(old)old.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.setAttribute('aria-live','polite');var s=document.createElement('span');s.textContent=msg;d.appendChild(s);document.body.appendChild(d);setTimeout(function(){d.remove();},2600);}
var __sending=false;function guardSend(){if(__sending)return false;__sending=true;setTimeout(function(){__sending=false;},1600);return true;}

function saveRest(){try{var next=JSON.stringify({cartLines:cartLines});if(localStorage.getItem('japvis-restaurant-state')!==next)localStorage.setItem('japvis-restaurant-state',next);}catch(e){}}
function loadRest(){try{var raw=localStorage.getItem('japvis-restaurant-state');if(!raw)return;var st=JSON.parse(raw);if(Array.isArray(st.cartLines))cartLines=st.cartLines;}catch(e){}}
var __rc2=renderCart;renderCart=function(){__rc2();saveRest();};
function syncRestUI(){renderCart();renderApp();}
function reloadRestState(){loadRest();syncRestUI();}
window.__japvisSyncState=reloadRestState;
window.addEventListener('storage',function(e){if(e.key==='japvis-restaurant-state')reloadRestState();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)reloadRestState();});
window.addEventListener('focus',reloadRestState);
window.addEventListener('pageshow',reloadRestState);
reloadRestState();
