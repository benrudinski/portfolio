// ═══════════════════════════════════════════════════════════════════════════
// DOMESTIC FOOTBALL — English pyramid config (Premier League + EFL + cups).
// Pure configuration + the club-source resolver. No sim logic here.
//
// Loads AFTER the club data files (plteams / club_expansion / domestic_squads)
// and BEFORE domestic_engine.js. The engine reads clubs from DOMESTIC_SQUADS
// when the clean re-scrape is present, else falls back to CLUB_TEAMS so the
// panel still runs on the legacy data.
// ═══════════════════════════════════════════════════════════════════════════

const DOMESTIC_LEAGUES = [
  { key:'PL', name:'PREMIER LEAGUE', tier:1, games:38,
    autoUp:0, playoff:null, releg:3,
    logo:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Premier_League_Logo.svg/320px-Premier_League_Logo.svg.png',
    ucl:4, uel:1 /* Europe places, for table colour bands */ },
  { key:'CH', name:'CHAMPIONSHIP', tier:2, games:46,
    autoUp:2, playoff:[3,6], releg:3,
    logo:'https://upload.wikimedia.org/wikipedia/en/thumb/e/e4/EFL_Championship.svg/320px-EFL_Championship.svg.png' },
  { key:'L1', name:'LEAGUE ONE', tier:3, games:46,
    autoUp:2, playoff:[3,6], releg:4,
    logo:'https://upload.wikimedia.org/wikipedia/en/thumb/3/39/EFL_League_One.svg/320px-EFL_League_One.svg.png' },
  { key:'L2', name:'LEAGUE TWO', tier:4, games:46,
    autoUp:3, playoff:[4,7], releg:2,
    logo:'https://upload.wikimedia.org/wikipedia/en/thumb/6/68/EFL_League_Two.svg/320px-EFL_League_Two.svg.png' },
];
const DOMESTIC_LEAGUE_BY_KEY = Object.fromEntries(DOMESTIC_LEAGUES.map(l=>[l.key,l]));
// The `league`/`c` string stored on each club maps to a league key.
const DOMESTIC_LEAGUE_KEY = {
  'PREMIER LEAGUE':'PL', 'CHAMPIONSHIP':'CH', 'LEAGUE ONE':'L1', 'LEAGUE TWO':'L2',
};

// ── Cup formats ────────────────────────────────────────────────────────────
// Both cups draw from ALL 92 league clubs. Lower divisions enter earlier;
// top-flight clubs get byes into later rounds (`byeTiers` = tiers seeded in at
// that round). Sizes are reconciled with byes so every round is a clean draw.
const FA_CUP = {
  name:'FA CUP', key:'facup',
  logo:'https://upload.wikimedia.org/wikipedia/en/thumb/e/e0/The_Emirates_FA_Cup_Logo.svg/240px-The_Emirates_FA_Cup_Logo.svg.png',
  rounds:[
    { id:'r1', label:'First Round',  enterTiers:[3,4] },              // L1 + L2 (48) → 24
    { id:'r2', label:'Second Round', enterTiers:[] },                 // 24 → 12
    { id:'r3', label:'Third Round',  enterTiers:[1,2] },              // +PL+Champ (44) → 56, byes → 32
    { id:'r4', label:'Fourth Round', enterTiers:[] },                 // 32 → 16
    { id:'r5', label:'Fifth Round',  enterTiers:[] },                 // 16 → 8
    { id:'qf', label:'Quarter-Final',enterTiers:[] },                 // 8 → 4
    { id:'sf', label:'Semi-Final',   enterTiers:[], neutral:true },   // 4 → 2 (Wembley)
    { id:'final', label:'Final',     enterTiers:[], neutral:true },   // Wembley
  ],
  twoLegged:[],                 // FA Cup is single-leg throughout (replays off)
};
const CARABAO_CUP = {
  name:'CARABAO CUP', key:'carabao',
  logo:'https://upload.wikimedia.org/wikipedia/en/thumb/8/85/EFL_Cup_logo.svg/240px-EFL_Cup_logo.svg.png',
  rounds:[
    { id:'r1', label:'First Round',  enterTiers:[2,3,4] },            // EFL 72 → 36
    { id:'r2', label:'Second Round', enterTiers:[1] },                // +PL 20 → 56, byes → 32
    { id:'r3', label:'Third Round',  enterTiers:[] },                 // 32 → 16
    { id:'r4', label:'Fourth Round', enterTiers:[] },                 // 16 → 8
    { id:'qf', label:'Quarter-Final',enterTiers:[] },                 // 8 → 4
    { id:'sf', label:'Semi-Final',   enterTiers:[], twoLeg:true },    // two-legged
    { id:'final', label:'Final',     enterTiers:[], neutral:true },   // Wembley
  ],
};
const DOMESTIC_CUPS = [FA_CUP, CARABAO_CUP];

