/* Image slots. Set src (e.g. 'images/hero.jpg') to pin a photo to one slot.
   Empty src = an unused product photo matching the slot, otherwise a slot-specific placeholder (never the same fallback twice). */
const MEDIA_CONFIG={
hero:{src:'',ph:['#000','#e10600','HERO']},
look01:{src:'',m:'MENS',sub:'Shirt',ph:['#e10600','#fff','LOOK 01']},
look02:{src:'',m:'MENS',sub:'Winters',ph:['#fff','#000','LOOK 02']},
look03:{src:'',m:'MENS',sub:'Ethnic Wear',ph:['#000','#fff','LOOK 03']},
womens:{src:'',m:'WOMENS',ph:['#fff','#e10600','WOMENS']},
kids:{src:'',m:'KIDS',ph:['#e10600','#000','KIDS']},
product:{src:''}},
SLOT={},
slotPH=k=>{const [b,f,l]=MEDIA_CONFIG[k].ph;return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="${b}"/><path d="M-20 520L260-20h70L50 520z" fill="${f}" opacity=".12"/><text x="200" y="250" font-size="46" font-weight="900" text-anchor="middle" fill="${f}" font-family="sans-serif">MENSBEZ</text><text x="200" y="292" font-size="22" letter-spacing="6" text-anchor="middle" fill="${f}" font-family="sans-serif">${l}</text></svg>`)},
resolveSlots=()=>{const used=new Set(),all=P.flatMap(p=>p.images.map(i=>({p,i})));Object.keys(MEDIA_CONFIG).forEach(k=>{const c=MEDIA_CONFIG[k];if(k==='product')return;let s=c.src;if(!s){const x=all.find(x=>!used.has(x.i)&&(!c.m||x.p.mainCategory===c.m)&&(!c.sub||x.p.subCategory===c.sub));s=x&&x.i}if(s)used.add(s);SLOT[k]=s||slotPH(k)})};
const WA='8801904525558',ZONES={'ঢাকার ভিতরে':60,'ঢাকার বাইরে':120},
CATS={MENS:{'Shirt':['Full Sleeve Shirt','Half Sleeve Shirt'],'T-Shirt':['Full Sleeve T-shirt','Half Sleeve T-shirt'],'Drop Shoulder':[],'Pants':['Twill Pant','Denim Pant','Cargo Pant','Formal Pant','Shorts Pant','Trousers'],'Polo':['Full Sleeve Polo','Half Sleeve Polo'],'Tang Top':[],'Panja':[],'Ethnic Wear':['Panjabi','Kabli','Fatua','Pajama','Waistcoat'],'Winters':['Jackets','Blazers','Sweaters And Sweatshirts','Hoodies'],'Accessories':['Belts','Wallets','Ties','Innerwear','Caps','Watchs']},WOMENS:{},KIDS:{}},
$=s=>document.querySelector(s),
tk=n=>'৳'+Number(n).toLocaleString('bn-BD'),
esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
PH=MEDIA_CONFIG.product.src||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#ececec"/><text x="200" y="260" font-size="44" font-weight="900" text-anchor="middle" fill="#e10600" font-family="sans-serif">MENSBEZ</text></svg>'),
img=s=>esc(s||PH),
link=k=>`${location.origin}${location.pathname}?product=${encodeURIComponent(k)}`,
norm=p=>({...p,images:p.images||[],keyFeatures:p.keyFeatures||[],variants:{colors:[],sizes:[],...p.variants}}),
card=p=>`<article class="card rv"><div class="ph" data-v="${esc(p.sku)}" data-cur="[VIEW]"><img src="${img(p.images[0])}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=PH"><span class="pt">${tk(p.price)}</span></div><div class="ci" data-cur="[SKU ${esc(p.sku)}]"><small>${esc(p.sku)} | ${esc(p.productType)}</small><h3>${esc(p.name)}</h3><small>রং: ${esc(p.variants.colors.join(', ')||'—')}<br>সাইজ: ${esc(p.variants.sizes.join(', ')||'—')}</small><div class="ca"><button class="btn o" data-v="${esc(p.sku)}">বিস্তারিত দেখুন</button><button class="btn" data-a="${esc(p.sku)}">+ Add to Cart</button></div></div></article>`;
let P=[],C=[],F={m:'',s:'',t:'',q:''},cur,sel;
const uniq=a=>[...new Set(a.filter(Boolean))],
find=k=>P.find(p=>p.sku===k),
save=()=>{localStorage.setItem('mb_cart',JSON.stringify(C));$('#cc').textContent=C.reduce((a,i)=>a+i.q,0)},
toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)},
tot=()=>({s:C.reduce((a,i)=>a+find(i.sku).price*i.q,0),f:ZONES[$('#zn').value]||0}),
closeAll=()=>{const d=()=>{document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));if(location.search)history.replaceState(null,'',location.pathname)},p=$('#pm');p&&p.classList.contains('on')?fx(d):d()};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
io='IntersectionObserver'in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null,
watch=r=>r.querySelectorAll('.rv:not(.in)').forEach(e=>io?io.observe(e):e.classList.add('in')),
LOOKS=[{n:'01',t:'অফিস থেকে আড্ডা',s:'ক্লিন লাইন, নরম কটন। সকাল থেকে রাত পর্যন্ত এক লুক।',m:'MENS',sub:'Shirt',tag:'শার্ট কালেকশন'},
{n:'02',t:'শীতের রাত',s:'ফ্লিস আর লেয়ারিং। ঠান্ডায়ও স্টাইল অটুট।',m:'MENS',sub:'Winters',tag:'উইন্টার কালেকশন'},
{n:'03',t:'উৎসবের রঙ',s:'সূক্ষ্ম এমব্রয়ডারি, ঐতিহ্যের নতুন ছোঁয়া।',m:'MENS',sub:'Ethnic Wear',tag:'এথনিক কালেকশন'}],
PANELS=[{n:'04',t:'WOMENS',s:'প্রতিদিনের আরাম, নতুন ডিজাইন।',m:'WOMENS'},{n:'05',t:'KIDS',s:'ছোটদের জন্য নরম ও রঙিন।',m:'KIDS'}],
MQ=['New Drops','MENS','WOMENS','KIDS','MENSBEZ','শার্ট','পাঞ্জাবি','হুডি','WhatsApp অর্ডার'];
/* red curtain wipe: covers the swap at ~210ms, total ~420ms, never blocks input */
function fx(cb){const c=$('#ct');if(RM||!c||!c.animate){cb();return}
 c.getAnimations().forEach(x=>x.cancel());
 c.animate([{transform:'translate3d(0,100%,0)'},{transform:'translate3d(0,0,0)',offset:.5},{transform:'translate3d(0,-100%,0)'}],{duration:420,easing:'cubic-bezier(.7,0,.2,1)'});
 clearTimeout(fx.h);fx.h=setTimeout(cb,210)}
function go(m,sub){fx(()=>{F={m:m||'',s:sub||'',t:'',q:''};$('#q').value='';fill();render();$('#catalog').scrollIntoView({behavior:'instant',block:'start'})})}
const nav=e=>{const b=e.target.closest('[data-go],[data-v]');if(!b)return;b.dataset.v!==undefined?openP(b.dataset.v):go(b.dataset.go,b.dataset.sub)};
function lbInit(){
 const w=MQ.map(x=>`<span>${esc(x)}</span>`).join(''),h=$('#hi'),K=['look01','look02','look03','womens','kids'],
 L=[...LOOKS,...PANELS].map((l,i)=>({...l,k:K[i]}));
 $('#mt').innerHTML=w+w;resolveSlots();
 h.onload=()=>h.classList.add('on');h.onerror=()=>{h.onerror=null;h.src=slotPH('hero')};h.src=SLOT.hero;
 $('#looks').innerHTML='<div class="sh rv"><small>Campaign</small><h2>LOOKBOOK</h2><div class="lbn"><button type="button" data-lb="-1" aria-label="আগের">‹</button><button type="button" data-lb="1" aria-label="পরের">›</button></div></div><div class="lbx" id="lbx" aria-label="Lookbook">'+L.map(l=>`<article class="lc" tabindex="0" role="button" data-go="${esc(l.m)}" data-sub="${esc(l.sub||'')}" data-cur="[LOOK ${esc(l.n)}]"><div class="lm"><img src="${esc(SLOT[l.k])}" alt="" draggable="false" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=slotPH('${l.k}')"></div><div class="lt"><span class="ln">LOOK ${esc(l.n)}</span><h3>${esc(l.t)}</h3><p>${esc(l.s)}</p><span class="btn">${esc(l.tag||l.m+' কালেকশন')} দেখুন</span></div></article>`).join('')+'</div>';
 const tr=$('#lbx'),cs=[...tr.children];let dn=0,sx=0,sl=0,mv=0,fr=0;
 const act=()=>{fr=0;const r=tr.getBoundingClientRect(),c=r.left+r.width/2;let b=null,bd=1e9;cs.forEach(el=>{const q=el.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-c);if(d<bd){bd=d;b=el}});cs.forEach(el=>el.classList.toggle('act',el===b))};
 tr.addEventListener('scroll',()=>fr||(fr=requestAnimationFrame(act)),{passive:true});act();
 tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;dn=1;mv=0;sx=e.clientX;sl=tr.scrollLeft});
 addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;if(Math.abs(d)>5){mv=1;tr.classList.add('drag')}tr.scrollLeft=sl-d});
 addEventListener('pointerup',()=>{if(dn){dn=0;tr.classList.remove('drag')}});
 tr.addEventListener('click',e=>{if(mv){e.preventDefault();e.stopPropagation();mv=0}},true);
 const step=d=>tr.scrollBy({left:d*(cs[0].offsetWidth+16),behavior:RM?'auto':'smooth'});
 $('#looks').addEventListener('click',e=>{const b=e.target.closest('[data-lb]');b&&step(+b.dataset.lb)});
 tr.addEventListener('keydown',e=>{const c=e.target.closest('.lc');if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);else if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go(c.dataset.go,c.dataset.sub)}});
 watch(document)}
