function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var DISHES=[
 {id:1,cat:'starters',ar:'حمص بالطحينة والصنوبر',en:'Hummus with pine nuts',dar:'حمص كريمي بزيت زيتون بكر وصنوبر محمص وخبز ساخن.',den:'Silky hummus, virgin olive oil, toasted pine nuts, warm bread.',price:95,stars:5,g:'linear-gradient(135deg,#e8c97a,#b9842e)'},
 {id:2,cat:'starters',ar:'سلطة الذوق الخاصة',en:'Al Thawq signature salad',dar:'خضار موسمية وجبن ماعز وعسل وجوز محمص.',den:'Seasonal greens, goat cheese, honey and toasted walnuts.',price:120,stars:5,g:'linear-gradient(135deg,#7fae4c,#3d6b24)'},
 {id:3,cat:'starters',ar:'شوربة عدس بالليمون',en:'Lentil soup with lemon',dar:'عدس أصفر بكمون وليمون وخبز محمص بالثوم.',den:'Golden lentils, cumin, lemon and garlic croutons.',price:75,stars:4,g:'linear-gradient(135deg,#e67e22,#a34d12)'},
 {id:4,cat:'mains',ar:'فيليه سمك بالزبدة والليمون',en:'Butter-lemon fish fillet',dar:'فيليه قاروص بزبدة بنية وليمون وأعشاب، مع أرز بالزعفران.',den:'Sea bass fillet, brown butter, lemon herbs, saffron rice.',price:340,stars:5,g:'linear-gradient(135deg,#4f8cff,#274b8f)'},
 {id:5,cat:'mains',ar:'دجاج محشي بالأرز والمكسرات',en:'Stuffed chicken, rice & nuts',dar:'نصف دجاجة محشية أرز بالخلطة والمكسرات، صوص دبس رمان.',den:'Half chicken stuffed with spiced rice and nuts, pomegranate sauce.',price:280,stars:5,g:'linear-gradient(135deg,#c0392b,#6e1f16)'},
 {id:6,cat:'mains',ar:'باستا الكريمة والفطر',en:'Creamy mushroom pasta',dar:'فيتوتشيني بصوص كريمة وفطر بري وبارميزان.',den:'Fettuccine, cream sauce, wild mushrooms, parmesan.',price:230,stars:4,g:'linear-gradient(135deg,#f3ead9,#b8a888)'},
 {id:7,cat:'grill',ar:'مشويات مشكلة للعائلة',en:'Family mixed grill',dar:'كباب وكفتة وريش ودجاج مشوي، خبز وطحينة وسلطة. تكفي ٤ أفراد.',den:'Kebab, kofta, ribs and grilled chicken with bread, tahini and salad. Serves 4.',price:720,stars:5,g:'linear-gradient(135deg,#8e5b2f,#4a2d12)'},
 {id:8,cat:'grill',ar:'ستيك ريب آي ٣٠٠ جرام',en:'Ribeye steak 300g',dar:'ريب آي معتق على الفحم، زبدة أعشاب وبطاطس مهروسة.',den:'Dry-aged ribeye over charcoal, herb butter, mashed potatoes.',price:560,stars:5,g:'linear-gradient(135deg,#6e1f16,#2b0d08)'},
 {id:9,cat:'desserts',ar:'كنافة نابلسية',en:'Nablus kunafa',dar:'كنافة ناعمة بجبن عكاوي وقطر خفيف وفستق حلبي.',den:'Fine kunafa, Akkawi cheese, light syrup, Aleppo pistachio.',price:110,stars:5,g:'linear-gradient(135deg,#f1c40f,#b8860b)'},
 {id:10,cat:'desserts',ar:'تشيز كيك التوت',en:'Berry cheesecake',dar:'تشيز كيك مخبوز بصوص توت بري طازج.',den:'Baked cheesecake with fresh berry coulis.',price:130,stars:4,g:'linear-gradient(135deg,#9b59b6,#4a235a)'}
];
var cart={};
function stars(n){var s='';for(var i=0;i<5;i++)s+=(i<n?'★':'☆');return s;}
function renderDishes(){
  var el=document.getElementById('dishes');el.innerHTML='';
  DISHES.forEach(function(d){
    if(window._cat&&window._cat!=='all'&&d.cat!==window._cat)return;
    var div=document.createElement('div');div.className='dish';
    div.innerHTML='<div class="art" data-bg="'+d.g+'"></div><div class="stars">'+stars(d.stars)+'</div><h3>'+(LANG==='ar'?d.ar:d.en)+'</h3><p>'+(LANG==='ar'?d.dar:d.den)+'</p><div class="row"><span class="price">'+d.price+' '+(LANG==='ar'?'ج.م':'EGP')+'</span><button class="addbtn" data-action="addDish" data-arg0="'+d.id+'">'+(LANG==='ar'?'ضيف للطلب':'Add to order')+'</button></div>';
    el.appendChild(div);
  });
}
function filterCat(btn,cat){
  document.querySelectorAll('.cats button').forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');window._cat=cat;renderDishes();
}
function addDish(id){cart[id]=(cart[id]||0)+1;renderCart();}
function renderCart(){
  var bar=document.getElementById('cartbar'),items=document.getElementById('cartitems'),tot=document.getElementById('carttotal');
  var ids=Object.keys(cart);var total=0,lines=[];
  ids.forEach(function(id){var d=DISHES.find(function(x){return x.id==id});total+=d.price*cart[id];lines.push('<b>'+(LANG==='ar'?d.ar:d.en)+'</b> × '+cart[id]);});
  if(!ids.length){bar.classList.remove('show');return;}
  bar.classList.add('show');
  items.innerHTML=lines.join(' · ');
  tot.textContent=(LANG==='ar'?'الإجمالي: ':'Total: ')+total+' '+(LANG==='ar'?'ج.م':'EGP');
}
function sendOrder(){
  var lines=[],total=0;
  Object.keys(cart).forEach(function(id){var d=DISHES.find(function(x){return x.id==id});total+=d.price*cart[id];lines.push('- '+(LANG==='ar'?d.ar:d.en)+' × '+cart[id]+' = '+(d.price*cart[id]));});
  var txt=(LANG==='ar')?('أهلًا مطعم الذوق، عايز أطلب:\n'+lines.join('\n')+'\nالإجمالي: '+total+' ج.م'):('Hello Al Thawq, I would like to order:\n'+lines.join('\n')+'\nTotal: '+total+' EGP');
  window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');
}
function reserve(e){
  e.preventDefault();
  var n=document.getElementById('r-name').value,d=document.getElementById('r-date').value,t=document.getElementById('r-time').value,g=document.getElementById('r-guests').value,s=document.getElementById('r-seat').value;
  var c=document.getElementById('confirm');
  c.innerHTML=(LANG==='ar')?('<b>طلب الحجز جاهز يا '+esc(n)+'</b><br>'+d+' الساعة '+t+' — '+g+' ضيوف ('+s+')<br>هنفتح واتساب دلوقتي لتأكيد الحجز.'):('<b>Reservation ready, '+esc(n)+'</b><br>'+d+' at '+t+' — '+g+' guests ('+s+')<br>Opening WhatsApp to confirm.');
  c.classList.add('show');
  var txt=(LANG==='ar')?('أهلًا مطعم الذوق، أنا '+n+'. عايز أحجز طاولة يوم '+d+' الساعة '+t+' لعدد '+g+' ضيوف ('+s+').'):('Hello Al Thawq, I am '+n+'. I would like to reserve a table on '+d+' at '+t+' for '+g+' guests ('+s+').');
  setTimeout(function(){window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');},700);
}
function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph'];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'مطعم الذوق — نموذج JAPVIS':'Al Thawq Restaurant — JAPVIS Demo');
  renderDishes();renderCart();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
renderDishes();
