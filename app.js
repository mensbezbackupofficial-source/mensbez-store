const WA='8801904525558',ZONES={'ঢাকার ভিতরে':60,'ঢাকার বাইরে':120},
CATS={MENS:{'Shirt':['Full Sleeve Shirt','Half Sleeve Shirt'],'T-Shirt':['Full Sleeve T-shirt','Half Sleeve T-shirt'],'Drop Shoulder':[],'Pants':['Twill Pant','Denim Pant','Cargo Pant','Formal Pant','Shorts Pant','Trousers'],'Polo':['Full Sleeve Polo','Half Sleeve Polo'],'Tang Top':[],'Panja':[],'Ethnic Wear':['Panjabi','Kabli','Fatua','Pajama','Waistcoat'],'Winters':['Jackets','Blazers','Sweaters And Sweatshirts','Hoodies'],'Accessories':['Belts','Wallets','Ties','Innerwear','Caps','Watchs']},WOMENS:{},KIDS:{}},
$=s=>document.querySelector(s),
tk=n=>'৳'+Number(n).toLocaleString('bn-BD'),
esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
PH='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#ececec"/><text x="200" y="260" font-size="44" font-weight="900" text-anchor="middle" fill="#e10600" font-family="sans-serif">MENSBEZ</text></svg>'),
img=s=>esc(s||PH),
link=k=>`${location.origin}${location.pathname}?product=${encodeURIComponent(k)}`,
norm=p=>({...p,images:p.images||[],keyFeatures:p.keyFeatures||[],variants:{colors:[],sizes:[],...p.variants}}),
card=p=>`<article class="card rv"><div class="ph"><img src="${img(p.images[0])}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=PH"><span class="pt">${tk(p.price)}</span></div><div class="ci"><small>${esc(p.sku)} | ${esc(p.productType)}</small><h3>${esc(p.name)}</h3><small>রং: ${esc(p.variants.colors.join(', ')||'—')}<br>সাইজ: ${esc(p.variants.sizes.join(', ')||'—')}</small><div class="ca"><button class="btn o" data-v="${esc(p.sku)}">বিস্তারিত দেখুন</button><button class="btn" data-a="${esc(p.sku)}">+ Add to Cart</button></div></div></article>`;
let P=[],C=[],F={m:'',s:'',t:'',q:''},cur,sel;
const uniq=a=>[...new Set(a.filter(Boolean))],
find=k=>P.find(p=>p.sku===k),
save=()=>{localStorage.setItem('mb_cart',JSON.stringify(C));$('#cc').textContent=C.reduce((a,i)=>a+i.q,0)},
toast=m=>{const t=$('#ts');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2200)},
tot=()=>({s:C.reduce((a,i)=>a+find(i.sku).price*i.q,0),f:ZONES[$('#zn').value]||0}),
closeAll=()=>{document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));if(location.search)history.replaceState(null,'',location.pathname)};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
io='IntersectionObserver'in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null,
watch=r=>r.querySelectorAll('.rv:not(.in)').forEach(e=>io?io.observe(e):e.classList.add('in')),
LOOKS=[{n:'01',t:'অফিস থেকে আড্ডা',s:'ক্লিন লাইন, নরম কটন। সকাল থেকে রাত পর্যন্ত এক লুক।',m:'MENS',sub:'Shirt',tag:'শার্ট কালেকশন'},
{n:'02',t:'শীতের রাত',s:'ফ্লিস আর লেয়ারিং। ঠান্ডায়ও স্টাইল অটুট।',m:'MENS',sub:'Winters',tag:'উইন্টার কালেকশন'},
{n:'03',t:'উৎসবের রঙ',s:'সূক্ষ্ম এমব্রয়ডারি, ঐতিহ্যের নতুন ছোঁয়া।',m:'MENS',sub:'Ethnic Wear',tag:'এথনিক কালেকশন'}],
PANELS=[{n:'04',t:'WOMENS',s:'প্রতিদিনের আরাম, নতুন ডিজাইন।',m:'WOMENS'},{n:'05',t:'KIDS',s:'ছোটদের জন্য নরম ও রঙিন।',m:'KIDS'}],
MQ=['New Drops','MENS','WOMENS','KIDS','MENSBEZ','শার্ট','পাঞ্জাবি','হুডি','WhatsApp অর্ডার'];
function go(m,sub){F={m:m||'',s:sub||'',t:'',q:''};$('#q').value='';fill();render();$('#catalog').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
const nav=e=>{const b=e.target.closest('[data-go],[data-v]');if(!b)return;b.dataset.v!==undefined?openP(b.dataset.v):go(b.dataset.go,b.dataset.sub)};
function lbInit(){
 const im=s=>`<img src="${img(s)}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=PH">`,
 pk=l=>P.find(p=>p.mainCategory===l.m&&(!l.sub||p.subCategory===l.sub))||P.find(p=>p.mainCategory===l.m)||P[0],
 hp=P.find(p=>p.images.length),h=$('#hi'),w=MQ.map(x=>`<span>${esc(x)}</span>`).join('');
 $('#mt').innerHTML=w+w;
 if(hp){h.onload=()=>h.classList.add('on');h.onerror=()=>h.remove();h.src=hp.images[0]}
 $('#looks').innerHTML='<div class="sh rv"><small>Campaign</small><h2>LOOKBOOK</h2></div>'+LOOKS.map((l,i)=>{const p=pk(l);return `<article class="lk rv${i%2?' rev':''}"><div class="lm">${im(p&&p.images[0])}</div><div class="lt"><span class="ln">LOOK ${l.n}</span><h3>${esc(l.t)}</h3><p>${esc(l.s)}</p><div class="la"><button class="btn" data-go="${esc(l.m)}" data-sub="${esc(l.sub)}">${esc(l.tag)} দেখুন</button>${p?`<button class="btn o" data-v="${esc(p.sku)}">বিস্তারিত দেখুন</button>`:''}</div></div></article>`}).join('');
 $('#split').innerHTML=PANELS.map(l=>{const p=pk(l);return `<div class="pn rv"><div class="lm">${im(p&&p.images[0])}</div><div class="pc"><span class="ln">LOOK ${l.n}</span><h3>${esc(l.t)}</h3><p>${esc(l.s)}</p><div class="la"><button class="btn" data-go="${esc(l.m)}">কালেকশন দেখুন</button></div></div></div>`}).join('');
 watch(document)}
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
function openP(k){
 const p=find(k);if(!p)return;cur=p;
 sel={c:p.variants.colors.length===1?p.variants.colors[0]:'',s:p.variants.sizes.length===1?p.variants.sizes[0]:'',q:1,i:0};
 history.replaceState(null,'','?product='+encodeURIComponent(k));drawP();$('#pm').classList.add('on')}
function drawP(){
 const p=cur,im=p.images.length?p.images:[''],
 opt=(a,k)=>a.length?a.map(x=>`<button class="opt${sel[k]===x?' on':''}" data-${k}="${esc(x)}">${esc(x)}</button>`).join(''):'<small>প্রযোজ্য নয়</small>',
 er='onerror="this.onerror=null;this.src=PH"';
 $('#pb').innerHTML=`<div class="det"><div class="gal"><img id="mi" src="${img(im[sel.i])}" alt="${esc(p.name)}" ${er}><div class="th">${im.map((s,i)=>`<img src="${img(s)}" data-i="${i}" class="${i===sel.i?'on':''}" alt="" ${er}>`).join('')}</div></div><div class="inf"><small>${esc(p.sku)} | ${esc([p.mainCategory,p.subCategory,p.productType].filter(Boolean).join(' / '))}</small><h2>${esc(p.name)}</h2><div class="pr">${tk(p.price)}</div><h4>রং</h4><div class="op">${opt(p.variants.colors,'c')}</div><h4>সাইজ</h4><div class="op">${opt(p.variants.sizes,'s')}</div><h4>পরিমাণ</h4><div class="q"><button data-q="-1">−</button><b>${sel.q}</b><button data-q="1">+</button></div><h4>বিবরণ</h4><p>${esc(p.description)}</p>${p.keyFeatures.length?`<h4>মূল বৈশিষ্ট্য</h4><ul>${p.keyFeatures.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`:''}<div class="ca"><button class="btn" id="ma">Add to Cart</button><button class="btn k" id="mk">Copy Product Link</button></div></div></div>`}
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
 fill();rc();lbInit();
 if(err)$('#grid').innerHTML='<p class="empty">পণ্যের তালিকা লোড করা যায়নি। পরে আবার চেষ্টা করুন।</p>';else render();
 $('#mn').onclick=e=>{const m=e.target.dataset.m;if(m===undefined)return;F.m=m;F.s=F.t='';fill();render()};
 $('#fs').onchange=e=>{F.s=e.target.value;F.t='';fill();render()};
 $('#ft').onchange=e=>{F.t=e.target.value;render()};
 $('#q').oninput=e=>{F.q=e.target.value.trim().toLowerCase();render()};
 $('#grid').onclick=e=>{const d=e.target.dataset;d.v?openP(d.v):d.a&&quick(d.a)};
 ['#hero','#looks','#split'].forEach(s=>$(s).onclick=nav);
 $('#cb').onclick=()=>{rc();$('#cm').classList.add('on')};
 $('#zn').onchange=rc;
 $('#pb').onclick=e=>{const t=e.target,d=t.dataset;
  if(d.c!==undefined)sel.c=d.c;else if(d.s!==undefined)sel.s=d.s;else if(d.q)sel.q=Math.max(1,sel.q+ +d.q);else if(d.i!==undefined)sel.i=+d.i;
  else if(t.id==='ma'){if(cur.variants.colors.length&&!sel.c)return toast('রং বেছে নিন');if(cur.variants.sizes.length&&!sel.s)return toast('সাইজ বেছে নিন');return add(cur,sel.c||'—',sel.s||'—',sel.q)}
  else if(t.id==='mk'){const l=link(cur.sku);return(navigator.clipboard?.writeText(l)||Promise.reject()).then(()=>toast('লিংক কপি হয়েছে')).catch(()=>prompt('লিংক কপি করুন:',l))}
  else return;
  drawP()};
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
 const k=new URLSearchParams(location.search).get('product');if(k)openP(k)}
if(document.body.dataset.page==='store')init();
