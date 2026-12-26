// George Studio, jojjy.dev
// YOUR WHATSAPP NUMBER: country code first, digits only, no + or spaces.
const WHATSAPP='256702140099';
// YOUR EMAIL ADDRESS
const EMAIL='sgeorge.ug@gmail.com';

// THE PHOTOS. To swap one, replace the file in the img folder and keep its name.
// The number is its size beside the others, used only for visitors who have motion turned off.
const PHOTOS={
 "bakeries":[['bakeries-1.webp', 1], ['bakeries-2.webp', 0.86], ['bakeries-3.webp', 0.72]],
 "builders":[['builders-1.webp', 0.8], ['builders-2.webp', 0.62], ['builders-3.webp', 0.4]],
 "event-decorators":[['event-decorators-1.webp', 1], ['event-decorators-2.webp', 0.72], ['event-decorators-3.webp', 0.96]],
 "restaurants":[['restaurants-1.webp', 0.9], ['restaurants-2.webp', 0.9]],
 "medical-charities":[['medical-charities-1.webp', 1], ['medical-charities-2.webp', 0.8], ['medical-charities-3.webp', 0.4]],
 "garages":[['garages-1.webp', 0.86], ['garages-2.webp', 1], ['garages-3.webp', 0.36]],
 "schools":[['schools-1.webp', 0.84], ['schools-2.webp', 0.66], ['schools-3.webp', 0.66]],
 "writers":[['writers-1.webp', 0.62], ['writers-2.webp', 0.9], ['writers-3.webp', 0.8]],
 "other":[['other-1.webp', 0.84], ['other-2.webp', 0.72], ['other-3.webp', 0.96]]
};
const OBJ={},use=([f,s])=>{OBJ[f]={s};return f};
const B=[
{w:'bakeries',p:'#8A4A1F',a:'a bakery',m:'I run a bakery',i:PHOTOS["bakeries"].map(use),t:'Your bread sells out by ten. Your website can tell people at nine.',c:['Show what you bake before people leave home.','Take cake orders with the date, size and name already written down.',"Tell people you're open, so nobody meets a closed door."]},
{w:'builders',p:'#7A2A1C',a:'a builder',m:"I'm a builder",i:PHOTOS["builders"].map(use),t:'People want to see your last house before they trust you with theirs.',l:['Jimcan Construction','https://jimcanconstruction.com/'],c:['Show finished houses, not promises.',"Answer \u201cdo you work in my area?\u201d while you're on site.",'Let people send their plans before the first meeting.']},
{w:'event decorators',p:'#5A1E2B',a:'an event decorator',m:"I'm an event decorator",i:PHOTOS["event-decorators"].map(use),t:'Couples choose with their eyes. Let them see your work before they call.',c:['Show the room before and after you walked in.','Let couples ask about their date without calling five times.','Keep your best work in one place, not lost in a phone gallery.']},
{w:'restaurants',p:'#1F3F34',a:'a restaurant',m:'I run a restaurant',i:PHOTOS["restaurants"].map(use),t:"Hungry people don't call to ask what's on the menu. Show them.",c:['Put the menu where people can read it without pinching the screen.',"Let people ask for a table while you're busy in the kitchen.",'Help hungry people nearby find your door.']},
{w:'medical charities',p:'#145059',a:'a medical charity',m:'I run a medical charity',i:PHOTOS["medical-charities"].map(use),t:"People can't support good work they never see.",l:['Nissi Medical Outreach','https://nissimedicaloutreach.org/'],c:['Show supporters where their help goes.','Tell people when and where the next outreach is.','Make it simple to volunteer or give.']},
{w:'garages',p:'#1B2F4A',a:'a garage',m:'I run a garage',i:PHOTOS["garages"].map(use),t:"Let people book a service while you're under a car.",c:['Take bookings without you putting the spanner down.','Say which repairs you do before people drive over.','Help someone with a breakdown find your number fast.']},
{w:'schools',p:'#4F5426',a:'a school',m:'I run a school',i:PHOTOS["schools"].map(use),t:'One notice online answers the question forty parents are about to ask.',c:['Put term dates and forms where parents can find them.','Let new families get a feel for the place before they visit.','Give the office phone a rest.']},
{w:'writers',still:1,p:'#2A3136',a:'a writer',m:"I'm a writer",i:PHOTOS["writers"].map(use),t:"Give your words a home that isn't somebody else's feed.",l:['George Williams','https://jojjy.org/'],c:["Keep everything you've written in one place.",'Help new readers know where to start.','Make your words easy to read on any phone.']},
{w:'whatever you run',p:'#6B5023',a:'your business',i:PHOTOS["other"].map(use),other:1,t:"Tell me what it is and we'll work it out together."}
];
const NONE={p:'#12181B',a:'your business',i:['website.webp'],c:['Help people find you when they search for what you do.',"Show what you offer and when you're open.",'Let people reach you in one tap, even after closing.']};
const $=s=>document.querySelector(s);
const stage=$('#stage'),words=$('#words'),band=$('#band'),say=$('#say'),pre=[...document.querySelectorAll('#stage .lead span')];
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let sel=-1,shelf=null,run=0,seen=false;
B.forEach((b,i)=>{const li=document.createElement('li'),n=document.createElement('button'),t=document.createElement('span'),s=document.createElement('span');
 n.type='button';n.setAttribute('aria-pressed','false');t.textContent=b.w;s.className='sep';s.textContent=i<7?',':i===7?' and':'.';n.append(t,s);li.append(n);words.append(li);n.onclick=()=>pick(i);n.onpointerenter=()=>load(b);Object.assign(b,{el:li,btn:n,txt:t})});
