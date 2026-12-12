// ═══════════════════════════════════════════════════════════════
// LIFETIME STATS — persistent across sessions (localStorage)
// Per-team all-time record, titles, all-time scorers, head-to-head.
// ═══════════════════════════════════════════════════════════════
const LT_KEY='wcsim_lifetime_v1';
const LT_BEST_KEY='wcsim_best_finishes_v1';
const CAREER_SLOT_KEY='wcsim_active_career_slot_v1';
let lifetime=null;
const HISTORIC_RIVALRY_PAIRS=[
  ['ARG','BRA','Superclasico','legendary'],['ARG','URU','River Plate derby','major'],['BRA','URU','South American classic','major'],['CHI','PER','Pacific derby','major'],['COL','VEN','Border rivalry','regional'],
  ['USA','MEX','CONCACAF classic','legendary'],['USA','CAN','North American derby','regional'],['CRC','PAN','Central American derby','regional'],['HON','SLV','Central American classic','historic'],['JAM','TRI','Caribbean derby','regional'],
  ['ENG','SCO','Oldest international rivalry','legendary'],['ENG','GER','Tournament classic','major'],['ENG','WAL','Home Nations derby','regional'],['ENG','IRL','Islands rivalry','historic'],['GER','NED','European classic','legendary'],['GER','ITA','Tournament classic','major'],['FRA','GER','European classic','major'],['FRA','ITA','Alpine derby','major'],['ESP','POR','Iberian derby','major'],['BEL','NED','Low Countries derby','major'],['DEN','SWE','Nordic derby','regional'],['NOR','SWE','Nordic derby','regional'],['FIN','SWE','Nordic rivalry','regional'],['SRB','CRO','Balkan derby','major'],['GRE','TUR','Aegean derby','major'],['POL','GER','Central European rivalry','historic'],['POL','UKR','Border rivalry','regional'],['RUS','UKR','Eastern European rivalry','historic'],['ARM','AZE','Caucasus rivalry','historic'],['CYP','TUR','Eastern Mediterranean rivalry','historic'],['FRO','ISL','North Atlantic derby','regional'],['AND','GIB','Microstate derby','regional'],['LIE','SMR','Microstate derby','regional'],['LUX','BEL','Benelux rivalry','regional'],['MLT','CYP','Island derby','regional'],
  ['JPN','KOR','East Asian classic','legendary'],['CHN','JPN','East Asian rivalry','major'],['IRN','KSA','West Asian classic','major'],['IND','PAK','Subcontinental rivalry','legendary'],['AUS','NZL','Oceania derby','major'],['QAT','UAE','Gulf derby','regional'],['IRQ','IRN','Regional rivalry','historic'],
  ['EGY','ALG','North African classic','major'],['MAR','ALG','Maghreb derby','major'],['TUN','ALG','Maghreb rivalry','regional'],['NGA','GHA','Jollof derby','major'],['CIV','GHA','West African rivalry','regional'],['SEN','CMR','African classic','regional'],['RSA','ZIM','Southern African derby','regional']
];
const HISTORIC_RIVALRIES=HISTORIC_RIVALRY_PAIRS.reduce((m,[a,b,name,tier])=>{m[ltH2HKey(a,b)]={a,b,name,tier};return m},{});
function historicRivalry(a,b){return HISTORIC_RIVALRIES[ltH2HKey(a,b)]||null}
function rivalryTierWeight(tier){return tier==='legendary'?1.25:tier==='major'?1:tier==='historic'?.88:.72}
function rivalryMatchInfo(a,b){
  const h=(loadLifetime().h2h||{})[ltH2HKey(a,b)];
  const hist=historicRivalry(a,b);
  const gp=h&&h.gp?h.gp:0;
  const playedWeight=gp>=10?1.05:gp>=6?.82:gp>=3?.45:0;
  const historicWeight=hist?rivalryTierWeight(hist.tier):0;
  const level=Math.max(playedWeight,historicWeight);
  return{active:level>=.7,level,historic:hist,meetings:gp,h2h:h||null};
}
function teamRivalryRows(code,limit=6){
  const l=loadLifetime(),map={};
  Object.entries(l.h2h||{}).forEach(([k,v])=>{const p=k.split('|');if(!p.includes(code))return;const opp=p[0]===code?p[1]:p[0];map[opp]={opp,h2h:v,meetings:v.gp||0,historic:historicRivalry(code,opp)}});
  Object.values(HISTORIC_RIVALRIES).forEach(r=>{if(r.a!==code&&r.b!==code)return;const opp=r.a===code?r.b:r.a;map[opp]=map[opp]||{opp,meetings:0,h2h:null,historic:r}});
  return Object.values(map).map(r=>{
    const info=rivalryMatchInfo(code,r.opp);
    return{...r,level:info.level,historic:info.historic,meetings:info.meetings,h2h:info.h2h};
  }).filter(r=>r.level>=.4||r.meetings>0).sort((a,b)=>b.level-a.level||b.meetings-a.meetings).slice(0,limit);
}
function careerSlot(){try{return localStorage.getItem(CAREER_SLOT_KEY)||'1'}catch(e){return'1'}}
function careerKey(base){const s=careerSlot();return s==='1'?base:base+'_slot'+s}
function loadBestFinishStore(){try{return JSON.parse(localStorage.getItem(careerKey(LT_BEST_KEY)))||{}}catch(e){return{}}}
function saveBestFinishStore(v){try{localStorage.setItem(careerKey(LT_BEST_KEY),JSON.stringify(v||{}))}catch(e){}}
function mergeBestFinishStores(a,b){
  const out=JSON.parse(JSON.stringify(a||{}));
  Object.entries(b||{}).forEach(([key,teams])=>{
    out[key]=out[key]||{};
    Object.entries(teams||{}).forEach(([code,finish])=>{
      const cur=out[key][code];
      if(!cur||(finish.rank||0)>(cur.rank||0)||((finish.rank||0)===(cur.rank||0)&&(finish.placement||99)<(cur.placement||99)))out[key][code]=finish;
    });
  });
  return out;
}
function careerSlots(){try{return JSON.parse(localStorage.getItem('wcsim_career_slots_v1'))||[{id:'1',name:'Career 1'}]}catch(e){return[{id:'1',name:'Career 1'}]}}
function saveCareerSlots(a){try{localStorage.setItem('wcsim_career_slots_v1',JSON.stringify(a))}catch(e){}}
function switchCareerSlot(id){try{localStorage.setItem(CAREER_SLOT_KEY,String(id||'1'))}catch(e){}lifetime=null;if(typeof eloStore!=='undefined')eloStore=null;if(typeof world!=='undefined')world=null;if(typeof state!=='undefined'){state.groupResults={};state.knockout={round:null,matches:{},results:{}};state.champion=null;if(typeof applyWorldYear==='function')applyWorldYear(state.wcYear||2026);render();}}
function newCareerSlot(){const a=careerSlots(),n=a.length+1,id=String(Date.now());a.push({id,name:'Career '+n});saveCareerSlots(a);switchCareerSlot(id)}
function renameCareerSlot(id){const a=careerSlots(),s=a.find(x=>x.id===id);if(!s)return;const name=prompt('Career name',s.name||('Career '+id));if(!name)return;s.name=name;saveCareerSlots(a);render()}
function deleteCareerSlot(id){if(id==='1')return alert('Career 1 cannot be deleted.');if(!confirm('Delete this career slot?'))return;const a=careerSlots().filter(x=>x.id!==id);saveCareerSlots(a);if(careerSlot()===id)switchCareerSlot('1');else render()}
function careerSlotsHTML(){
  return '';
  const slots=careerSlots(),active=careerSlot();
  return`<div class="group-card" style="padding:20px;margin-bottom:12px">
    <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">CAREER SAVE SLOTS</div>
    <div style="display:grid;gap:6px">${slots.map(s=>`<div style="display:grid;grid-template-columns:1fr auto auto;gap:6px;align-items:center;padding:8px;border:1px solid ${s.id===active?'#d4a843':'#e0d8c8'};border-radius:8px;background:${s.id===active?'#fff8df':'#fff'}">
      <button onclick="switchCareerSlot('${s.id}')" style="text-align:left;border:0;background:transparent;font-family:'Bebas Neue';letter-spacing:1px;font-size:16px;cursor:pointer;color:#1a1a3a">${s.name||('Career '+s.id)}${s.id===active?' · ACTIVE':''}</button>
      <button onclick="renameCareerSlot('${s.id}')" style="border:0;border-radius:6px;padding:6px 9px;background:#e8e3d9;cursor:pointer;font-family:'Bebas Neue'">RENAME</button>
      <button onclick="deleteCareerSlot('${s.id}')" ${s.id==='1'?'disabled':''} style="border:0;border-radius:6px;padding:6px 9px;background:${s.id==='1'?'#ddd':'#f1d0d0'};color:${s.id==='1'?'#888':'#8b2e2e'};cursor:${s.id==='1'?'not-allowed':'pointer'};font-family:'Bebas Neue'">DELETE</button>
    </div>`).join('')}</div>
    <button class="sim-btn" style="width:100%;padding:10px;margin-top:8px;text-align:center;background:#1a1a3a;color:#d4a843" onclick="newCareerSlot()">NEW CAREER SLOT</button>
  </div>`;
}
function loadLifetime(){
  if(lifetime)return lifetime;
  try{lifetime=JSON.parse(localStorage.getItem(careerKey(LT_KEY)))}catch(e){lifetime=null}
  if(!lifetime||!lifetime.teams)lifetime={teams:{},h2h:{},scorers:{},tournaments:0,champions:{}};
  lifetime.players=lifetime.players||{};
  lifetime.bestFinishes=mergeBestFinishStores(lifetime.bestFinishes||{},loadBestFinishStore());
  Object.entries(lifetime.teams||{}).forEach(([code,t])=>{if(t&&t.bestFinishes)Object.entries(t.bestFinishes).forEach(([key,finish])=>{lifetime.bestFinishes=mergeBestFinishStores(lifetime.bestFinishes,{[key]:{[code]:finish}})})});
  Object.entries(lifetime.bestFinishes||{}).forEach(([key,teams])=>Object.entries(teams||{}).forEach(([code,finish])=>{
    const t=lifetime.teams[code]||(lifetime.teams[code]={gp:0,w:0,d:0,l:0,gf:0,ga:0,titles:0,finals:0,semis:0,apps:0});
    t.bestFinishes=t.bestFinishes||{};
    const cur=t.bestFinishes[key];
    if(!cur||(finish.rank||0)>(cur.rank||0)||((finish.rank||0)===(cur.rank||0)&&(finish.placement||99)<(cur.placement||99)))t.bestFinishes[key]=finish;
  }));
  saveBestFinishStore(lifetime.bestFinishes);
  return lifetime;
}
function saveLifetime(){try{localStorage.setItem(careerKey(LT_KEY),JSON.stringify(lifetime))}catch(e){}saveBestFinishStore((lifetime&&lifetime.bestFinishes)||{})}
function ltTeam(code){
  const l=loadLifetime(),t=l.teams[code]||(l.teams[code]={gp:0,w:0,d:0,l:0,gf:0,ga:0,titles:0,finals:0,semis:0,apps:0});
  t.bestFinishes=t.bestFinishes||{};
  return t;
}
function ltH2HKey(a,b){return a<b?a+'|'+b:b+'|'+a}
function ltH2H(a,b){const l=loadLifetime();const k=ltH2HKey(a,b);return l.h2h[k]||(l.h2h[k]={a:a<b?a:b,b:a<b?b:a,gp:0,aw:0,bw:0,d:0,ag:0,bg:0})}
function ltPlayer(team,name){const l=loadLifetime();const k=team+'|'+name;return l.players[k]||(l.players[k]={team,name,apps:0,starts:0,mins:0,goals:0,assists:0,yellow:0,red:0,injuries:0,cleanSheets:0,saves:0})}