// ── Calendar ───────────────────────────────────────────────────────────────
// 46 league weeks (PL clubs simply run out of fixtures after 38). Cup rounds
// are pinned to weeks so "Advance" plays leagues + any cup scheduled that week,
// giving the FC-style "everything plays at once" cadence.
const DOMESTIC_WEEKS = 46;
const CUP_SCHEDULE = {
  // week : [ {cup, round} ... ]
  2:[{cup:'carabao',round:'r1'}],
  4:[{cup:'carabao',round:'r2'}],
  7:[{cup:'carabao',round:'r3'}],
  10:[{cup:'carabao',round:'r4'}],
  16:[{cup:'facup',round:'r1'}],
  19:[{cup:'facup',round:'r2'}],
  22:[{cup:'facup',round:'r3'}],
  24:[{cup:'carabao',round:'qf'}],
  26:[{cup:'facup',round:'r4'}],
  28:[{cup:'carabao',round:'sf'}],
  30:[{cup:'facup',round:'r5'}],
  33:[{cup:'facup',round:'qf'}],
  36:[{cup:'carabao',round:'final'}],
  39:[{cup:'facup',round:'sf'}],
  45:[{cup:'facup',round:'final'}],
};

// ── Club source resolver ─────────────────────────────────────────────────────
// Returns a normalized map: id -> { id, n, leagueKey, a, m, d, s, f, players }.
// Prefers the clean DOMESTIC_SQUADS re-scrape; falls back to CLUB_TEAMS.
function domesticClubSource(){
  const clean = (typeof DOMESTIC_SQUADS !== 'undefined') ? DOMESTIC_SQUADS : null;
  const legacy = (typeof CLUB_TEAMS !== 'undefined') ? CLUB_TEAMS : {};
  const out = {};
  if (clean) {
    for (const id in clean){
      const c = clean[id];
      const lk = DOMESTIC_LEAGUE_KEY[c.league]; if(!lk) continue;
      out[id] = { id, n:c.n, leagueKey:lk, a:c.a, m:c.m, d:c.d, s:c.s, f:c.crest||c.f||'', players:c.players||null };
    }
    return out;
  }
  for (const id in legacy){
    const c = legacy[id];
    const lk = DOMESTIC_LEAGUE_KEY[c.c]; if(!lk) continue;
    out[id] = { id, n:c.n, leagueKey:lk, a:c.a, m:c.m, d:c.d, s:c.s, f:c.f||'', players:null };
  }
  return out;
}
// Club ids for a league key, sorted by overall so seeding/fallbacks are stable.
function domesticLeagueClubIds(leagueKey, src){
  src = src || domesticClubSource();
  return Object.values(src)
    .filter(c=>c.leagueKey===leagueKey)
    .sort((a,b)=> ((b.a+b.m+b.d)-(a.a+a.m+a.d)) || a.n.localeCompare(b.n))
    .map(c=>c.id);
}
function domesticUsingCleanData(){ return typeof DOMESTIC_SQUADS !== 'undefined'; }

if (typeof window !== 'undefined') {
  Object.assign(window, { DOMESTIC_LEAGUES, DOMESTIC_LEAGUE_BY_KEY, DOMESTIC_LEAGUE_KEY,
    FA_CUP, CARABAO_CUP, DOMESTIC_CUPS, DOMESTIC_WEEKS, CUP_SCHEDULE,
    domesticClubSource, domesticLeagueClubIds, domesticUsingCleanData });
}