const cache={},get=i=>cache[i]||(cache[i]=new Promise(r=>{OBJ[i]??={s:1};const m=new Image();m.onload=()=>{OBJ[i].img={src:m.src,w:m.naturalWidth,h:m.naturalHeight};r(OBJ[i].img)};m.onerror=()=>r(null);m.src='img/'+i}));function load(b){return Promise.all(b.i.map(i=>get(i)))}
const q0=r=>r.it.some(q=>q.o.e===pre[0])&&r.it.length===2;
const put=(e,x,y,f)=>e.style.transform=`translate(${x}px,${y}px) scale(${f/100})`;
// flow items at size f across width W; returns rows
function flow(it,f,W,gap){const R=[];let r=null;for(const o of it){const w=o.w*f/100;if(!r||r.x+gap*f+w>W){r={x:0,it:[]};R.push(r)}else r.x+=gap*f;r.it.push({o,x:r.x,w});r.x+=w}return R}
function layout(){
 const W=stage.clientWidth,H=stage.clientHeight,small=innerWidth<=860;
 const P=pre.map(e=>({e,w:e.offsetWidth})),A=B.map(b=>({e:b.el,b,w:b.btn.offsetWidth}));
 if(sel<0){
  const all=[...P,...A],lh=.96,room=H-46;let lo=20,hi=small?120:170;
  while(hi-lo>.5){const f=(lo+hi)/2,R=flow(all,f,W,.2);(R.length*lh*f<=room&&Math.max(...all.map(o=>o.w))*f/100<=W)?lo=f:hi=f}
  const R=flow(all,lo,W,.2),step=Math.min(room/R.length,lo*1.12);
  R.forEach((r,n)=>{const g=r.it.length-1,ex=g&&n<R.length-1?Math.min((W-r.x)/g,q0(r)?0:lo*.14):0;r.it.forEach((q,k)=>put(q.o.e,q.x+ex*k,n*step,lo))});
  say.className='';say.style.cssText=`left:0;top:${H-40}px;width:${W}px;height:36px`;return null}
 const b=B[sel],f0=small?34:Math.min(56,H*.075);put(P[0].e,0,0,f0);put(P[1].e,P[0].w*f0/100+f0*.2,0,f0);
 const rest=A.filter(o=>o.b!==b),of=small?28:Math.max(34,Math.min(44,W*.031)),ol=small?42:of*1.2,R=flow(rest,of,W,small?.55:.7),oh=small?52:R.length*ol;
 const bw=b.btn.offsetWidth/100,wf=small?Math.min(H*.19,W/bw):Math.min(H*.31,W*.62/bw),bh=Math.max(wf*1.14,b.other&&!small?208:0),sh=small?(b.other?158:b.l?128:92):0;
 const top=f0*1.25,ph=H-top-bh-sh-oh-(small?22:26),by=top+ph;
 put(b.el,0,by+(bh-wf*1.14)/2+wf*.006,wf);band.style.top=by+'px';band.style.height=bh+'px';
 if(!small)R.forEach((r,n)=>{const g=r.it.length-1,ex=g&&n<R.length-1?(W-r.x)/g:0;r.it.forEach((q,k)=>put(q.o.e,q.x+ex*k,by+bh+sh+14+n*ol,of))});
 if(small){say.className='';say.style.cssText=`left:0;top:${by+bh+8}px;width:${W}px;height:${sh}px;gap:6px`}
 else{const l=bw*wf+W*.05;say.className='lit';say.style.cssText=`left:${l}px;top:${by}px;width:${W-l}px;height:${bh}px`}
 return{by,bh,ph,top}}