function recordMatchLifetime(r){
  const l=loadLifetime();const A=r.tA,B=r.tB;if(!A||!B)return;
  const ta=ltTeam(A),tb=ltTeam(B);
  ta.gp++;tb.gp++;ta.gf+=r.gA;ta.ga+=r.gB;tb.gf+=r.gB;tb.ga+=r.gA;
  let res=r.gA>r.gB?'A':r.gB>r.gA?'B':'D';
  if(res==='A'){ta.w++;tb.l++}else if(res==='B'){tb.w++;ta.l++}else{ta.d++;tb.d++}
  const h=ltH2H(A,B);h.gp++;
  if(h.a===A){h.ag+=r.gA;h.bg+=r.gB;if(res==='A')h.aw++;else if(res==='B')h.bw++;else h.d++;}
  else{h.ag+=r.gB;h.bg+=r.gA;if(res==='B')h.aw++;else if(res==='A')h.bw++;else h.d++;}
  const lineA=(r.lineup&&r.lineup.A)||[],lineB=(r.lineup&&r.lineup.B)||[];
  lineA.forEach(n=>{const p=ltPlayer(A,n);p.apps++;p.starts++;p.mins+=90;if(r.gB===0)p.cleanSheets+=(T[A]&&T[A].s&&T[A].s.GK&&T[A].s.GK.includes(n))?1:0});
  lineB.forEach(n=>{const p=ltPlayer(B,n);p.apps++;p.starts++;p.mins+=90;if(r.gA===0)p.cleanSheets+=(T[B]&&T[B].s&&T[B].s.GK&&T[B].s.GK.includes(n))?1:0});
  const gkA=T[A]&&T[A].s&&T[A].s.GK&&T[A].s.GK[0],gkB=T[B]&&T[B].s&&T[B].s.GK&&T[B].s.GK[0];
  if(gkA&&r.stats)ltPlayer(A,gkA).saves+=Math.max(0,(r.stats.sotB||0)-r.gB);
  if(gkB&&r.stats)ltPlayer(B,gkB).saves+=Math.max(0,(r.stats.sotA||0)-r.gA);
  (r.events||[]).forEach(e=>{if(e.type!=='goal'||e.og||e.varDisallowed)return;
    const k=e.team+'|'+e.player;const s=l.scorers[k]||(l.scorers[k]={team:e.team,name:e.player,goals:0,assists:0});s.goals++;
    ltPlayer(e.team,e.player).goals++;
    if(e.assist){const ak=e.team+'|'+e.assist;const a=l.scorers[ak]||(l.scorers[ak]={team:e.team,name:e.assist,goals:0,assists:0});a.assists=(a.assists||0)+1;ltPlayer(e.team,e.assist).assists++}});
  (r.events||[]).forEach(e=>{if(!e.team||!e.player)return;const p=ltPlayer(e.team,e.player);if(!p.apps)p.apps=1;if(e.type==='yellow')p.yellow++;if(e.type==='red'||e.type==='second_yellow')p.red++;if(e.type==='injury')p.injuries++;});
}

