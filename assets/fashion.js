function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var CATNAME={women:{ar:'نسائي',en:'Women'},men:{ar:'رجالي',en:'Men'},acc:{ar:'إكسسوارات',en:'Accessories'}};
var PRODUCTS=[
 {id:1,cat:'women',ar:'فستان ساتان أخضر زمردي',en:'Emerald satin dress',dar:'ساتان انسيابي بقصّة انسيابية وحزام خصر قابل للتعديل.',den:'Flowing satin, wrap silhouette, adjustable waist tie.',price:1450,old:1890,sizes:['S','M','L','XL'],g:'linear-gradient(160deg,#14532d,#22c55e)'},
 {id:2,cat:'women',ar:'بلوزة حرير عاجية',en:'Ivory silk blouse',dar:'حرير طبيعي بياقة كلاسيكية وأزرار لؤلؤية.',den:'Natural silk, classic collar, pearl buttons.',price:890,old:0,sizes:['S','M','L'],g:'linear-gradient(160deg,#f5eedd,#d9c9a3)'},
 {id:3,cat:'women',ar:'تنورة بليسيه وردية',en:'Rose pleated skirt',dar:'بليسيه خفيف بطول ميدي وحزام مطاطي مريح.',den:'Light pleats, midi length, comfortable elastic waist.',price:760,old:980,sizes:['S','M','L','XL'],g:'linear-gradient(160deg,#f9a8d4,#be185d)'},
 {id:4,cat:'men',ar:'قميص كتان بيج',en:'Beige linen shirt',dar:'كتان صيفي بقصّة عصرية وياقة صغيرة.',den:'Summer linen, modern cut, small collar.',price:720,old:0,sizes:['M','L','XL','XXL'],g:'linear-gradient(160deg,#e7dcc3,#a68a5b)'},
 {id:5,cat:'men',ar:'جاكيت جينز أسود',en:'Black denim jacket',dar:'جينز متين بأزرار معدنية وجيوب عملية.',den:'Durable denim, metal buttons, practical pockets.',price:1180,old:1450,sizes:['M','L','XL'],g:'linear-gradient(160deg,#374151,#111827)'},
 {id:6,cat:'men',ar:'بنطلون تشينو كحلي',en:'Navy chino trousers',dar:'تشينو قطني بقصّة سليم وخصر مريح.',den:'Cotton chinos, slim fit, comfortable waist.',price:640,old:0,sizes:['30','32','34','36'],g:'linear-gradient(160deg,#1e3a8a,#3b82f6)'},
 {id:7,cat:'acc',ar:'شنطة يد جلد طبيعي',en:'Natural leather handbag',dar:'جلد طبيعي بخياطة يدوية وبطانة قماشية.',den:'Genuine leather, hand stitching, fabric lining.',price:1650,old:2100,sizes:['One Size'],g:'linear-gradient(160deg,#92400e,#451a03)'},
 {id:8,cat:'acc',ar:'نظارة شمسية كلاسيك',en:'Classic sunglasses',dar:'إطار خفيف وعدسات مستقطبة بحماية UV400.',den:'Light frame, polarized UV400 lenses.',price:480,old:0,sizes:['One Size'],g:'linear-gradient(160deg,#f59e0b,#92400e)'},
 {id:9,cat:'acc',ar:'ساعة بسيطة بسوار جلد',en:'Minimal leather-strap watch',dar:'مينا بيضاء نظيفة وسوار جلد بني ومقاومة ماء 5ATM.',den:'Clean white dial, brown leather strap, 5ATM water resistance.',price:1320,old:1690,sizes:['One Size'],g:'linear-gradient(160deg,#78350f,#1c1917)'}
];
var cart=[];var modalId=null,modalSize=null;
function money(n){return n.toLocaleString(LANG==='ar'?'ar-EG':'en-US')+' '+(LANG==='ar'?'ج.م':'EGP');}
function renderProducts(){
  var el=document.getElementById('products');el.innerHTML='';
  PRODUCTS.forEach(function(p){
    if(window._cat&&window._cat!=='all'&&p.cat!==window._cat)return;
    var div=document.createElement('div');div.className='prod';
    div.innerHTML='<div class="art" data-bg="'+p.g+'" data-action="openModal" data-arg0="'+p.id+'">'+(p.old?'<span class="sale">'+(LANG==='ar'?'خصم':'SALE')+'</span>':'')+'<div class="shape"><svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.2"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg></div></div><div class="body"><span class="cat">'+CATNAME[p.cat][LANG]+'</span><h3>'+(LANG==='ar'?p.ar:p.en)+'</h3><div class="row"><span><span class="price">'+money(p.price)+'</span>'+(p.old?'<span class="old">'+money(p.old)+'</span>':'')+'</span><button class="addbtn" data-action="openModal" data-arg0="'+p.id+'">'+(LANG==='ar'?'اختار المقاس':'Pick size')+'</button></div></div>';
    el.appendChild(div);
  });
}
function filterCat(btn,cat){document.querySelectorAll('.filters button').forEach(function(b){b.classList.remove('on')});btn.classList.add('on');window._cat=cat;renderProducts();}
function openModal(id){
  var p=PRODUCTS.find(function(x){return x.id===id});modalId=id;modalSize=p.sizes[0];
  document.getElementById('mart').style.background=p.g;
  document.getElementById('mcat').textContent=CATNAME[p.cat][LANG];
  document.getElementById('mname').textContent=(LANG==='ar'?p.ar:p.en);
  document.getElementById('mdesc').textContent=(LANG==='ar'?p.dar:p.den);
  document.getElementById('mprice').textContent=money(p.price);
  document.getElementById('mold').textContent=p.old?money(p.old):'';
  var sz=document.getElementById('msizes');sz.innerHTML='';
  p.sizes.forEach(function(s,i){var b=document.createElement('button');b.textContent=s;if(i===0)b.className='on';b.setAttribute('aria-pressed',i===0?'true':'false');b.onclick=function(){modalSize=s;sz.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.className='on';b.setAttribute('aria-pressed','true');};sz.appendChild(b);});
  document.getElementById('modal').classList.add('show');var fb=document.querySelector('#modal .mbody button');if(fb)fb.focus();
}
function closeModal(){document.getElementById('modal').classList.remove('show');}
function addFromModal(){addToCart(modalId,modalSize);closeModal();openCart();}
function addToCart(id,size){
  var found=cart.find(function(c){return c.id===id&&c.size===size});
  if(found)found.qty++;else cart.push({id:id,size:size,qty:1});
  renderCart();
}
function changeQty(idx,delta){cart[idx].qty+=delta;if(cart[idx].qty<1)cart.splice(idx,1);renderCart();}
function cartTotals(){var sub=0;cart.forEach(function(c){var p=PRODUCTS.find(function(x){return x.id===c.id});sub+=p.price*c.qty;});var ship=sub===0?0:(sub>=1500?0:60);return{sub:sub,ship:ship,total:sub+ship};}
function renderCart(){
  var count=cart.reduce(function(a,c){return a+c.qty},0);
  document.getElementById('cartcount').textContent=count;
  var el=document.getElementById('citems');
  if(!cart.length){el.innerHTML='<p class="u-fa5dda">'+(LANG==='ar'?'السلة فاضية — ضيف منتجات من التشكيلة':'Your cart is empty — add items from the collection')+'</p>';}
  else{el.innerHTML='';cart.forEach(function(c,i){var p=PRODUCTS.find(function(x){return x.id===c.id});var d=document.createElement('div');d.className='citem';d.innerHTML='<div><b>'+(LANG==='ar'?p.ar:p.en)+'</b><br><span class="u-d19d56">'+(LANG==='ar'?'مقاس':'Size')+' '+c.size+' · '+money(p.price)+'</span></div><div class="qty"><button data-action="changeQty" data-arg0="'+i+'" data-arg1="-1" aria-label="تقليل الكمية">−</button><b>'+c.qty+'</b><button data-action="changeQty" data-arg0="'+i+'" data-arg1="1" aria-label="زيادة الكمية">+</button></div>';el.appendChild(d);});}
  var t=cartTotals();
  document.getElementById('subtotal').textContent=money(t.sub);
  document.getElementById('shipping').textContent=t.ship===0?(t.sub>0?(LANG==='ar'?'مجاني':'Free'):money(0)):money(t.ship);
  document.getElementById('grandtotal').textContent=money(t.total);
}
function openCart(){var d=document.getElementById('drawer');d.removeAttribute('inert');d.classList.add('show');var c=d.querySelector('button');if(c)c.focus();}
function closeCart(){var d=document.getElementById('drawer');d.classList.remove('show');d.setAttribute('inert','');}
function goCheckout(){closeCart();document.getElementById('checkout').scrollIntoView({behavior:'smooth'});}
function orderText(name){
  var t=cartTotals();var lines=cart.map(function(c){var p=PRODUCTS.find(function(x){return x.id===c.id});return '- '+(LANG==='ar'?p.ar:p.en)+' ('+(LANG==='ar'?'مقاس':'size')+' '+c.size+') × '+c.qty+' = '+(p.price*c.qty);});
  return (LANG==='ar')?('أهلًا متجر الأناقة، أنا '+name+'. عايز أطلب:\n'+lines.join('\n')+'\nالمجموع الفرعي: '+t.sub+'\nالشحن: '+t.ship+'\nالإجمالي: '+t.total+' ج.م'):('Hello Al Anaqa, I am '+name+'. I would like to order:\n'+lines.join('\n')+'\nSubtotal: '+t.sub+'\nShipping: '+t.ship+'\nTotal: '+t.total+' EGP');
}
function sendWhatsApp(){
  if(!cart.length){alert(LANG==='ar'?'السلة فاضية، ضيف منتج الأول':'Cart is empty, add an item first');return;}
  window.open('https://wa.me/201009888012?text='+encodeURIComponent(orderText('')),'_blank','noopener,noreferrer');
}
function checkout(e){
  e.preventDefault();
  if(!cart.length){alert(LANG==='ar'?'السلة فاضية، اختار منتجات الأول':'Cart is empty, pick items first');return;}
  var n=document.getElementById('c-name').value,ph=document.getElementById('c-phone').value,ci=document.getElementById('c-city').value,pay=document.getElementById('c-pay').value,ad=document.getElementById('c-addr').value;
  var t=cartTotals();var c=document.getElementById('confirm');
  c.innerHTML=(LANG==='ar')?('<b>طلبك جاهز يا '+esc(n)+'</b><br>الإجمالي: '+money(t.total)+' — '+esc(pay)+'<br>هنفتح واتساب دلوقتي لتأكيد الطلب والتوصيل.'):('<b>Order ready, '+esc(n)+'</b><br>Total: '+money(t.total)+' — '+esc(pay)+'<br>Opening WhatsApp to confirm your order.');
  c.classList.add('show');
  var txt=orderText(n)+'\n'+(LANG==='ar'?'الموبايل: ':'Mobile: ')+ph+'\n'+(LANG==='ar'?'المدينة: ':'City: ')+ci+'\n'+(LANG==='ar'?'العنوان: ':'Address: ')+ad+'\n'+(LANG==='ar'?'الدفع: ':'Payment: ')+pay;
  setTimeout(function(){window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');},700);
}
var SIZES=[{s:'S',cMin:86,cMax:91,wMin:71,wMax:76},{s:'M',cMin:92,cMax:97,wMin:77,wMax:82},{s:'L',cMin:98,cMax:104,wMin:83,wMax:89},{s:'XL',cMin:105,cMax:112,wMin:90,wMax:97},{s:'XXL',cMin:113,cMax:120,wMin:98,wMax:106}];
var suggestedSize=null;
function openSizeGuide(){document.getElementById('sgmodal').classList.add('show');var i=document.getElementById('sg-chest');if(i)i.focus();}
function closeSizeGuide(){document.getElementById('sgmodal').classList.remove('show');}
function calcSize(){
  var chest=parseFloat(document.getElementById('sg-chest').value);
  var waist=parseFloat(document.getElementById('sg-waist').value);
  var res=document.getElementById('sgresult');
  document.querySelectorAll('.sgtable tr.hl').forEach(function(r){r.classList.remove('hl')});
  if(!chest&&!waist){res.textContent=(LANG==='ar'?'دخّل مقاس الصدر أو الوسط على الأقل':'Enter at least your chest or waist');res.classList.add('show');return;}
  var pick=null;
  for(var i=0;i<SIZES.length;i++){
    var z=SIZES[i];
    var cOk=!chest||chest<=z.cMax;
    var wOk=!waist||waist<=z.wMax;
    if(cOk&&wOk){pick=z;break;}
  }
  if(!pick)pick=SIZES[SIZES.length-1];
  suggestedSize=pick.s;
  var row=document.getElementById('sg-'+pick.s);if(row)row.classList.add('hl');
  res.textContent=(LANG==='ar'?('مقاسك المقترح: '+pick.s+' — ظلّلناه لك في الجدول. اضغط «استخدم المقاس المقترح» وهيتظبط في المنتج.'):('Your suggested size: '+pick.s+' — highlighted in the table. Tap “Use suggested size” to apply it to the product.'));
  res.classList.add('show');
}
function applySize(){
  if(!suggestedSize){calcSize();}
  if(!suggestedSize)return;
  closeSizeGuide();
  var sz=document.getElementById('msizes');
  var btns=sz.querySelectorAll('button');var found=false;
  btns.forEach(function(b){if(b.textContent===suggestedSize){b.click();found=true;}});
  if(!found&&btns.length){
    var names=['S','M','L','XL','XXL'];var want=names.indexOf(suggestedSize);var best=null,bestD=99;
    btns.forEach(function(b){var d=Math.abs(names.indexOf(b.textContent)-want);if(d<bestD){bestD=d;best=b;}});
    if(best)best.click();
  }
}
function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.querySelectorAll('[data-ar-ph]').forEach(function(el){el.placeholder=el.dataset[l+'Ph'];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'متجر الأناقة — نموذج JAPVIS':'Al Anaqa Fashion — JAPVIS Demo');
  renderProducts();renderCart();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
renderProducts();renderCart();
