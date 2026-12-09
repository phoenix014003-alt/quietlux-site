{
/* ================= QUIET LUX ================= */
const N=36;
const QB=window.QB||'';
const HQ=k=>`${QB}img/hq/${k}.jpg`;
const CUT=k=>`${QB}img/cut/${k}.webp`;
const F=(k,i)=>`${QB}img/${k}/${String(i).padStart(2,'0')}.jpg`;
const S=(k,i)=>`${QB}img/${k}/s/${String(i).padStart(2,'0')}.jpg`;
const P=[
 {id:'palm',q:'Q/01',n:'Velvet Palm Hoodie',c:'hoodies',p:11111,col:['Aubergine','#4b2a55'],t:['new','sig'],ed:111,d:'Our signature piece. A tonal palm-boulevard print engineered across 240 GSM brushed fleece, from hood to hem, with a Q tag sewn into the side seam.'},
 {id:'neon',q:'Q/02',n:'Neon Bay Hoodie',c:'hoodies',p:9999,col:['Midnight','#2a1d4a'],t:['new'],ed:222,d:'Night skyline in electric magenta and violet, placement-printed so the city wraps from chest to sleeves. Heavyweight fleece, double-layer hood.'},
 {id:'lagoon',q:'Q/03',n:'Lagoon Hour Hoodie',c:'hoodies',p:8888,col:['Lagoon','#6fd3c7'],t:['new'],ed:222,d:'Turquoise sky melting into a coral sunset over the bay. All-over print on brushed-back fleece with a relaxed, dropped shoulder.'},
 {id:'sunset',q:'Q/04',n:'Sunset Strip Hoodie',c:'hoodies',p:8888,col:['Coral','#f0a48d'],t:['best'],ed:222,d:'Golden-hour palms and a glassy shoreline in peach and coral. Oversized fit, ribbed cuffs and a Q tag in the side seam.'},
 {id:'tee',q:'Q/05',n:'Shoreline Box Tee',c:'tees',p:5555,col:['Ivory','#efe6d6'],t:['best'],ed:333,d:'A boxy, heavyweight tee with a seafront panorama in soft ivory and blush. 240 GSM combed cotton with a mock collar.'}
];
const CAT={hoodies:'Hoodies',tees:'Tees'};
const SIZES=['S','M','L','XL','XXL'];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=n=>`<svg class="ico"><use href="#i-${n}"/></svg>`;
const byId=id=>P.find(p=>p.id===id);
const inr=n=>'₹'+n.toLocaleString('en-IN');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cart=store.get('ql-cart',[]).filter(l=>byId(l.id)),wish=new Set(store.get('ql-wish',[]).filter(byId));

/* ================= 360 spinner ================= */
const cache={};
function frames(k){if(!cache[k]){cache[k]=[];for(let i=1;i<=N;i++){const im=new Image();im.decoding='async';im.src=F(k,i);cache[k].push(im)}}return cache[k]}
let spinners=[];
function spinner(box,key,opt={}){
 const cv=box.querySelector('canvas'),ctx=cv.getContext('2d');let k=key,pk=null,fade=1,pos=0,alive=true,last=performance.now();frames(k);
 const speed=opt.speed||3.2;let W=0,H=0;
 const fit=()=>{const r=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=cv.width=Math.max(1,r.width*d);H=cv.height=Math.max(1,r.height*d)};fit();const ro=new ResizeObserver(fit);ro.observe(box);
 const ok=im=>im&&im.complete&&im.naturalWidth;
 const put=(im,a)=>{if(!ok(im))return;const s=Math.min(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;ctx.globalAlpha=a;ctx.drawImage(im,(W-w)/2,(H-h)/2,w,h)};
 const drawK=(kk,a)=>{const A=cache[kk],f=Math.floor(pos),i=((f%N)+N)%N,jn=(i+1)%N,t=pos-f;put(A[i],a);put(A[jn],a*t)};
 const loop=t=>{if(!alive||!document.body.contains(box)){ro.disconnect();return}const dt=Math.min(.05,(t-last)/1000);last=t;pos+=dt*speed;
  ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
  if(pk&&fade<1){fade=Math.min(1,fade+dt*2.2);drawK(pk,1-fade);drawK(k,fade)}else drawK(k,1);ctx.globalAlpha=1;requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 const api={set(nk){if(nk===k)return;pk=k;k=nk;fade=0;frames(k)},kill(){alive=false},get key(){return k}};
 spinners.push(api);return api}

/* ================= QR (decorative Q code) ================= */
function qrSVG(seed=7,sz=25){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;const m=[];for(let y=0;y<sz;y++){m[y]=[];for(let x=0;x<sz;x++)m[y][x]=r()>.52}
 const fin=(ox,oy)=>{for(let y=-1;y<8;y++)for(let x=-1;x<8;x++){const X=ox+x,Y=oy+y;if(X<0||Y<0||X>=sz||Y>=sz)continue;const on=(x>=0&&x<=6&&y>=0&&y<=6)&&(x==0||x==6||y==0||y==6||(x>=2&&x<=4&&y>=2&&y<=4));m[Y][X]=on}};
 fin(0,0);fin(sz-7,0);fin(0,sz-7);for(let y=sz-9;y<sz-4;y++)for(let x=sz-9;x<sz-4;x++){const a=x-(sz-9),b=y-(sz-9);m[y][x]=(a==0||a==4||b==0||b==4||(a==2&&b==2))}
 for(let y=9;y<16;y++)for(let x=9;x<16;x++)m[y][x]=false;
 let d='';for(let y=0;y<sz;y++)for(let x=0;x<sz;x++)if(m[y][x])d+=`M${x} ${y}h1v1h-1z`;
 return `<svg viewBox="-1 -1 ${sz+2} ${sz+2}" shape-rendering="crispEdges"><path d="${d}" fill="currentColor"/><g transform="translate(9.6 9.6)"><rect width="5.8" height="5.8" fill="var(--qbg,#fff)"/><path transform="translate(.9 .9) scale(.444)" d="M2 0h5v1H2zM1 1h1v1H1zM7 1h1v1H7zM0 2h1v4H0zM8 2h1v4H8zM1 6h1v1H1zM7 6h1v1H7zM2 7h5v1H2zM5 5h1v1H5zM6 6h1v1H6zM7 7h1v1H7zM8 8h1v1H8z" fill="currentColor"/></g></svg>`}

/* ================= card ================= */
function card(p){return `<article class="pc" data-id="${p.id}">
 <a class="pimg qimg" href="#p-${p.id}"><img src="${S(p.id,1)}" alt="${p.n}" loading="lazy" draggable="false"><span class="bdg">${p.q}</span><span class="spinhint">${ic('rotate')}360°</span></a>
 <button class="wl" aria-label="Add to wishlist">${ic('heart')}</button>
 <div class="pick" aria-hidden="true"><span>Select size</span><div>${SIZES.slice(0,4).map(s=>`<button data-size="${s}">${s}</button>`).join('')}</div></div>
 <div class="pinfo"><a href="#p-${p.id}"><h3>${p.n}</h3></a><div class="prow"><span class="price">${inr(p.p)}</span><span class="tb">${ic('cloud')}10 TB</span></div>
 <div class="dots"><i style="--c:${p.col[1]}" title="${p.col[0]}" class="on"></i><small>${p.col[0]} · Edition of ${p.ed}</small></div></div>
 <button class="atc">Add to basket ${ic('arrow')}</button></article>`}
function bindCardSpin(root=document){$$('.qimg',root).forEach(a=>{if(a.dataset.b)return;a.dataset.b=1;const id=a.closest('.pc').dataset.id,img=a.querySelector('img');let t,i=0;
 const pre=()=>{for(let k=1;k<=34;k+=3){const im=new Image();im.src=S(id,k)}};
 a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;pre();clearInterval(t);t=setInterval(()=>{i=(i+1)%12;img.src=S(id,i*3+1)},90)});
 a.addEventListener('pointerleave',()=>{clearInterval(t);i=0;img.src=S(id,1)})})}

/* ================= views ================= */
const app=$('#app');
function home(){const h=byId('palm');return `
<section class="hx" id="hero">
 <div class="hxbg"></div><div class="hxword" aria-hidden="true">QUIET LUX</div>
 <div class="ringwrap" id="ringwrap"><div class="ring" id="ring">${P.map(p=>`<a class="ri" href="#p-${p.id}" data-id="${p.id}"><img src="${CUT(p.id)}" alt="${p.n}" draggable="false"></a>`).join('')}</div></div>
 <div class="hxfloor"></div>
 <div class="hxtxt wrap"><small class="lbl">Wear the cloud · Collection 01</small><h1 class="vault"><span class="va">A private</span><span class="vb">10<i> </i>TB</span><span class="vc">vault in every tag.</span></h1><p>Scan the Q tag sewn into every piece and the vault is yours. Five numbered pieces, from ₹5,555.</p>
  <div class="hbtns"><a class="btn red" href="#shop">Shop the collection ${ic('arrow')}</a><a class="btn ghost" href="#the-q">Discover Q</a></div></div>
 <div class="hxnow" id="hxnow"><small class="lbl">In focus</small><b id="nowN">${h.n}</b><span id="nowP">${h.q} · ${inr(h.p)}</span></div>
</section>
<section class="strip"><div class="wrap sg"><span>${ic('cloud')}10 TB private cloud in every tag</span><span>${ic('truck')}Insured white-glove delivery, pan-India</span><span>${ic('gem')}Numbered limited editions</span><span>${ic('chat')}Personal concierge on WhatsApp</span></div></section>
<section class="sec"><div class="wrap">
 <div class="sh"><div><small class="lbl">The collection</small><h2>Collection 01</h2></div><a class="more" href="#shop">View all pieces ${ic('arrow')}</a></div>
 <div class="grid g5">${P.map(card).join('')}</div>
 
</div></section>
<section class="qsec" id="the-q"><div class="wrap qgrid">
 <div class="qtx"><small class="lbl">The Q</small><h2>10 TB in<br>every tag.</h2><p>Sewn into the side seam of every Quiet Lux garment is a Q tag. Scan it once and a private 10 TB vault opens in your name, for photos, files and memories. The more you collect, the more space you own.</p>
  <ol class="steps"><li><b>Scan</b><span>Point your phone camera at the Q tag.</span></li><li><b>Claim</b><span>Verify your number. The vault is now yours.</span></li><li><b>Connect</b><span>Join Q Circle, the private network for owners.</span></li></ol>
  <div class="qmeter"><div class="qm"><b id="tbc">0</b><span>TB</span></div><div class="qbar"><i id="qbar"></i></div><small>Storage unlocked by one Q tag</small></div></div>
 <div class="qstage" id="qstage"><div class="pulse"><i></i><i></i><i></i></div><div class="qchips" id="chips">${[["cloud","10 TB","Private vault"],["shield","Encrypted","Yours alone"],["users","Q Circle","Owners network"],["gem","No. 027","Of 111"]].map(c=>`<div class="chip">${ic(c[0])}<span><b>${c[1]}</b>${c[2]}</span></div>`).join("")}</div>
  <div class="tag3d" id="tag3d"><div class="tbody">${[...Array(10)].map((_,i)=>`<div class="tl" style="--z:${-i*1.2}px"></div>`).join('')}
   <div class="tf front"><div class="thole"></div><span class="tlogo"><svg><use href="#i-logo"/></svg>QUIET LUX</span><div class="qr">${qrSVG(31)}<i class="laser"></i></div><div class="tfoot"><b>Q · 10 TB</b><span>No. 027 / 111</span></div></div>
   <div class="tf back"><div class="thole"></div><span class="tlogo">Care &amp; ownership</span><p>240 GSM cotton fleece<br>Cold wash, inside out<br>Do not tumble dry</p><p>This tag is your key. Scan to claim your private 10 TB vault and join Q Circle.</p><b class="tser">QL-01-027-PALM</b></div>
  </div></div>
  <div class="string"></div></div>
</div></section>
<section class="sec studio" id="studio"><div class="wrap">
 <div class="sh"><div><small class="lbl">360 Studio</small><h2>See every angle</h2></div><div class="stabs" id="stabs">${P.map((p,k)=>`<button data-k="${p.id}" class="${k?'':'on'}">${p.q}</button>`).join('')}</div></div>
 <div class="stg"><div class="sview"><div class="spin" id="sspin"><canvas></canvas></div><div class="drag dark">${ic('rotate')}360° view</div><div class="sring"></div></div>
  <div class="sinfo" id="sinfo" data-id="palm"></div></div>
</div></section>
<section class="circle"><div class="wrap cg">
 <div><small class="lbl">Q Circle</small><h2>A network<br>you wear.</h2></div>
 <div class="cl"><p>Owning a Quiet Lux piece makes you a member of Q Circle: a private, invite-only network of collectors across India. Members-only drops, early access, and introductions to people worth knowing.</p>
 <ul class="cfeat"><li>${ic('users')}<span><b>Private member directory</b>Connect with owners by city and interest.</span></li><li>${ic('gem')}<span><b>First access</b>Numbered editions reserved for members 48 hours early.</span></li><li>${ic('shield')}<span><b>Yours, privately</b>Your vault and profile stay private until you share them.</span></li></ul></div>
</div></section>
<section class="sec"><div class="wrap">
 <div class="sh"><div><small class="lbl">In the detail</small><h2>Up close</h2></div><a class="more" href="#shop">Shop all prints ${ic('arrow')}</a></div>
 <div class="detail"><a class="dt" href="#shop"><img src="${HQ('prints')}" alt="Different prints" loading="lazy"><small>Different prints</small></a>${[1,2,3,4,5].map(()=>`<div class="dt ph"><div class="phi">${ic('gem')}<b>Design to be placed</b></div></div>`).join('')}</div>
</div></section>
<section class="promise"><div class="wrap pg">${[['truck','White-glove delivery','Insured, signature-on-delivery shipping to every pin code in India.'],['chat','Private concierge','A real person on WhatsApp for sizing, gifting and styling.'],['repeat','14-day exchanges','Size not right? We collect it from your door.'],['cloud','Lifetime Q vault','Your 10 TB stays with you for as long as you own the piece.']].map(([i,b,s])=>`<div>${ic(i)}<b>${b}</b><span>${s}</span></div>`).join('')}</div></section>
${nlBlock()}`}
const nlBlock=()=>`<section class="nlsec dark"><div class="wrap nlg2">
 <div><small class="lbl">Private list</small><h2>Request early access</h2><p>Collection 02 releases to the list first. Leave your email and we'll be in touch before it goes public.</p></div>
 <div class="nlc"><form class="nl" id="nl"><input type="email" required placeholder="Your email address" aria-label="Email"><button class="btn red">Request access</button></form><p class="nlok">You're on the list. We'll be in touch.</p><small class="fine">By joining you agree to receive emails from Quiet Lux. Unsubscribe anytime.</small></div>
</div></section>`;

function shop(cat){const list=P.filter(p=>!cat||p.c===cat);const title=cat?CAT[cat]:'The collection';
 return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>/</span><a href="#shop">Shop</a>${cat?`<span>/</span><b>${title}</b>`:''}</nav><h1>${title}</h1>
 <div class="chips"><a href="#shop" class="${!cat?'on':''}">All pieces</a><a href="#shop-hoodies" class="${cat==='hoodies'?'on':''}">Hoodies</a><a href="#shop-tees" class="${cat==='tees'?'on':''}">Tees</a></div></div></section>
 <section class="wrap pb"><div class="cbar"><span>${list.length} piece${list.length>1?'s':''} · each with a 10 TB Q tag</span><label class="sort">Sort<select id="sort"><option value="f">Featured</option><option value="hl">Price: high to low</option><option value="lh">Price: low to high</option></select></label></div>
 <div class="grid g3" id="cgrid">${list.map(card).join('')}</div></section>`}

function infoHTML(p,full){return `<small class="lbl">${p.q} · ${CAT[p.c]}</small><h1>${p.n}</h1>
 <div class="pp"><b>${inr(p.p)}</b><span>Inclusive of all taxes · No-cost EMI</span></div>
 <div class="qchip">${ic('cloud')}<span>Includes a <b>10 TB Q vault</b> · Edition of ${p.ed}</span></div>
 <p class="desc">${p.d}</p>
 <div class="opt"><div class="oh"><span>Colour: <b>${p.col[0]}</b></span></div><div class="sw"><button style="--c:${p.col[1]}" class="on" aria-label="${p.col[0]}"></button></div></div>
 <div class="opt"><div class="oh"><span>Size: <b class="szname">Select a size</b></span><button class="lnk sgbtn">Size guide</button></div><div class="sz">${SIZES.map(s=>`<button data-sz="${s}">${s}</button>`).join('')}</div><p class="szerr">Please select a size.</p></div>
 <div class="buy"><button class="btn red big addbtn">${ic('bag')}Add to basket</button><button class="btn sq wl" aria-label="Wishlist">${ic('heart')}</button></div>
 ${full?`<button class="btn big full outline" id="buynow">Buy it now</button>
 <ul class="perks"><li>${ic('truck')}<span><b>White-glove delivery</b>Insured, pan-India</span></li><li>${ic('repeat')}<span><b>14-day exchanges</b>Free doorstep pickup</span></li><li>${ic('shield')}<span><b>Secure payment</b>UPI, cards &amp; EMI</span></li></ul>
 <div class="acc"><details open><summary>Details</summary><ul><li>Relaxed, oversized fit. True to size.</li><li>240 GSM brushed fleece with an all-over print.</li><li>Q tag sewn into the side seam.</li><li>Numbered edition, designed in India.</li></ul></details><details><summary>The Q tag</summary><p>Scan the tag to claim a private 10 TB cloud vault and membership of Q Circle. One tag, one owner.</p></details><details><summary>Care</summary><p>Cold wash inside out. Do not tumble dry. Iron on reverse, away from the print.</p></details><details><summary>Delivery &amp; exchanges</summary><p>Dispatched within 24 hours, delivered in 2 to 5 working days across India. Free exchanges within 14 days.</p></details></div>`:`<a class="more" href="#p-${p.id}">Full details ${ic('arrow')}</a>`}`}

function pdp(id){const p=byId(id);if(!p)return notFound();const rel=P.filter(x=>x.id!==id).slice(0,4);
 return `<section class="wrap pdpw"><nav class="crumb"><a href="#home">Home</a><span>/</span><a href="#shop-${p.c}">${CAT[p.c]}</a><span>/</span><b>${p.n}</b></nav>
 <div class="pdp2"><div class="sview tall"><div class="spin" id="pspin"><canvas></canvas></div><div class="drag dark">${ic('rotate')}360° view</div><span class="bdg big">${p.q}</span></div>
 <div class="info" data-id="${p.id}">${infoHTML(p,true)}</div></div></section>
 <section class="sec"><div class="wrap"><div class="sh"><div><small class="lbl">Complete the collection</small><h2>You may also like</h2></div></div><div class="grid g4">${rel.map(card).join('')}</div></div></section>`}
function wishView(){const list=[...wish].map(byId);return `<section class="phead"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>/</span><b>Wishlist</b></nav><h1>Wishlist</h1></div></section><section class="wrap pb">${list.length?`<div class="grid g4">${list.map(card).join('')}</div>`:`<div class="none"><b>Your wishlist is empty</b><p>Tap the heart on any piece to save it here.</p><a class="btn" href="#shop">Explore the collection</a></div>`}</section>`}
function notFound(){return `<section class="wrap none big"><b>Page not found</b><a class="btn" href="#home">Back to home</a></section>`}
function checkout(){if(!cart.length)return `<section class="wrap none big"><b>Your basket is empty</b><a class="btn red" href="#shop">Explore the collection</a></section>`;const sub=cart.reduce((a,l)=>a+l.q*byId(l.id).p,0);
 return `<section class="wrap co"><nav class="crumb"><a href="#home">Home</a><span>/</span><b>Secure checkout</b></nav><h1>Checkout</h1>
 <div class="cog"><form id="coform" novalidate>
  <fieldset><legend><span>1</span>Contact</legend><div class="fr"><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Phone<input name="phone" type="tel" required pattern="[0-9 +]{10,14}" autocomplete="tel"></label></div></fieldset>
  <fieldset><legend><span>2</span>Delivery address</legend><div class="fr"><label>First name<input name="fn" required></label><label>Last name<input name="ln" required></label></div><label>Address<input name="addr" required></label><div class="fr three"><label>City<input name="city" required></label><label>State<select name="state" required><option value="">Select</option>${['Delhi','Maharashtra','Karnataka','Haryana','Tamil Nadu','Telangana','Gujarat','West Bengal','Uttar Pradesh','Rajasthan','Punjab','Kerala','Goa'].map(s=>`<option>${s}</option>`).join('')}</select></label><label>PIN code<input name="pin" required pattern="[0-9]{6}" inputmode="numeric"></label></div></fieldset>
  <fieldset><legend><span>3</span>Delivery</legend><label class="rad"><input type="radio" name="ship" checked><i></i><span><b>White-glove insured</b>2 to 5 working days</span><em>Free</em></label><label class="rad"><input type="radio" name="ship"><i></i><span><b>Priority same-day</b>Delhi NCR, Mumbai, Bengaluru</span><em>₹999</em></label></fieldset>
  <fieldset><legend><span>4</span>Payment</legend><label class="rad"><input type="radio" name="pay" checked><i></i><span><b>UPI</b>GPay, PhonePe, Paytm</span></label><label class="rad"><input type="radio" name="pay"><i></i><span><b>Credit / debit card</b>Visa, Mastercard, Amex, RuPay</span></label><label class="rad"><input type="radio" name="pay"><i></i><span><b>No-cost EMI</b>3, 6 or 9 months on major cards</span></label></fieldset>
  <p class="cerr" id="cerr">Please fill in the highlighted fields.</p>
  <button class="btn red big full">Place order · ${inr(sub)} ${ic('arrow')}</button><p class="demo">Design preview: no payment is taken.</p>
 </form>
 <aside class="sum"><h3>Order summary</h3>${cart.map(l=>{const p=byId(l.id);return `<div class="sl"><span class="si"><img src="${S(p.id,1)}" alt=""><b>${l.q}</b></span><div><b>${p.n}</b><small>${p.q} · Size ${l.s}</small></div><span>${inr(p.p*l.q)}</span></div>`}).join('')}
 <div class="qsum">${ic('cloud')}<span>Unlocks <b>${cart.reduce((a,l)=>a+l.q,0)*10} TB</b> of private Q cloud</span></div>
 <div class="tl"><span>Subtotal</span><span>${inr(sub)}</span></div><div class="tl"><span>Delivery</span><span>Free</span></div><div class="tl tot"><span>Total</span><span>${inr(sub)}</span></div></aside></div></section>`}
function done(no){return `<section class="wrap none big ok">${ic('check')}<small class="lbl">Order ${no}</small><b>Thank you. Your order is confirmed.</b><p>Your concierge will reach out on WhatsApp shortly. Your Q tag arrives with the garment, ready to claim your 10 TB.</p><a class="btn red" href="#shop">Continue shopping</a></section>`}

/* ================= router (#name hashes) ================= */
function route(){
 spinners.forEach(s=>s.kill());spinners=[];
 const h=(location.hash||'#home').slice(1);let html,v='home';
 if(h==='shop')html=shop();else if(h.startsWith('shop-'))html=shop(h.slice(5)),v='shop';else if(h.startsWith('p-'))html=pdp(h.slice(2)),v='p';else if(h==='wishlist')html=wishView(),v='w';else if(h==='checkout')html=checkout(),v='c';else if(h.startsWith('done-'))html=done('#'+h.slice(5)),v='d';else html=home();
 if(h==='shop')v='shop';
 app.innerHTML=html;closeAll();document.body.classList.toggle('is-home',v==='home');
 const anchor=(v==='home'&&(h==='the-q'||h==='studio'))?document.getElementById(h):null;
 anchor?setTimeout(()=>anchor.scrollIntoView({behavior:'smooth'}),60):scrollTo({top:0,behavior:'instant'});
 document.title=(h.startsWith('p-')&&byId(h.slice(2))?byId(h.slice(2)).n+' · ':'')+'Quiet Lux · Wear the Cloud';
 $$('.nav a').forEach(x=>x.classList.toggle('on',x.getAttribute('href')==='#'+h));
 if(v==='home')initHome();if(v==='p')initPdp(h.slice(2));
 bindCardSpin();syncWish();reveal();onScroll()}
addEventListener('hashchange',route);

function initHome(){
 const ring=$('#ring'),items=$$('.ri',ring),wrap=$('#ringwrap');let a=0,last=performance.now(),front=-1,tx=0,ty=0,mx=0,my=0;
 let hov=false;$('#hero').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;hov=!!hitRi(e)});
 const hitRi=e=>{if(e.target.closest('.hxtxt a,.hxtxt .btn'))return null;let hit=null,hz=-1e9;items.forEach(el=>{const r=el.querySelector('img').getBoundingClientRect();if(e.clientX>=r.left+r.width*.12&&e.clientX<=r.right-r.width*.12&&e.clientY>=r.top+r.height*.05&&e.clientY<=r.bottom-r.height*.05){const z=+el.style.zIndex;if(z>hz){hz=z;hit=el}}});return hit};
 $('#hero').addEventListener('click',e=>{const el=hitRi(e);if(el){e.preventDefault();location.hash='p-'+el.dataset.id}});
 const loop=t=>{if(!document.body.contains(ring))return;const dt=Math.min(.05,(t-last)/1000);last=t;a+=dt*(hov?.06:.22);$('#hero').style.cursor=hov?'pointer':'';
  const R=Math.min(innerWidth*(innerWidth<900?.34:.17),300),n=items.length;let best=-1,bz=-1e9;
  tx+=(mx-tx)*.04;ty+=(my-ty)*.04;ring.style.transform=`rotateX(${-6+ty*-6}deg) rotateY(${tx*10}deg)`;
  items.forEach((el,i)=>{const th=a+i*2*Math.PI/n,x=Math.sin(th)*R*1.15,z=Math.cos(th)*R,y=Math.sin(t/1400+i*1.3)*8;const d=(z/R+1)/2;
   el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px)`;el.style.opacity=(.25+.75*d).toFixed(3);el.style.filter=`brightness(${(.35+.65*d).toFixed(3)})`;el.style.zIndex=Math.round(z+1000);if(z>bz){bz=z;best=i}});
  if(best!==front){front=best;const p=byId(items[best].dataset.id);$('#nowN').textContent=p.n;$('#nowP').textContent=p.q+' · '+inr(p.p);const nb=$('#hxnow');nb.classList.remove('in');void nb.offsetWidth;nb.classList.add('in')}
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
 const ss=spinner($('#sspin'),'palm',{speed:3});const si=$('#sinfo');const setS=id=>{const p=byId(id);si.dataset.id=id;si.innerHTML=infoHTML(p,false);bindInfo(si,p);syncWish()};setS('palm');
 $('#stabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#stabs button').forEach(x=>x.classList.toggle('on',x===b));ss.set(b.dataset.k);setS(b.dataset.k)};
 initTag()}