const LT_FINISH_FORMATS={
  wc32:{label:'32-Team World Cup',short:'32-Team WC'},
  wc48:{label:'48-Team World Cup',short:'48-Team WC'},
  wc64:{label:'64-Team World Cup',short:'64-Team WC'},
  sc256:{label:'World Cup Super Cup',short:'Super Cup'}
};
function ltFinishKey(meta){
  if(meta&&meta.finishKey)return meta.finishKey;
  const f=meta&&meta.format!=null?+meta.format:null;
  if(f===256)return'sc256';
  if(f===64)return'wc64';
  if(f===48)return'wc48';
  if(f===32)return'wc32';
  return null;
}
function ltSetBestFinish(code,key,finish){
  if(!code||!key||!finish)return;
  const t=ltTeam(code),cur=t.bestFinishes[key];
  const next={...finish,key,updatedAt:Date.now()};
  if(!cur||next.rank>cur.rank||(next.rank===cur.rank&&(next.placement||99)<(cur.placement||99)))t.bestFinishes[key]=next;
  const l=loadLifetime();
  l.bestFinishes[key]=l.bestFinishes[key]||{};
  const c=l.bestFinishes[key][code];
  if(!c||next.rank>c.rank||(next.rank===c.rank&&(next.placement||99)<(c.placement||99)))l.bestFinishes[key][code]=next;
  saveBestFinishStore(l.bestFinishes);
}
function ltRecordWCBestFinishes(meta){
  const key=ltFinishKey(meta);
  if(key!=='wc32'&&key!=='wc48'&&key!=='wc64')return;
  const participants=(meta&&meta.participants)||[];
  const year=(meta&&meta.year)||(typeof state!=='undefined'?state.wcYear:null);
  participants.forEach(c=>ltSetBestFinish(c,key,{rank:1,label:'Group Stage',placement:99,year}));
  const roundRank={R32:2,R16:3,QF:4,SF:5};
  const roundLabel={R32:'Round of 32',R16:'Round of 16',QF:'Quarter-finals',SF:'Semi-finals'};
  if(typeof state!=='undefined'&&state.knockout&&state.knockout.matches){
    Object.keys(roundRank).forEach(rd=>{
      (state.knockout.matches[rd]||[]).forEach(pair=>(pair||[]).forEach(c=>ltSetBestFinish(c,key,{rank:roundRank[rd],label:roundLabel[rd],placement:99,year})));
    });
    const third=(state.knockout.results&&state.knockout.results['3RD']&&state.knockout.results['3RD'][0])||null;
    if(third){
      const loser=third.winner===third.tA?third.tB:third.tA;
      ltSetBestFinish(third.winner,key,{rank:7,label:'Third Place',placement:3,year});
      ltSetBestFinish(loser,key,{rank:6,label:'Fourth Place',placement:4,year});
    }
  }
  if(meta&&meta.runnerUp)ltSetBestFinish(meta.runnerUp,key,{rank:8,label:'Runner-up',placement:2,year});
  if(meta&&meta.champion)ltSetBestFinish(meta.champion,key,{rank:9,label:'Champion',placement:1,year});
}
function ltRecordSuperCupBestFinishes(meta){
  const key=ltFinishKey(meta);
  if(key!=='sc256')return;
  const year=(meta&&meta.year)||(typeof state!=='undefined'?state.wcYear:null);
  const participants=(meta&&meta.participants)||[];
  participants.forEach(c=>ltSetBestFinish(c,key,{rank:1,label:'Round of 256',placement:99,year}));
  const results=(typeof sc256AllResults==='function')?sc256AllResults():[];
  results.forEach(r=>{
    if(!r)return;
    const label=(typeof sc256RoundMeta==='function')?sc256RoundMeta(r.scRound).name:(r.scStage||'Super Cup');
    const rank=r.scStageRank||1;
    ltSetBestFinish(r.tA,key,{rank,label,placement:99,year});
    ltSetBestFinish(r.tB,key,{rank,label,placement:99,year});
  });
  const third=results.find(r=>r.scRound==='F3');
  if(third){
    const loser=third.winner===third.tA?third.tB:third.tA;
    ltSetBestFinish(third.winner,key,{rank:8,label:'Third Place',placement:3,year});
    ltSetBestFinish(loser,key,{rank:7,label:'Fourth Place',placement:4,year});
  }
  if(meta&&meta.runnerUp)ltSetBestFinish(meta.runnerUp,key,{rank:9,label:'Runner-up',placement:2,year});
  if(meta&&meta.champion)ltSetBestFinish(meta.champion,key,{rank:10,label:'Champion',placement:1,year});
}
function ltRecordBestFinishes(meta){
  const key=ltFinishKey(meta);
  if(key==='sc256')ltRecordSuperCupBestFinishes(meta);
  else if(key==='wc32'||key==='wc48'||key==='wc64')ltRecordWCBestFinishes(meta);
}
function lifetimeBestFinishesHTML(code){
  const t=ltTeam(code),bf=t.bestFinishes||{};
  const rows=['sc256','wc64','wc48','wc32'].map(key=>{
    const info=LT_FINISH_FORMATS[key],f=bf[key];
    return `<div class="team-history-stat"><b style="color:${f?'#d4a843':'#b8ad98'}">${f?f.label:'No run yet'}</b><span>Best ${info.short}${f&&f.year?' - '+f.year:''}</span></div>`;
  }).join('');
  return `<div class="team-history-title">BEST FINISH BY TOURNAMENT</div><div class="team-history-grid">${rows}</div>`;
}
function lifetimeBestFinishText(code,key){
  if(!code||!key||typeof ltTeam!=='function')return 'No saved finish';
  const f=((ltTeam(code)||{}).bestFinishes||{})[key];
  return f?`${f.label}${f.year?' - '+f.year:''}`:'No saved finish';
}

