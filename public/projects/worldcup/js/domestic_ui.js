// ═══════════════════════════════════════════════════════════════════════════
// DOMESTIC PANEL UI — the separate English-football panel.
// Sub-views: Overview · Tables · Fixtures · FA Cup · Carabao · Stats · Clubs.
// Reuses showMatchModal / showAdvancedSim / showTeam from the World Cup app.
// ═══════════════════════════════════════════════════════════════════════════

const DOM_GOLD='#d4a843', DOM_PURP='#2a2050';
function domSub(){ return state.domTab || 'tables'; }
function domSetTab(t){ state.domTab=t; render(); }
function domSetLeague(k){ state.domLeague=k; render(); }
function domFormDots(form){
  return (form||[]).slice(-5).map(x=>{
    const c = x==='W'?'#2ecc71':x==='L'?'#e74c3c':'#f1c40f';
    return `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${c};margin:0 1px"></span>`;
  }).join('');
}
function domCrestImg(id,sz){ sz=sz||20; const f=domCrest(id);
  return f?`<img src="${f}" style="width:${sz}px;height:${sz}px;object-fit:contain;vertical-align:middle" onerror="this.style.visibility='hidden'">`
          :`<span style="display:inline-block;width:${sz}px"></span>`; }

// ── Advance controls ──────────────────────────────────────────────────────────
function domAdvance(){ domesticAdvanceWeek(); render(); }
function domSimEnd(){ if(confirm('Simulate the rest of the season?')){ domesticSimToEnd(); render(); } }
function domReset(){ if(confirm('Reset the whole domestic season?')){ resetSeason(); state.domTab='tables'; render(); } }

function domControls(){
  const s=state.season; const wk=s?s.week:0;
  const done=s&&s.finished;
  return `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
    <div style="font-family:'Bebas Neue';font-size:20px;color:${DOM_GOLD};letter-spacing:1px">SEASON ${s?s.year:'2026/27'}</div>
    <div style="color:#aaa;font-size:13px">Week ${wk}/${DOMESTIC_WEEKS}${done?' · <b style="color:'+DOM_GOLD+'">COMPLETE</b>':''}</div>
    <div style="flex:1"></div>
    ${done?'':`<button onclick="domAdvance()" style="background:linear-gradient(135deg,${DOM_GOLD},#b8922f);color:#1a1030;border:0;border-radius:6px;padding:8px 16px;font-weight:700;cursor:pointer">▶ ADVANCE WEEK</button>`}
    ${done?'':`<button onclick="domSimEnd()" style="background:${DOM_PURP};color:${DOM_GOLD};border:1px solid #443a6a;border-radius:6px;padding:8px 14px;cursor:pointer">⏭ SIM TO END</button>`}
    <button onclick="domReset()" style="background:#333;color:#ccc;border:0;border-radius:6px;padding:8px 12px;cursor:pointer">↻ RESET</button>
  </div>`;
}
function domNav(){
  const tabs=[['overview','OVERVIEW'],['tables','TABLES'],['fixtures','FIXTURES'],['facup','FA CUP'],['carabao','CARABAO'],['stats','STATS'],['clubs','CLUBS']];
  return `<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:16px;border-bottom:2px solid #332a55;padding-bottom:8px">
    ${tabs.map(([k,l])=>`<button onclick="domSetTab('${k}')" style="background:${domSub()===k?DOM_GOLD:'transparent'};color:${domSub()===k?'#1a1030':'#bbb'};border:0;border-radius:5px 5px 0 0;padding:7px 13px;font-weight:600;cursor:pointer;font-size:12px;letter-spacing:.5px">${l}</button>`).join('')}
  </div>`;
}