function initTag(){const tg=$('#tag3d'),chips=$$('#chips .chip');let ry=-20,last=performance.now();
 const loop=t=>{if(!document.body.contains(tg))return;const dt=Math.min(.05,(t-last)/1000);last=t;ry+=dt*28;const rx=-8+Math.sin(t/2200)*6;
  tg.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${(Math.sin(t/1600)*8).toFixed(1)}px)`;
  const R=innerWidth<900?150:230;chips.forEach((c,i)=>{const th=t/5200+i*Math.PI/2,x=Math.sin(th)*R,z=Math.cos(th)*R,y=(i%2?-1:1)*(70+Math.sin(t/1800+i)*10);const d=(z/R+1)/2;c.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px)`;c.style.opacity=(.35+.65*d).toFixed(2);c.style.zIndex=z>0?3:0});
  requestAnimationFrame(loop)};requestAnimationFrame(loop);
 const io2=new IntersectionObserver(([en])=>{if(!en.isIntersecting)return;io2.disconnect();let t0=null;const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1800),e=1-Math.pow(1-k,3);$('#tbc').textContent=(10*e).toFixed(e<1?1:0);$('#qbar').style.width=(e*100)+'%';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},{threshold:.4});io2.observe($('.qmeter'))}
function bindInfo(root,p){
 const sz=$('.sz',root);sz.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',sz).forEach(x=>x.classList.toggle('on',x===b));$('.szname',root).textContent=b.dataset.sz;$('.szerr',root).classList.remove('on')};
 const doAdd=()=>{const s=$('.sz .on',root)?.dataset.sz;if(!s){$('.szerr',root).classList.add('on');return false}addToCart(p.id,s);return true};
 $('.addbtn',root).onclick=()=>{if(doAdd())openP('#cart')};$('.sgbtn',root).onclick=()=>openP('#sizeguide');
 const bn=$('#buynow',root);if(bn)bn.onclick=()=>{if(doAdd())location.hash='#checkout'}}