// Record a completed tournament (called once for a finished WC and once per finished qualification)
function recordTournamentLifetime(results,meta){
  const l=loadLifetime();
  (results||[]).forEach(r=>{if(r&&r.tA&&r.tB)recordMatchLifetime(r)});
  l.tournaments++;
  if(meta){
    (meta.participants||[]).forEach(c=>ltTeam(c).apps++);
    (meta.semifinalists||[]).forEach(c=>ltTeam(c).semis++);
    if(meta.champion){ltTeam(meta.champion).titles++;ltTeam(meta.champion).finals++;l.champions[meta.champion]=(l.champions[meta.champion]||0)+1}
    if(meta.runnerUp)ltTeam(meta.runnerUp).finals++;
    ltRecordBestFinishes(meta);
  }
  saveLifetime();
}
function resetLifetime(){lifetime={teams:{},h2h:{},scorers:{},players:{},tournaments:0,champions:{},bestFinishes:{}};saveBestFinishStore({});saveLifetime();render();}

function teamPlayerStatsHTML(code){
  const l=loadLifetime(),players=Object.values(l.players||{}).filter(p=>p.team===code);
  if(!players.length)return '';
  const card=(title,arr,fmt)=>`<div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:8px;margin-bottom:8px"><div style="font-family:'Bebas Neue';font-size:12px;color:#888;letter-spacing:2px;margin-bottom:5px">${title}</div>${arr.map((p,i)=>`<div style="display:flex;align-items:center;gap:7px;padding:3px 0;border-bottom:1px solid #f0eadf"><span style="font-family:'Bebas Neue';color:${i<3?'#d4a843':'#aaa'};width:18px">${i+1}</span><span style="flex:1;font-size:12px">${p.name}</span><b style="font-family:'Bebas Neue';font-size:16px;color:#1a1a3a">${fmt(p)}</b></div>`).join('')}</div>`;
  const attackers=players.slice().sort((a,b)=>(b.goals||0)-(a.goals||0)||(b.assists||0)-(a.assists||0)||(b.apps||0)-(a.apps||0)).slice(0,8);
  const apps=players.slice().sort((a,b)=>(b.apps||0)-(a.apps||0)||(b.starts||0)-(a.starts||0)).slice(0,8);
  const keepers=players.filter(p=>(p.saves||p.cleanSheets)).sort((a,b)=>(b.cleanSheets||0)-(a.cleanSheets||0)||(b.saves||0)-(a.saves||0)).slice(0,5);
  let html=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:18px 0 8px">PLAYER CAREER STATS</div>`;
  html+=card('GOALS + ASSISTS',attackers,p=>`${p.goals||0}G ${p.assists||0}A`);
  html+=card('APPEARANCES',apps,p=>`${p.apps||0} APP`);
  if(keepers.length)html+=card('KEEPERS',keepers,p=>`${p.cleanSheets||0} CS ${p.saves||0} SV`);
  return html;
}

