/* دار العود 3D — نموذج JAPVIS: زجاجة WebGL تفاعلية + مجموعة + سلة واتساب */
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var LANG='ar';
var SCENTS=[
 {id:0,ar:'عود ملكي',en:'Royal Oud',nar:'عود كمبودي، عنبر، ومسك أبيض — حضور يدوم من الصبح لآخر الليل.',nen:'Cambodian oud, amber and white musk — a presence that lasts from morning to midnight.',liquid:0xb06a14,glow:0xd4a24a,css:'radial-gradient(circle at 35% 30%,#f0c97a,#9a5b12)',glowCss:'radial-gradient(circle,rgba(212,162,74,.85),transparent 70%)'},
 {id:1,ar:'ورد الطائف',en:'Taif Rose',nar:'ورد طائفي فاخر مع لمسة زعفران وخشب الصندل — رومانسية بثقة.',nen:'Luxurious Taif rose with saffron and sandalwood — romance with confidence.',liquid:0xc2185b,glow:0xf472b6,css:'radial-gradient(circle at 35% 30%,#fbcfe8,#be185d)',glowCss:'radial-gradient(circle,rgba(244,114,182,.8),transparent 70%)'},
 {id:2,ar:'مسك زمردي',en:'Emerald Musk',nar:'مسك أخضر وبرغموت وفتيفير — انتعاش نظيف يليق كل يوم.',nen:'Green musk, bergamot and vetiver — clean freshness for every day.',liquid:0x047857,glow:0x34d399,css:'radial-gradient(circle at 35% 30%,#a7f3d0,#047857)',glowCss:'radial-gradient(circle,rgba(52,211,153,.8),transparent 70%)'}
];
var current=0,bag={};
function money(){return LANG==='ar'?'•• ج.م':'•• EGP';}
function sname(s){return LANG==='ar'?s.ar:s.en;}
function snotes(s){return LANG==='ar'?s.nar:s.nen;}
function bagCount(){return Object.keys(bag).reduce(function(a,k){return a+bag[k];},0);}