function initPdp(id){const p=byId(id);if(!p)return;spinner($('#pspin'),id,{speed:3});bindInfo($('.info'),p)}

/* ================= cart ================= */
function save(){store.set('ql-cart',cart);store.set('ql-wish',[...wish])}
function addToCart(id,s){const p=byId(id);const l=cart.find(x=>x.id===id&&x.s===s);l?l.q=Math.min(5,l.q+1):cart.push({id,s,q:1});save();renderCart();toast(`${ic('check')}<span><b>${p.n}</b> · ${s} added. <i>+10 TB</i></span><a href="#checkout">Checkout</a>`);const b=$('#cn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function renderCart(){const n=cart.reduce((a,l)=>a+l.q,0),sub=cart.reduce((a,l)=>a+l.q*byId(l.id).p,0);$('#cn').textContent=n;$('#cn').hidden=!n;$('#ccount').textContent=n?`(${n})`:'';$('#csub').textContent=inr(sub);$('#ctb').textContent=n*10+' TB';
 $('#citems').innerHTML=cart.length?cart.map((l,k)=>{const p=byId(l.id);return `<div class="ci"><a href="#p-${p.id}"><img src="${S(p.id,1)}" alt=""></a><div class="cid"><a href="#p-${p.id}"><b>${p.n}</b></a><small>${p.q} · ${p.col[0]} · ${l.s}</small><div class="ciq"><div class="qtyb s"><button data-k="${k}" data-d="-1" aria-label="Less">−</button><span>${l.q}</span><button data-k="${k}" data-d="1" aria-label="More">+</button></div><button class="rm" data-rm="${k}">Remove</button></div></div><span class="cip">${inr(p.p*l.q)}</span></div>`}).join(''):`<div class="cempty">${ic('bag')}<b>Your basket is empty</b><p>Every piece comes with its own 10 TB Q vault.</p><a class="btn red" href="#shop">Explore the collection</a></div>`;
 $('#cfoot').hidden=!cart.length}
$('#citems').addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(d){const l=cart[+d.dataset.k];l.q+= +d.dataset.d;if(l.q<1)cart.splice(+d.dataset.k,1);else l.q=Math.min(5,l.q);save();renderCart();return}const r=e.target.closest('[data-rm]');if(r){cart.splice(+r.dataset.rm,1);save();renderCart()}});
function syncWish(){$('#wn').textContent=wish.size;$('#wn').hidden=!wish.size;$$('[data-id] .wl').forEach(w=>{const id=w.closest('[data-id]').dataset.id;w.classList.toggle('on',wish.has(id))})}