// ── Tables ────────────────────────────────────────────────────────────────────
function domLeagueChips(){
  const cur=state.domLeague||'PL';
  return `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
    ${DOMESTIC_LEAGUES.map(L=>`<button onclick="domSetLeague('${L.key}')" style="display:flex;align-items:center;gap:6px;background:${cur===L.key?DOM_PURP:'#1c1636'};color:${cur===L.key?DOM_GOLD:'#aaa'};border:1px solid ${cur===L.key?DOM_GOLD:'#332a55'};border-radius:20px;padding:6px 12px;cursor:pointer;font-size:12px">
      <img src="${L.logo}" style="width:16px;height:16px;object-fit:contain" onerror="this.style.display='none'">${L.name}</button>`).join('')}
  </div>`;
}
function domRowBand(L, idx, total){
  const cfg=DOMESTIC_LEAGUE_BY_KEY[L];
  if(L==='PL'){ if(idx<4) return '#2ecc71'; if(idx===4) return '#e67e22'; if(idx>=total-3) return '#e74c3c'; return null; }
  if(idx<cfg.autoUp) return '#2ecc71';
  if(cfg.playoff && idx>=cfg.playoff[0]-1 && idx<=cfg.playoff[1]-1) return '#3498db';
  if(idx>=total-cfg.releg) return '#e74c3c';
  return null;
}
function domTables(){
  const s=state.season, L=state.domLeague||'PL';
  const league=s.leagues[L]; const tbl=sortedTable(league.table); const total=tbl.length;
  const rows=tbl.map((r,i)=>{
    const band=domRowBand(L,i,total);
    return `<tr style="border-bottom:1px solid #241d40;${band?`box-shadow:inset 3px 0 0 ${band}`:''}">
      <td style="padding:6px 8px;color:#888;text-align:center">${i+1}</td>
      <td style="padding:6px 8px;cursor:pointer" onclick="showTeam('${r.id}')">${domCrestImg(r.id,18)} <b>${domName(r.id)}</b></td>
      <td style="text-align:center">${r.p}</td><td style="text-align:center">${r.w}</td><td style="text-align:center">${r.d}</td><td style="text-align:center">${r.l}</td>
      <td style="text-align:center;color:#999">${r.gf}</td><td style="text-align:center;color:#999">${r.ga}</td>
      <td style="text-align:center;color:${r.gf-r.ga>0?'#2ecc71':r.gf-r.ga<0?'#e74c3c':'#aaa'}">${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</td>
      <td style="text-align:center;font-weight:700;color:${DOM_GOLD}">${r.pts}</td>
      <td style="text-align:center;white-space:nowrap">${domFormDots(r.form)}</td>
    </tr>`;
  }).join('');
  return domLeagueChips()+`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:560px">
    <thead><tr style="color:#888;font-size:11px;text-transform:uppercase"><th></th><th style="text-align:left;padding:4px 8px">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th><th>Form</th></tr></thead>
    <tbody>${rows}</tbody></table></div>
    <div style="margin-top:10px;font-size:11px;color:#777;display:flex;gap:16px;flex-wrap:wrap">
      ${L==='PL'?'<span>🟢 Champions League 🟠 Europa 🔴 Relegation</span>':'<span>🟢 Promotion 🔵 Play-offs 🔴 Relegation</span>'}
    </div>`;
}

// ── Fixtures / recent results ─────────────────────────────────────────────────
function domFixtures(){
  const s=state.season, L=s.leagues[state.domLeague||'PL'];
  if(!L.results.length) return domLeagueChips()+`<p style="color:#888">No matches played yet — hit <b>Advance Week</b>.</p>`;
  const lastWeek=Math.max(...L.results.map(r=>r.week));
  const recent=L.results.filter(r=>r.week===lastWeek);
  const list=recent.map((m,i)=>{
    const clickable=!!m.r;
    return `<div ${clickable?`onclick='domOpenResult("${L.key}",${L.results.indexOf(m)})' style="cursor:pointer"`:''} style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:#1a1435;border-radius:6px;margin-bottom:5px">
      <span style="flex:1;text-align:right">${domName(m.h)} ${domCrestImg(m.h,16)}</span>
      <span style="font-weight:700;color:${DOM_GOLD};min-width:44px;text-align:center">${m.gh} – ${m.ga}</span>
      <span style="flex:1">${domCrestImg(m.a,16)} ${domName(m.a)}</span>
    </div>`;
  }).join('');
  return domLeagueChips()+`<div style="font-family:'Bebas Neue';color:${DOM_GOLD};font-size:16px;margin-bottom:8px">MATCHWEEK ${lastWeek} RESULTS</div>${list}`;
}
function domOpenResult(lkey,idx){ const m=state.season.leagues[lkey].results[idx]; if(m&&m.r&&typeof showMatchModal==='function') showMatchModal(m.r); }

