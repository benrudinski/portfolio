// ═══════════════════════════════════════════════════════════════
// RANKINGS — ELO world ranking, records, hall of fame, player
// profiles, recent form, and the live matchday hub.
// ELO moves with results (win/lose) like the FIFA ranking; it is
// SEPARATE from OVR (OVR only changes with years/progression).
// ═══════════════════════════════════════════════════════════════
const ELO_KEY='wcsim_elo_v1';
const ELO_K_BASE=30;
let eloStore=null;
function eloOVR(code){const t=T[code]||GUEST_TEAMS[code];if(t)return(t.a+t.m+t.d)/3;const a=ALL_NATIONS[code];return a?a[3]:40}
function seedEloStore(){
  const elo={};
  Object.keys(ALL_NATIONS).forEach(c=>{elo[c]=Math.round(1000+eloOVR(c)*10)}); // seed from current strength
  const hist={};const order=Object.keys(elo).sort((a,b)=>elo[b]-elo[a]||a.localeCompare(b));order.forEach((c,i)=>hist[c]=[i+1]);
  return{elo,form:{},hist,seedElo:Object.assign({},elo),marks:{},games:{},rec:{},seeded:true};
}
function loadElo(){
  if(eloStore)return eloStore;
  try{eloStore=JSON.parse(localStorage.getItem(typeof careerKey==='function'?careerKey(ELO_KEY):ELO_KEY))}catch(e){eloStore=null}
  if(!eloStore||!eloStore.elo)eloStore=seedEloStore();
  if(!eloStore.hist){const h={};const o=Object.keys(eloStore.elo).sort((a,b)=>eloStore.elo[b]-eloStore.elo[a]||a.localeCompare(b));o.forEach((c,i)=>h[c]=[i+1]);eloStore.hist=h}
  if(!eloStore.seedElo)eloStore.seedElo=Object.assign({},eloStore.elo);
  if(!eloStore.marks)eloStore.marks={};
  return eloStore;
}
function saveElo(){try{localStorage.setItem(typeof careerKey==='function'?careerKey(ELO_KEY):ELO_KEY,JSON.stringify(eloStore))}catch(e){}}
function eloSeed(code){return Math.round(1000+eloOVR(code)*10)}
function getElo(code){const s=loadElo();if(s.elo[code]==null)s.elo[code]=eloSeed(code);return s.elo[code]}
function resetElo(){eloStore=seedEloStore();saveElo();render();}
function natName(code){return (T[code]&&T[code].n)||(ALL_NATIONS[code]&&ALL_NATIONS[code][0])||code}
function natFlag(code){return (T[code]&&T[code].f)||(ALL_NATIONS[code]&&ALL_NATIONS[code][1])||'xx'}