/* ================= events ================= */
document.addEventListener('click',e=>{
 const w=e.target.closest('.wl');if(w){const id=w.closest('[data-id]').dataset.id;wish.has(id)?wish.delete(id):wish.add(id);save();syncWish();toast(`${ic('heart')}<span>${wish.has(id)?'Saved to wishlist':'Removed from wishlist'}</span>`);if(location.hash==='#wishlist')route();return}
 const atc=e.target.closest('.atc');if(atc){const pc=atc.closest('.pc');$$('.pc.picking').forEach(x=>x!==pc&&x.classList.remove('picking'));pc.classList.toggle('picking');return}
 const ps=e.target.closest('.pick [data-size]');if(ps){const pc=ps.closest('.pc');addToCart(pc.dataset.id,ps.dataset.size);pc.classList.remove('picking');const a=$('.atc',pc);a.classList.add('ok');a.innerHTML=ic('check')+'Added';setTimeout(()=>{a.classList.remove('ok');a.innerHTML='Add to basket '+ic('arrow')},1500);return}
 if(!e.target.closest('.pc'))$$('.pc.picking').forEach(x=>x.classList.remove('picking'));
 if(e.target.closest('#ftsize')){e.preventDefault();openP('#sizeguide');return}
 if(e.target.closest('[data-close]'))closeAll()});