function renderScentCard(){
  var s=SCENTS[current];
  document.getElementById('scentName').textContent=sname(s);
  document.getElementById('scentNotes').textContent=snotes(s);
  document.getElementById('scentPrice').textContent=money();
  document.querySelectorAll('.scent-btn').forEach(function(b,i){
    var on=i===current;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
}
function renderGrid(){
  document.getElementById('scentGrid').innerHTML=SCENTS.map(function(s){
    return '<article class="scent-item"><span class="glow" data-bg="'+s.glowCss+'" aria-hidden="true"></span>'
      +'<span class="mini-dot" data-bg="'+s.css+'" aria-hidden="true"></span>'
      +'<h3>'+esc(sname(s))+'</h3><p>'+esc(snotes(s))+'</p>'
      +'<div class="row"><span class="price">'+money()+'</span>'
      +'<button class="btn sm" data-action="showScent" data-arg0="'+s.id+'">'+(LANG==='ar'?'شوفه ثلاثي الأبعاد':'See it in 3D')+'</button>'
      +'<button class="btn gold sm" data-action="addScent" data-arg0="'+s.id+'">'+(LANG==='ar'?'ضيف للسلة':'Add to bag')+'</button></div></article>';
  }).join('');
  var card=function(s){
    return '<div class="app-card"><span class="mini-dot" data-bg="'+s.css+'" aria-hidden="true"></span><h3>'+esc(sname(s))+'</h3><p>'+esc(snotes(s))+'</p>'
      +'<div class="app-row"><b>'+money()+'</b><button class="app-cta" data-action="addScent" data-arg0="'+s.id+'">'+(LANG==='ar'?'ضيف للسلة':'Add to bag')+'</button></div></div>';
  };
  document.getElementById('appHomeRail').innerHTML=SCENTS.map(card).join('');
  document.getElementById('appShopGrid').innerHTML=SCENTS.map(card).join('');
  document.querySelectorAll('[data-bg]').forEach(function(el){el.style.background=el.dataset.bg;});
}
function renderBag(){
  var n=bagCount();
  document.getElementById('cartcount').textContent=n;
  document.getElementById('appCartCount').textContent=n;
  document.getElementById('appBagCount').textContent=n;
  var lines=Object.keys(bag).filter(function(k){return bag[k]>0;}).map(function(k){
    var s=SCENTS[Number(k)];
    return '<div class="app-row"><span>'+esc(sname(s))+' × '+bag[k]+'</span><b>'+money()+'</b></div>';
  }).join('');
  document.getElementById('appBagList').innerHTML=lines||'<div class="app-card"><p>'+(LANG==='ar'?'سلتك فاضية — ضيف عطرك المفضل من المجموعة.':'Your bag is empty — add your favourite scent from the collection.')+'</p></div>';
  document.getElementById('bagSummary').textContent=n===0
    ?(LANG==='ar'?'سلتك فاضية — جرّب تضيف عطرك المفضل.':'Your bag is empty — try adding your favourite scent.')
    :(LANG==='ar'?('في سلتك '+n+' قطعة — الإجمالي '+money()+'، أكّد الطلب واتساب.'):('You have '+n+' item(s) — total '+money()+', confirm on WhatsApp.'));
}
function toast(msg){var old=document.querySelector('.toast');if(old)old.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.setAttribute('aria-live','polite');var sp=document.createElement('span');sp.textContent=msg;d.appendChild(sp);document.body.appendChild(d);setTimeout(function(){d.remove();},2600);}
function addScent(id){bag[id]=(bag[id]||0)+1;renderBag();saveState();toast((LANG==='ar'?'اتضاف للسلة: ':'Added to bag: ')+sname(SCENTS[id]));}
function addCurrent(){addScent(current);}
function setScent(id){current=id;renderScentCard();if(window.__scene3d)window.__scene3d.setScent(SCENTS[id]);}
function showScent(id){setScent(id);document.getElementById('hero3d').scrollIntoView({behavior:'smooth',block:'start'});}
function goBag(){
  var app=document.querySelector('[data-view-target="app"]');
  if(document.body.getAttribute('data-view')==='app'){var t=document.querySelector('[data-app-target="bag"]');if(t)t.click();}
  else document.getElementById('bagBar').scrollIntoView({behavior:'smooth',block:'center'});
}
function sendWhatsApp(){
  var n=bagCount();
  var lines=Object.keys(bag).filter(function(k){return bag[k]>0;}).map(function(k){return '• '+sname(SCENTS[Number(k)])+' × '+bag[k];});
  var msg=LANG==='ar'
    ?('أهلًا دار العود، عايز أطلب:\n'+(lines.length?lines.join('\n'):'• '+sname(SCENTS[current])+' × 1')+'\nالإجمالي: '+money())
    :('Hello Dar Al Oud, I would like to order:\n'+(lines.length?lines.join('\n'):'• '+sname(SCENTS[current])+' × 1')+'\nTotal: '+money());
  window.open('https://wa.me/201009888012?text='+encodeURIComponent(msg),'_blank','noopener');
}
function saveState(){try{localStorage.setItem('japvis-3d-state',JSON.stringify({bag:bag,current:current}));}catch(e){}}
function loadState(){try{var st=JSON.parse(localStorage.getItem('japvis-3d-state')||'null');if(st){if(st.bag)bag=st.bag;if(typeof st.current==='number')current=st.current;}}catch(e){}}
window.__japvisSyncState=function(){loadState();renderScentCard();renderBag();if(window.__scene3d)window.__scene3d.setScent(SCENTS[current]);};

function applyLang(l){
  LANG=l;var root=document.getElementById('root');root.lang=l;root.dir=(l==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-ar]').forEach(function(el){el.textContent=el.dataset[l];});
  document.getElementById('langBtn').textContent=(l==='ar'?'EN':'عربي');
  document.title=(l==='ar'?'دار العود 3D — نموذج JAPVIS':'Dar Al Oud 3D — JAPVIS Demo');
  renderScentCard();renderGrid();renderBag();
  if(window.__scene3d)window.__scene3d.resize();
}
function toggleLang(){applyLang(LANG==='ar'?'en':'ar');}

/* ===== WebGL scene (lazy, capped, pausable, with fallback) ===== */
(function(){
  var canvas=document.getElementById('gl'),stage=document.getElementById('stage'),fb=document.getElementById('stageFallback');
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fallback(){canvas.hidden=true;fb.hidden=false;}
  if(reduced||typeof THREE==='undefined'){fallback();return;}
  var renderer;
  try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});}
  catch(e){fallback();return;}
  if(!renderer.getContext()){fallback();return;}

  var scene=new THREE.Scene();
  scene.fog=new THREE.Fog(0x0d0a12,9,20);
  var camera=new THREE.PerspectiveCamera(38,1,0.1,60);
  camera.position.set(0,1.35,8.2);

  scene.add(new THREE.AmbientLight(0xffe9c4,0.55));
  scene.add(new THREE.HemisphereLight(0xfff3da,0x2a1c44,0.85));
  var front=new THREE.DirectionalLight(0xffffff,1.1);front.position.set(-3,3,7);scene.add(front);
  var key=new THREE.DirectionalLight(0xfff2d9,2.4);key.position.set(4,6,5);scene.add(key);
  var rim=new THREE.PointLight(0xd4a24a,26,22);rim.position.set(-4.5,2.5,-3);scene.add(rim);
  var fill=new THREE.PointLight(0x7c3aed,14,20);fill.position.set(4.5,-1,-2.5);scene.add(fill);

  var group=new THREE.Group();scene.add(group);
  /* bottle body — lathe profile */
  var pts=[];
  [[0,0],[0.92,0],[1.06,0.14],[1.1,0.55],[1.1,1.95],[1.02,2.32],[0.62,2.58],[0.34,2.72],[0.34,2.98],[0.46,3.02],[0.46,3.14],[0,3.14]].forEach(function(p){pts.push(new THREE.Vector2(p[0],p[1]));});
  var glass=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0.06,transparent:true,opacity:0.28,clearcoat:1,clearcoatRoughness:0.08,side:THREE.DoubleSide});
  var body=new THREE.Mesh(new THREE.LatheGeometry(pts,72),glass);group.add(body);
  var lpts=[];
  [[0,0.06],[0.84,0.06],[0.97,0.2],[1.0,0.55],[1.0,1.85],[0.92,2.18],[0.55,2.4],[0,2.46]].forEach(function(p){lpts.push(new THREE.Vector2(p[0],p[1]));});
  var liquidMat=new THREE.MeshPhysicalMaterial({color:SCENTS[current].liquid,metalness:0.1,roughness:0.18,clearcoat:0.7,emissive:SCENTS[current].liquid,emissiveIntensity:0.12});
  group.add(new THREE.Mesh(new THREE.LatheGeometry(lpts,72),liquidMat));
  /* gold neck + cap */
  var gold=new THREE.MeshStandardMaterial({color:0xe8b45a,metalness:0.82,roughness:0.3});
  var neck=new THREE.Mesh(new THREE.CylinderGeometry(0.37,0.37,0.3,48),gold);neck.position.y=3.06;group.add(neck);
  var cap=new THREE.Mesh(new THREE.CylinderGeometry(0.58,0.62,0.95,8),gold);cap.position.y=3.68;group.add(cap);
  var capTop=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.58,0.18,8),gold);capTop.position.y=4.24;group.add(capTop);
  /* label */
  var lc=document.createElement('canvas');lc.width=512;lc.height=320;
  var g=lc.getContext('2d');
  g.fillStyle='#f5eedd';g.fillRect(0,0,512,320);
  g.strokeStyle='#b57e2e';g.lineWidth=6;g.strokeRect(18,18,476,284);
  g.fillStyle='#241703';g.textAlign='center';
  g.font='900 92px Cairo, sans-serif';g.fillText('دار العود',256,148);
  g.font='700 40px Manrope, sans-serif';g.fillStyle='#8a6420';g.fillText('D A R   A L   O U D',256,222);
  g.font='600 30px Manrope, sans-serif';g.fillText('EAU DE PARFUM',256,272);
  var labelTex=new THREE.CanvasTexture(lc);labelTex.anisotropy=4;
  var label=new THREE.Mesh(
    new THREE.CylinderGeometry(1.115,1.115,1.15,48,1,true,-0.72,1.44),
    new THREE.MeshStandardMaterial({map:labelTex,roughness:0.55,metalness:0.05}));
  label.position.y=1.18;label.rotation.y=0;group.add(label);
  /* pedestal + rings */
  var ped=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.95,0.28,72),
    new THREE.MeshStandardMaterial({color:0x241a38,metalness:0.65,roughness:0.32}));
  ped.position.y=-0.16;group.add(ped);
  var trim=new THREE.Mesh(new THREE.TorusGeometry(1.78,0.035,16,120),gold);
  trim.rotation.x=Math.PI/2;trim.position.y=-0.03;group.add(trim);
  var ringMat=new THREE.MeshStandardMaterial({color:SCENTS[current].glow,metalness:0.8,roughness:0.25,emissive:SCENTS[current].glow,emissiveIntensity:0.35});
  var ring1=new THREE.Mesh(new THREE.TorusGeometry(2.35,0.028,16,160),ringMat);
  ring1.rotation.set(1.15,0.3,0);ring1.position.y=2.0;group.add(ring1);
  var ring2=new THREE.Mesh(new THREE.TorusGeometry(2.7,0.02,16,160),ringMat);
  ring2.rotation.set(1.35,-0.4,0.2);ring2.position.y=2.0;group.add(ring2);
  /* gold dust particles */
  var N=420,pos=new Float32Array(N*3);
  for(var i=0;i<N;i++){var r=2.4+Math.random()*3.4,a=Math.random()*Math.PI*2;
    pos[i*3]=Math.cos(a)*r;pos[i*3+1]=Math.random()*5.4-0.4;pos[i*3+2]=Math.sin(a)*r-0.6;}
  var pgeo=new THREE.BufferGeometry();
  pgeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var dust=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0xf0c97a,size:0.045,transparent:true,opacity:0.75,depthWrite:false}));
  scene.add(dust);
  group.position.y=-1.55;

  var targetRotY=0.15,rotY=0.15,vel=0,dragging=false,lastX=0,lastT=0,idle=0;
  var targetLiquid=new THREE.Color(SCENTS[current].liquid);
  var targetGlow=new THREE.Color(SCENTS[current].glow);

  function resize(){
    var w=canvas.clientWidth||stage.clientWidth,h=canvas.clientHeight||stage.clientHeight;
    if(!w||!h)return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    var wide=w>900;
    group.position.x=wide?(document.documentElement.dir==='rtl'?-1.85:1.85):0;
    group.position.y=wide?-1.55:-1.85;
    camera.position.z=wide?10.4:10.2;
    camera.updateProjectionMatrix();
  }
  window.__scene3d={
    resize:resize,
    setScent:function(s){targetLiquid.setHex(s.liquid);targetGlow.setHex(s.glow);vel+=0.14;},
    rotation:function(){return rotY;}
  };
  canvas.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;lastT=performance.now();vel=0;idle=0;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',function(e){
    if(!dragging)return;
    var dx=e.clientX-lastX,now=performance.now();
    targetRotY+=dx*0.012;
    vel=dx*0.012/Math.max(1,(now-lastT)/16.7);
    lastX=e.clientX;lastT=now;idle=0;
  });
  function endDrag(){dragging=false;}
  canvas.addEventListener('pointerup',endDrag);
  canvas.addEventListener('pointercancel',endDrag);

  var visible=true,raf=0,last=performance.now();
  function frame(now){
    raf=requestAnimationFrame(frame);
    var dt=Math.min(50,now-last);last=now;
    idle+=dt;
    if(!dragging){
      if(Math.abs(vel)>0.0004){targetRotY+=vel;vel*=0.94;}
      else if(idle>2600){targetRotY+=dt*0.00035;}
    }
    rotY+=(targetRotY-rotY)*(1-Math.exp(-dt*0.014));
    group.rotation.y=rotY;
    group.position.y+=( (canvas.clientWidth>900?-1.55:-1.85)+Math.sin(now*0.0011)*0.09 - group.position.y)*0.06;
    ring1.rotation.z+=dt*0.00016;ring2.rotation.z-=dt*0.00011;
    dust.rotation.y+=dt*0.00003;
    liquidMat.color.lerp(targetLiquid,0.06);
    liquidMat.emissive.lerp(targetLiquid,0.06);
    ringMat.color.lerp(targetGlow,0.06);ringMat.emissive.lerp(targetGlow,0.06);
    rim.color.lerp(targetGlow,0.06);
    renderer.render(scene,camera);
  }
  function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!document.hidden)start();else stop();},{threshold:0.04}).observe(stage);
  }else start();
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(visible)start();});
  window.addEventListener('resize',resize);
  resize();start();
})();

loadState();
renderScentCard();renderGrid();renderBag();