// ─── UI: lifetime panel shown inside the team modal ───
function lifetimePanelHTML(code){
  const l=loadLifetime();const t=l.teams[code];
  let html=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:18px 0 8px">🏛️ ALL-TIME RECORD <span style="font-size:10px;color:#bbb">(saved across sessions)</span></div>`;
  if(!t||!t.gp){return html+`<div style="color:#999;font-size:12px">No matches recorded yet — finish a qualifying campaign or World Cup to build history.</div>`}
  const winPct=Math.round(t.w/t.gp*100);
  const stat=(lbl,val,col)=>`<div style="flex:1;text-align:center"><div style="font-family:'Bebas Neue';font-size:22px;color:${col||'#1a1a3a'}">${val}</div><div style="font-size:9px;color:#888;letter-spacing:1px">${lbl}</div></div>`;
  html+=`<div style="display:flex;background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:10px 6px;margin-bottom:8px">
    ${stat('PLAYED',t.gp)}${stat('WON',t.w,'#2d8543')}${stat('DRAWN',t.d,'#888')}${stat('LOST',t.l,'#cc3333')}${stat('WIN %',winPct+'%','#d4a843')}</div>`;
  html+=`<div style="display:flex;background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:10px 6px;margin-bottom:8px">
    ${stat('GOALS F',t.gf)}${stat('GOALS A',t.ga)}${stat('🏆 TITLES',t.titles||0,'#d4a843')}${stat('FINALS',t.finals||0)}${stat('APPS',t.apps||0)}</div>`;
  // All-time top scorers for this team
  const scorers=Object.values(l.scorers).filter(s=>s.team===code).sort((a,b)=>b.goals-a.goals).slice(0,5);
  if(scorers.length){
    html+=`<div style="font-family:'Bebas Neue';font-size:12px;color:#888;letter-spacing:2px;margin:12px 0 4px">⚽ ALL-TIME TOP SCORERS</div>`;
    scorers.forEach((s,i)=>{html+=`<div style="display:flex;align-items:center;gap:8px;padding:3px 6px;font-size:12px;border-bottom:1px solid #ece4d4"><span style="font-family:'Bebas Neue';color:${i===0?'#d4a843':'#888'};min-width:18px">${i+1}</span><span style="flex:1">${s.name}</span><span style="font-family:'Bebas Neue';color:#1a1a3a">${s.goals}</span></div>`});
  }
  return html;
}

