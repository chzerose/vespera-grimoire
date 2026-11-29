(()=>{
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=Math.random,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const S=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
const IC={home:S('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.500 6.500 0 0 0 10.500 10.500z"/><path d="M17 3v3M15.500 4.500h3"/>'),
academy:S('<path d="M3 5.500c3-1.200 6-1 9 1 3-2 6-2.200 9-1V19c-3-1-6-1.200-9 .8-3-2-6-1.800-9-.8z"/><path d="M12 6.500v13"/>'),
library:S('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M12 8l1.200 2.700 2.800.3-2.100 1.900.6 2.800-2.500-1.500-2.500 1.500.6-2.800L8 11l2.800-.3z"/>'),
reading:S('<circle cx="12" cy="10" r="7"/><path d="M7 21h10M8.500 17.500 7.500 21M15.500 17.500l1 3.500M9 8c1-1.500 2.500-2 4-1.500"/>'),
journal:S('<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M10 8h5M10 12h5"/>'),
trials:S('<path d="M7 3h10M7 21h10M8 3c0 5 4 6 4 9s-4 4-4 9M16 3c0 5-4 6-4 9s4 4 4 9"/>'),
profile:S('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/>'),cosmos:S('<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/>'),star:S('<path d="M12 3l2.300 5.700 6.200.5-4.700 4 1.500 6L12 16l-5.300 3.200 1.500-6-4.700-4 6.200-.5z"/>'),
sun:S('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/>')};
IC.room=IC.star;const put=(el,k)=>{if(el)el.innerHTML=IC[k]};
$$('.nav-item').forEach(b=>put(b.querySelector('span'),b.dataset.page));
$$('.quick-card').forEach(b=>put(b.querySelector('span'),{reading:'reading',library:'library',journal:'journal',trials:'trials'}[b.dataset.go]));
put($('.brand-mark'),'home');put($('.rank-icon'),'star');put($('.moon-note>span'),'home');
const ws=$('.wax-seal');if(ws){ws.firstChild.textContent='';ws.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/></svg>')}
// decorations (constellation by night, vine by day)
document.body.insertAdjacentHTML('beforeend',`<div class="deco night"><svg viewBox="0 0 240 180" fill="#e3c98e" stroke="#e3c98e" stroke-opacity=".35"><path fill="none" d="M20 140 70 90 120 110 170 50 220 70"/><circle cx="20" cy="140" r="3"/><circle cx="70" cy="90" r="4"/><circle cx="120" cy="110" r="3"/><circle cx="170" cy="50" r="5"/><circle cx="220" cy="70" r="3"/></svg></div><div class="deco day"><svg viewBox="0 0 260 260" fill="#b9c7a3" stroke="#8fa57f"><path fill="none" d="M260 255C200 240 150 190 140 120 135 80 150 40 170 10"/><ellipse cx="200" cy="215" rx="22" ry="9" transform="rotate(-30 200 215)"/><ellipse cx="160" cy="165" rx="22" ry="9" transform="rotate(-70 160 165)"/><ellipse cx="148" cy="105" rx="20" ry="8" transform="rotate(-100 148 105)"/><circle cx="170" cy="12" r="9" fill="#e8b4c0" stroke="#d98aa0"/></svg></div>`);
// theme
const fab=$('#themeFab');fab.innerHTML=`<span class="ic moon">${IC.home}</span><span class="ic sun">${IC.sun}</span>`;
let light=false;try{light=localStorage.getItem('vespera-theme')==='light'}catch{}
function apply(l,anim){light=l;document.body.classList.toggle('light',l);document.documentElement.style.colorScheme=l?'light':'dark';
 document.querySelector('meta[name=theme-color]').content=l?'#f4eee8':'#191522';
 fab.setAttribute('aria-pressed',l);fab.setAttribute('aria-label',l?'Switch to night mode':'Switch to day mode');fab.title=fab.getAttribute('aria-label');
 $('#themeText').textContent=l?'Nocturne edition':'Enchanted edition';put($('#themeIcon'),l?'home':'sun');$('#themeIcon').style.cssText='width:20px;height:20px;display:inline-block';
 try{localStorage.setItem('vespera-theme',l?'light':'dark')}catch{}seed()}
function toggle(e){document.body.classList.add('theme-fade');
 if(!rm){const r=fab.getBoundingClientRect(),f=document.createElement('div');f.className='theme-flash';const c=light?'#191522':'#fff4dc';
  f.style.background=`radial-gradient(circle at ${r.left+23}px ${r.top+23}px,${c} 0,transparent 60%)`;document.body.appendChild(f);
  f.animate([{opacity:0,clipPath:`circle(0 at ${r.left+23}px ${r.top+23}px)`},{opacity:.7,offset:.3},{opacity:0,clipPath:`circle(150% at ${r.left+23}px ${r.top+23}px)`}],{duration:900,easing:'ease-out'}).onfinish=()=>f.remove()}
 apply(!light);setTimeout(()=>document.body.classList.remove('theme-fade'),900)}
fab.onclick=toggle;$('#themeToggle').onclick=toggle;
// ambient particles
const cv=document.createElement('canvas');cv.id='dust';document.body.prepend(cv);const x=cv.getContext('2d');let W,H,P=[];
function size(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
const mk=init=>light?{t:1,x:rnd()*W,y:init?rnd()*H:-20,r:4+rnd()*5,vy:.25+rnd()*.5,vx:.2+rnd()*.4,a:rnd()*6.28,va:(rnd()-.5)*.03,ph:rnd()*6,c:['#e8b4c0','#d8a0b0','#b9c7a3','#f2d0c8'][rnd()*4|0]}
 :{t:0,x:rnd()*W,y:init?rnd()*H:H+10,r:.5+rnd()*1.3,vy:-(.1+rnd()*.3),vx:(rnd()-.5)*.15,ph:rnd()*6,tw:.01+rnd()*.03};
function seed(){P=[];const n=rm?0:light?(W<700?14:28):(W<700?35:75);for(let i=0;i<n;i++)P.push(mk(true))}
let star=null;
function loop(){x.clearRect(0,0,W,H);
 for(const p of P){p.ph+=p.tw||.02;p.x+=p.vx+(p.t?Math.sin(p.ph)*.5:0);p.y+=p.vy;
  if(p.t){p.a+=p.va;x.globalAlpha=.7;x.fillStyle=p.c;x.beginPath();x.ellipse(p.x,p.y,p.r,p.r*.55,p.a,0,6.28);x.fill();if(p.y>H+20||p.x>W+20)Object.assign(p,mk(false),{x:rnd()*W*.8-W*.1})}
  else{const al=.3+.7*Math.abs(Math.sin(p.ph));x.fillStyle='#e3c98e';x.globalAlpha=al*.1;x.beginPath();x.arc(p.x,p.y,p.r*2.2,0,6.28);x.fill();x.globalAlpha=al;x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fill();if(p.y<-10)Object.assign(p,mk(false))}}
 if(!light&&!star&&rnd()<.002)star={x:rnd()*W,y:rnd()*H*.4,l:0};
 if(star){star.x+=9;star.y+=4;star.l++;x.globalAlpha=1-star.l/40;x.strokeStyle='#fff4dc';x.lineWidth=1.5;x.beginPath();x.moveTo(star.x,star.y);x.lineTo(star.x-45,star.y-20);x.stroke();if(star.l>40)star=null}
 x.globalAlpha=1;requestAnimationFrame(loop)}
size();addEventListener('resize',()=>{size();seed()});apply(light);if(!rm)loop();
// 3D tilt on cards
let cur=null;const rst=e=>{if(e){e.style.transform='';}};
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||rm)return;const a=e.target.closest&&e.target.closest('.card-grid .tarot-art.real,.modal-layout .tarot-art.real');
 if(cur&&cur!==a)rst(cur);cur=a;if(!a)return;const r=a.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
 a.style.setProperty('--mx',px*100+'%');a.style.setProperty('--my',py*100+'%');a.style.transform=`perspective(700px) rotateY(${(px-.5)*16}deg) rotateX(${(.5-py)*16}deg) scale(1.05)`});
// stagger
document.head.insertAdjacentHTML('beforeend','<style>'+Array.from({length:24},(_,i)=>`.card-grid>:nth-child(${i+1}),.lesson-list>:nth-child(${i+1}),.journal-entries>:nth-child(${i+1}),.quick-grid>:nth-child(${i+1}){animation-delay:${i*45}ms}`).join('')+Array.from({length:8},(_,i)=>`.page.active>:nth-child(${i+1}){animation-delay:${i*90}ms}`).join('')+'</style>');
// reading room: shuffle, deal, flip
function sparkle(el){if(rm)return;const r=el.getBoundingClientRect();for(let i=0;i<18;i++){const s=document.createElement('i');s.className='spk';s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';document.body.appendChild(s);const a=rnd()*6.28,d=60+rnd()*90;
 s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(0)`,opacity:0}],{duration:900+rnd()*600,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>s.remove()}}
function reveal(f){if(f.classList.contains('on'))return;f.classList.add('on');f.closest('.drawn-card').classList.add('revealed');setTimeout(()=>sparkle(f),450)}
if($('#drawCards')){const dc=$('#drawCards'),orig=dc.onclick,label=dc.textContent;
const all=document.createElement('button');all.className='primary-btn';all.textContent='Reveal all';all.hidden=true;dc.after(all);
all.onclick=async()=>{for(const f of $$('#drawnCards .flip')){reveal(f);await sleep(550)}};
dc.onclick=async()=>{dc.disabled=true;all.hidden=true;dc.textContent='Shuffling…';const box=$('#drawnCards');
 if(!rm){box.innerHTML='<div class="deck-stage"><p>THE DECK STIRS…</p></div>';const st=box.firstChild,n=12;
  for(let i=0;i<n;i++){const c=document.createElement('div'),s=i%2?1:-1;c.className='deck-card';c.style.zIndex=i;st.appendChild(c);
   c.animate([{transform:`translate(0,${-i*1.5}px)`},{transform:`translate(${s*95}px,${-i*1.5}px) rotate(${s*8}deg)`,offset:.3},{transform:`translate(${s*95}px,${-i*1.5}px) rotate(${s*8}deg)`,offset:.4},{transform:`translate(${s*-4}px,${-(n-i)*1.5}px) rotate(0)`,offset:.75},{transform:`translate(0,${-(n-i)*1.5}px)`}],{duration:1900,delay:i*35,iterations:1,easing:'ease-in-out',fill:'both'})}
  await sleep(2300)}
 orig();dc.disabled=false;dc.textContent=label;
 const cards=$$('#drawnCards .drawn-card');cards.forEach((el,i)=>{const c=currentDraw[i],a=el.querySelector('.tarot-art');if(!c||!a)return;
  const f=document.createElement('div');f.className='flip';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','Reveal card '+(i+1));
  f.innerHTML='<div class="flip-in"><div class="face fback"></div><div class="face ffront"></div></div>';a.replaceWith(f);f.querySelector('.ffront').appendChild(a);
  f.onclick=()=>reveal(f);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal(f)}};
  if(!rm)el.animate([{transform:'translate(0,-140px) scale(.5) rotate(-12deg)',opacity:0},{transform:'none',opacity:1}],{duration:800,delay:i*260,easing:'cubic-bezier(.2,.9,.3,1.15)',fill:'backwards'})});
 all.hidden=cards.length<2};
}})();
(()=>{ // index extras: structured questions, profile links, chapter links
const sr=$('#saveReading');if(sr){const o=sr.onclick;sr.onclick=()=>{if(currentDraw.length){state.log=state.log||[];state.log.unshift({id:Date.now(),iso:new Date().toISOString().slice(0,10),q:$('#readingQuestion').value.trim()||'A general reflection',thought:$('#readingThought').value.trim(),cards:currentDraw.map(c=>({id:c.id,rev:!!c.reversed}))})}o()}}
if($('#dailyName')){const p=state.profile,c=cards.find(x=>x.id===state.dailyId);
 if(c){state.dailyLog=state.dailyLog||{};state.dailyLog[new Date().toISOString().slice(0,10)]=c.id;save();
  $('.daily-note').insertAdjacentHTML('afterend','<div class="daily-link">'+linkLines(c,p,moon()).slice(0,2).map(x=>'<p>✦ '+x+'</p>').join('')+(p&&p.birth?'':'<a class="text-button" href="profile.html">Add your birth date to link this card to your chart →</a>')+'</div>')}
 if(p&&p.name){const e=$('.welcome-row h1 em');if(e)e.textContent=p.name+'.';$('.avatar').textContent=p.name[0].toUpperCase()}
 $('.avatar').onclick=()=>location.href='profile.html'}
const mc=$('#modalContent');if(mc)new MutationObserver(()=>{const h=mc.querySelector('h2');if(!h||mc.querySelector('.chap'))return;const c=cards.find(x=>x.name===h.textContent);if(c)h.insertAdjacentHTML('afterend','<a class="primary-btn chap" href="card.html?id='+c.id+'">Open full chapter →</a>')}).observe(mc,{childList:true});
})();
