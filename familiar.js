/* ---- Nox, the familiar (scripted, contextual, no API) ---- */
(function(){
const NAME='Nox',KEY='vespera-familiar';
let hidden=false;try{hidden=localStorage.getItem(KEY)==='off'}catch{}
const box=document.createElement('div');box.className='familiar';box.innerHTML=
`<div class="fam-bubble" id="famBubble" role="status" hidden><p id="famText"></p><button class="fam-x" id="famHide" title="Send ${NAME} to sleep">Let ${NAME} rest</button></div>
<button class="fam-cat" id="famCat" aria-label="Talk to ${NAME}, your familiar"><svg viewBox="0 0 80 80" width="64" height="64"><path d="M14 10l12 14h28l12-14v30c0 8-4 12-6 16 8 3 12 9 12 16H8c0-7 4-13 12-16-2-4-6-8-6-16z" fill="#14101c" stroke="#b99b6a" stroke-width="1.5"/><ellipse cx="29" cy="34" rx="5" ry="6" fill="#e3c98e"/><ellipse cx="51" cy="34" rx="5" ry="6" fill="#e3c98e"/><ellipse cx="29" cy="34" rx="1.6" ry="5" fill="#14101c"/><ellipse cx="51" cy="34" rx="1.6" ry="5" fill="#14101c"/><path d="M38 44h4l-2 3z" fill="#b99b6a"/></svg></button>`;
document.body.appendChild(box);
const bub=$('#famBubble'),txt=$('#famText');let t,i=0;
function nextLesson(){for(const m of lessons)for(const l of m.items)if(!state.done.includes(l[0]))return l[0];return null}
function tips(){const L=[],n=nextLesson(),d=state.done.length,s=state.streak||0;
 if(!d&&!state.xp)L.push(`Welcome, seeker. I'm ${NAME}. Begin with “${n}” — I'll keep watch.`);
 else{L.push(s>1?`Back again — ${s} days in a row. I noticed.`:`Welcome back. I kept your place warm.`);
  if(n)L.push(`Where you stopped: “${n}”. Shall we continue?`);else L.push('You have finished every lesson. Time to practice in the Reading Room.')}
 if(!state.favorites.length)L.push('Tap the heart on a card in the Archives and I will remember your favorites.');
 else L.push(`You have ${state.favorites.length} favorite card${state.favorites.length>1?'s':''}. Revisit one today?`);
 L.push('A client is waiting in the Reading Room. The cards are better with practice.');
 L.push('Hint: before reading a card’s meaning, say what you notice in the image first.');
 return L}
function say(m){txt.textContent=m;bub.hidden=false;clearTimeout(t);t=setTimeout(()=>bub.hidden=true,9000)}
$('#famCat').onclick=()=>{const L=tips();say(L[i++%L.length])};
$('#famHide').onclick=()=>{bub.hidden=true;box.classList.add('asleep');try{localStorage.setItem(KEY,'off')}catch{}};
if(hidden)box.classList.add('asleep');
$('#famCat').addEventListener('dblclick',()=>{box.classList.remove('asleep');try{localStorage.removeItem(KEY)}catch{}});
const PT={reading:'Slow breath first. Then draw.',library:'Pick one card and study only its symbols.',profile:'Your chart is a mirror. Look first, then decide.',cosmos:'As above, so below. Start with today’s moon.'},pg=document.body.dataset.page;if(!hidden)setTimeout(()=>say(PT[pg]||tips()[0]),1200);
})();