function teamPlayerStatsHTML(code){
  const l=loadLifetime(),players=Object.values(l.players||{}).filter(p=>p.team===code);
  if(!players.length)return '<div class="team-info-empty">No player career stats yet. Finish a tournament or qualifying campaign to build this page.</div>';
  const natFlag=p=>{const n=(typeof playerNationalityInfo==='function')?playerNationalityInfo(code,p.name):{n:(T[code]||{}).n||code,f:(T[code]||{}).f||'xx'};return`<img class="player-nat-flag" title="${n.n}" src="${flagUrl(n.f)}" onerror="this.style.display='none'">`;};
  const row=(p,i,metric,sub)=>`<div class="team-player-stat-row" onclick="showPlayer('${code}',${JSON.stringify(p.name)})">
    <span class="team-player-rank">${i+1}</span>
    <div class="team-player-face">${(typeof playerImg==='function')?playerImg(p.name,code,34):''}${natFlag(p)}</div>
    <div class="team-player-main"><b>${p.name}</b><small>${sub(p)}</small></div>
    <div class="team-player-metric">${metric(p)}</div>
  </div>`;
  const card=(title,arr,metric,sub)=>`<div class="team-player-card"><div class="team-section-head"><span>${title}</span><small>${arr.length} listed</small></div>${arr.map((p,i)=>row(p,i,metric,sub)).join('')}</div>`;
  const attackers=players.slice().sort((a,b)=>(b.goals||0)-(a.goals||0)||(b.assists||0)-(a.assists||0)||(b.apps||0)-(a.apps||0)).slice(0,10);
  const apps=players.slice().sort((a,b)=>(b.apps||0)-(a.apps||0)||(b.starts||0)-(a.starts||0)||(b.mins||0)-(a.mins||0)).slice(0,10);
  const creators=players.slice().filter(p=>p.assists||p.goals).sort((a,b)=>(b.assists||0)-(a.assists||0)||(b.goals||0)-(a.goals||0)).slice(0,8);
  const keepers=players.filter(p=>(p.saves||p.cleanSheets)).sort((a,b)=>(b.cleanSheets||0)-(a.cleanSheets||0)||(b.saves||0)-(a.saves||0)).slice(0,6);
  let html='<div class="team-player-grid">';
  html+=card('Goals + Assists',attackers,p=>`${p.goals||0}G ${p.assists||0}A`,p=>`${p.apps||0} apps - ${p.starts||0} starts`);
  html+=card('Appearances',apps,p=>`${p.apps||0}`,p=>`${p.starts||0} starts - ${p.mins||0} min`);
  html+=card('Creators',creators,p=>`${p.assists||0}A`,p=>`${p.goals||0} goals - ${p.apps||0} apps`);
  if(keepers.length)html+=card('Goalkeepers',keepers,p=>`${p.cleanSheets||0} CS`,p=>`${p.saves||0} saves - ${p.apps||0} apps`);
  return html+'</div>';
}