// ── Cups ──────────────────────────────────────────────────────────────────────
function domCup(cupKey){
  const cup=cupDef(cupKey); const st=state.season.cups[cupKey];
  if(!st||!st.rounds.length) return `<div style="text-align:center;padding:30px;color:#888"><img src="${cup.logo}" style="width:60px;opacity:.5"><p>The ${cup.name} hasn't kicked off yet.<br>Advance to week ${Object.keys(CUP_SCHEDULE).find(w=>(CUP_SCHEDULE[w]||[]).some(j=>j.cup===cupKey))||'—'} to start it.</p></div>`;
  const champ = st.champion?`<div style="text-align:center;background:linear-gradient(135deg,${DOM_PURP},#3a2d66);border:2px solid ${DOM_GOLD};border-radius:10px;padding:16px;margin-bottom:16px">
    <div style="font-size:11px;color:#aaa;letter-spacing:2px">🏆 ${cup.name} WINNERS</div>
    <div style="font-family:'Bebas Neue';font-size:28px;color:${DOM_GOLD}">${domCrestImg(st.champion,28)} ${domName(st.champion)}</div></div>`:'';
  const rounds = st.rounds.map(rd=>{
    const ties = rd.ties.map(t=>{
      let score;
      if(rd.twoLeg && t.legs) score=`${t.aggH}–${t.aggA} <span style="color:#777;font-size:10px">agg</span>`;
      else score=`${t.gh}–${t.ga}`;
      const winH=t.winner===t.h;
      return `<div ${t.r?`onclick='if(typeof showMatchModal==="function"&&window.__domTieR)showMatchModal(window.__domTieR)'`:''} style="display:flex;align-items:center;gap:6px;padding:5px 8px;font-size:12px;border-bottom:1px solid #241d40">
        <span style="flex:1;text-align:right;${winH?'font-weight:700;color:#fff':'color:#999'}">${domName(t.h)}</span>
        <span style="min-width:60px;text-align:center;color:${DOM_GOLD}">${score}</span>
        <span style="flex:1;${!winH?'font-weight:700;color:#fff':'color:#999'}">${domName(t.a)}</span>
      </div>`;
    }).join('');
    const byes = rd.byes&&rd.byes.length?`<div style="font-size:10px;color:#666;padding:4px 8px">Byes: ${rd.byes.map(domName).join(', ')}</div>`:'';
    return `<div style="background:#181231;border-radius:8px;padding:6px;margin-bottom:10px">
      <div style="font-family:'Bebas Neue';color:${DOM_GOLD};font-size:14px;padding:2px 8px;letter-spacing:1px">${rd.label}${rd.neutral?' · Wembley':''}</div>
      ${ties}${byes}</div>`;
  }).join('');
  return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><img src="${cup.logo}" style="width:34px"><span style="font-family:'Bebas Neue';font-size:22px;color:#fff">${cup.name}</span></div>${champ}${rounds}`;
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function domStats(){
  const sc=topScorers(state.season.scorers,25);
  if(!sc.length) return `<p style="color:#888">No goals yet.</p>`;
  const rows=sc.map((p,i)=>`<tr style="border-bottom:1px solid #241d40">
    <td style="padding:6px 8px;color:#888;text-align:center">${i+1}</td>
    <td style="padding:6px 8px">${domCrestImg(p.club,16)} <b>${p.name}</b> <span style="color:#777;font-size:11px">${domName(p.club)}</span></td>
    <td style="text-align:center;font-weight:700;color:${DOM_GOLD}">${p.goals}</td>
    <td style="text-align:center;color:#999">${p.assists}</td></tr>`).join('');
  return `<div style="font-family:'Bebas Neue';color:${DOM_GOLD};font-size:18px;margin-bottom:8px">⚽ GOLDEN BOOT — ALL COMPETITIONS</div>
    <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:360px">
    <thead><tr style="color:#888;font-size:11px"><th></th><th style="text-align:left;padding:4px 8px">Player</th><th>Goals</th><th>Assists</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

// ── Clubs ─────────────────────────────────────────────────────────────────────
function domClubs(){
  const src=domesticClubSource();
  return DOMESTIC_LEAGUES.map(L=>{
    const ids=domesticLeagueClubIds(L.key,src);
    const cards=ids.map(id=>`<div onclick="showTeam('${id}')" style="display:flex;align-items:center;gap:8px;background:#181231;border:1px solid #2a2248;border-radius:8px;padding:8px 10px;cursor:pointer;min-width:150px">
      ${domCrestImg(id,26)}<div style="line-height:1.15"><div style="font-size:12px;color:#fff">${domName(id)}</div><div style="font-size:10px;color:${DOM_GOLD}">OVR ${domOvr(id)}</div></div></div>`).join('');
    return `<div style="margin-bottom:18px"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><img src="${L.logo}" style="width:18px;height:18px;object-fit:contain"><span style="font-family:'Bebas Neue';color:${DOM_GOLD};font-size:16px">${L.name}</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${cards}</div></div>`;
  }).join('');
}

// ── Overview ──────────────────────────────────────────────────────────────────
function domOverview(){
  const s=state.season;
  const leaders=DOMESTIC_LEAGUES.map(L=>{ const t=sortedTable(s.leagues[L.key].table)[0];
    return `<div style="flex:1;min-width:130px;background:#181231;border-radius:8px;padding:10px"><div style="font-size:10px;color:#888">${L.name}</div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:4px">${t?domCrestImg(t.id,22):''}<b style="color:#fff">${t?domName(t.id):'—'}</b></div>
      <div style="font-size:11px;color:${DOM_GOLD}">${t?t.pts+' pts':''}</div></div>`;}).join('');
  const ticker=(s.log||[]).slice(0,8).map(e=>`<div style="padding:6px 10px;background:${e.type==='trophy'?DOM_PURP:'#1a1435'};border-left:3px solid ${e.type==='trophy'?DOM_GOLD:'#e91e63'};border-radius:4px;margin-bottom:5px;font-size:12px">${e.type==='trophy'?'🏆':'✨'} ${e.text} <span style="color:#666">· wk ${e.week}</span></div>`).join('')||'<p style="color:#777">No headlines yet.</p>';
  const cupStatus=DOMESTIC_CUPS.map(c=>{const st=s.cups[c.key];const status=st?(st.champion?'🏆 '+domName(st.champion):(st.rounds.length?st.rounds[st.rounds.length-1].label:'Not started')):'Not started';
    return `<div style="flex:1;min-width:130px;background:#181231;border-radius:8px;padding:10px"><div style="font-size:10px;color:#888">${c.name}</div><div style="color:#fff;font-size:13px;margin-top:4px">${status}</div></div>`;}).join('');
  return `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">${leaders}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">${cupStatus}</div>
    <div style="font-family:'Bebas Neue';color:${DOM_GOLD};font-size:16px;margin-bottom:8px">📰 HEADLINES</div>${ticker}`;
}

// ── Root ──────────────────────────────────────────────────────────────────────
function renderDomestic(){
  if(typeof state.season==='undefined' || !state.season){ if(!loadSeason()) domesticInit(); }
  const src=domesticClubSource();
  if(!Object.keys(src).length){
    return `<div style="padding:30px;text-align:center;color:#888">No English club data loaded.<br>Check that <code>js/plteams.js</code> / <code>js/domestic_squads.js</code> loaded.</div>`;
  }
  let body='';
  switch(domSub()){
    case 'overview': body=domOverview(); break;
    case 'tables':   body=domTables(); break;
    case 'fixtures': body=domFixtures(); break;
    case 'facup':    body=domCup('facup'); break;
    case 'carabao':  body=domCup('carabao'); break;
    case 'stats':    body=domStats(); break;
    case 'clubs':    body=domClubs(); break;
    default: body=domTables();
  }
  const dataNote = domesticUsingCleanData()?'':`<div style="background:#3a2d1a;border:1px solid #7a5f2a;border-radius:6px;padding:8px 12px;margin-bottom:12px;font-size:12px;color:#e8c987">⚠ Running on legacy squad data — the clean 2026/27 re-scrape (<code>js/domestic_squads.js</code>) is not loaded yet.</div>`;
  return `<div style="max-width:1000px;margin:0 auto">${domControls()}${dataNote}${domNav()}${body}</div>`;
}

if(typeof window!=='undefined') Object.assign(window,{ renderDomestic, domSetTab, domSetLeague, domAdvance, domSimEnd, domReset, domOpenResult });