function place(p){if(!shelf||!p)return;shelf.style.top=p.top+'px';shelf.style.height=p.ph+'px';
 const small=innerWidth<=860,W=stage.clientWidth,m=[...shelf.children];m.forEach((e,n)=>e.style.display=small&&n>1?'none':'');
 const v=m.filter(e=>e.style.display!=='none'),q=v.map(e=>{const o=OBJ[e.dataset.o];return{e,h:o.s*p.ph*.97,a:o.img.w/o.img.h}}),room=W*(small?1.16:.9),mx=W*(small?.66:.42);
 q.forEach(o=>o.h=Math.min(o.h,mx/o.a));const t=q.reduce((a,o)=>a+o.h*o.a,0),k=Math.min(1,room/t);const over=Math.max(0,t*k-W);q.forEach((o,n)=>{o.e.style.marginLeft=n&&over?-over+'px':'';o.e.style.height=o.h*k+'px';o.e.style.width=o.h*k*o.a+'px'})}
function speak(b){say.innerHTML='';const p=document.createElement('p');p.textContent=b?b.t:'Pick your business.';say.append(p);if(!b)return;
 if(b.l){const q=document.createElement('p'),a=document.createElement('a');q.className='proof';q.append('See the one I built: ');a.href=b.l[1];a.target='_blank';a.rel='noopener';a.textContent=b.l[0];q.append(a);say.append(q)}
 if(b.other){const l=document.createElement('label'),n=document.createElement('input');l.append('What do you run?',n);n.maxLength=24;n.autocomplete='off';n.oninput=()=>{b.txt.textContent=n.value.trim()||b.w;place(layout());carry(b)};say.append(l);if(matchMedia('(hover:hover)').matches)n.focus({preventScroll:true})}}
// Phones: once a business is picked, the others sit in one row to swipe through.
const strip=document.createElement('div');strip.id='strip';strip.setAttribute('role','group');strip.setAttribute('aria-label','Businesses');stage.append(strip);
['all',...B.map(b=>b.w)].forEach((w,n)=>{const k=document.createElement('button');k.type='button';k.textContent=w;k.onclick=()=>{if(n-1!==sel)pick(n?n-1:sel)};strip.append(k)});
function mark(was){[...strip.children].forEach((k,n)=>n&&k.setAttribute('aria-pressed',n-1===sel));
 if(sel<0){if(strip.contains(document.activeElement)&&was>=0)B[was].btn.focus({preventScroll:true});return}
 const k=strip.children[sel+1];strip.scrollTo({left:k.offsetLeft-(strip.clientWidth-k.offsetWidth)/2,behavior:calm()?'auto':'smooth'})}
async function pick(i){
 const me=++run,old=shelf;shelf=null;
 B.forEach(b=>{b.el.classList.remove('sel','hit');b.btn.setAttribute('aria-pressed','false')});B[8].txt.textContent=B[8].w;band.classList.remove('hit');say.style.visibility='hidden';
 if(old)old.remove();dry();
 const was=sel;sel=sel===i?-1:i;stage.classList.toggle('on',sel>=0);mark(was);
 if(sel<0){speak(null);say.style.visibility='';layout();say.style.visibility='';carry(null);greet(700);return}
 const b=B[sel];b.el.classList.add('sel');b.btn.setAttribute('aria-pressed','true');speak(b);let p=layout();say.style.visibility='hidden';
 await Promise.race([load(b),new Promise(r=>setTimeout(r,8000))]);if(me!==run)return;p=layout();say.style.visibility='hidden';
 b.el.classList.add('hit');band.style.background=b.p;band.classList.add('hit');say.style.visibility='';carry(b);
 const ok=b.i.filter(id=>OBJ[id].img);if(!ok.length)return;
 if(calm()||b.still){const s=shelf=document.createElement('div');s.className='shelf';s.setAttribute('aria-hidden','true');ok.forEach(id=>{const m=new Image();m.src=OBJ[id].img.src;m.alt='';m.dataset.o=id;s.append(m)});stage.append(s);place(p);return}
 pour(ok)}
