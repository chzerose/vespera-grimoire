const P=()=>state.profile||{},card=i=>cards[i];
const cl=(c,l,r)=>`<a class="chart-card" href="card.html?id=${c.id}">${thumb(c,r)}<small>${l}</small><b>${c.name}</b></a>`;
$('#pName').value=P().name||'';$('#pBirth').value=P().birth||'';$('#pIntent').value=P().intent||'';
$('#pSave').onclick=()=>{const name=$('#pName').value.trim();if(!name){alert('Please inscribe a name first.');return}
 if(!state.profile)state.xp+=20;state.profile={name,birth:$('#pBirth').value,intent:$('#pIntent').value.trim()};save();$('#pSaved').textContent='Inscribed ✧';$('#avatar').textContent=name[0].toUpperCase();render()};
function render(){const p=P(),m=moon();let h='';
 if(!p.birth)h+='<div class="gentle-note"><b>✧ Your chart is waiting</b><p>Add your birth date above to reveal your Sun sign, Birth Card, Soul Card and Year Card. They stay in this browser.</p></div>';
 else{const[,mo,d]=p.birth.split('-').map(Number),sg=sunSign(mo,d),bc=birthCards(p.birth),yc=yearCard(p.birth,new Date().getFullYear()),sc=card(MAJ.findIndex(x=>x[0]===sg[0]));
  h+=`<div class="sec"><div class="eyebrow">YOUR CHART</div><h2>${esc(p.name)}, ${sg[0]} Sun</h2><p>${sg[0]} is ${sg[4].toLowerCase()} ${sg[3].toLowerCase()}, ruled by ${sg[5]}. In the tarot this sign is carried by <b>${sc.name}</b>.</p><div class="chart-row">${cl(card(bc.birth),'Birth Card')}${bc.soul!==bc.birth?cl(card(bc.soul),'Soul Card'):''}${cl(card(yc),'Year Card '+new Date().getFullYear())}${cl(sc,'Sun-sign card')}</div>
  <p><b>${card(bc.birth).name}</b> — ${card(bc.birth).up}</p><p><b>${card(yc).name}</b> (this year) — ${card(yc).up}</p><p class="margin-note">tap a card to open its chapter ✦</p></div>`}
 const c=daily(),T=todayISO();
 h+=`<div class="sec"><div class="eyebrow">TODAY’S OMEN &amp; YOU</div><div class="chapter"><a href="card.html?id=${c.id}">${thumb(c)}</a><div><h2>${c.name}</h2><p><i>${c.keywords}</i></p>${linkLines(c,p,m).map(x=>`<p>✦ ${x}</p>`).join('')}<label>What does this card stir in you today?</label><textarea id="dNote" rows="3">${esc((state.dailyNotes||{})[T]||'')}</textarea><button class="primary-btn" id="dSave">Save today’s reflection</button> <span id="dOk"></span></div></div>`;
 const days=Object.keys(state.dailyLog||{}).sort().reverse().slice(0,14);h+=`<h3>Recent omens</h3><div class="chart-row">${days.map(k=>`<a class="chart-card sm" href="card.html?id=${state.dailyLog[k]}">${thumb(byId(state.dailyLog[k]))}<small>${k.slice(5)}</small></a>`).join('')}</div></div>`;
 const L=state.log||[];h+=`<div class="sec"><div class="eyebrow">THE BOOK OF QUESTIONS</div><h2>What you have asked</h2>${L.length?L.map((e,i)=>`<div class="qrow"><b>“${esc(e.q)}”</b> <small>${e.iso}</small><div class="chart-row">${e.cards.map(x=>cl(byId(x.id),x.rev?'Reversed':'Upright',x.rev)).join('')}</div>${e.thought?`<p><i>First impression:</i> ${esc(e.thought)}</p>`:''}<label>What happened? What did you learn?</label><textarea data-q="${i}" rows="2">${esc(e.outcome||'')}</textarea><button class="text-button" data-del="${i}">Remove</button></div>`).join(''):'<p>No questions yet. Draw cards in the Reading Room, write your question, and save the reading — it will be kept here so you can return to it when the answer unfolds.</p>'}</div>`;
 $('#out').innerHTML=h;
 $('#dSave').onclick=()=>{state.dailyNotes=state.dailyNotes||{};state.dailyNotes[T]=$('#dNote').value;save();$('#dOk').textContent='Saved ✧'};
 $$('[data-q]').forEach(t=>t.onchange=()=>{state.log[+t.dataset.q].outcome=t.value;save()});
 $$('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('Remove this question from the book?')){state.log.splice(+b.dataset.del,1);save();render()}})}
render();

$('#exportBtn').onclick=()=>{const b=new Blob([JSON.stringify({app:'vespera',exported:new Date().toISOString(),state},null,1)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='vespera-backup-'+todayISO()+'.json';a.click();URL.revokeObjectURL(u)};
$('#importFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!=='vespera'||!d.state||typeof d.state!=='object')throw 0;if(!confirm('Replace the data in this browser with this backup?'))return;localStorage.setItem('vespera-state',JSON.stringify(d.state));location.reload()}catch{alert('That file is not a valid Vespera backup.')}};r.readAsText(f)};
