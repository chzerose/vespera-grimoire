/* shared by the extra pages (index uses app.js for its own state) */
let state=(()=>{const d={xp:0,done:[],favorites:[],journal:[],readings:[],log:[],notes:{},mastery:{},studied:{},profile:null,dailyLog:{},dailyNotes:{},passed:{},attempts:[],mistakes:[]};try{return Object.assign(d,JSON.parse(localStorage.getItem('vespera-state')))}catch{return d}})();
function save(){try{localStorage.setItem('vespera-state',JSON.stringify(state))}catch{}}
const byId=id=>cards.find(c=>c.id===id),esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const todayISO=()=>new Date().toISOString().slice(0,10);
const thumb=(c,rev)=>`<img class="th${rev?' is-rev':''}" src="assets/cards/${c.id}.webp" alt="${esc(c.name)}${rev?' (reversed)':''}">`;
function daily(){const t=todayISO();if(state.dailyDate!==t){state.dailyId=cards[(Math.floor(new Date().setHours(0,0,0,0)/864e5)*17+13)%78].id;state.dailyDate=t}state.dailyLog=state.dailyLog||{};state.dailyLog[t]=state.dailyId;save();return byId(state.dailyId)}
