function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

var LANG='ar';
var CATNAME={women:{ar:'نسائي',en:'Women'},men:{ar:'رجالي',en:'Men'},acc:{ar:'إكسسوارات',en:'Accessories'}};
var PRODUCTS=[
 {id:1,img:'assets/img/p1-dress.webp',cat:'women',ar:'فستان ساتان أخضر زمردي',en:'Emerald satin dress',dar:'ساتان انسيابي بقصّة انسيابية وحزام خصر قابل للتعديل.',den:'Flowing satin, wrap silhouette, adjustable waist tie.',price:1450,old:1890,sizes:['S','M','L','XL'],g:'linear-gradient(160deg,#14532d,#22c55e)',colors:[{ar:'زمردي',en:'Emerald',hex:'#166534',g:'linear-gradient(160deg,#14532d,#22c55e)'},{ar:'أسود',en:'Black',hex:'#141310',g:'linear-gradient(160deg,#374151,#111827)'},{ar:'عنّابي',en:'Burgundy',hex:'#7f1d2d',hue:-40,g:'linear-gradient(160deg,#7f1d2d,#be123c)'}],tag:'new'},
 {id:2,img:'assets/img/p2-blouse.webp',cat:'women',ar:'بلوزة حرير عاجية',en:'Ivory silk blouse',dar:'حرير طبيعي بياقة كلاسيكية وأزرار لؤلؤية.',den:'Natural silk, classic collar, pearl buttons.',price:890,old:0,sizes:['S','M','L'],g:'linear-gradient(160deg,#f5eedd,#d9c9a3)',colors:[{ar:'عاجي',en:'Ivory',hex:'#e9dfc9',g:'linear-gradient(160deg,#f5eedd,#d9c9a3)'},{ar:'أبيض',en:'White',hex:'#ffffff',g:'linear-gradient(160deg,#ffffff,#e5e0d3)'}],tag:'best'},
 {id:3,img:'assets/img/p3-skirt.webp',cat:'women',ar:'تنورة بليسيه وردية',en:'Rose pleated skirt',dar:'بليسيه خفيف بطول ميدي وحزام مطاطي مريح.',den:'Light pleats, midi length, comfortable elastic waist.',price:760,old:980,sizes:['S','M','L','XL'],g:'linear-gradient(160deg,#f9a8d4,#be185d)',colors:[{ar:'وردي',en:'Rose',hex:'#ec4899',g:'linear-gradient(160deg,#f9a8d4,#be185d)'},{ar:'بيج',en:'Beige',hex:'#d6c3a3',hue:25,g:'linear-gradient(160deg,#e7dcc3,#a68a5b)'}],tag:'new'},
 {id:4,img:'assets/img/p4-shirt.webp',tag:'new',cat:'men',ar:'قميص كتان بيج',en:'Beige linen shirt',dar:'كتان صيفي بقصّة عصرية وياقة صغيرة.',den:'Summer linen, modern cut, small collar.',price:720,old:0,sizes:['M','L','XL','XXL'],g:'linear-gradient(160deg,#e7dcc3,#a68a5b)',colors:[{ar:'بيج',en:'Beige',hex:'#c9b18a',g:'linear-gradient(160deg,#e7dcc3,#a68a5b)'},{ar:'أبيض',en:'White',hex:'#ffffff',g:'linear-gradient(160deg,#ffffff,#e5e0d3)'},{ar:'سماوي',en:'Sky',hex:'#7dd3fc',hue:55,g:'linear-gradient(160deg,#bae6fd,#0284c7)'}],tag:'best'},
 {id:5,img:'assets/img/p5-jacket.webp',cat:'men',ar:'جاكيت جينز أسود',en:'Black denim jacket',dar:'جينز متين بأزرار معدنية وجيوب عملية.',den:'Durable denim, metal buttons, practical pockets.',price:1180,old:1450,sizes:['M','L','XL'],g:'linear-gradient(160deg,#374151,#111827)',colors:[{ar:'أسود',en:'Black',hex:'#141310',g:'linear-gradient(160deg,#374151,#111827)'},{ar:'كحلي',en:'Navy',hex:'#1e3a8a',hue:35,g:'linear-gradient(160deg,#1e3a8a,#3b82f6)'}],tag:'best'},
 {id:6,img:'assets/img/p6-trousers.webp',tag:'best',cat:'men',ar:'بنطلون تشينو كحلي',en:'Navy chino trousers',dar:'تشينو قطني بقصّة سليم وخصر مريح.',den:'Cotton chinos, slim fit, comfortable waist.',price:640,old:0,sizes:['30','32','34','36'],g:'linear-gradient(160deg,#1e3a8a,#3b82f6)',colors:[{ar:'كحلي',en:'Navy',hex:'#1e3a8a',hue:35,g:'linear-gradient(160deg,#1e3a8a,#3b82f6)'},{ar:'رمادي',en:'Grey',hex:'#6b7280',g:'linear-gradient(160deg,#9ca3af,#374151)'}],tag:'best'},
 {id:7,img:'assets/img/p7-bag.webp',cat:'acc',ar:'شنطة يد جلد طبيعي',en:'Natural leather handbag',dar:'جلد طبيعي بخياطة يدوية وبطانة قماشية.',den:'Genuine leather, hand stitching, fabric lining.',price:1650,old:2100,sizes:['One Size'],g:'linear-gradient(160deg,#92400e,#451a03)',colors:[{ar:'بني',en:'Brown',hex:'#92400e',g:'linear-gradient(160deg,#92400e,#451a03)'},{ar:'أسود',en:'Black',hex:'#141310',g:'linear-gradient(160deg,#374151,#111827)'}],tag:'leather'},
 {id:8,img:'assets/img/p8-sunglasses.webp',cat:'acc',ar:'نظارة شمسية كلاسيك',en:'Classic sunglasses',dar:'إطار خفيف وعدسات مستقطبة بحماية UV400.',den:'Light frame, polarized UV400 lenses.',price:480,old:0,sizes:['One Size'],g:'linear-gradient(160deg,#f59e0b,#92400e)',colors:[{ar:'ذهبي',en:'Gold',hex:'#f59e0b',g:'linear-gradient(160deg,#f59e0b,#92400e)'},{ar:'أسود',en:'Black',hex:'#141310',g:'linear-gradient(160deg,#374151,#111827)'}],tag:''},
 {id:9,img:'assets/img/p9-watch.webp',tag:'',cat:'acc',ar:'ساعة بسيطة بسوار جلد',en:'Minimal leather-strap watch',dar:'مينا بيضاء نظيفة وسوار جلد بني ومقاومة ماء 5ATM.',den:'Clean white dial, brown leather strap, 5ATM water resistance.',price:1320,old:1690,sizes:['One Size'],g:'linear-gradient(160deg,#78350f,#1c1917)',colors:[{ar:'بني',en:'Brown',hex:'#78350f',g:'linear-gradient(160deg,#78350f,#1c1917)'},{ar:'أسود',en:'Black',hex:'#141310',g:'linear-gradient(160deg,#374151,#111827)'}],tag:'leather'}
];
var cart=[];var modalId=null,modalSize=null,modalColor=0,modalQtyVal=1;
var wishlist={};var wishOnly=false;
var appCatSel='all';var appSizeSel={};
function money(){return LANG==='ar'?'•• ج.م':'•• EGP';}
function pname(p){return LANG==='ar'?p.ar:p.en;}
function pdesc(p){return LANG==='ar'?p.dar:p.den;}
function cname(p,ci){var c=p.colors&&p.colors[ci||0];return c?(LANG==='ar'?c.ar:c.en):'';}
function cartCount(){return cart.reduce(function(a,c){return a+c.qty},0);}
function shipFree(){return cartCount()>=2;}
function shipLabel(){return shipFree()?(LANG==='ar'?'مجاني':'Free'):money();}
function shipMsg(){
  var n=cartCount();
  if(n>=2)return LANG==='ar'?'مبروك — الشحن مجاني (حد الشحن المجاني •• ج.م)':'You unlocked free shipping (free-shipping threshold •• EGP)';
  if(n===1)return LANG==='ar'?'ضيف قطعة كمان والشحن يبقى مجاني (حد •• ج.م)':'Add one more piece for free shipping (threshold •• EGP)';
  return LANG==='ar'?'الشحن المجاني عند حد •• ج.م — ابدأ بقطعتين':'Free shipping from •• EGP — start with two pieces';
}
function shipPct(){var n=cartCount();return n>=2?100:(n===1?50:0);}
function wishCount(){return Object.keys(wishlist).length;}
function heartSVG(){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.3C.4 8.6 2.2 5 5.6 5c2 0 3.4 1.1 4.4 2.6C11 6.1 12.4 5 14.4 5c3.4 0 5.2 3.6 3.6 6.7C19.5 16.1 12 21 12 21z" transform="translate(2 0) scale(.92)"/></svg>';}
function shirtSVG(){return '<svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="1.2" aria-hidden="true"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>';}
function dotsHTML(p){return '<span class="dots" aria-hidden="true">'+(p.colors||[]).map(function(c){return '<span class="dot" data-bg="'+c.hex+'"></span>';}).join('')+'</span>';}
function wishBtnHTML(p,cls){var on=!!wishlist[p.id];return '<button class="wishheart '+(cls||'')+(on?' on':'')+'" data-action="toggleWish" data-arg0="'+p.id+'" aria-pressed="'+(on?'true':'false')+'" aria-label="'+(LANG==='ar'?'المفضلة: ':'Wishlist: ')+esc(pname(p))+'">'+heartSVG()+'</button>';}
function prodCardHTML(p){
  return '<div class="art" data-bg="'+p.g+'" data-action="openModal" data-arg0="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(pname(p))+'">'+(p.old?'<span class="sale">'+(LANG==='ar'?'خصم':'SALE')+'</span>':'')+(p.tag==='new'?'<span class="newtag">'+(LANG==='ar'?'جديد':'NEW')+'</span>':'')+'<img class="pimg" src="'+p.img+'" alt="'+esc(pname(p))+'" loading="lazy" width="496" height="496"></div>'+wishBtnHTML(p,'prod-wish')+'<div class="body"><span class="cat">'+CATNAME[p.cat][LANG]+'</span><h3>'+esc(pname(p))+'</h3>'+dotsHTML(p)+'<div class="row"><span><span class="price">'+money()+'</span>'+(p.old?'<span class="old">'+money()+'</span>':'')+'</span><button class="addbtn" data-action="openModal" data-arg0="'+p.id+'">'+(LANG==='ar'?'عرض سريع':'Quick view')+'</button></div></div>';
}
function renderProducts(){
  var el=document.getElementById('products');if(!el)return;el.innerHTML='';
  var shown=0;
  PRODUCTS.forEach(function(p){
    if(window._cat&&window._cat!=='all'&&p.cat!==window._cat)return;
    if(wishOnly&&!wishlist[p.id])return;
    shown++;
    var div=document.createElement('div');div.className='prod';
    div.innerHTML=prodCardHTML(p);
    el.appendChild(div);
  });
  if(!shown){el.innerHTML='<p class="u-fa5dda">'+(wishOnly?(LANG==='ar'?'المفضلة فاضية — حط قلب على القطع اللي تعجبك':'Your wishlist is empty — heart the pieces you love'):(LANG==='ar'?'لا توجد قطع هنا':'No pieces here'))+'</p>';}
}
function railCardHTML(p){
  return '<div class="rail-card"><div class="art" data-bg="'+p.g+'" data-action="openModal" data-arg0="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(pname(p))+'">'+(p.old?'<span class="sale">'+(LANG==='ar'?'خصم':'SALE')+'</span>':'')+'<img class="pimg" src="'+p.img+'" alt="'+esc(pname(p))+'" loading="lazy" width="496" height="496"></div>'+wishBtnHTML(p,'rail-wish')+'<div class="body"><span class="cat">'+CATNAME[p.cat][LANG]+'</span><h3>'+esc(pname(p))+'</h3><div class="row"><span class="price">'+money()+'</span>'+(p.old?'<span class="old">'+money()+'</span>':'')+'</div></div></div>';
}
function renderRails(){
  var map={'rail-new':function(p){return p.tag==='new';},'rail-best':function(p){return p.tag==='best';},'rail-leather':function(p){return p.cat==='acc';}};
  Object.keys(map).forEach(function(id){
    var el=document.getElementById(id);if(!el)return;
    el.innerHTML=PRODUCTS.filter(map[id]).map(railCardHTML).join('');
  });
}
function syncWishUI(){
  var n=wishCount();
  ['wishcount','appWishTop','appWishCount'].forEach(function(id){var e=document.getElementById(id);if(e)e.textContent=n;});
  var mw=document.getElementById('mWish');if(mw&&modalId){var on=!!wishlist[modalId];mw.classList.toggle('on',on);mw.setAttribute('aria-pressed',on?'true':'false');}
  renderAppWish();
}
function toggleWish(id){
  if(wishlist[id])delete wishlist[id];else wishlist[id]=1;
  renderProducts();renderRails();renderApp();syncWishUI();saveFashion();
}
function toggleWishModal(){if(modalId)toggleWish(modalId);}
function toggleWishOnly(btn){
  wishOnly=!wishOnly;
  var b=document.getElementById('wishBtn');if(b)b.setAttribute('aria-pressed',wishOnly?'true':'false');
  renderProducts();
  var s=document.getElementById('shop');if(s)s.scrollIntoView({behavior:'smooth'});
}
function filterCat(btn,cat){document.querySelectorAll('.filters button').forEach(function(b){b.classList.remove('on')});if(btn)btn.classList.add('on');window._cat=cat;renderProducts();}
function jumpCat(cat){
  window._cat=cat;
  document.querySelectorAll('.filters button').forEach(function(b){var on=b.dataset.arg0===cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
  renderProducts();
  var s=document.getElementById('shop');if(s)s.scrollIntoView({behavior:'smooth'});
}
function openModal(id){
  var p=PRODUCTS.find(function(x){return x.id===id});if(!p)return;
  modalId=id;modalSize=p.sizes[0];modalColor=0;modalQtyVal=1;
  document.getElementById('mqtyVal').textContent='1';
  var _mi=document.getElementById('martimg');if(_mi){_mi.src=p.img;_mi.alt=pname(p);_mi.style.filter='';}document.getElementById('mart').style.background=p.g;
  document.getElementById('mcat').textContent=CATNAME[p.cat][LANG];
  document.getElementById('mname').textContent=pname(p);
  document.getElementById('mdesc').textContent=pdesc(p);
  document.getElementById('mprice').textContent=money();
  document.getElementById('mold').textContent=p.old?money():'';
  var mc=document.getElementById('mcolors');mc.innerHTML='';
  (p.colors||[]).forEach(function(c,i){
    var b=document.createElement('button');b.className='swatch'+(i===0?' on':'');b.setAttribute('aria-pressed',i===0?'true':'false');
    b.setAttribute('aria-label',(LANG==='ar'?'لون ':'Colour ')+(LANG==='ar'?c.ar:c.en));
    b.innerHTML='<span class="sw-dot" data-bg="'+c.hex+'"></span><span>'+esc(LANG==='ar'?c.ar:c.en)+'</span>';
    b.onclick=function(){modalColor=i;document.getElementById('mart').style.background=c.g;var _mi2=document.getElementById('martimg');if(_mi2){_mi2.style.filter=c.hue?('hue-rotate('+c.hue+'deg) saturate(1.05)'):'';}mc.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.classList.add('on');b.setAttribute('aria-pressed','true');};
    mc.appendChild(b);
  });
  var sz=document.getElementById('msizes');sz.innerHTML='';
  p.sizes.forEach(function(s,i){var b=document.createElement('button');b.textContent=s;if(i===0)b.className='on';b.setAttribute('aria-pressed',i===0?'true':'false');b.onclick=function(){modalSize=s;sz.querySelectorAll('button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});b.className='on';b.setAttribute('aria-pressed','true');};sz.appendChild(b);});
  syncWishUI();
  document.getElementById('modal').classList.add('show');var fb=document.querySelector('#modal .mbody button');if(fb)fb.focus();
}
function closeModal(){document.getElementById('modal').classList.remove('show');}
function modalQty(d){modalQtyVal=Math.max(1,Math.min(9,modalQtyVal+d));document.getElementById('mqtyVal').textContent=modalQtyVal;}
function addFromModal(){addToCart(modalId,modalSize,modalQtyVal,modalColor);closeModal();openCart();}
function addToCart(id,size,qty,color){
  qty=qty||1;color=color||0;
  var found=cart.find(function(c){return c.id===id&&c.size===size&&c.color===color});
  if(found)found.qty+=qty;else cart.push({id:id,size:size,qty:qty,color:color});
  renderCart();
}
function changeQty(idx,delta){if(!cart[idx])return;cart[idx].qty=Math.min(9,cart[idx].qty+delta);if(cart[idx].qty<1)cart.splice(idx,1);renderCart();}
function cartTotals(){var sub=0;cart.forEach(function(c){var p=PRODUCTS.find(function(x){return x.id===c.id});sub+=p.price*c.qty;});return{sub:sub};}
function renderCart(){
  var count=cartCount();
  document.getElementById('cartcount').textContent=count;
  var ac=document.getElementById('appCartCount');if(ac)ac.textContent=count;
  var el=document.getElementById('citems');
  if(!cart.length){el.innerHTML='<p class="u-fa5dda">'+(LANG==='ar'?'السلة فاضية — ضيف منتجات من التشكيلة':'Your cart is empty — add items from the collection')+'</p>';}
  else{el.innerHTML='';cart.forEach(function(c,i){var p=PRODUCTS.find(function(x){return x.id===c.id});var d=document.createElement('div');d.className='citem';d.innerHTML='<div><b>'+esc(pname(p))+'</b><br><span class="u-d19d56">'+(LANG==='ar'?'مقاس':'Size')+' '+esc(c.size)+' · '+esc(cname(p,c.color))+' · '+money()+'</span><br><span class="line-total">'+(LANG==='ar'?'إجمالي السطر: ':'Line total: ')+money()+'</span></div><div class="qty"><button data-action="changeQty" data-arg0="'+i+'" data-arg1="-1" aria-label="تقليل الكمية">−</button><b>'+c.qty+'</b><button data-action="changeQty" data-arg0="'+i+'" data-arg1="1" aria-label="زيادة الكمية">+</button></div>';el.appendChild(d);});}
  document.getElementById('subtotal').textContent=money();
  document.getElementById('shipping').textContent=shipLabel();
  document.getElementById('grandtotal').textContent=money();
  var pct=shipPct();
  var sm=document.getElementById('shipMsg');if(sm)sm.textContent=shipMsg();
  var sb=document.getElementById('shipBar');if(sb)sb.setAttribute('aria-valuenow',pct);
  var sf=document.getElementById('shipFill');if(sf)sf.style.width=pct+'%';
  renderAppBag();
}
function openCart(){var d=document.getElementById('drawer');d.removeAttribute('inert');d.classList.add('show');var c=d.querySelector('button');if(c)c.focus();}
function closeCart(){var d=document.getElementById('drawer');d.classList.remove('show');d.setAttribute('inert','');}
function goCheckout(){closeCart();document.getElementById('checkout').scrollIntoView({behavior:'smooth'});}
function orderText(name){
  var lines=cart.map(function(c){var p=PRODUCTS.find(function(x){return x.id===c.id});return '- '+pname(p)+' ('+(LANG==='ar'?'مقاس':'size')+' '+c.size+'، '+(LANG==='ar'?'لون':'colour')+' '+cname(p,c.color)+') × '+c.qty+' = '+money();});
  var ship=shipFree()?(LANG==='ar'?'مجاني':'Free'):money();
  return (LANG==='ar')?('أهلًا متجر الأناقة، '+(name?('أنا '+name+'. '):'')+'عايز أطلب:\n'+lines.join('\n')+'\nالمجموع الفرعي: '+money()+'\nالشحن: '+ship+'\nالإجمالي: '+money()):('Hello Al Anaqa, '+(name?('I am '+name+'. '):'')+'I would like to order:\n'+lines.join('\n')+'\nSubtotal: '+money()+'\nShipping: '+ship+'\nTotal: '+money());
}
function sendWhatsApp(){
  if(!cart.length){toast(LANG==='ar'?'السلة فاضية، ضيف منتج الأول':'Cart is empty, add an item first');return;}
  if(!guardSend())return;window.open('https://wa.me/201009888012?text='+encodeURIComponent(orderText('')),'_blank','noopener,noreferrer');
}
function checkout(e){
  e.preventDefault();
  if(!cart.length){toast(LANG==='ar'?'السلة فاضية، اختار منتجات الأول':'Cart is empty, pick items first');return;}
  var n=document.getElementById('c-name').value,ph=document.getElementById('c-phone').value,ci=document.getElementById('c-city').value,pay=document.getElementById('c-pay').value,ad=document.getElementById('c-addr').value;
  var c=document.getElementById('confirm');
  c.innerHTML=(LANG==='ar')?('<b>طلبك جاهز يا '+esc(n)+'</b><br>الإجمالي: '+money()+' — '+esc(pay)+'<br>هنفتح واتساب دلوقتي لتأكيد الطلب والتوصيل.'):('<b>Order ready, '+esc(n)+'</b><br>Total: '+money()+' — '+esc(pay)+'<br>Opening WhatsApp to confirm your order.');
  c.classList.add('show');
  var txt=orderText(n)+'\n'+(LANG==='ar'?'الموبايل: ':'Mobile: ')+ph+'\n'+(LANG==='ar'?'المدينة: ':'City: ')+ci+'\n'+(LANG==='ar'?'العنوان: ':'Address: ')+ad+'\n'+(LANG==='ar'?'الدفع: ':'Payment: ')+pay;
  setTimeout(function(){window.open('https://wa.me/201009888012?text='+encodeURIComponent(txt),'_blank','noopener,noreferrer');},700);
}
/* ---- App view ---- */
function appCardHTML(p){
  var sel=appSizeSel[p.id]||p.sizes[0];
  var chips=p.sizes.map(function(s){return '<button class="app-size'+(s===sel?' on':'')+'" data-action="appPickSize" data-arg0="'+p.id+'" data-arg1="'+esc(s)+'" aria-pressed="'+(s===sel?'true':'false')+'">'+esc(s)+'</button>';}).join('');
  return '<div class="app-prod"><div class="art" data-bg="'+p.g+'" data-action="openModal" data-arg0="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(pname(p))+'">'+(p.old?'<span class="sale">'+(LANG==='ar'?'خصم':'SALE')+'</span>':'')+'<img class="pimg" src="'+p.img+'" alt="'+esc(pname(p))+'" loading="lazy" width="496" height="496"></div>'+wishBtnHTML(p,'app-wish')+'<div class="body"><span class="cat">'+CATNAME[p.cat][LANG]+'</span><b>'+esc(pname(p))+'</b>'+dotsHTML(p)+'<div class="row"><span class="price">'+money()+'</span>'+(p.old?'<span class="old">'+money()+'</span>':'')+'</div><div class="app-sizes" role="group" aria-label="'+(LANG==='ar'?'المقاس':'Size')+'">'+chips+'</div><button class="app-add" data-action="appAdd" data-arg0="'+p.id+'">'+(LANG==='ar'?'ضيف للسلة':'Add to bag')+'</button></div></div>';
}
function renderApp(){
  var rail=document.getElementById('appHomeRail');
  if(rail)rail.innerHTML=PRODUCTS.filter(function(p){return p.tag==='best'||p.old;}).map(function(p){return '<div class="app-rail-card">'+appCardHTML(p)+'</div>';}).join('');
  var grid=document.getElementById('appShopGrid');
  if(grid)grid.innerHTML=PRODUCTS.filter(function(p){return appCatSel==='all'||p.cat===appCatSel;}).map(appCardHTML).join('');
  renderAppBag();renderAppWish();
}
function renderAppBag(){
  var list=document.getElementById('appBagList');if(!list)return;
  if(!cart.length){list.innerHTML='<p class="app-empty">'+(LANG==='ar'?'السلة فاضية — ضيف قطع من المتجر':'Your bag is empty — add pieces from the shop')+'</p>';}
  else{list.innerHTML=cart.map(function(c,i){var p=PRODUCTS.find(function(x){return x.id===c.id});return '<div class="app-bagitem"><div class="app-thumb" data-bg="'+p.g+'" aria-hidden="true"></div><div class="app-baginfo"><b>'+esc(pname(p))+'</b><span>'+(LANG==='ar'?'مقاس':'Size')+' '+esc(c.size)+' · '+esc(cname(p,c.color))+'</span><span class="line-total">'+money()+'</span></div><div class="qty"><button data-action="changeQty" data-arg0="'+i+'" data-arg1="-1" aria-label="تقليل الكمية">−</button><b>'+c.qty+'</b><button data-action="changeQty" data-arg0="'+i+'" data-arg1="1" aria-label="زيادة الكمية">+</button></div></div>';}).join('');}
  var bc=document.getElementById('appBagCount');if(bc)bc.textContent=cartCount();
  var bs=document.getElementById('appBagShip');if(bs)bs.textContent=shipLabel();
  var bt=document.getElementById('appBagTotal');if(bt)bt.textContent=money();
  var sm=document.getElementById('appShipMsg');if(sm)sm.textContent=shipMsg();
  var sb=document.getElementById('appShipBar');if(sb)sb.setAttribute('aria-valuenow',shipPct());
  var sf=document.getElementById('appShipFill');if(sf)sf.style.width=shipPct()+'%';
}
function renderAppWish(){
  var el=document.getElementById('appWishList');if(!el)return;
  var items=PRODUCTS.filter(function(p){return wishlist[p.id];});
  el.innerHTML=items.length?items.map(function(p){return '<div class="app-wishrow"><span>'+esc(pname(p))+'</span><span class="price">'+money()+'</span></div>';}).join(''):'<p class="app-empty">'+(LANG==='ar'?'حط قلب على أي قطعة وهتظهر هنا':'Heart any piece and it will appear here')+'</p>';
}
function appCat(cat){
  appCatSel=cat;
  document.querySelectorAll('[data-app-screen="shop"] .app-chipbtn').forEach(function(b){var on=b.dataset.arg0===cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
  renderApp();
}
function appPickSize(id,size){appSizeSel[id]=String(size);renderApp();}
function appAdd(id){
  var p=PRODUCTS.find(function(x){return x.id===id});if(!p)return;
  addToCart(id,appSizeSel[id]||p.sizes[0],1,0);
}
function appGoCheckout(){
  if(window.setDemoView)window.setDemoView('web',false);
  setTimeout(goCheckout,80);
}
function appSizeGuide(){
  if(window.setDemoView)window.setDemoView('web',false);
  setTimeout(openSizeGuide,80);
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
  renderProducts();renderRails();renderCart();renderApp();syncWishUI();
  if(modalId&&document.getElementById('modal').classList.contains('show'))openModal(modalId);
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}
document.addEventListener('keydown',function(e){
  if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.getAttribute&&e.target.getAttribute('role')==='button'&&e.target.dataset.action==='openModal'){e.preventDefault();openModal(Number(e.target.dataset.arg0));}
});
renderProducts();renderRails();renderCart();renderApp();syncWishUI();

function toast(msg){var old=document.querySelector('.toast');if(old)old.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.setAttribute('aria-live','polite');var s=document.createElement('span');s.textContent=msg;d.appendChild(s);document.body.appendChild(d);setTimeout(function(){d.remove();},2600);}
var __sending=false;function guardSend(){if(__sending)return false;__sending=true;setTimeout(function(){__sending=false;},1600);return true;}

function saveFashion(){try{var next=JSON.stringify({cart:cart,wishlist:wishlist});if(localStorage.getItem('japvis-fashion-state')!==next)localStorage.setItem('japvis-fashion-state',next);}catch(e){}}
function loadFashion(){try{var raw=localStorage.getItem('japvis-fashion-state');if(!raw)return;var st=JSON.parse(raw);if(Array.isArray(st.cart))cart=st.cart;if(st.wishlist)wishlist=st.wishlist;}catch(e){}}
var __rc=renderCart;renderCart=function(){__rc();saveFashion();};
function syncFashionUI(){renderCart();renderProducts();renderRails();renderApp();syncWishUI();}
function reloadFashionState(){loadFashion();syncFashionUI();}
window.__japvisSyncState=reloadFashionState;
window.addEventListener('storage',function(e){if(e.key==='japvis-fashion-state')reloadFashionState();});
document.addEventListener('visibilitychange',function(){if(!document.hidden)reloadFashionState();});
window.addEventListener('focus',reloadFashionState);
window.addEventListener('pageshow',reloadFashionState);
reloadFashionState();