// Falling photos: each one drops from above the screen, rolls, and fades out before the bottom.
const rain=$('#rain'),rnd=(a,b)=>a+Math.random()*(b-a);let cloud=null,tick=0,lanes=[];
function dry(){clearTimeout(tick);B.forEach(b=>b.el.classList.remove('now'));if(!cloud)return;const c=cloud;cloud=null;c.animate([{opacity:1},{opacity:0}],{duration:320,fill:'forwards'}).onfinish=()=>c.remove()}
function pour(ids){const c=cloud=document.createElement('div');rain.append(c);lanes=[];let n=0;
 const next=()=>{if(cloud!==c)return;const top=scrollY<innerHeight*.5,small=innerWidth<=860;
  if(!document.hidden&&!seen){fall(c,ids[n%ids.length],top,small);n++}
  tick=setTimeout(next,n<3?170:(small?850:620)*(top?1:1.9))};next()}
// Before anyone chooses: one object per business falls past its own word, which takes that business's color.
const front=$('#front');
function when(p){let a=0,b=1;const f=(u,v,t)=>3*u*t*(1-t)**2+3*v*t*t*(1-t)+t**3;for(let i=0;i<24;i++){const t=(a+b)/2;f(.2,.8,t)<p?a=t:b=t}return f(.4,.75,a)}
function greet(wait){if(calm())return;clearTimeout(tick);const c=document.createElement('div'),low=document.createElement('div');let n=0;
 cloud={remove(){c.remove();low.remove()},animate(k,o){low.animate(k,o);return c.animate(k,o)}};const mine=cloud;front.append(c);rain.append(low);
 const next=async()=>{if(cloud!==mine)return;const small=innerWidth<=860,b=B[n%9],id=b.i[Math.floor(n/9)%b.i.length];let gap=small?1700:1500;
  if(!document.hidden&&!seen){await get(id);if(cloud!==mine)return;
   if(b.still){B.forEach(k=>k.el.classList.toggle('now',k===b));b.el.style.setProperty('--c',b.p)}else if(OBJ[id].img){if(scrollY<innerHeight*.5)past(c,b,id,small,mine);else{fall(low,id,false,small);gap*=1.3}}n++;if(n%9===0)gap+=2600}
  tick=setTimeout(next,gap)};tick=setTimeout(next,wait)}
function past(c,b,id,small,mine){const H=front.clientHeight,W=front.clientWidth,F=front.getBoundingClientRect(),q=b.txt.getBoundingClientRect(),o=OBJ[id].img,ar=o.w/o.h,base=Math.min(small?W*.4:Math.min(W*.2,H*.32),290);
 let w=base*Math.sqrt(ar),h=base/Math.sqrt(ar);const f=Math.min(1,o.w*1.25/w);w*=f;h*=f;
 const reach=Math.hypot(w,h),cy=q.top-F.top+q.height/2,at=(cy-h/2+reach)/(H+reach),t=when(at),dir=Math.random()<.5?-1:1,drift=dir*rnd(.03,.07)*W,turn=dir*rnd(220,400),r0=rnd(-30,30),d=small?4300:4700;
 const x=q.left-F.left+q.width*rnd(.35,.65)-w/2-drift*at,m=new Image();m.alt='';m.src=o.src;m.style.width=w+'px';m.style.height=h+'px';c.append(m);
 m.animate([{transform:`translate(${x}px,${-reach}px) rotate(${r0}deg)`},{transform:`translate(${x+drift}px,${H}px) rotate(${r0+turn}deg)`}],{duration:d,easing:'cubic-bezier(.4,.2,.75,.8)',fill:'both'}).onfinish=()=>m.remove();
 m.animate([{opacity:1},{opacity:1,offset:t,easing:'ease-out'},{opacity:0,offset:Math.min(.99,t+.42)},{opacity:0}],{duration:d,fill:'both'});
 setTimeout(()=>{if(cloud!==mine)return;B.forEach(k=>k.el.classList.toggle('now',k===b));b.el.style.setProperty('--c',b.p);b.txt.style.display='inline-block';
  b.txt.animate([{transform:'none'},{transform:'translateY(7px)',offset:.3,easing:'ease-out'},{transform:'translateY(-2px)',offset:.65},{transform:'none'}],{duration:420})},d*t)}
