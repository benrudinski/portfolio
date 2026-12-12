// ═══════════════════════════════════════════════════════════════════════════
// DOMESTIC TRANSFER CORRECTIONS — manual overlay applied on top of the scraped
// DOMESTIC_SQUADS. Loads immediately AFTER js/domestic_squads.js so the moves
// are baked in before the engine/UI read the squads. Survives any re-scrape
// (this file is never regenerated).
//
// Each entry moves a player to a club by id, removing them from wherever they
// currently are. Optional fields let you set a rating or position at the same
// time. Add/edit entries freely — or just tell Claude the transfers you want.
//
//   { player:'Player Name', to:'CLUBID' }              // just move them
//   { player:'Player Name', to:'CLUBID', ovr:82 }       // move + set overall
//   { player:'New Signing',  to:'CLUBID', ovr:78, pos:'MID', age:24, nat:'BRA' } // create if missing
//
// Club ids are the 3-4 letter keys (MCI=Man City, AVL=Aston Villa, LIV=Liverpool …).
// Names match diacritic-insensitively, so "Joao Gomes" finds "João Gomes".
// ═══════════════════════════════════════════════════════════════════════════

const DOMESTIC_TRANSFERS = [
  // The scrape already had these two right — kept here as confirmed examples of the format.
  { player:'João Gomes',      to:'AVL' },   // Aston Villa
  { player:'Enzo Fernández',  to:'MCI' },   // Man City
  // ── add your corrections below ──
];

(function(){
  if (typeof DOMESTIC_SQUADS === 'undefined') return;
  const POS = ['GK','DEF','MID','FWD'];
  const norm = s => String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
  const avgTop = (arr,n) => { const a=arr.slice().sort((x,y)=>y-x).slice(0,n); return a.length?Math.round(a.reduce((p,q)=>p+q,0)/a.length):40; };

  function recompute(c){
    if(!c.players) return;
    const byPos = p => c.players.filter(x=>x.pos===p).map(x=>x.ovr);
    const fw = byPos('FWD'), md = byPos('MID'), df = byPos('DEF');
    c.a = avgTop(fw.length?fw:md, 4);
    c.m = avgTop(md, 5);
    c.d = avgTop(df, 5);
  }
  function findPlayer(name){
    const n = norm(name);
    for (const id in DOMESTIC_SQUADS){
      const c = DOMESTIC_SQUADS[id];
      const i = (c.players||[]).findIndex(p=>norm(p.name)===n);
      if (i>=0) return { id, idx:i, player:c.players[i] };
    }
    return null;
  }
  function stripFromSquad(c, name){
    const n = norm(name);
    if (c.s) POS.forEach(k=>{ if(c.s[k]) c.s[k] = c.s[k].filter(x=>norm(x)!==n); });
  }

  const applied = [];
  DOMESTIC_TRANSFERS.forEach(t=>{
    const dest = DOMESTIC_SQUADS[t.to];
    if (!dest){ console.warn('[transfers] unknown club id:', t.to, 'for', t.player); return; }
    const found = findPlayer(t.player);
    let pl;
    if (found){
      pl = found.player;
      if (found.id === t.to){
        // already at destination — just apply any rating/pos tweak
        if (t.ovr!=null) pl.ovr = t.ovr;
        if (t.pos) pl.pos = t.pos;
        recompute(dest); applied.push(pl.name+' (already at '+t.to+')'); return;
      }
      const from = DOMESTIC_SQUADS[found.id];
      from.players.splice(found.idx,1);
      stripFromSquad(from, pl.name);
      recompute(from);
    } else {
      if (t.ovr==null){ console.warn('[transfers] player not found (add ovr/pos to create):', t.player); return; }
      pl = { name:t.player, pos:t.pos||'MID', ovr:t.ovr, age:t.age||24, pot:t.pot||t.ovr, nat:t.nat||'ENG' };
    }
    if (t.ovr!=null) pl.ovr = t.ovr;
    if (t.pos) pl.pos = t.pos;
    dest.players = dest.players || [];
    dest.players.push(pl);
    dest.s = dest.s || {GK:[],DEF:[],MID:[],FWD:[]};
    (dest.s[pl.pos] || dest.s.MID).push(pl.name);
    recompute(dest);
    applied.push(pl.name+' → '+t.to);
  });
  if (applied.length) console.log('[transfers] applied', applied.length+':', applied.join('; '));
  if (typeof window!=='undefined') window.DOMESTIC_TRANSFERS = DOMESTIC_TRANSFERS;
})();