function ink(sec){
 const cv=sec.querySelector('canvas.ink');if(!cv||RM)return;
 const x=cv.getContext('2d'),mk=document.createElement('canvas'),m=mk.getContext('2d'),tx=document.createElement('canvas'),t=tx.getContext('2d'),
 K=sec.id==='hero'?['#8f0400','#e10600']:['#e10600','#000'];
 let w=1,h=1,s=1,pt=null,on=0,lm=0,vis=true;
 const draw=()=>{t.globalAlpha=1;t.fillStyle=K[0];t.fillRect(0,0,w,h);t.strokeStyle=K[1];t.lineWidth=2*s;t.globalAlpha=.6;for(let i=-h;i<w;i+=16*s){t.beginPath();t.moveTo(i,h);t.lineTo(i+h,0);t.stroke()}
  t.globalAlpha=.16;t.fillStyle='#fff';t.font=`${64*s}px "Archivo Black",sans-serif`;t.save();t.rotate(-.2);for(let r=0;r<(h+.2*w)/(70*s)+2;r++)t.fillText('MENSBEZ   MENSBEZ   MENSBEZ   MENSBEZ   MENSBEZ   MENSBEZ',(r%2?-120:-20)*s,r*70*s);t.restore();t.globalAlpha=1},
 size=()=>{const r=sec.getBoundingClientRect();s=Math.min(devicePixelRatio||1,1.5)*.7;w=cv.width=mk.width=tx.width=Math.max(1,Math.round(r.width*s));h=cv.height=mk.height=tx.height=Math.max(1,Math.round(r.height*s));draw()},
 dab=(a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(d/(5*s)));
  for(let i=1;i<=n;i++){const k=i/n,X=a.x+(b.x-a.x)*k,Y=a.y+(b.y-a.y)*k,r=(22+Math.min(d/s,50)*.9+Math.random()*12)*s,g=m.createRadialGradient(X,Y,0,X,Y,r);
   g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.7)');g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.beginPath();m.arc(X,Y,r,0,6.3);m.fill();
   if(d/s>24&&Math.random()<.35){const q=(3+Math.random()*7)*s;m.fillStyle='rgba(0,0,0,.85)';m.beginPath();m.arc(X+(Math.random()-.5)*r*2.4,Y+(Math.random()-.5)*r*2.4,q,0,6.3);m.fill()}}},
 frame=()=>{m.globalCompositeOperation='destination-out';m.fillStyle='rgba(0,0,0,.04)';m.fillRect(0,0,w,h);m.globalCompositeOperation='source-over';
  x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.drawImage(tx,0,0);x.globalCompositeOperation='destination-in';x.drawImage(mk,0,0);x.globalCompositeOperation='source-over';
  if(performance.now()-lm>3200||!vis||document.hidden){on=0;m.clearRect(0,0,w,h);x.clearRect(0,0,w,h);return}requestAnimationFrame(frame)},
 hit=(cx,cy)=>{const r=sec.getBoundingClientRect(),p={x:(cx-r.left)*s,y:(cy-r.top)*s};dab(pt||p,p);pt=p;lm=performance.now();if(!on){on=1;requestAnimationFrame(frame)}},
 tc=e=>{const q=e.touches[0];q&&hit(q.clientX,q.clientY)};
 size();new ResizeObserver(size).observe(sec);document.fonts&&document.fonts.ready.then(draw);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(sec);
 sec.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')hit(e.clientX,e.clientY)},{passive:true});
 sec.addEventListener('pointerleave',()=>{pt=null});
 sec.addEventListener('touchstart',e=>{pt=null;tc(e)},{passive:true});sec.addEventListener('touchmove',tc,{passive:true});sec.addEventListener('touchend',()=>{pt=null})}
