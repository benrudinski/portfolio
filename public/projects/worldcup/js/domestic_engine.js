// ═══════════════════════════════════════════════════════════════════════════
// DOMESTIC ENGINE — fixtures, league tables, cup draws, unified calendar.
// Reuses simMatch() for every result; never touches match physics.
// State lives in state.season and persists like state.qual.
// ═══════════════════════════════════════════════════════════════════════════

// ── Team registration: simMatch reads ratings from T[id], so ensure clubs are
//    present there (mirrors english_fa_cup.js / ui.js lazy-copy pattern). ──────
// Strip residual Wikipedia markup from a player name: [[Link|Display]] -> Display,
// and drop disambiguators like " (footballer)" / " (footballer, born 1999)".
function cleanPlayerName(n){
  if(!n) return n;
  let s = String(n).replace(/\[\[|\]\]/g,'');
  if(s.includes('|')) s = s.split('|').pop();
  s = s.replace(/\s*\((?:footballer|soccer|association football)[^)]*\)/ig,'');
  s = s.replace(/\s*\(born[^)]*\)/ig,'');
  return s.trim();
}
function cleanSquad(sq){
  if(!sq) return sq;
  const out={GK:[],DEF:[],MID:[],FWD:[]};
  ['GK','DEF','MID','FWD'].forEach(k=>{ (sq[k]||[]).forEach(nm=>{ const c=cleanPlayerName(nm); if(c&&!out[k].includes(c)) out[k].push(c); }); });
  return out;
}
function ensureDomesticTeam(id, src){
  if (typeof T === 'undefined') return;
  const c = (src && src[id]) || (typeof CLUB_TEAMS!=='undefined' && CLUB_TEAMS[id]);
  if (!c) return;
  if (!T[id] || !T[id]._domReg){
    T[id] = Object.assign({}, T[id], {
      n:c.n, f:c.f||'', a:c.a, m:c.m, d:c.d, s:cleanSquad(c.s),
      _club:true, _domReg:true,
    });
  }
}
function domesticRegisterAll(){
  const src = domesticClubSource();
  for (const id in src) ensureDomesticTeam(id, src);
  return src;
}
function domName(id){ const s=domesticClubSource()[id]; return (s&&s.n) || (typeof T!=='undefined'&&T[id]&&T[id].n) || id; }
function domCrest(id){ const s=domesticClubSource()[id]; return (s&&s.f) || (typeof T!=='undefined'&&T[id]&&T[id].f) || ''; }
function domOvr(id){ const s=domesticClubSource()[id]; if(!s)return 40; return Math.round((s.a+s.m+s.d)/3); }

// ── Round-robin fixtures (circle method), doubled home/away ───────────────────
function roundRobin(ids){
  const teams = ids.slice();
  if (teams.length % 2) teams.push('__BYE__');
  const n = teams.length, half = n/2, rounds = [];
  let arr = teams.slice();
  for (let r=0; r<n-1; r++){
    const md = [];
    for (let i=0;i<half;i++){
      const h = arr[i], a = arr[n-1-i];
      if (h!=='__BYE__' && a!=='__BYE__'){
        // alternate home/away by round for fairness
        md.push(r%2 ? {h:a, a:h} : {h, a});
      }
    }
    rounds.push(md);
    // rotate all but the first
    arr = [arr[0], arr[n-1], ...arr.slice(1,n-1)];
  }
  // second half = reverse fixtures
  const second = rounds.map(md=>md.map(m=>({h:m.a, a:m.h})));
  return rounds.concat(second);
}

// ── Empty table row ───────────────────────────────────────────────────────────
function blankRow(id){ return {id, p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0, form:[]}; }
function applyResult(table, h, a, gh, ga){
  const rh=table[h], ra=table[a];
  rh.p++; ra.p++; rh.gf+=gh; rh.ga+=ga; ra.gf+=ga; ra.ga+=gh;
  if(gh>ga){ rh.w++; ra.l++; rh.pts+=3; rh.form.push('W'); ra.form.push('L'); }
  else if(gh<ga){ ra.w++; rh.l++; ra.pts+=3; ra.form.push('W'); rh.form.push('L'); }
  else { rh.d++; ra.d++; rh.pts++; ra.pts++; rh.form.push('D'); ra.form.push('D'); }
  if(rh.form.length>6) rh.form=rh.form.slice(-6);
  if(ra.form.length>6) ra.form=ra.form.slice(-6);
}
function sortedTable(table){
  return Object.values(table).sort((x,y)=>
    y.pts-x.pts || (y.gf-y.ga)-(x.gf-x.ga) || y.gf-x.gf || domName(x.id).localeCompare(domName(y.id))
  );
}