// One match's ELO update — scales with the ELO gap (a big team beating a small one barely
// moves; an upset swings a lot) via the standard expected-score formula. Zero-sum.
// w = match importance multiplier (World Cup matches are weighted heavier than qualifiers)
function applyEloOne(elo,r,w){
  w=w||1;
  const ea=elo[r.tA]!=null?elo[r.tA]:eloSeed(r.tA);
  const eb=elo[r.tB]!=null?elo[r.tB]:eloSeed(r.tB);
  const sA=r.gA>r.gB?1:r.gA<r.gB?0:0.5;
  const gd=Math.abs(r.gA-r.gB),Kg=gd>=4?2:gd===3?1.75:gd===2?1.5:1;
  const exp=1/(1+Math.pow(10,(eb-ea)/400));
  const d=Math.round(ELO_K_BASE*Kg*w*(sA-exp));
  elo[r.tA]=ea+d;elo[r.tB]=eb-d;
}
function pushFormMap(form,r){const pf=(c,res)=>{const f=form[c]||(form[c]=[]);f.push(res);if(f.length>6)f.shift()};pf(r.tA,r.gA>r.gB?'W':r.gA<r.gB?'L':'D');pf(r.tB,r.gB>r.gA?'W':r.gB<r.gA?'L':'D')}
function eloRanks(elo){const o={};Object.keys(elo).sort((a,b)=>elo[b]-elo[a]||a.localeCompare(b)).forEach((c,i)=>o[c]=i+1);return o}
// Commit one simulated ACTION (a game, matchday, round, or whole tournament). Records the
// move since just before this action + who played, so MOVE/movers reflect what you simulated.
function eloCommit(results,weight,comp){
  // Conqueror Mode hook: every real recorded result flows through here (single, whole-group, live,
  // sim-all), but NOT probability calcs — so this is the one place a win triggers a squad raid.
  if(state.conqueror&&state.conqueror.on&&typeof applyConquest==='function')(results||[]).forEach(r=>{if(r)applyConquest(r)});
  const s=loadElo();const before=eloRanks(s.elo);const played=new Set();let n=0;s.games=s.games||{};s.rec=s.rec||{};
  const rec=c=>s.rec[c]||(s.rec[c]={gp:0,w:0,d:0,l:0,gf:0,ga:0});
  (results||[]).forEach(r=>{if(r&&r.tA&&r.tB){
    s.gameMark={ranks:eloRanks(s.elo),played:[r.tA,r.tB]}; // most recent single game (last wins)
    const a0=s.elo[r.tA]!=null?s.elo[r.tA]:eloSeed(r.tA),b0=s.elo[r.tB]!=null?s.elo[r.tB]:eloSeed(r.tB);
    applyEloOne(s.elo,r,weight);pushFormMap(s.form,r);played.add(r.tA);played.add(r.tB);n++;
    const ra=rec(r.tA),rb=rec(r.tB);ra.gp++;rb.gp++;ra.gf+=r.gA;ra.ga+=r.gB;rb.gf+=r.gB;rb.ga+=r.gA;
    if(r.gA>r.gB){ra.w++;rb.l++}else if(r.gB>r.gA){rb.w++;ra.l++}else{ra.d++;rb.d++}
    const cmp=comp||r.comp||'';
    const log=(c,vs,gf,ga,d)=>{const g=s.games[c]||(s.games[c]=[]);g.push({vs,gf,ga,d,comp:cmp});if(g.length>12)g.shift()};
    log(r.tA,r.tB,r.gA,r.gB,s.elo[r.tA]-a0);log(r.tB,r.tA,r.gB,r.gA,s.elo[r.tB]-b0);
  }});
  if(!n)return;
  s.prevRanks=before;s.lastPlayed=[...played];
  Object.keys(s.marks||{}).forEach(k=>{const m=s.marks[k];played.forEach(c=>{if(!m.played.includes(c))m.played.push(c)})});
  const order=Object.keys(s.elo).sort((a,b)=>s.elo[b]-s.elo[a]||a.localeCompare(b));
  order.forEach((c,i)=>{const h=s.hist[c]||(s.hist[c]=[]);h.push(i+1);if(h.length>60)h.shift()});
  saveElo();
}
function teamRankNow(code){return eloRanks(loadElo().elo)[code]||null}
// SVG line graph of a team's world-ranking position over time (shown in the team modal)
function rankingGraphHTML(code){
  const s=loadElo();const hist=(s.hist&&s.hist[code]?s.hist[code]:[]).slice();
  const cur=teamRankNow(code);if(cur!=null)hist.push(cur); // append current live position
  let html=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:18px 0 8px">📈 WORLD RANKING OVER TIME</div>`;
  if(hist.length<2)return html+`<div style="color:#999;font-size:12px">Currently <b>#${cur||'—'}</b>. Finish more tournaments to build a ranking history.</div>`;
  const W=380,H=132,pad=26;
  const minR=Math.max(1,Math.min(...hist)-1),maxR=Math.max(...hist)+1,span=Math.max(1,maxR-minR);
  const x=i=>pad+(i/(hist.length-1))*(W-pad*2);
  const y=r=>pad+((r-minR)/span)*(H-pad*2); // best rank at top
  const pts=hist.map((r,i)=>`${x(i).toFixed(1)},${y(r).toFixed(1)}`).join(' ');
  const dots=hist.map((r,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(r).toFixed(1)}" r="${i===hist.length-1?4.5:2.5}" fill="${i===hist.length-1?'#d4a843':'#1a1a3a'}"/>`).join('');
  html+=`<div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:8px">
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">
      <line x1="${pad}" y1="${y(minR).toFixed(1)}" x2="${W-pad}" y2="${y(minR).toFixed(1)}" stroke="#f0ece4"/>
      <line x1="${pad}" y1="${y(maxR).toFixed(1)}" x2="${W-pad}" y2="${y(maxR).toFixed(1)}" stroke="#f0ece4"/>
      <text x="4" y="${(y(minR)+3).toFixed(1)}" font-size="9" fill="#bbb">#${minR}</text>
      <text x="4" y="${(y(maxR)+3).toFixed(1)}" font-size="9" fill="#bbb">#${maxR}</text>
      <polyline points="${pts}" fill="none" stroke="#d4a843" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" class="rank-line"/>
      ${dots}
    </svg>
    <div style="text-align:center;font-size:11px;color:#888;margin-top:2px">Now <b style="color:#1a1a3a">#${cur}</b> · peak #${Math.min(...hist)} · ${hist.length} snapshots</div>
  </div>`;
  return html;
}
function teamForm(code){return (loadElo().form[code]||[])}
// Last 5/10/15 games + ELO change, for the team modal
function recentGamesHTML(code){
  const limit=state.teamRecentLimit===15?15:state.teamRecentLimit===10?10:5;
  const g=((loadElo().games||{})[code]||[]).slice(-limit).reverse();
  let h=`<div class="team-info-panel team-recent-panel"><div class="team-section-head"><span>LAST ${limit} GAMES</span><select onchange="state.teamRecentLimit=parseInt(this.value);showTeam('${code}')"><option value="5"${limit===5?' selected':''}>Last 5</option><option value="10"${limit===10?' selected':''}>Last 10</option><option value="15"${limit===15?' selected':''}>Last 15</option></select></div>`;
  if(!g.length)return h+`<div class="team-info-empty">No games played yet.</div></div>`;
  g.forEach(x=>{const ot=T[x.vs]||{n:x.vs,f:'xx'};const res=x.gf>x.ga?'W':x.gf<x.ga?'L':'D';const rc={W:'#2d8543',D:'#c9a832',L:'#cc3333'}[res];
    const up=x.d>0,gd=x.gf-x.ga;
    h+=`<div class="team-recent-row ${res.toLowerCase()}">
      <span class="team-recent-result" style="--rc:${rc}">${res}</span>
      <img class="flag-img" src="${flagUrl(natFlag(x.vs))}" onerror="this.style.display='none'">
      <div class="team-recent-main"><b>vs ${natName(x.vs)}</b><small>${x.comp||'Friendly'}</small></div>
      <div class="team-recent-score"><b>${x.gf}-${x.ga}</b><small>${gd>0?'+':''}${gd} GD</small></div>
      <div class="team-recent-elo ${up?'up':x.d<0?'down':'flat'}">${up?'+'+x.d:x.d}</div>
    </div>`;});
  return h+`</div>`;
}
// Snapshot the current ranking as a named baseline (tournament / round)
function markScope(name){const s=loadElo();s.marks=s.marks||{};s.marks[name]={ranks:eloRanks(s.elo),played:[]};saveElo();}
// Baseline ranks + the teams that played for a given scope
function scopeBaseline(scope){
  const s=loadElo();
  if(scope==='alltime')return{base:eloRanks(s.seedElo||s.elo),played:Object.keys(s.games||{})};
  if((scope==='round'||scope==='tournament')&&s.marks&&s.marks[scope])return{base:s.marks[scope].ranks,played:s.marks[scope].played};
  if(s.gameMark)return{base:s.gameMark.ranks,played:s.gameMark.played}; // 'last' = most recent single game
  return{base:s.prevRanks||eloRanks(s.elo),played:s.lastPlayed||[]};
}
function moversFor(scope){
  const s=loadElo();const now=eloRanks(s.elo);const{base,played}=scopeBaseline(scope);
  if(!base||!played)return[];
  return played.map(c=>({c,m:(base[c]||now[c])-now[c]})).filter(x=>x.m!==0).sort((a,b)=>Math.abs(b.m)-Math.abs(a.m)).slice(0,12);
}
function moversStripHTML(){
  const sc=state.moverScope||'last';
  const opts=[['last','Last simulated'],['round','This round / stage'],['tournament','This tournament'],['alltime','All-time']].map(([v,l])=>`<option value="${v}"${sc===v?' selected':''}>${l}</option>`).join('');
  const movers=moversFor(sc);
  let h=`<div class="group-card" style="padding:10px 12px;margin-bottom:10px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div style="font-family:'Bebas Neue';font-size:13px;letter-spacing:2px;color:#888">📊 BIGGEST MOVERS</div><select onchange="state.moverScope=this.value;render()" style="font-size:11px;padding:2px 6px;border-radius:6px;border:1px solid #d8d0c0;background:#fff;font-family:inherit">${opts}</select></div>`;
  if(!movers.length)return h+`<div style="font-size:11px;color:#bbb">No movement for this scope yet.</div></div>`;
  h+=`<div style="display:flex;gap:6px;flex-wrap:wrap">`;
  movers.forEach(x=>{const up=x.m>0;h+=`<div onclick="showTeam('${x.c}')" style="cursor:pointer;display:flex;align-items:center;gap:5px;background:#fff;border:1px solid ${up?'#bfe3c8':'#f0c8c8'};border-radius:20px;padding:3px 9px;animation:popIn .3s ease both"><img class="flag-img" src="${flagUrl(natFlag(x.c))}" onerror="this.style.display='none'" style="width:20px;height:14px;margin:0"><span style="font-size:12px;font-weight:600">${natName(x.c)}</span><span style="font-family:'Bebas Neue';color:${up?'#2d8543':'#cc3333'}">${up?'▲'+x.m:'▼'+(-x.m)}</span></div>`});
  return h+`</div></div>`;
}

// ─── Recent form badge / dots ───
function formDotsFrom(f){
  if(!f||!f.length)return'<span style="color:#bbb;font-size:10px">—</span>';
  const col={W:'#2d8543',D:'#c9a832',L:'#cc3333'};
  let h=f.slice(-5).map(r=>`<span title="${r}" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${col[r]};margin:0 1px"></span>`).join('');
  const last3=f.slice(-3);
  if(last3.length===3&&last3.every(x=>x==='W'))h+=' <span title="On fire">🔥</span>';
  else if(last3.length===3&&last3.every(x=>x==='L'))h+=' <span title="In crisis">❄️</span>';
  return h;
}
function formDots(code){return formDotsFrom(teamForm(code))}

// ═══════════════════════════════════════════════════════════════
// RANKINGS TAB (sortable) + RECORDS + LEGENDS sub-views
// ═══════════════════════════════════════════════════════════════
function renderRankings(){
  if(!state.rankView)state.rankView='teams';
  const tab=(k,lbl)=>`<button class="qtab ${state.rankView===k?'active':''}" onclick="state.rankView='${k}';render()">${lbl}</button>`;
  let html=`<div style="text-align:center;margin-bottom:14px"><h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px">📊 RANKINGS & RECORDS</h2></div>
    <div class="qtabs">${tab('teams','🌍 WORLD RANKING')}${tab('records','📜 RECORDS')}${tab('legends','👑 LEGENDS')}${tab('stats','📈 TOURNAMENT')}</div>`;
  if(state.rankView==='records')return html+renderRecords();
  if(state.rankView==='legends')return html+renderLegends();
  if(state.rankView==='stats')return html+renderStats();
  return html+renderWorldRanking();
}

function renderWorldRanking(){
  const lt=loadLifetime();const s=loadElo();
  if(!state.rankConfed)state.rankConfed='ALL';
  if(!state.rankSort)state.rankSort={key:'elo',dir:-1};
  const sk=state.rankSort;
  const allCodes=Object.keys(ALL_NATIONS);
  const confedOf=code=>(T[code]&&T[code].c)||(ALL_NATIONS[code]&&ALL_NATIONS[code][2])||'OTHER';
  const confRanks={};['UEFA','CONMEBOL','CONCACAF','CAF','AFC','OFC'].forEach(cf=>{
    confRanks[cf]={};allCodes.filter(c=>confedOf(c)===cf).sort((a,b)=>(s.elo[b]||eloSeed(b))-(s.elo[a]||eloSeed(a))).forEach((c,i)=>confRanks[cf][c]=i+1);
  });
  const codes=state.rankConfed==='ALL'?allCodes:allCodes.filter(c=>confedOf(c)===state.rankConfed);
  const ranks=eloRanks(s.elo);const prev=scopeBaseline(state.moverScope||'last').base||ranks;
  const rec=s.rec||{};
  const rows=codes.map(code=>{
    const t=rec[code]||{gp:0,w:0,d:0,l:0,gf:0,ga:0};const lf=lt.teams[code]||{};
    const confed=confedOf(code);return{code,name:natName(code),f:natFlag(code),confed,globalRank:ranks[code],confRank:confRanks[confed]&&confRanks[confed][code],elo:s.elo[code]!=null?s.elo[code]:eloSeed(code),move:(prev[code]||ranks[code])-(ranks[code]),form:s.form[code]||[],
      gp:t.gp||0,w:t.w||0,d:t.d||0,l:t.l||0,gf:t.gf||0,ga:t.ga||0,titles:lf.titles||0,
      win:t.gp?t.w/t.gp:0,ovr:Math.round(eloOVR(code))};
  });
  rows.sort((a,b)=>{const v=(b[sk.key]<a[sk.key]?1:b[sk.key]>a[sk.key]?-1:0);return sk.dir<0?-v:v;});
  if(sk.key==='name')rows.reverse();
  const hdr=(key,lbl,al)=>`<th onclick="rankSortBy('${key}')" style="cursor:pointer;text-align:${al||'center'};${sk.key===key?'color:#d4a843':''}">${lbl}${sk.key===key?(sk.dir<0?' ▾':' ▴'):''}</th>`;
  let html=moversStripHTML()+`<div style="color:#888;font-size:11px;text-align:center;margin-bottom:8px">World ranking by ELO — moves with every result (World Cup matches weighted heavier than qualifiers). Separate from OVR.</div>
    <div class="group-card" style="overflow-x:auto"><table class="rank-table"><thead><tr>
      <th>#</th>${hdr('name','TEAM','left')}${hdr('elo','ELO')}<th title="Places moved since the last thing you simulated">MOVE</th>${hdr('ovr','OVR')}${hdr('gp','P')}${hdr('w','W')}${hdr('d','D')}${hdr('l','L')}${hdr('win','WIN%')}${hdr('gf','GF')}${hdr('ga','GA')}${hdr('titles','🏆')}<th>FORM</th>
    </tr></thead><tbody>`;
  html=`<div class="rank-conf-filters">${['ALL','UEFA','CONMEBOL','CONCACAF','CAF','AFC','OFC'].map(cf=>`<button class="rank-conf-btn ${state.rankConfed===cf?'active':''}" onclick="state.rankConfed='${cf}';render()">${cf==='ALL'?'GLOBAL':cf}</button>`).join('')}</div>`+html;
  rows.forEach((r,i)=>{
    const arrow=r.move>0?`<span style="color:#2d8543" title="Up ${r.move} place${r.move>1?'s':''}">▲${r.move}</span>`:r.move<0?`<span style="color:#cc3333" title="Down ${-r.move}">▼${-r.move}</span>`:'<span style="color:#bbb">–</span>';
    html+=`<tr class="rank-row" style="animation-delay:${Math.min(i,30)*0.012}s" onclick="showTeam('${r.code}')">
      <td class="rank-pos">${r.globalRank}</td>
      <td style="text-align:left"><img class="flag-img" src="${flagUrl(r.f)}" onerror="this.style.display='none'">${r.name} ${state.rankConfed==='ALL'?'':`<span class="conf-rank-chip">${r.confed} #${r.confRank}</span>`}</td>
      <td><span class="elo-chip">${r.elo}</span></td><td>${arrow}</td>
      <td style="color:#888">${r.ovr}</td>
      <td>${r.gp}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
      <td style="font-weight:700;color:${r.win>=.6?'#2d8543':r.win>=.4?'#1a1a3a':'#cc3333'}">${r.gp?Math.round(r.win*100)+'%':'—'}</td>
      <td>${r.gf}</td><td>${r.ga}</td><td>${r.titles?'<b>'+r.titles+'</b>':'0'}</td>
      <td style="white-space:nowrap">${formDotsFrom(r.form)}</td></tr>`;
  });
  html+=`</tbody></table></div>`;
  return html;
}
function rankSortBy(key){if(!state.rankSort)state.rankSort={key:'elo',dir:-1};if(state.rankSort.key===key)state.rankSort.dir*=-1;else state.rankSort={key,dir:key==='name'?1:-1};render();}

// ─── RECORDS (all-time, persisted) ───
function renderRecords(){
  const l=loadLifetime();
  const teams=Object.entries(l.teams||{});
  if(!teams.length&&!l.tournaments)return`<div class="group-card" style="padding:30px;text-align:center;color:#888">No history yet — complete a World Cup or qualifying campaign to build records.</div>`;
  const byTitles=teams.filter(([,t])=>t.titles).sort((a,b)=>b[1].titles-a[1].titles).slice(0,8);
  const byApps=teams.slice().sort((a,b)=>(b[1].apps||0)-(a[1].apps||0)).slice(0,8);
  const byWinPct=teams.filter(([,t])=>t.gp>=10).sort((a,b)=>(b[1].w/b[1].gp)-(a[1].w/a[1].gp)).slice(0,8);
  const card=(title,rows)=>{let h=`<div class="group-card" style="padding:14px"><div class="rec-h">${title}</div>`;
    if(!rows.length)h+=`<div style="color:#999;font-size:12px">—</div>`;
    rows.forEach(([code,t],i)=>{h+=`<div class="rec-row"><span class="rec-rank">${i+1}</span><img class="flag-img" src="${flagUrl(natFlag(code))}" onerror="this.style.display='none'"><span style="flex:1">${natName(code)}</span><span class="rec-val">${t._v}</span></div>`});
    return h+`</div>`;};
  const tag=(arr,fn)=>arr.map(([c,t])=>[c,Object.assign({},t,{_v:fn(t)})]);
  let html=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">`;
  html+=`<div class="group-card" style="padding:14px"><div class="rec-h">🌍 OVERVIEW</div>
    <div class="rec-row"><span style="flex:1">Tournaments recorded</span><span class="rec-val">${l.tournaments||0}</span></div>
    <div class="rec-row"><span style="flex:1">Nations with a title</span><span class="rec-val">${Object.keys(l.champions||{}).length}</span></div>
    <div class="rec-row"><span style="flex:1">Different scorers</span><span class="rec-val">${Object.keys(l.scorers||{}).length}</span></div></div>`;
  html+=card('🏆 MOST TITLES',tag(byTitles,t=>t.titles));
  html+=card('🎟️ MOST APPEARANCES',tag(byApps,t=>t.apps||0));
  html+=card('📈 BEST WIN % (10+ games)',tag(byWinPct,t=>Math.round(t.w/t.gp*100)+'%'));
  html+=`</div>`;
  return html;
}

// ─── LEGENDS / Hall of Fame (all-time scorers, clickable) ───
function renderLegends(){
  const l=loadLifetime();
  const arr=Object.entries(l.scorers||{}).map(([k,s])=>({k,...s})).sort((a,b)=>b.goals-a.goals||((b.assists||0)-(a.assists||0))).slice(0,40);
  if(!arr.length)return`<div class="group-card" style="padding:30px;text-align:center;color:#888">No goals recorded yet — finish a tournament to crown some legends.</div>`;
  let html=`<div style="color:#888;font-size:11px;text-align:center;margin-bottom:8px">All-time leading scorers across every saved tournament. Click a player for their profile.</div><div class="group-card" style="padding:8px">`;
  arr.forEach((s,i)=>{
    html+=`<div class="legend-row" style="animation-delay:${Math.min(i,25)*0.02}s" onclick="showPlayer('${s.team}',${JSON.stringify(s.name)})">
      <span class="rec-rank" style="color:${i<3?'#d4a843':'#888'}">${i+1}</span>
      ${(typeof playerImg==='function')?playerImg(s.name,s.team,30):''}
      <img class="flag-img" src="${flagUrl(natFlag(s.team))}" onerror="this.style.display='none'">
      <span style="flex:1;font-weight:${i<3?700:500}">${s.name}</span>
      <span style="font-size:11px;color:#888">${natName(s.team)}</span>
      <span style="font-size:11px;color:#888;min-width:36px;text-align:right">${s.assists||0} A</span>
      <span class="legend-goals">${s.goals}</span></div>`;
  });
  return html+`</div>`;
}

// ─── PLAYER PROFILE ───
function showPlayer(team,name){
  const t=T[team]||GUEST_TEAMS[team]||{n:team,f:'xx'};
  const nat=(typeof playerNationalityInfo==='function')?playerNationalityInfo(team,name):{n:natName(team),f:natFlag(team)};
  const pi=(typeof playerInfo==='function')?playerInfo(team,name):null;
  const l=loadLifetime();const s=(l.players&&l.players[team+'|'+name])||l.scorers[team+'|'+name]||{goals:0,assists:0,apps:0,starts:0,mins:0,yellow:0,red:0,injuries:0,cleanSheets:0,saves:0};
  // position from current squad
  let pos='';if(t.s)Object.entries(t.s).forEach(([p,arr])=>{if(arr.includes(name))pos=p});
  const bar=(lbl,v,col)=>`<div class="rating-bar"><label style="color:${col}">${lbl}</label><div class="rating-track"><div class="rating-fill" style="width:${v}%;background:${col}"></div></div><span class="rating-val">${v}</span></div>`;
  let html=`<div class="modal-overlay" onclick="closeModal()"><div class="modal" onclick="event.stopPropagation()" style="max-width:440px">
    <div class="modal-header" style="padding:22px">
      ${(typeof playerImg==='function')?`<div style="margin-bottom:6px">${playerImg(name,team,72)}</div>`:''}
      <img src="${flagUrl(nat.f)}" onerror="this.style.display='none'" title="${nat.n}" style="width:54px;height:54px;object-fit:cover;border-radius:50%;border:2px solid rgba(255,255,255,.25)">
      <div style="font-family:'Bebas Neue';font-size:26px;color:#fff;letter-spacing:1px;margin-top:6px">${name}</div>
      <div style="color:#8880a0;font-size:12px;letter-spacing:1px">${natName(team)}${pos?' · '+pos:''}</div>
      <div style="color:#d4a843;font-size:10px;letter-spacing:1px;margin-top:3px">Nationality: ${nat.n}</div>
      ${pi?`<div style="display:flex;justify-content:center;gap:18px;margin-top:10px">
        <div><div style="font-family:'Bebas Neue';font-size:30px;color:#d4a843">${pi.ovr}</div><div style="font-size:9px;color:#8880a0;letter-spacing:1px">OVERALL</div></div>
        <div><div style="font-family:'Bebas Neue';font-size:30px;color:#4ecdc4">${pi.pot}</div><div style="font-size:9px;color:#8880a0;letter-spacing:1px">POTENTIAL</div></div>
        <div><div style="font-family:'Bebas Neue';font-size:30px;color:#fff">${pi.age}</div><div style="font-size:9px;color:#8880a0;letter-spacing:1px">AGE</div></div>
      </div>`:''}
    </div>
    <div class="team-body" style="padding:18px">
      <div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin-bottom:8px">🏛️ CAREER (ALL-TIME)</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:8px">
        ${[['APP',s.apps||0],['START',s.starts||0],['G',s.goals||0],['A',s.assists||0],['MIN',s.mins||0],['YC',s.yellow||0],['RC',s.red||0],['INJ',s.injuries||0]].map(x=>`<div style="text-align:center;background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:9px"><div style="font-family:'Bebas Neue';font-size:24px;color:#1a1a3a">${x[1]}</div><div style="font-size:9px;color:#888;letter-spacing:1px">${x[0]}</div></div>`).join('')}
      </div>
      ${(s.cleanSheets||s.saves)?`<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:8px"><div style="text-align:center;background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:9px"><div style="font-family:'Bebas Neue';font-size:24px;color:#2d8543">${s.cleanSheets||0}</div><div style="font-size:9px;color:#888;letter-spacing:1px">CLEAN SHEETS</div></div><div style="text-align:center;background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:9px"><div style="font-family:'Bebas Neue';font-size:24px;color:#45b7d1">${s.saves||0}</div><div style="font-size:9px;color:#888;letter-spacing:1px">SAVES</div></div></div>`:''}
      ${pi?`<div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin:14px 0 6px">PROFILE</div>${pi.pot>pi.ovr?`<div style="font-size:11px;color:#2d8543;margin-bottom:6px">↗ Still developing — ${pi.pot-pi.ovr} pts of potential to reach</div>`:`<div style="font-size:11px;color:#888;margin-bottom:6px">At or near peak</div>`}`:''}
      <div style="text-align:center;margin-top:14px"><button onclick="closeModal()" style="padding:8px 24px;border:1px solid #ddd;border-radius:6px;background:#fff;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px">CLOSE</button></div>
    </div></div></div>`;
  document.getElementById('modalContainer').innerHTML=html;
  if(typeof loadWikiPhotos==='function')loadWikiPhotos();
}