function cursorInit(){
 if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 const c=$('#cur'),lb=c.querySelector('span');let X=0,Y=0,gx=0,gy=0,on=0,raf=0;
 const loop=()=>{X+=(gx-X)*(RM?1:.22);Y+=(gy-Y)*(RM?1:.22);c.style.transform=`translate3d(${X}px,${Y}px,0)`;raf=Math.abs(gx-X)>.1||Math.abs(gy-Y)>.1?requestAnimationFrame(loop):0};
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;gx=e.clientX;gy=e.clientY;if(!on){on=1;X=gx;Y=gy;c.classList.add('on')}raf||(raf=requestAnimationFrame(loop))},{passive:true});
 document.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('[data-cur]');lb.textContent=t?t.dataset.cur:'';c.classList.toggle('lb',!!t)});
 document.documentElement.addEventListener('mouseleave',()=>{on=0;c.classList.remove('on')})}
function syncP(){
 document.querySelectorAll('#pb [data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c===sel.c));
 document.querySelectorAll('#pb [data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===sel.s));
 $('#qv').textContent=sel.q;
 const im=cur.images.length?cur.images:[''],m=$('#mi');
 if(m.dataset.i!==String(sel.i)){m.dataset.i=sel.i;m.src=im[sel.i]||PH;m.classList.remove('sw');void m.offsetWidth;m.classList.add('sw')}
 document.querySelectorAll('#pb .th img').forEach((t,n)=>t.classList.toggle('on',n===sel.i))}
function fill(){
 const m=F.m,ps=P.filter(p=>!m||p.mainCategory===m),
 subs=uniq([...(m?Object.keys(CATS[m]||{}):Object.values(CATS).flatMap(Object.keys)),...ps.map(p=>p.subCategory)]),
 ts=uniq(F.s?[...(CATS[m]?.[F.s]||[]),...ps.filter(p=>p.subCategory===F.s).map(p=>p.productType)]:[...Object.values(CATS[m]||{}).flat(),...ps.map(p=>p.productType)]),
 o=(a,v,all)=>`<option value="">${all}</option>`+a.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
 $('#fs').innerHTML=o(subs,F.s,'সব সাব-ক্যাটেগরি');$('#ft').innerHTML=o(ts,F.t,'সব ধরন');
 document.querySelectorAll('#mn button').forEach(b=>b.classList.toggle('on',b.dataset.m===m))}
function render(){
 const l=P.filter(p=>(!F.m||p.mainCategory===F.m)&&(!F.s||p.subCategory===F.s)&&(!F.t||p.productType===F.t)&&(!F.q||[p.name,p.sku,p.productType].join(' ').toLowerCase().includes(F.q)));
 $('#grid').innerHTML=l.length?l.map(p=>card(p)).join(''):'<p class="empty">কোনো পণ্য পাওয়া যায়নি। অন্য ক্যাটেগরি বা শব্দ দিয়ে খুঁজুন।</p>';
 $('#cnt').textContent=l.length+' টি পণ্য';watch($('#grid'))}
function openP(k,quiet){
 const p=find(k);if(!p)return;cur=p;
 sel={c:p.variants.colors.length===1?p.variants.colors[0]:'',s:p.variants.sizes.length===1?p.variants.sizes[0]:'',q:1,i:0};
 history.replaceState(null,'','?product='+encodeURIComponent(k));const show=()=>{drawP();$('#pm').classList.add('on')};quiet?show():fx(show)}
function drawP(){
 const p=cur,im=p.images.length?p.images:[''],
 opt=(a,k)=>a.length?a.map(x=>`<button class="opt${sel[k]===x?' on':''}" data-${k}="${esc(x)}">${esc(x)}</button>`).join(''):'<small>প্রযোজ্য নয়</small>',
 er='onerror="this.onerror=null;this.src=PH"';
 $('#pb').innerHTML=`<div class="det"><div class="gal"><img id="mi" data-i="${sel.i}" src="${img(im[sel.i])}" alt="${esc(p.name)}" ${er}><div class="th">${im.map((s,i)=>`<img src="${img(s)}" data-i="${i}" class="${i===sel.i?'on':''}" alt="" ${er}>`).join('')}</div></div><div class="inf"><small>${esc(p.sku)} | ${esc([p.mainCategory,p.subCategory,p.productType].filter(Boolean).join(' / '))}</small><h2>${esc(p.name)}</h2><div class="pr">${tk(p.price)}</div><h4>রং</h4><div class="op">${opt(p.variants.colors,'c')}</div><h4>সাইজ</h4><div class="op">${opt(p.variants.sizes,'s')}</div><h4>পরিমাণ</h4><div class="q"><button data-q="-1">−</button><b id="qv">${sel.q}</b><button data-q="1">+</button></div><h4>বিবরণ</h4><p>${esc(p.description)}</p>${p.keyFeatures.length?`<h4>মূল বৈশিষ্ট্য</h4><ul>${p.keyFeatures.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}<div class="ca"><button class="btn wa" id="mw">WhatsApp Order</button><button class="btn o" id="ma">Add to Cart</button><button class="btn k" id="mk">Copy Product Link</button></div></div></div>`}
function add(p,c,s,q){const k=p.sku+'|'+c+'|'+s,i=C.find(x=>x.k===k);i?i.q+=q:C.push({k,sku:p.sku,c,s,q});save();toast('কার্টে যোগ হয়েছে')}
function quick(k){const p=find(k),v=p.variants;if(v.colors.length>1||v.sizes.length>1){openP(k);return toast('রং ও সাইজ বেছে নিন')}add(p,v.colors[0]||'—',v.sizes[0]||'—',1)}
function rc(){
 $('#ci').innerHTML=C.length?C.map((i,n)=>{const p=find(i.sku);return `<div class="cr"><img src="${img(p.images[0])}" alt="" onerror="this.onerror=null;this.src=PH"><div><b>${esc(p.name)}</b><small>${esc(i.sku)} | রং: ${esc(i.c)} | সাইজ: ${esc(i.s)}</small><span>${i.q} × ${tk(p.price)} = ${tk(p.price*i.q)}</span><div class="q"><button data-n="${n}" data-d="-1">−</button><b>${i.q}</b><button data-n="${n}" data-d="1">+</button><button data-n="${n}" data-d="0">মুছুন</button></div></div></div>`}).join(''):'<p class="empty">কার্ট খালি। পছন্দের পণ্য যোগ করুন।</p>';
 const t=tot();$('#tt').innerHTML=`<div><span>সাবটোটাল</span><b>${tk(t.s)}</b></div><div><span>ডেলিভারি চার্জ</span><b>${tk(t.f)}</b></div><div class="g"><span>সর্বমোট</span><b>${tk(t.s+t.f)}</b></div>`}
async function init(){
 let err;
 if(io)document.body.classList.add('mo');
 try{P=(await(await fetch('products.json',{cache:'no-store'})).json()).map(norm)}catch{err=1}
 try{C=JSON.parse(localStorage.getItem('mb_cart'))||[]}catch{C=[]}
 C=C.filter(i=>find(i.sku));save();
 $('#zn').innerHTML='<option value="">ডেলিভারি এলাকা বাছুন *</option>'+Object.entries(ZONES).map(([z,f])=>`<option value="${z}">${z} (${tk(f)})</option>`).join('');
 $('#mn').innerHTML=['','MENS','WOMENS','KIDS'].map(m=>`<button data-m="${m}">${m||'সব পণ্য'}</button>`).join('');
 fill();rc();lbInit();document.querySelectorAll('.lbh').forEach(ink);cursorInit();
 if(err)$('#grid').innerHTML='<p class="empty">পণ্যের তালিকা লোড করা যায়নি। পরে আবার চেষ্টা করুন।</p>';else render();
 $('#mn').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;fx(()=>{F.m=m;F.s=F.t='';fill();render()})};
 $('#fs').onchange=e=>{F.s=e.target.value;F.t='';fill();render()};
 $('#ft').onchange=e=>{F.t=e.target.value;render()};
 $('#q').oninput=e=>{F.q=e.target.value.trim().toLowerCase();render()};
 $('#grid').onclick=e=>{const b=e.target.closest('[data-v],[data-a]');if(!b)return;const d=b.dataset;d.v?openP(d.v):quick(d.a)};
 ['#hero','#looks','#closing'].forEach(s=>$(s).onclick=nav);
 $('#cb').onclick=()=>{rc();$('#cm').classList.add('on')};
 $('#zn').onchange=rc;
 $('#pb').onclick=e=>{const t=e.target,d=t.dataset;
  if(d.c!==undefined)sel.c=d.c;else if(d.s!==undefined)sel.s=d.s;else if(d.q)sel.q=Math.max(1,sel.q+ +d.q);else if(d.i!==undefined)sel.i=+d.i;
  else if(t.id==='ma'){if(cur.variants.colors.length&&!sel.c)return toast('রং বেছে নিন');if(cur.variants.sizes.length&&!sel.s)return toast('সাইজ বেছে নিন');return add(cur,sel.c||'—',sel.s||'—',sel.q)}
  else if(t.id==='mw'){if(cur.variants.colors.length&&!sel.c)return toast('রং বেছে নিন');if(cur.variants.sizes.length&&!sel.s)return toast('সাইজ বেছে নিন');const m=`🛒 *MENSBEZ - নতুন অর্ডার*\n\n[${cur.sku}] ${cur.name} (${cur.productType})\nরং: ${sel.c||'—'} | সাইজ: ${sel.s||'—'}\n${sel.q} × ${tk(cur.price)} = ${tk(cur.price*sel.q)}\n${link(cur.sku)}\n\nডেলিভারি এলাকা ও ঠিকানা পরের মেসেজে দিচ্ছি।`;return void window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank','noopener,noreferrer')}
  else if(t.id==='mk'){const l=link(cur.sku);return(navigator.clipboard?.writeText(l)||Promise.reject()).then(()=>toast('লিংক কপি হয়েছে')).catch(()=>prompt('লিংক কপি করুন:',l))}
  else return;
  syncP()};
 $('#ci').onclick=e=>{const d=e.target.dataset;if(d.n===undefined)return;const i=C[+d.n];d.d==='0'?C.splice(+d.n,1):(i.q=Math.max(1,i.q+ +d.d));save();rc()};
 $('#ord').onclick=()=>{
  const n=$('#fn').value.trim(),ph=$('#fp').value.replace(/[\s-]/g,'').replace(/^\+?880/,'0'),ad=$('#fa').value.trim(),nt=$('#fx').value.trim(),z=$('#zn').value;
  if(!C.length)return toast('কার্ট খালি আছে');
  if(!n||!ad||!z||!/^01[3-9]\d{8}$/.test(ph))return toast('নাম, সঠিক মোবাইল নম্বর, এলাকা ও ঠিকানা দিন');
  const t=tot(),L=C.map((i,x)=>{const p=find(i.sku);return `${x+1}. [${p.sku}] ${p.name} (${p.productType})\n   রং: ${i.c} | সাইজ: ${i.s}\n   ${i.q} × ${tk(p.price)} = ${tk(p.price*i.q)}\n   ${link(p.sku)}`}).join('\n\n'),
  m=`🛒 *MENSBEZ - নতুন অর্ডার*\n\n${L}\n\n━━━━━━━━━━\nসাবটোটাল: ${tk(t.s)}\nডেলিভারি (${z}): ${tk(t.f)}\n*সর্বমোট: ${tk(t.s+t.f)}*\n\n👤 নাম: ${n}\n📞 মোবাইল: ${ph}\n📍 ঠিকানা: ${ad}\n📝 নোট: ${nt||'—'}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank','noopener,noreferrer')};
 document.querySelectorAll('.ov').forEach(o=>o.onclick=e=>{if(e.target===o||e.target.dataset.x!==undefined)closeAll()});
 document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());
 const k=new URLSearchParams(location.search).get('product');if(k)openP(k,1)}
if(document.body.dataset.page==='store')init();