// ── Scorers ───────────────────────────────────────────────────────────────────
function recordScorers(store, r){
  (r.events||[]).forEach(e=>{
    if(e.type!=='goal') return;
    if(e.og) return;                       // own goals don't credit a scorer
    const key = e.player+'|'+e.team;
    (store.g[key] = store.g[key] || {name:e.player, club:e.team, goals:0, assists:0}).goals++;
    if(e.assist){
      const ak = e.assist+'|'+e.team;
      (store.g[ak] = store.g[ak] || {name:e.assist, club:e.team, goals:0, assists:0}).assists++;
    }
  });
}
function topScorers(store, n){
  return Object.values(store.g).sort((a,b)=> b.goals-a.goals || b.assists-a.assists).slice(0, n||20);
}

// ── Season init ───────────────────────────────────────────────────────────────
function domesticInit(force){
  if (state.season && !force) return state.season;
  const src = domesticRegisterAll();
  const leagues = {};
  DOMESTIC_LEAGUES.forEach(L=>{
    const ids = domesticLeagueClubIds(L.key, src);
    const fixtures = roundRobin(ids);
    const table = {}; ids.forEach(id=>table[id]=blankRow(id));
    leagues[L.key] = { key:L.key, ids, fixtures, table, ptr:0, results:[] };
  });
  const season = {
    year: '2026/27',
    week: 0,
    leagues,
    cups: {},                    // built lazily when a cup's first round is drawn
    scorers: { g:{} },           // combined; per-comp filtered by club league on read
    log: [],                     // narrative ticker entries
    finished: false,
  };
  state.season = season;
  persistSeason();
  return season;
}

// ── Simulate one fixture through the shared engine ────────────────────────────
function domesticSimMatch(h, a, ko){
  domesticRegisterAll();
  const r = simMatch(h, a, !!ko, true /* home advantage to h */);
  return r;
}
function playLeagueFixture(L, fx){
  const r = domesticSimMatch(fx.h, fx.a, false);
  applyResult(L.table, fx.h, fx.a, r.gA, r.gB);
  recordScorers(state.season.scorers, r);
  L.results.push({ h:fx.h, a:fx.a, gh:r.gA, ga:r.gB, week:state.season.week, r });
  return r;
}

// ── Cups ──────────────────────────────────────────────────────────────────────
function cupDef(key){ return DOMESTIC_CUPS.find(c=>c.key===key); }
function clubTier(id){ const s=domesticClubSource()[id]; const L=s&&DOMESTIC_LEAGUE_BY_KEY[s.leagueKey]; return L?L.tier:9; }
function shuffle(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }

// Draw a round: pull in newly-entering tiers, add previous winners, pair up.
// If the field is odd or not a power-friendly size, hand byes to the highest-OVR
// clubs so the next round is clean.
function drawCupRound(cup, roundIdx, carryWinners){
  const rd = cup.rounds[roundIdx];
  const src = domesticClubSource();
  let field = (carryWinners||[]).slice();
  if (rd.enterTiers && rd.enterTiers.length){
    Object.values(src).forEach(c=>{ if(rd.enterTiers.includes(DOMESTIC_LEAGUE_BY_KEY[c.leagueKey].tier)) field.push(c.id); });
  }
  field = [...new Set(field)];
  // Simple knockout pairing: everyone is drawn into ties; if the field is odd,
  // the single highest-OVR club gets a bye (seed protection). This always halves
  // the field and converges cleanly to a single winner, matching the round labels.
  let byes = [];
  if (field.length % 2 === 1){
    const top = field.slice().sort((a,b)=>domOvr(b)-domOvr(a))[0];
    byes = [top];
    field = field.filter(id=>id!==top);
  }
  const drawOrder = shuffle(field);
  const ties = [];
  for (let i=0;i<drawOrder.length;i+=2){
    ties.push({ h:drawOrder[i], a:drawOrder[i+1], gh:null, ga:null, played:false,
                legs: rd.twoLeg ? [] : null });
  }
  return { id:rd.id, label:rd.label, ties, byes, neutral:!!rd.neutral, twoLeg:!!rd.twoLeg,
           winners:null, done:false };
}
function ensureCup(cupKey){
  const cup = cupDef(cupKey);
  if (!state.season.cups[cupKey]) state.season.cups[cupKey] = { key:cupKey, roundIdx:-1, rounds:[], champion:null };
  return state.season.cups[cupKey];
}
function simCupRound(cupKey){
  const cup = cupDef(cupKey);
  const st = ensureCup(cupKey);
  if (st.champion) return;
  const nextIdx = st.roundIdx + 1;
  if (nextIdx >= cup.rounds.length) return;
  const prevWinners = st.rounds.length ? st.rounds[st.rounds.length-1].winners : [];
  const round = drawCupRound(cup, nextIdx, prevWinners);
  // play ties
  const winners = round.byes.slice();
  round.ties.forEach(t=>{
    if (round.twoLeg){
      const r1 = domesticSimMatch(t.h, t.a, false);
      const r2 = domesticSimMatch(t.a, t.h, false);
      let agH = r1.gA + r2.gB, agA = r1.gB + r2.gA;
      t.legs = [{gh:r1.gA,ga:r1.gB,r:r1},{gh:r2.gA,ga:r2.gB,r:r2}];
      t.aggH = agH; t.aggA = agA;
      let win;
      if (agH!==agA) win = agH>agA ? t.h : t.a;
      else { // second-leg penalties
        const pr = domesticSimMatch(t.a, t.h, true); win = pr.winner; t.pens={r:pr};
      }
      t.winner = win; t.played = true;
      winners.push(win);
    } else {
      const r = domesticSimMatch(t.h, t.a, true /* KO: ET + pens if level */);
      t.gh = r.gA; t.ga = r.gB; t.r = r; t.played = true;
      t.winner = r.winner || (r.gA>=r.gB ? t.h : t.a);
      recordScorers(state.season.scorers, r);
      winners.push(t.winner);
    }
    logGiantKilling(cupKey, t);
  });
  round.winners = winners; round.done = true;
  st.rounds.push(round); st.roundIdx = nextIdx;
  if (round.id === 'final' && winners.length){ st.champion = winners[0]; logCupWin(cupKey, winners[0]); }
  persistSeason();
  return round;
}
function logGiantKilling(cupKey, tie){
  if (!tie.winner) return;
  const loser = tie.winner===tie.h ? tie.a : tie.h;
  const gap = domOvr(loser) - domOvr(tie.winner);
  if (gap >= 10){
    state.season.log.unshift({ type:'upset', cup:cupKey, week:state.season.week,
      text:`${domName(tie.winner)} stun ${domName(loser)} in the ${cupDef(cupKey).name}` });
    if (state.season.log.length>40) state.season.log.pop();
  }
}
function logCupWin(cupKey, id){
  state.season.log.unshift({ type:'trophy', cup:cupKey, week:state.season.week,
    text:`${domName(id)} win the ${cupDef(cupKey).name}` });
}

// ── Calendar advance ──────────────────────────────────────────────────────────
function domesticAdvanceWeek(){
  domesticInit();
  const s = state.season;
  if (s.finished) return;
  s.week++;
  // league matchday for every league that still has fixtures
  Object.values(s.leagues).forEach(L=>{
    if (L.ptr < L.fixtures.length){
      L.fixtures[L.ptr].forEach(fx=>playLeagueFixture(L, fx));
      L.ptr++;
    }
  });
  // any cup rounds pinned to this week
  (CUP_SCHEDULE[s.week]||[]).forEach(job=>simCupRound(job.cup));
  // end?
  const leaguesDone = Object.values(s.leagues).every(L=>L.ptr>=L.fixtures.length);
  const cupsDone = DOMESTIC_CUPS.every(c=>{ const st=s.cups[c.key]; return st && st.champion; });
  if (s.week>=DOMESTIC_WEEKS && leaguesDone && cupsDone) finishSeason();
  persistSeason();
}
function domesticSimToEnd(){
  domesticInit();
  let guard=0;
  while(!state.season.finished && guard++ < 120) domesticAdvanceWeek();
  // flush any cup rounds not yet reached (in case schedule ran short)
  DOMESTIC_CUPS.forEach(c=>{ let g=0; while(!(state.season.cups[c.key]&&state.season.cups[c.key].champion) && g++<20) simCupRound(c.key); });
  finishSeason();
}