document.addEventListener('change',e=>{if(e.target.id==='sort'){const v=e.target.value,g=$('#cgrid');const cat=(location.hash.split('-')[1]);let l=P.filter(p=>!cat||p.c===cat);if(v==='hl')l=[...l].sort((a,b)=>b.p-a.p);if(v==='lh')l=[...l].sort((a,b)=>a.p-b.p);g.innerHTML=l.map(card).join('');bindCardSpin(g);syncWish()}});
document.addEventListener('submit',e=>{
 if(e.target.id==='nl'){e.preventDefault();e.target.closest('.nlc').classList.add('done');return}
 if(e.target.id==='coform'){e.preventDefault();const f=e.target;let ok=true;$$('input[required],select[required]',f).forEach(i=>{const v=i.checkValidity();i.closest('label').classList.toggle('bad',!v);if(!v)ok=false});$('#cerr').classList.toggle('on',!ok);if(!ok){$('.bad input,.bad select',f)?.focus();return}
  const no='QL'+Math.floor(100000+Math.random()*899999);cart=[];save();renderCart();location.hash='#done-'+no}});
document.addEventListener('input',e=>{const l=e.target.closest('label.bad');if(l&&e.target.checkValidity())l.classList.remove('bad')});
function openP(id){closeAll();document.body.classList.add('lock');$(id).classList.add('open');if(id==='#search')setTimeout(()=>$('#sq').focus(),200)}
function closeAll(){document.body.classList.remove('lock');$$('.panel.open,.modal.open').forEach(x=>x.classList.remove('open'))}
$('#cartBtn').onclick=()=>openP('#cart');$('#burger').onclick=()=>openP('#mnav');$('#searchBtn').onclick=()=>{openP('#search');srch($('#sq').value)};
$('#scrim').onclick=closeAll;$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeAll()}));addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#gocheck').onclick=()=>{closeAll();location.hash='#checkout'};
function srch(v){v=v.trim().toLowerCase();const r=P.filter(p=>!v||(p.n+' '+p.c+' '+p.q+' '+p.col[0]).toLowerCase().includes(v));$('#sres').innerHTML=`<small class="lbl">${v?r.length+' result'+(r.length===1?'':'s'):'The collection'}</small>`+(r.length?`<div class="srg">${r.map(p=>`<a href="#p-${p.id}"><img src="${S(p.id,1)}" alt=""><b>${p.n}</b><span>${inr(p.p)}</span></a>`).join('')}</div>`:'<p class="empty">No results. Try "hoodie".</p>')}
$('#sq').addEventListener('input',e=>srch(e.target.value));
let tt;function toast(m){const t=$('#toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const hdr=$('#hdr');let lastY=0;function onScroll(){const y=scrollY;hdr.classList.toggle('solid',y>40||!document.body.classList.contains('is-home'));if(Math.abs(y-lastY)>6){hdr.classList.toggle('hide',y>lastY&&y>260&&!document.body.classList.contains('lock'));lastY=y}}addEventListener('scroll',onScroll,{passive:true});
let io;function reveal(){io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});$$('.sh,.pc,.qtx,.cg>*,.dt,.promise .pg>div').forEach(el=>{el.classList.add('rv');io.observe(el)})}
renderCart();route();
}