function lifetimePanelHTML(code){
  const l=loadLifetime();const t=l.teams[code];
  let html='<div class="team-history-title">ALL-TIME RECORD <span>saved across sessions</span></div>';
  if(!t||!t.gp)return html+'<div class="team-info-empty">No matches recorded yet. Finish a qualifying campaign or World Cup to build history.</div>';
  const winPct=Math.round(t.w/t.gp*100),gd=(t.gf||0)-(t.ga||0),ppg=((t.w*3+t.d)/Math.max(1,t.gp)).toFixed(2);
  const gfpg=((t.gf||0)/Math.max(1,t.gp)).toFixed(2),gapg=((t.ga||0)/Math.max(1,t.gp)).toFixed(2);
  const playerRows=Object.values(l.players||{}).filter(p=>p.team===code);
  const yell=playerRows.reduce((s,p)=>s+(p.yellow||0),0),reds=playerRows.reduce((s,p)=>s+(p.red||0),0),cs=playerRows.reduce((s,p)=>s+(p.cleanSheets||0),0);
  const stat=(lbl,val,col)=>`<div class="team-history-stat"><b style="color:${col||'#1a1a3a'}">${val}</b><span>${lbl}</span></div>`;
  html+=`<div class="team-history-hero">${stat('Played',t.gp)}${stat('Wins',t.w,'#2d8543')}${stat('Draws',t.d,'#8a8270')}${stat('Losses',t.l,'#cc3333')}${stat('Win rate',winPct+'%','#d4a843')}</div>`;
  html+=`<div class="team-history-grid">
    ${stat('Goals for',t.gf)}${stat('Goals against',t.ga)}${stat('Goal diff',(gd>0?'+':'')+gd,gd>=0?'#2d8543':'#cc3333')}${stat('Points/game',ppg,'#d4a843')}
    ${stat('GF/game',gfpg)}${stat('GA/game',gapg)}${stat('Clean sheets',cs,'#45b7d1')}${stat('Cards',yell+'Y '+reds+'R',reds?'#cc3333':'#8a8270')}
    ${stat('Titles',t.titles||0,'#d4a843')}${stat('Finals',t.finals||0)}${stat('Semis',t.semis||0)}${stat('World Cup apps',t.apps||0)}
  </div>`;
  html+=lifetimeBestFinishesHTML(code);
  const scorers=Object.values(l.scorers||{}).filter(s=>s.team===code).sort((a,b)=>b.goals-a.goals||(b.assists||0)-(a.assists||0)).slice(0,6);
  if(scorers.length){
    html+='<div class="team-player-card"><div class="team-section-head"><span>All-time Top Scorers</span><small>goals and assists</small></div>';
    scorers.forEach((s,i)=>{const nat=(typeof playerNationalityInfo==='function')?playerNationalityInfo(code,s.name):{n:(T[code]||{}).n||code,f:(T[code]||{}).f||'xx'};html+=`<div class="team-player-stat-row" onclick="showPlayer('${code}',${JSON.stringify(s.name)})">
      <span class="team-player-rank">${i+1}</span><div class="team-player-face">${(typeof playerImg==='function')?playerImg(s.name,code,34):''}<img class="player-nat-flag" title="${nat.n}" src="${flagUrl(nat.f)}" onerror="this.style.display='none'"></div>
      <div class="team-player-main"><b>${s.name}</b><small>${s.assists||0} assists</small></div><div class="team-player-metric">${s.goals}</div></div>`});
    html+='</div>';
  }
  return html;
}