// ── Season end: promotion / relegation / play-offs summary ────────────────────
function finishSeason(){
  const s = state.season;
  if (s.summary) { s.finished=true; return s.summary; }
  const movements = {};
  DOMESTIC_LEAGUES.forEach(L=>{
    const cfg = L, tbl = sortedTable(s.leagues[L.key].table);
    const promoted=[], relegated=[], playoff=[];
    for(let i=0;i<cfg.autoUp;i++) if(tbl[i]) promoted.push(tbl[i].id);
    for(let i=0;i<cfg.releg;i++){ const row=tbl[tbl.length-1-i]; if(row) relegated.push(row.id); }
    let poWinner=null;
    if(cfg.playoff){
      const [lo,hi]=cfg.playoff; const bracket=[]; for(let r=lo;r<=hi;r++) if(tbl[r-1]) bracket.push(tbl[r-1].id);
      poWinner = simPlayoff(bracket);
      playoff.push(...bracket);
    }
    movements[L.key] = { table:tbl, promoted, relegated, playoff, poWinner };
  });
  s.summary = {
    champions: Object.fromEntries(DOMESTIC_LEAGUES.map(L=>[L.key, sortedTable(s.leagues[L.key].table)[0]?.id])),
    cups: Object.fromEntries(DOMESTIC_CUPS.map(c=>[c.key, s.cups[c.key]?.champion||null])),
    movements,
    goldenBoot: topScorers(s.scorers,1)[0]||null,
  };
  s.finished = true;
  persistSeason();
  return s.summary;
}
function simPlayoff(ids){
  if(!ids || ids.length<2) return ids?ids[0]:null;
  // semis (1v4, 2v3 two-legged) then a single final
  const [a,b,c,d] = ids;
  const semi=(h,l)=>{ const r1=domesticSimMatch(l,h,false),r2=domesticSimMatch(h,l,false);
    const agH=r1.gB+r2.gA, agL=r1.gA+r2.gB; if(agH!==agL) return agH>agL?h:l;
    return domesticSimMatch(h,l,true).winner; };
  const f1 = (b&&c)?semi(a,d):a, f2=(b&&c)?semi(b,c):b;
  const fin = domesticSimMatch(f1,f2,true); return fin.winner || f1;
}

// ── Persistence ───────────────────────────────────────────────────────────────
function persistSeason(){
  try{
    if(!state.season) return;
    // strip heavy match-result objects before saving (keep scoreline summaries)
    const slim = JSON.parse(JSON.stringify(state.season, (k,v)=> k==='r'||k==='legs'||k==='pens'?undefined:v));
    localStorage.setItem('wcsim_season_v1', JSON.stringify(slim));
  }catch(e){ /* quota / disabled storage: run in-memory only */ }
}
function loadSeason(){
  try{ const raw=localStorage.getItem('wcsim_season_v1'); if(raw){ state.season=JSON.parse(raw); domesticRegisterAll(); return true; } }catch(e){}
  return false;
}
function resetSeason(){ try{localStorage.removeItem('wcsim_season_v1');}catch(e){} state.season=null; domesticInit(true); }

if (typeof window !== 'undefined') Object.assign(window, {
  ensureDomesticTeam, domesticRegisterAll, domName, domCrest, domOvr,
  roundRobin, sortedTable, topScorers, domesticInit, domesticSimMatch,
  simCupRound, domesticAdvanceWeek, domesticSimToEnd, finishSeason,
  persistSeason, loadSeason, resetSeason, cupDef,
});