function fall(c,id,top,small){const W=innerWidth,H=innerHeight,o=OBJ[id].img,ar=o.w/o.h,base=Math.min(small?W*.44:Math.min(W*.22,H*.36),330)*rnd(.72,1.12);
 let w=base*Math.sqrt(ar),h=base/Math.sqrt(ar);const f=Math.min(1,o.w*1.25/w);w*=f;h*=f;
 // choose a lane away from the last few photos and, below the opening, away from text being read
 const text=[...document.querySelectorAll(top?'#say.lit p':'section p,section li,section summary,section small')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.bottom>0&&r.top<H);
 let best=null;for(let i=0;i<14;i++){const x=rnd(-w*.12,W-w*.88),m=x+w/2,near=lanes.reduce((a,l)=>a+Math.max(0,1-Math.abs(l-m)/(W*.34)),0)*2,hit=text.reduce((a,r)=>a+Math.max(0,Math.min(r.right,x+w)-Math.max(r.left,x)),0),v=near+hit/(top?W*1.5:60);if(!best||v<best.v)best={v,x,hit}}
 lanes=[...lanes,best.x+w/2].slice(small?-1:-3);
 const dir=Math.random()<.5?-1:1,drift=dir*rnd(.03,.1)*W,turn=dir*rnd(200,430),r0=rnd(-40,40),d=rnd(3600,4900),peak=!top&&best.hit>w*.15?.26:1,reach=Math.hypot(w,h);
 const m=new Image();m.alt='';m.src=o.src;m.style.width=w+'px';m.style.height=h+'px';c.append(m);
 m.animate([{transform:`translate(${best.x}px,${-reach}px) rotate(${r0}deg)`},{transform:`translate(${best.x+drift}px,${H}px) rotate(${r0+turn}deg)`}],{duration:d,easing:'cubic-bezier(.4,.2,.75,.8)',fill:'both'}).onfinish=()=>m.remove();
 m.animate([{opacity:peak},{opacity:peak,offset:.42,easing:'ease-in-out'},{opacity:peak*.32,offset:.68},{opacity:0,offset:.96},{opacity:0}],{duration:d,fill:'both'})}
let shown=null;
function carry(b){const c=b&&!b.other?b:NONE,typed=b&&b.other&&b.txt.textContent!==b.w?b.txt.textContent:'';
 document.body.style.setProperty('--P',b?b.p:NONE.p);$('#could h2').textContent='What a website could do for '+c.a;
 $('#could ul').replaceChildren(...c.c.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
 const msg='Hi George, '+(typed?`I'd like to talk about a website for my business: ${typed}.`:c.m?c.m+" and I'd like to talk about a website.":"I'd like to talk about a website for my business."),t=encodeURIComponent(msg);
 document.querySelectorAll('[data-wa]').forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${t}`);
 document.querySelectorAll('[data-mail]').forEach(a=>a.href=`mailto:${EMAIL}?subject=${encodeURIComponent('A website for my business')}&body=${t}`);
 const id=c.i[0];if(id!==shown){shown=id;$('#drop').innerHTML='';if(seen)drop()}}
async function drop(){const d=$('#drop'),id=shown;if(d.firstChild)return;const o=await get(id);if(!o||id!==shown||d.firstChild)return;const m=new Image();m.alt='';m.src=o.src;d.append(m);if(calm()||B.some(b=>b.still&&b.i[0]===id))return;m.style.visibility='hidden';
 const go=()=>{m.style.visibility='';m.animate([{transform:`translateY(${-innerHeight}px) rotate(-360deg)`,easing:'cubic-bezier(.55,0,.95,.6)'},{transform:'none'}],{duration:820}).onfinish=()=>{const k=[{transform:'none'},{transform:'translateY(14px)',offset:.25,easing:'ease-out'},{transform:'translateY(-4px)',offset:.6},{transform:'none'}];m.animate(k,{duration:380});$('#big').animate(k,{duration:380})}};
 m.complete?go():m.onload=go}
function sizeBig(){const g=$('#big');g.style.fontSize='100px';g.style.fontSize=Math.floor(100*$('#end').clientWidth/g.offsetWidth*100)/100+'px'}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;rain.style.opacity=seen?0:1;if(seen)drop()},{threshold:.4}).observe($('#end'));
function all(){const v=say.style.visibility;place(layout());say.style.visibility=v;sizeBig()}
// The company names roll in a loop: a second copy follows the first so there is never a gap.
{const n=$('#names'),c=n.firstElementChild.cloneNode(true);c.setAttribute('aria-hidden','true');n.append(c);n.classList.add('roll')}
// Phones: the bottom bar shows which part of the page is on screen.
{const tab={hero:0,could:0,goes:1,with:1,ask:2},t=[...document.querySelectorAll('.tabs a:not(.chat)')],
 io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)t.forEach((a,n)=>n===tab[x.target.id]?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -54% 0px'});
 document.querySelectorAll('main,section,footer').forEach(e=>io.observe(e))}
speak(null);carry(null);all();
addEventListener('load',async()=>{if(sel<0)greet(900);for(const b of B)for(const i of b.i)await get(i)});document.fonts.ready.then(all);document.fonts.load('100px "League Gothic"').then(all);addEventListener('resize',all);
