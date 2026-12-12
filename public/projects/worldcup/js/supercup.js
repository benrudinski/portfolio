// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// 256-TEAM SUPER CUP  (knockout only â€” no qualifying, no groups)
// The 256-team field is split into four 64-team regional brackets
// (A, B, C, D). Each region plays down to one champion; the four
// regional champions then meet in a Final Four (semis + final +
// third-place). Reuses the shared simMatch engine and the app's
// knockout card styling so it feels identical to the 48/64 modes.
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// Per-region round keys (64 â†’ 32 â†’ 16 â†’ 8 â†’ 4 â†’ 2 â†’ champion).
const SC256_RREGION=['RO64','RO32','RO16','QF','SF','RF'];
const SC512_ROUNDS=['R512','R256','R128','R64','R32','R16','QF','SF','FF'];
const SCFA_ROUNDS=['R128','R64','R32','R16','QF','SF','FF'];
const SC256_NAME={
  RO64:'Round of 64',RO32:'Round of 32',RO16:'Round of 16',QF:'Quarter-finals',
  SF:'Semi-finals',RF:'Regional Final',
  FSF:'Final Four â€” Semi-finals',FF:'GRAND FINAL',F3:'Third-place Play-off'
};

function sc256Str(c){const t=T[c];return t?((t.a||0)+(t.m||0)+(t.d||0))/3:15;}
function sc256RefArg(ref){return typeof ref==='number'?String(ref):`'${ref}'`;}
function sc256Mode(){return state.sc256Mode||'countries';}
function sc256ModeLabel(mode){
  return mode==='clubs'?'ALL CLUBS':mode==='chaos'?'512 CUP':mode==='fa'?'FA CUP':'ALL COUNTRIES';
}
function sc256IsFlatMode(s){return !!(s&&(s.mode==='chaos'||s.mode==='fa'));}
function sc256FlatRounds(s){return s&&s.mode==='fa'?SCFA_ROUNDS:SC512_ROUNDS;}
function sc256FlatLabel(s){return s&&s.mode==='fa'?'FA Cup':'512 Cup';}
function sc256EnsureTeam(code,club){
  if(!code)return null;
  if(club){if(!T[code]&&typeof clubResolve==='function')T[code]=clubResolve(code);}
  else if(!T[code]&&typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[code])T[code]={...GUEST_TEAMS[code]};
  else if(!T[code]&&typeof nationToTeam==='function'){const t=nationToTeam(code);if(t)T[code]=t;}
  if(typeof syncTeamRatingFromPlayers==='function'){
    const ps=typeof teamPlayers==='function'?teamPlayers(code):[];
    if(ps&&ps.length)syncTeamRatingFromPlayers(code);
  }
  return T[code]||null;
}
function sc256CountryPool(){
  const codes=Object.keys(ALL_NATIONS).filter(c=>!!sc256EnsureTeam(c,false));
  sc256ClampMinnows();
  return codes;
}
function sc256ClubPool(){
  return Object.keys(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS:{}).filter(c=>!!sc256EnsureTeam(c,true));
}
function sc256ChaosPool(){
  const extras=Object.keys(typeof GUEST_TEAMS!=='undefined'?GUEST_TEAMS:{}).filter(c=>!ALL_NATIONS[c]&&!(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[c]));
  extras.forEach(c=>sc256EnsureTeam(c,false));
  return [...new Set([...sc256CountryPool(),...sc256ClubPool(),...extras])].filter(c=>!!T[c]);
}
function sc256EnglishClubPool(){
  const clubs=sc256ClubPool().filter(c=>(typeof clubCountry==='function'?clubCountry(c):'')==='England');
  return clubs.sort((a,b)=>sc256Str(b)-sc256Str(a)||((T[a]||{}).n||a).localeCompare((T[b]||{}).n||b));
}
function sc256Pad(pool,size){
  const out=pool.slice(0,size);
  while(out.length<size)out.push(null);
  return out;
}
function sc256ByeResult(pair,rd){
  const a=pair&&pair[0],b=pair&&pair[1],w=a||b;
  if(!w||a&&b)return null;
  return {tA:a,tB:b,gA:a?1:0,gB:b?1:0,winner:w,penA:null,penB:null,events:[],bye:true,comp:'World Cup Super Cup '+rd,sc256:true,scStage:rd,scRound:rd};
}
function sc256InitialResults(pairs,rd){
  return pairs.map(p=>sc256ByeResult(p,rd));
}
function sc256SetMode(mode){
  if(!['countries','clubs','chaos','fa'].includes(mode))mode='countries';
  if(state.sc256&&state.sc256.built&&state.sc256.mode!==mode&&!confirm('Switch Super Cup mode and redraw the field? Current Super Cup results will be cleared.'))return;
  state.sc256Mode=mode;
  state.sc256View='list';
  state.sc256Tab='A';
  sc256Build(true);
  render();
}

// Neutral fallback flag (gray pennant) for the handful of territories flagcdn doesn't serve
// (Diego Garcia, Ascension, Tristan da Cunha) so every team always shows a flag.
const SC256_FALLBACK_FLAG="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='4' fill='%23cfd4e0'/%3E%3Cpath d='M11 7v18M11 8h11l-3 4 3 4H11' fill='none' stroke='%237b8194' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'/%3E%3C/svg%3E";
function sc256Flag(code,t){
  if(!code)return '<span class="sc-flag-tbd">?</span>';
  const club=typeof isClubTeam==='function'&&isClubTeam(code);
  const chaosClub=club&&state.sc256&&state.sc256.mode==='chaos';
  return `<img class="flag-img${club?' club-logo-img':''}${chaosClub?' sc-club-logo-chaos':''}" src="${flagUrl((t||{}).f)}" onerror="this.onerror=null;this.src='${SC256_FALLBACK_FLAG}'">`;
}
// Fixed target OVRs for the 40 Super-Cup filler territories. ALL_NATIONS ratings get rewritten by
// the world progression (so they can't be trusted here), and the world-seeder floors generated
// squads ~14 â€” so we FORCE these sides down to genuinely terrible values (worst â‰ˆ 0), spread 0-14.
// All 40 kept VERY low (0-6, worst = 0). These are joke/non-FIFA sides â€” they should be terrible.
const SC256_FILLER_OVR={
  BVT:0,HMD:0,ATA:0,TAA:0,SGS:0,PCN:0,ATF:0,UMI:1,IOT:1,DGA:1,ASC:1,SJM:1,TKL:1,CCK:1,VAT:1,
  NFK:2,CXR:2,WLF:2,NRU:2,MNP:2,SPM:2,PLW:3,SHN:3,FLK:3,BLM:3,MAF:3,
  SXM:4,BES:4,MYT:4,ALA:4,ESH:4,GRL:5,REU:5,MON:5,GUF:5,GLP:5,GGY:5,MTQ:6,JEY:6,IMN:6
};
// Force the 40 filler sides to be genuinely terrible EVERYWHERE (ALL TEAMS list, team modal, match
// engine). The world-seeder floors dataless nations ~14 and `applyWorldYear` re-derives from the
// snapshot, so we override T / GUEST / ALL_NATIONS / snapshot ratings + cap the squad players.
function sc256ClampMinnows(){
  const w=(typeof loadWorld==='function')?loadWorld():null;
  const snap=w&&w.snapshots&&(w.snapshots[state._worldYear||state.wcYear||2026]||w.snapshots[2026]);
  Object.keys(SC256_FILLER_OVR).forEach(c=>{
    const base=SC256_FILLER_OVR[c];
    const rr=()=>Math.max(0,base+Math.floor(Math.random()*3));
    const a=rr(),m=rr(),d=rr();
    if(T[c]){T[c].a=a;T[c].m=m;T[c].d=d;}
    if(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c]){GUEST_TEAMS[c].a=a;GUEST_TEAMS[c].m=m;GUEST_TEAMS[c].d=d;}
    if(ALL_NATIONS[c])ALL_NATIONS[c][3]=Math.round((a+m+d)/3);
    if(snap){
      if(snap.ratings)snap.ratings[c]={a,m,d};
      let hasImported=false;
      if(snap.players&&snap.players[c])snap.players[c].forEach(p=>{
        const imported=p&&p.nat&&p.nat!==c;
        if(imported){
          hasImported=true;
          const star=(typeof STAR_OVR!=='undefined')?STAR_OVR[p.name]:null;
          const starOvr=Array.isArray(star)?star[0]:star;
          if(Number.isFinite(starOvr)&&(Number(p.ovr)||0)<starOvr)p.ovr=starOvr;
          if(Number.isFinite(starOvr)&&(Number(p.pot)||0)<starOvr)p.pot=starOvr;
          return;
        }
        const cap=base+Math.floor(Math.random()*4);
        if((p.ovr||0)>cap)p.ovr=Math.max(0,cap);
        if(p.pot&&p.pot>cap+4)p.pot=cap+4;
      });
      if(hasImported&&typeof deriveRatings==='function'){
        const r=deriveRatings(snap.players[c],c);
        if(snap.ratings)snap.ratings[c]=r;
        if(T[c]){T[c].a=r.a;T[c].m=r.m;T[c].d=r.d;}
        if(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c]){GUEST_TEAMS[c].a=r.a;GUEST_TEAMS[c].m=r.m;GUEST_TEAMS[c].d=r.d;}
        if(ALL_NATIONS[c])ALL_NATIONS[c][3]=Math.round((r.a+r.m+r.d)/3);
      }
    }
  });
}

// Standard single-elimination seeding order for a bracket of n slots
// (1 plays n, 2 plays n-1, â€¦), as 0-indexed seed positions.
function sc256BracketOrder(n){
  let r=[0];
  while(r.length<n){const m=r.length*2,nx=[];r.forEach(s=>{nx.push(s);nx.push(m-1-s)});r=nx;}
  return r;
}
function sc256SeedPairs(seeds){
  const order=sc256BracketOrder(seeds.length),pairs=[];
  for(let i=0;i<order.length;i+=2)pairs.push([seeds[order[i]],seeds[order[i+1]]]);
  return pairs;
}
function sc256Shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// Build the whole 256-team field and its four regional brackets.
function sc256Build(shuffle){
  const mode=sc256Mode();
  if(mode==='chaos')return sc512Build();
  if(mode==='fa')return scFABuild();
  let codes=mode==='clubs'?sc256ClubPool():sc256CountryPool();
  const actualCount=Math.min(codes.length,256);
  codes=sc256Pad(codes,256);
  // UNSEEDED â€” a fully random open draw: shuffle everyone, split into four regions of 64, then
  // pair adjacent teams. No seeding, so anyone can draw anyone (giants can meet in round one).
  sc256Shuffle(codes);
  const regionsSeeds=[codes.slice(0,64),codes.slice(64,128),codes.slice(128,192),codes.slice(192,256)];
  state.sc256={
    built:true,mode,actualCount,targetCount:256,champion:null,_crowned:false,_ltRecorded:false,
    regions:['A','B','C','D'].map((name,ri)=>{
      const seeds=regionsSeeds[ri],pairs=[];
      for(let i=0;i<seeds.length;i+=2)pairs.push([seeds[i],seeds[i+1]]);
      return {name,seeds:seeds.filter(Boolean),matches:{RO64:pairs},results:{RO64:sc256InitialResults(pairs,'RO64')},winner:null};
    }),
    finals:{matches:{},results:{}}
  };
  if(!state.sc256Tab)state.sc256Tab='A';
  sc256Sync();
}

function sc512Build(){
  const pool=sc256ChaosPool().sort((a,b)=>sc256Str(b)-sc256Str(a)||((T[a]||{}).n||a).localeCompare((T[b]||{}).n||b));
  let codes=sc256Shuffle(sc256Pad(pool,512));
  const actualCount=codes.filter(Boolean).length,pairs=[];
  for(let i=0;i<codes.length;i+=2)pairs.push([codes[i],codes[i+1]]);
  state.sc256={
    built:true,mode:'chaos',actualCount,targetCount:512,champion:null,_crowned:false,_ltRecorded:false,
    regions:[],
    chaos:{name:'512 CUP',seeds:codes.filter(Boolean),matches:{R512:pairs},results:{R512:sc256InitialResults(pairs,'R512')},winner:null},
    finals:{matches:{},results:{}}
  };
  state.sc256Tab='512';
  sc256Sync();
}

function scFABuild(){
  let codes=sc256Shuffle(sc256Pad(sc256EnglishClubPool(),128));
  const actualCount=codes.filter(Boolean).length,pairs=[];
  for(let i=0;i<codes.length;i+=2)pairs.push([codes[i],codes[i+1]]);
  state.sc256={
    built:true,mode:'fa',actualCount,targetCount:128,champion:null,_crowned:false,_ltRecorded:false,
    regions:[],
    chaos:{name:'FA CUP',seeds:codes.filter(Boolean),matches:{R128:pairs},results:{R128:sc256InitialResults(pairs,'R128')},winner:null},
    finals:{matches:{},results:{}}
  };
  state.sc256Tab='FA';
  sc256Sync();
}

function sc256NextRoundKey(rd){const i=SC256_RREGION.indexOf(rd);return (i>=0&&i<SC256_RREGION.length-1)?SC256_RREGION[i+1]:null;}
function sc512NextRoundKey(rd){const rounds=sc256FlatRounds(state.sc256);const i=rounds.indexOf(rd);return (i>=0&&i<rounds.length-1)?rounds[i+1]:null;}
function sc256RoundDone(ms,res){return !!(ms&&ms.length&&res&&res.length===ms.length&&res.every(r=>r));}
function sc256PairWinners(res){const w=res.map(r=>r.winner),p=[];for(let i=0;i<w.length;i+=2)p.push([w[i],w[i+1]]);return p;}

// Propagate finished rounds forward: build the next regional round, crown region
// winners, assemble the Final Four, then the grand final + third-place, then champion.
function sc256Sync(){
  const s=state.sc256;if(!s)return;
  if(sc256IsFlatMode(s))return sc512Sync();
  s.regions.forEach((reg,ri)=>{
    for(const rd of SC256_RREGION){
      const ms=reg.matches[rd];if(!ms)break;
      const res=reg.results[rd]||[];
      if(!sc256RoundDone(ms,res))break;
      const nk=sc256NextRoundKey(rd);
      if(nk){if(!reg.matches[nk])reg.matches[nk]=sc256PairWinners(res);}
      else reg.winner=res[0].winner; // Regional Final complete
    }
  });
  if(s.regions.every(r=>r.winner)&&!s.finals.matches.FSF){
    s.finals.matches.FSF=[[s.regions[0].winner,s.regions[1].winner],[s.regions[2].winner,s.regions[3].winner]];
  }
  const fsf=s.finals.results.FSF||[];
  if(s.finals.matches.FSF&&sc256RoundDone(s.finals.matches.FSF,fsf)&&!s.finals.matches.FF){
    s.finals.matches.FF=[[fsf[0].winner,fsf[1].winner]];
    const lo=r=>r.winner===r.tA?r.tB:r.tA;
    s.finals.matches.F3=[[lo(fsf[0]),lo(fsf[1])]];
  }
  const ff=s.finals.results.FF||[];
  if(s.finals.matches.FF&&ff[0]){
    s.champion=ff[0].winner;
    if(!s._crowned){s._crowned=true;if(typeof triggerConfetti==='function')triggerConfetti();}
    sc256RecordLifetime();
  }
}

function sc512Sync(){
  const s=state.sc256,slot=s&&s.chaos;if(!slot)return;
  for(const rd of sc256FlatRounds(s)){
    const ms=slot.matches[rd];if(!ms)break;
    const res=slot.results[rd]||[];
    if(!sc256RoundDone(ms,res))break;
    const nk=sc512NextRoundKey(rd);
    if(nk){
      if(!slot.matches[nk]){
        const pairs=sc256PairWinners(res);
        slot.matches[nk]=pairs;
        slot.results[nk]=sc256InitialResults(pairs,nk);
      }
    }else{
      slot.winner=res[0].winner;
      s.champion=res[0].winner;
    }
  }
  if(s.champion){
    if(!s._crowned){s._crowned=true;if(typeof triggerConfetti==='function')triggerConfetti();}
    sc256RecordLifetime();
  }
}

function sc256RecordLifetime(){
  const s=state.sc256;
  if(!s||!s.champion||s._ltRecorded||typeof recordTournamentLifetime!=='function')return;
  const results=sc256AllResults();
  const fin=(s.finals.results.FF||[])[0];
  const chaosFin=sc256IsFlatMode(s)&&s.chaos?(s.chaos.results.FF||[])[0]:null;
  const runnerUp=fin?(fin.winner===fin.tA?fin.tB:fin.tA):(chaosFin?(chaosFin.winner===chaosFin.tA?chaosFin.tB:chaosFin.tA):null);
  const sf=[];
  if(sc256IsFlatMode(s)&&s.chaos)(s.chaos.matches.SF||[]).forEach(pair=>(pair||[]).forEach(c=>{if(c)sf.push(c)}));
  else (s.finals.matches.FSF||[]).forEach(pair=>(pair||[]).forEach(c=>{if(c)sf.push(c)}));
  const participants=[];
  if(sc256IsFlatMode(s)&&s.chaos)(s.chaos.seeds||[]).forEach(c=>{if(c)participants.push(c)});
  else (s.regions||[]).forEach(reg=>(reg.seeds||[]).forEach(c=>{if(c)participants.push(c)}));
  s._ltRecorded=true;
  recordTournamentLifetime(results,{champion:s.champion,runnerUp,semifinalists:sf,participants,format:s.mode==='fa'?128:(s.mode==='chaos'?512:256),finishKey:'sc256',year:state.wcYear||2026,tournamentName:s.mode==='fa'?'FA Cup':(s.mode==='chaos'?'World Cup 512 Cup':'World Cup Super Cup')});
}

function sc256Slot(ref){
  const s=state.sc256;
  if(ref==='X')return s.chaos;
  return ref==='F'?s.finals:s.regions[ref];
}
function sc256SetResult(ref,rd,idx,r){
  sc256AnnotateResult(r,ref,rd,idx);
  const slot=sc256Slot(ref);
  if(!slot.results[rd])slot.results[rd]=[];
  while(slot.results[rd].length<=idx)slot.results[rd].push(null);
  slot.results[rd][idx]=r;
  if(typeof checkAchievements==='function')checkAchievements(r);
  if(typeof eloCommit==='function')eloCommit([r],1,r.comp||sc256Comp(rd));
  sc256Sync();
}

// â”€â”€â”€ Simulation actions â”€â”€â”€
function sc256QuickSim(ref,rd,idx){
  const slot=sc256Slot(ref),ms=slot.matches[rd],cur=slot.results[rd]||[];
  if(!ms||!ms[idx]||cur[idx])return;
  const [a,b]=ms[idx];if(!a||!b)return;
  sc256SetResult(ref,rd,idx,simMatch(a,b,true,false));
  render();
}
function sc256SimRoundSilent(ref,rd){
  const slot=sc256Slot(ref),ms=slot.matches[rd];if(!ms)return;
  ms.forEach((pair,i)=>{
    const cur=slot.results[rd]||[];if(cur[i])return;
    const [a,b]=pair;if(!a||!b)return;
    sc256SetResult(ref,rd,i,simMatch(a,b,true,false));
  });
}
function sc256SimRound(ref,rd){
  state._conquestBatch=true;sc256SimRoundSilent(ref,rd);state._conquestBatch=false;
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}
function sc256SimRegion(ri){
  state._conquestBatch=true;
  const reg=state.sc256.regions[ri];let guard=0;
  while(!reg.winner&&guard++<12){
    const rd=SC256_RREGION.find(k=>reg.matches[k]&&!sc256RoundDone(reg.matches[k],reg.results[k]||[]));
    if(!rd)break;
    sc256SimRoundSilent(ri,rd);
  }
  state._conquestBatch=false;
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}
function sc256SimFinals(){
  state._conquestBatch=true;
  ['FSF','F3','FF'].forEach(rd=>{if(state.sc256.finals.matches[rd])sc256SimRoundSilent('F',rd);});
  // FF only exists after FSF; loop once more so the grand final resolves.
  if(state.sc256.finals.matches.FF)sc256SimRoundSilent('F','FF');
  if(state.sc256.finals.matches.F3)sc256SimRoundSilent('F','F3');
  state._conquestBatch=false;
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}
function sc256SimAll(){
  if(state.sc256&&state.sc256.champion)sc256RecordLifetime();
  if(!state.sc256||!state.sc256.built||state.sc256.champion){sc256Build(true);state.sc256Tab='A';}
  state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
  state._conquestBatch=true;
  if(sc256IsFlatMode(state.sc256)){
    let guard=0;
    while(!state.sc256.champion&&guard++<20){
      const rd=sc256FlatRounds(state.sc256).find(k=>state.sc256.chaos.matches[k]&&!sc256RoundDone(state.sc256.chaos.matches[k],state.sc256.chaos.results[k]||[]));
      if(!rd)break;
      sc256SimRoundSilent('X',rd);
    }
    state._conquestBatch=false;
    render();if(typeof conquestBatchToast==='function')conquestBatchToast();
    return;
  }
  state.sc256.regions.forEach((reg,ri)=>{
    let guard=0;
    while(!reg.winner&&guard++<12){
      const rd=SC256_RREGION.find(k=>reg.matches[k]&&!sc256RoundDone(reg.matches[k],reg.results[k]||[]));
      if(!rd)break;sc256SimRoundSilent(ri,rd);
    }
  });
  let guard=0;
  while(!state.sc256.champion&&guard++<6){
    ['FSF','F3','FF'].forEach(rd=>{if(state.sc256.finals.matches[rd])sc256SimRoundSilent('F',rd);});
  }
  state._conquestBatch=false;
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}
function sc256Reset(){
  const m=sc256Mode();
  const label=m==='fa'?'128-team FA Cup':(m==='chaos'?'512-team Cup':'256-team Super Cup');
  if(!confirm('Redraw the entire '+label+'? All current results are cleared.'))return;
  sc256Build(true);if(!sc256IsFlatMode(state.sc256))state.sc256Tab='A';render();
}

// Live 2D / advanced sim for a single Super-Cup match (commits back via advFinish's sc256Ref hook).
function sc256Live(ref,rd,idx){
  const slot=sc256Slot(ref),ms=slot.matches[rd],cur=slot.results[rd]||[];
  if(!ms||!ms[idx]||cur[idx])return;
  const [a,b]=ms[idx];if(!a||!b)return;
  const meta=sc256RoundMeta(rd);
  if(typeof showAdvancedSim==='function')showAdvancedSim(a,b,true,null,{sc256Ref:{ref,rd,idx},competitionName:'World Cup Super Cup',stageName:meta.short});
}
function sc256TeamRunMap(){
  const map={};
  const ensure=id=>map[id]||(map[id]={id,mp:0,w:0,l:0,gf:0,ga:0,gd:0,stage:'',stageRank:0,alive:false,upsets:0,biggest:null,opp:[]});
  sc256AllResults().forEach(r=>{
    const add=(id,gf,ga,opp,won)=>{
      const s=ensure(id),own=sc256Str(id),other=sc256Str(opp);
      s.mp++;s.gf+=gf;s.ga+=ga;s.gd=s.gf-s.ga;s.opp.push(other);
      if(won){s.w++;const gap=other-own;if(gap>0){s.upsets+=gap;if(!s.biggest||gap>s.biggest.gap)s.biggest={opp,gap};}}
      else s.l++;
      const meta=sc256RoundMeta(r.scRound);
      if(meta.rank>s.stageRank){s.stageRank=meta.rank;s.stage=meta.short;}
    };
    add(r.tA,r.gA,r.gB,r.tB,r.winner===r.tA);
    add(r.tB,r.gB,r.gA,r.tA,r.winner===r.tB);
  });
  sc256Alive().forEach(id=>{const s=ensure(id);s.alive=true;});
  return map;
}
function sc256TeamRun(id){
  return sc256TeamRunMap()[id]||{id,mp:0,w:0,l:0,gf:0,ga:0,gd:0,stage:'R256',stageRank:0,alive:true,upsets:0,opp:[]};
}
function sc256BestRuns(n){
  const rows=Object.values(sc256TeamRunMap()).filter(s=>s.mp>0);
  return rows.map(s=>{
    const avgOpp=s.opp.length?s.opp.reduce((a,b)=>a+b,0)/s.opp.length:sc256Str(s.id);
    const score=s.stageRank*18+s.w*9+s.gd*2.2+s.upsets*.8+(s.alive?8:0)+avgOpp*.08;
    return {...s,avgOpp,score};
  }).sort((a,b)=>b.score-a.score||b.stageRank-a.stageRank||b.gd-a.gd||b.gf-a.gf).slice(0,n||6);
}
function sc256RunSummary(id){
  const s=sc256TeamRun(id);
  const stage=s.stage?sc256RoundMeta(s.scRound||'').name:(s.mp?'R256':'First match');
  return `${s.w}-${s.l} Â· ${s.gf}:${s.ga} Â· ${s.gd>0?'+':''}${s.gd} GD${s.alive?' Â· alive':''}${s.biggest?` Â· upset vs ${T[s.biggest.opp]?.n||s.biggest.opp}`:''}`;
}
function sc256PreMatch(ref,rd,idx){
  const slot=sc256Slot(ref),ms=slot.matches[rd],cur=slot.results[rd]||[];
  if(!ms||!ms[idx]||cur[idx])return;
  const [aId,bId]=ms[idx];if(!aId||!bId)return;
  const tA=T[aId],tB=T[bId],meta=sc256RoundMeta(rd);
  const ovrA=Math.round(sc256Str(aId)),ovrB=Math.round(sc256Str(bId));
  const runA=sc256TeamRun(aId),runB=sc256TeamRun(bId);
  const rj=sc256RefArg(ref);
  const cell=(label,val)=>`<div class="sc-pre-stat"><b>${val}</b><span>${label}</span></div>`;
  const best=id=>typeof lifetimeBestFinishText==='function'?lifetimeBestFinishText(id,'sc256'):'No saved finish';
  const form=s=>`${s.w}-${s.l}${s.mp?` Â· ${s.gf}:${s.ga} Â· ${s.gd>0?'+':''}${s.gd} GD`:' Â· first match'}`;
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()" style="max-width:520px">
      <div class="modal-header">
        <div style="font-size:10px;color:#8880a0;letter-spacing:2px;font-family:Bebas Neue">WORLD CUP SUPER CUP Â· ${meta.short}</div>
        <div class="modal-teams" style="margin:12px 0">
          <div class="modal-team"><img src="${flagUrl(tA.f)}" onerror="this.onerror=null;this.src='${SC256_FALLBACK_FLAG}'"><div class="name">${tA.n}</div><div style="font-size:11px;color:#888">${ovrA} OVR</div></div>
          <div style="font-family:Bebas Neue;font-size:18px;color:#888">VS</div>
          <div class="modal-team"><img src="${flagUrl(tB.f)}" onerror="this.onerror=null;this.src='${SC256_FALLBACK_FLAG}'"><div class="name">${tB.n}</div><div style="font-size:11px;color:#888">${ovrB} OVR</div></div>
        </div>
        <div id="probBar" style="padding:0 20px;margin-top:8px">
          <div style="text-align:center;color:#888;font-size:11px">Calculating probabilities...</div>
        </div>
      </div>
      <div class="sc-pre-grid">
        <section><h3>${aId}</h3>${cell('Best Super Cup finish',best(aId))}${cell('Super Cup form',form(runA))}${cell('Best stage',runA.stage||meta.short)}${cell('Upset points',Math.round(runA.upsets||0))}</section>
        <section><h3>${bId}</h3>${cell('Best Super Cup finish',best(bId))}${cell('Super Cup form',form(runB))}${cell('Best stage',runB.stage||meta.short)}${cell('Upset points',Math.round(runB.upsets||0))}</section>
      </div>
      <div style="padding:0 16px 16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button class="sim-btn" style="padding:10px 22px;font-size:13px;background:#1a1a3a;color:#d4a843" onclick="closeModal();sc256QuickSim(${rj},'${rd}',${idx})">âš¡ QUICK SIM</button>
        <button class="sim-btn" style="padding:10px 22px;font-size:13px;background:#8b4513;color:#ffd" onclick="closeModal();sc256Live(${rj},'${rd}',${idx})">ðŸŽ¬ ADVANCED SIM</button>
      </div>
    </div></div>`;
  setTimeout(()=>{
    const p=winProb(aId,bId,false),pf=x=>(+x).toFixed(1),el=document.getElementById('probBar');
    if(el)el.innerHTML=`<div style="font-family:Bebas Neue;font-size:12px;color:#fff;letter-spacing:2px;text-align:center;margin-bottom:6px">WIN PROBABILITY</div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px">
        <span style="color:#4ecdc4;font-weight:700">${tA.n} ${pf(p.a)}%</span>
        <span style="color:#888">ET / Pens ${pf(p.d)}%</span>
        <span style="color:#ff8888;font-weight:700">${pf(p.b)}% ${tB.n}</span>
      </div>
      <div style="display:flex;height:10px;border-radius:5px;overflow:hidden">
        <div style="width:${p.a}%;background:#4ecdc4"></div><div style="width:${p.d}%;background:#888"></div><div style="width:${p.b}%;background:#ff8888"></div>
      </div>`;
  },50);
}
function sc256StoreResult(sref,r){if(sref)sc256SetResult(sref.ref,sref.rd,sref.idx,r);}
function sc256ShowDetail(ref,rd,idx){
  const slot=sc256Slot(ref),r=(slot.results[rd]||[])[idx];
  if(r&&typeof showMatchModal==='function')showMatchModal(r);
}

// Shown on the Group/Qualifying tabs while the Super Cup (knockout-only) is active.
function sc256KnockoutOnlyNotice(what){
  const mode=(state.sc256&&state.sc256.mode)||sc256Mode();
  const title=mode==='fa'?'FA CUP':(mode==='chaos'?'512 CUP':'SUPER CUP');
  const detail=mode==='fa'
    ? 'a 128-team English club knockout.'
    : (mode==='chaos'
      ? 'a 512-team unseeded knockout.'
      : 'a knockout-only format. Open the bracket to choose All Countries, All Clubs, 512 Cup, or FA Cup.');
  return `<div style="max-width:560px;margin:40px auto;text-align:center;padding:28px;background:#fff;border:1px solid #e0d8c8;border-radius:14px">
    <h2 style="font-family:'Bebas Neue';letter-spacing:2px;color:#1a1a3a">${title}</h2>
    <p style="color:#666;font-size:14px">There is no ${what.toLowerCase()} in this mode; it is ${detail}</p>
    <button onclick="switchTab('bracket')" style="margin-top:10px;padding:10px 24px;border:0;border-radius:8px;background:#1a1a3a;color:#d4a843;font-family:'Bebas Neue';letter-spacing:1px;cursor:pointer">OPEN THE BRACKET</button>
    <div style="margin-top:14px;font-size:12px;color:#999">Switch back to 48 or 64 TEAMS (header button) for the normal World Cup.</div>
  </div>`;
}

// Teams still in the tournament (appeared in a match and never lost one).
function sc256Alive(){
  const s=state.sc256;if(!s)return [];
  const seen=new Set(),lost=new Set();
  const scan=(ms,res)=>{if(!ms)return;ms.forEach((pair,i)=>{if(pair[0])seen.add(pair[0]);if(pair[1])seen.add(pair[1]);const r=(res||[])[i];if(r)lost.add(r.winner===r.tA?r.tB:r.tA);});};
  if(sc256IsFlatMode(s)&&s.chaos){
    sc256FlatRounds(s).forEach(rd=>scan(s.chaos.matches[rd],s.chaos.results[rd]));
    return [...seen].filter(c=>c&&!lost.has(c));
  }
  s.regions.forEach(reg=>SC256_RREGION.forEach(rd=>scan(reg.matches[rd],reg.results[rd])));
  ['FSF','F3','FF'].forEach(rd=>scan(s.finals.matches[rd],s.finals.results[rd]));
  return [...seen].filter(c=>c&&!lost.has(c));
}
// The underdog story: the weakest sides still alive (Set of team codes) â€” highlighted everywhere.
function sc256Underdogs(n){
  const alive=sc256Alive();
  if(alive.length<=8)return new Set();               // no "underdog" once we're down to the elite few
  alive.sort((a,b)=>sc256Str(a)-sc256Str(b));
  return new Set(alive.slice(0,n||6));
}

// Whole-tournament round labels for the LIST view. Each aggregates the same stage across all four
// regions (or a Final-Four round), so the field halves 256 â†’ 128 â†’ 64 â†’ 32 â†’ 16 â†’ 8 â†’ 4 â†’ 2 â†’ 1.
const SC256_GLOBAL=[
  {name:'Round of 256',region:'RO64'},
  {name:'Round of 128',region:'RO32'},
  {name:'Round of 64',region:'RO16'},
  {name:'Round of 32',region:'QF'},
  {name:'Round of 16',region:'SF'},
  {name:'Quarter-finals',region:'RF'},
  {name:'Semi-finals',finals:'FSF'},
  {name:'Final',finals:'FF',third:'F3'}
];

// â”€â”€â”€ Rendering â”€â”€â”€
// One list-view match card. `ref` is a region index (0-3) or 'F' (finals); `tag` optionally shows region.
const SC256_STAGE_META={
  R512:{short:'R512',name:'Round of 512',rank:0},
  R256:{short:'R256',name:'Round of 256',rank:1},
  R128:{short:'R128',name:'Round of 128',rank:2},
  R64:{short:'R64',name:'Round of 64',rank:3},
  R32:{short:'R32',name:'Round of 32',rank:4},
  R16:{short:'R16',name:'Round of 16',rank:5},
  RO64:{short:'R256',name:'Round of 256',rank:1},
  RO32:{short:'R128',name:'Round of 128',rank:2},
  RO16:{short:'R64',name:'Round of 64',rank:3},
  QF:{short:'R32',name:'Round of 32',rank:4},
  SF:{short:'R16',name:'Round of 16',rank:5},
  RF:{short:'QF',name:'Quarter-finals',rank:6},
  FSF:{short:'SF',name:'Semi-finals',rank:7},
  F3:{short:'3RD',name:'Third-place Match',rank:7},
  FF:{short:'Final',name:'Final',rank:8}
};
function sc256RoundMeta(rd){return SC256_STAGE_META[rd]||{short:rd,name:SC256_NAME[rd]||rd,rank:0};}
function sc256Comp(rd){const m=sc256RoundMeta(rd);return 'World Cup Super Cup '+m.name;}
function sc256AnnotateResult(r,ref,rd,idx){
  if(!r)return r;
  const m=sc256RoundMeta(rd);
  r.comp=sc256Comp(rd);
  r.sc256=true;
  r.scStage=m.short;
  r.scStageRank=m.rank;
  r.scRound=rd;
  r.scRef=ref;
  r.scMatchIndex=idx;
  return r;
}
function sc256AllResults(){
  const s=state.sc256;if(!s)return [];
  const out=[];
  if(sc256IsFlatMode(s)&&s.chaos){
    sc256FlatRounds(s).forEach(rd=>(s.chaos.results[rd]||[]).forEach((r,i)=>{if(r&&!r.bye)out.push(sc256AnnotateResult(r,'X',rd,i));}));
    return out;
  }
  ['RO64','RO32','RO16','QF','SF','RF'].forEach(rd=>{
    s.regions.forEach((reg,ri)=>(reg.results[rd]||[]).forEach((r,i)=>{if(r&&!r.bye)out.push(sc256AnnotateResult(r,ri,rd,i));}));
  });
  ['FSF','F3','FF'].forEach(rd=>(s.finals.results[rd]||[]).forEach((r,i)=>{if(r&&!r.bye)out.push(sc256AnnotateResult(r,'F',rd,i));}));
  return out;
}
function sc256Card(ref,rd,i,pair,r,tag){
  const a=pair&&pair[0],b=pair&&pair[1];
  const tA=T[a]||{n:'TBD',f:''},tB=T[b]||{n:'TBD',f:''};
  const winA=r&&r.winner===a,winB=r&&r.winner===b;
  const und=state._sc256Und||new Set();
  const col=(w,code)=>w?'#1f7a41':(und.has(code)?'#c2185b':(r?'#a49a86':'#1a1a3a'));
  const rj=sc256RefArg(ref);
  const playable=!r&&a&&b;
  const mid=r&&r.bye?`<span class="sc-vs">BYE</span>`:(r?`<span class="sc-score">${r.gA}<i>-</i>${r.gB}</span>${r.penA!=null?`<span class="sc-pen">${r.penA}-${r.penB}p</span>`:''}`:`<span class="sc-vs">v</span>`);
  const nm=(code)=>typeof teamDisplayCode==='function'?teamDisplayCode(code):(code||'TBD');
  const focus=typeof conquestFocusClass==='function'?conquestFocusClass(a,b):'';
  let h=`<div class="sc-card${r?' done':''}${(und.has(a)||und.has(b))?' und':''}${focus}"${r&&!r.bye?` onclick="sc256ShowDetail(${rj},'${rd}',${i})"`:''}>`;
  if(tag)h+=`<span class="sc-region-tag">${tag}</span>`;
  h+=`<div class="sc-teams">
      <div class="sc-side" title="${tA.n}">${sc256Flag(a,tA)}<span class="sc-code" style="color:${col(winA,a)};font-weight:${winA?800:600}">${nm(a)}</span></div>
      <div class="sc-mid">${mid}</div>
      <div class="sc-side rt" title="${tB.n}"><span class="sc-code" style="color:${col(winB,b)};font-weight:${winB?800:600}">${nm(b)}</span>${sc256Flag(b,tB)}</div>
    </div>`;
  if(playable)h+=`<div class="sc-btns"><button class="sim-btn" onclick="event.stopPropagation();sc256QuickSim(${rj},'${rd}',${i})">âš¡</button><button class="sim-btn" style="background:#8b4513;color:#ffd" onclick="event.stopPropagation();sc256PreMatch(${rj},'${rd}',${i})">ðŸŽ¬</button></div>`;
  h+=`</div>`;
  return h;
}

// â”€â”€â”€ LIST VIEW (whole-tournament rounds) â”€â”€â”€
function sc256GlobalMatches(g){
  const s=state.sc256,out=[];
  if(g.region)s.regions.forEach((reg,ri)=>{const ms=reg.matches[g.region];if(ms)ms.forEach((pair,i)=>out.push({ref:ri,tag:reg.name,rd:g.region,i,pair,r:(reg.results[g.region]||[])[i]}));});
  else if(g.finals){const ms=s.finals.matches[g.finals];if(ms)ms.forEach((pair,i)=>out.push({ref:'F',tag:'',rd:g.finals,i,pair,r:(s.finals.results[g.finals]||[])[i]}));}
  return out;
}
function sc256GlobalBuilt(g){const s=state.sc256;return g.region?s.regions.some(reg=>reg.matches[g.region]):!!s.finals.matches[g.finals];}
function sc256SimGlobal(gi){
  if(sc256IsFlatMode(state.sc256)){
    const rd=sc256FlatRounds(state.sc256)[gi];
    state._conquestBatch=true;
    if(rd&&state.sc256.chaos.matches[rd])sc256SimRoundSilent('X',rd);
    state._conquestBatch=false;render();if(typeof conquestBatchToast==='function')conquestBatchToast();
    return;
  }
  const g=SC256_GLOBAL[gi];
  state._conquestBatch=true;
  if(g.region)state.sc256.regions.forEach((reg,ri)=>{if(reg.matches[g.region])sc256SimRoundSilent(ri,g.region);});
  if(g.finals&&state.sc256.finals.matches[g.finals])sc256SimRoundSilent('F',g.finals);
  if(g.third&&state.sc256.finals.matches[g.third])sc256SimRoundSilent('F',g.third);
  state._conquestBatch=false;render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}
function renderSC256List(){
  const s=state.sc256;let html='';
  SC256_GLOBAL.forEach((g,gi)=>{
    if(!sc256GlobalBuilt(g))return;
    const matches=sc256GlobalMatches(g);
    const done=matches.length&&matches.every(m=>m.r);
    html+=`<div class="sc-round"><div class="sc-round-head">
        <h2>${g.name.toUpperCase()} <span>${matches.length} match${matches.length>1?'es':''}</span></h2>
        ${done?'<span class="sc-done">âœ“ DONE</span>':`<button class="sim-group-btn" onclick="sc256SimGlobal(${gi})">âš¡ SIM ROUND</button>`}
      </div><div class="sc-grid">`;
    matches.forEach(m=>html+=sc256Card(m.ref,m.rd,m.i,m.pair,m.r,g.region?m.tag:''));
    if(g.third&&s.finals.matches[g.third])s.finals.matches[g.third].forEach((pair,i)=>html+=sc256Card('F',g.third,i,pair,(s.finals.results[g.third]||[])[i],'3rd'));
    html+=`</div></div>`;
  });
  return html;
}

function renderSC512List(){
  const s=state.sc256,slot=s&&s.chaos;let html='';
  if(!slot)return html;
  sc256FlatRounds(s).forEach((rd,ri)=>{
    const ms=slot.matches[rd];if(!ms)return;
    const matches=ms.map((pair,i)=>({ref:'X',tag:'',rd,i,pair,r:(slot.results[rd]||[])[i]}));
    const playable=matches.filter(m=>m.pair[0]&&m.pair[1]);
    const done=matches.length&&matches.every(m=>m.r);
    html+=`<div class="sc-round"><div class="sc-round-head">
        <h2>${sc256RoundMeta(rd).name.toUpperCase()} <span>${playable.length} match${playable.length!==1?'es':''}${matches.length!==playable.length?` · ${matches.length-playable.length} bye${matches.length-playable.length!==1?'s':''}`:''}</span></h2>
        ${done?'<span class="sc-done">DONE</span>':`<button class="sim-group-btn" onclick="sc256SimGlobal(${ri})">SIM ROUND</button>`}
      </div><div class="sc-grid">`;
    matches.forEach(m=>html+=sc256Card(m.ref,m.rd,m.i,m.pair,m.r,''));
    html+=`</div></div>`;
  });
  return html;
}

// â”€â”€â”€ BRACKET VIEW â€” connected trees, exactly like the World Cup bracket (bigger flags, no A/B/C/D chips) â”€â”€â”€
function sc256BFlag(code,t){
  if(!code)return '<span class="bflag-tbd">?</span>';
  const club=typeof isClubTeam==='function'&&isClubTeam(code);
  const chaosClub=club&&state.sc256&&state.sc256.mode==='chaos';
  return `<img class="${club?'club-logo-img ':''}${chaosClub?'sc-club-logo-chaos':''}" src="${flagUrl((t||{}).f)}" onerror="this.onerror=null;this.src='${SC256_FALLBACK_FLAG}'">`;
}
// One bracket-match box (`.bm`). `ref` = region index or 'F'.
function sc256BM(ref,key,mi,mirror){
  const slot=sc256Slot(ref),ms=slot.matches[key]||[],res=slot.results[key]||[];
  const pair=ms[mi]||[],a=pair[0]||null,b=pair[1]||null;
  if(!a&&!b)return `<div class="bm empty${mirror?' mirror':''}"></div>`;
  const r=res[mi],playable=!r&&a&&b,rj=sc256RefArg(ref);
  const tA=T[a]||{n:'TBD',f:''},tB=T[b]||{n:'TBD',f:''};
  const wA=r&&r.winner===a,wB=r&&r.winner===b;
  const und=state._sc256Und||new Set();
  const row=(code,t,win,lose,score)=>`<div class="bt ${win?'w':''}${lose?'l':''}${code?'':' tbd'}${code&&und.has(code)?' und':''}" title="${t.n}">${sc256BFlag(code,t)}<span class="bn">${typeof teamDisplayCode==='function'?teamDisplayCode(code):(code||'TBD')}</span><span class="bs">${score}</span></div>`;
  return `<div class="bm ${r&&!r.bye?'played':''}${mirror?' mirror':''}"${r&&!r.bye?` onclick="sc256ShowDetail(${rj},'${key}',${mi})"`:''}>
    ${row(a,tA,wA,r&&!wA,r?r.gA:'')}
    ${row(b,tB,wB,r&&!wB,r?r.gB:'')}
    ${r&&r.penA!=null?`<div class="bpen">${r.penA}â€“${r.penB} pens</div>`:''}
    ${playable?`<div class="bm-actions"><button onclick="event.stopPropagation();sc256QuickSim(${rj},'${key}',${mi})">âš¡ SIM</button><button onclick="event.stopPropagation();sc256PreMatch(${rj},'${key}',${mi})">ðŸŽ¬ LIVE</button></div>`:''}
  </div>`;
}
function sc256TreeCol(ref,key,count,side){
  const half=count/2,start=side==='left'?0:half,mirror=side==='right';
  let h=`<div class="bracket-col">`;
  if(half>=2){for(let i=0;i<half;i+=2)h+=`<div class="bracket-pair ${side}">`+sc256BM(ref,key,start+i,mirror)+sc256BM(ref,key,start+i+1,mirror)+`</div>`;}
  else h+=`<div class="bracket-single">`+sc256BM(ref,key,start,mirror)+`</div>`;
  h+=`</div>`;return h;
}
// Region round â†’ whole-tournament label (per user: R256/R128/â€¦, never starting at "R64").
const SC256_TREE_COLS=[{key:'RO64',label:'R256',count:32},{key:'RO32',label:'R128',count:16},{key:'RO16',label:'R64',count:8},{key:'QF',label:'R32',count:4},{key:'SF',label:'R16',count:2}];
function sc256BracketStyle(){return `<style>
  .bracket-scroll{overflow-x:auto;padding:14px 0 8px;background:#f4eedf;border-radius:14px;zoom:.74}
  .bracket-wrap{position:relative;display:flex;align-items:stretch;justify-content:flex-start;min-width:max-content;padding:8px 0;gap:0}
  .bracket-col{display:flex;flex-direction:column;justify-content:space-around;min-width:122px;padding:0 5px}
  .bracket-pair{display:flex;flex-direction:column;justify-content:center;flex:1;position:relative;padding:5px 0}
  .bracket-pair.left::after{content:'';position:absolute;right:-6px;top:25%;height:50%;width:6px;border:2px solid rgba(26,26,58,.5);border-left:none;border-radius:0 8px 8px 0}
  .bracket-pair.right::before{content:'';position:absolute;left:-6px;top:25%;height:50%;width:6px;border:2px solid rgba(26,26,58,.5);border-right:none;border-radius:8px 0 0 8px}
  .bracket-single{display:flex;flex-direction:column;justify-content:center;flex:1;padding:5px 0}
  .bm{background:#fff;border:1px solid #e4dcc8;border-radius:9px;overflow:hidden;margin:5px 0;box-shadow:0 2px 6px rgba(26,26,58,.09);transition:transform .18s,box-shadow .18s}
  .bm.played{cursor:pointer}.bm.played:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 6px 16px rgba(212,168,67,.3);border-color:#d4a843}
  .bm.empty{background:#fbf8f1;border:1.5px solid #e7dfce;min-height:64px}
  .bt{display:flex;align-items:center;gap:8px;padding:6px 9px;border-bottom:1px solid #f0e8d6;transition:all .3s}
  .bt:last-child{border-bottom:none}.bm.mirror .bt{flex-direction:row-reverse}
  .bt img{width:35px!important;height:35px!important;object-fit:cover;border-radius:5px;border:1px solid #e1d8c4;box-shadow:0 1px 2px rgba(0,0,0,.15);flex:none}
  .bt .bn{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:'Microgramma Ext','Eurostile Ext','Bebas Neue',sans-serif;font-weight:700;font-size:14px;letter-spacing:.3px;color:#1a1a3a}
  .bt .bs{font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:15px;min-width:14px;text-align:center;color:#1a1a3a;flex:none}
  .bt.w{background:linear-gradient(90deg,rgba(45,133,67,.18),transparent);box-shadow:inset -4px 0 0 #2d8543}
  .bm.mirror .bt.w{background:linear-gradient(270deg,rgba(45,133,67,.18),transparent);box-shadow:inset 4px 0 0 #2d8543}
  .bt.w .bn{color:#15602e}.bt.l{opacity:.5}.bt.l img{filter:grayscale(.65)}
  .bt.tbd .bn{color:#b8ad90;font-style:italic;letter-spacing:1px}
  .bt.und{background:linear-gradient(90deg,rgba(233,105,180,.16),transparent)}.bm.mirror .bt.und{background:linear-gradient(270deg,rgba(233,105,180,.16),transparent)}.bt.und .bn{color:#c2185b}
  .bflag-tbd{display:inline-flex;align-items:center;justify-content:center;width:35px;height:35px;flex:none;border-radius:5px;background:#b9b3a6;color:#fff;font:700 17px 'Microgramma Ext','Bebas Neue',sans-serif}
  .bpen{text-align:center;font-size:9px;color:#b5651d;background:#fff4ea;padding:2px;font-family:'Microgramma Ext','Bebas Neue',sans-serif;letter-spacing:1px}
  .bm-actions{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:4px;background:#f3ecdb}.bm-actions button{border:0;border-radius:4px;padding:4px;background:#1a1a3a;color:#d4a843;font:8px 'Microgramma Ext','Bebas Neue',sans-serif;letter-spacing:.6px;cursor:pointer}.bm-actions button:nth-child(2){background:#8b4513;color:#fff1c9}.bm-actions button:hover{filter:brightness(1.2)}
  .bracket-header{font-family:'Microgramma Ext','Eurostile Ext','Bebas Neue',sans-serif;display:flex;justify-content:flex-start;padding:0 5px;margin-bottom:4px;font-size:10px;letter-spacing:1.4px;min-width:max-content}
  .bracket-header span{min-width:122px;text-align:center;color:#8a8270;padding:4px 0;margin:0 3px}
  .bracket-header span.final-label{color:#b8901f;font-size:12px;font-weight:700;min-width:150px}
  .bracket-center{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:150px;padding:0 6px}
  .bracket-center .bfinal-label{font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:12px;letter-spacing:3px;color:#d4a843;margin-bottom:5px;text-align:center}
  .bfinal{width:100%}.bfinal .bm{border:2px solid #d4a843;box-shadow:0 0 22px rgba(212,168,67,.35)}.bfinal .bt{padding:9px 11px}
  .bbronze-label{margin-top:16px;font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:10px;color:#9a8550;letter-spacing:2px;text-align:center}
  .bbronze{width:100%}.bbronze .bm{border:1.5px solid #cdab63}
</style>`;}
function renderSC256RegionBracketTree(idx){
  const reg=state.sc256.regions[idx];
  const head=`<div class="sc-region-head">
    <div class="sc-region-title">REGION ${reg.name} BRACKET</div>
    <button class="sim-btn" style="padding:6px 14px;background:#2a2a5a;color:#ddd" onclick="sc256SimRegion(${idx})">âš¡ SIM WHOLE REGION</button>
    ${reg.winner?`<span class="sc-region-win">${sc256Flag(reg.winner,T[reg.winner])} ðŸ… ${T[reg.winner].n.toUpperCase()}</span>`:''}
  </div>`;
  const hSpan=t=>`<span>${t}</span>`;
  const header=SC256_TREE_COLS.map(c=>hSpan(c.label)).join('')+`<span class="final-label">QF</span>`+SC256_TREE_COLS.slice().reverse().map(c=>hSpan(c.label)).join('');
  const left=SC256_TREE_COLS.map(c=>sc256TreeCol(idx,c.key,c.count,'left')).join('');
  const right=SC256_TREE_COLS.slice().reverse().map(c=>sc256TreeCol(idx,c.key,c.count,'right')).join('');
  const center=`<div class="bracket-center"><div class="bfinal-label">REGIONAL FINAL</div><div class="bfinal">${sc256BM(idx,'RF',0,false)}</div></div>`;
  return head+sc256BracketStyle()+`<div class="bracket-scroll"><div class="bracket-header">${header}</div><div class="bracket-wrap">${left}${center}${right}</div></div>`;
}
function renderSC256Finals(){
  const s=state.sc256,f=s.finals;
  let html=`<div class="sc-region-title" style="margin-bottom:10px">ðŸ† FINAL FOUR â€” REGIONAL CHAMPIONS</div>`;
  html+=`<div class="sc-ff-strip">`+s.regions.map(r=>`<div class="sc-ff-region${r.winner?' won':''}"><small>REGION ${r.name}</small><b>${r.winner?T[r.winner].n:'â€” TBD â€”'}</b></div>`).join('')+`</div>`;
  if(!f.matches.FSF){html+=`<div style="text-align:center;padding:24px;color:#888;font-size:14px">Win all four regional brackets to unlock the Final Four.</div>`;return html;}
  html+=`<div style="margin:10px 0"><button class="sim-btn" style="padding:8px 20px;background:#1a1a3a;color:#d4a843" onclick="sc256SimFinals()">âš¡ SIMULATE THE FINAL FOUR</button></div>`;
  const header=`<span>SEMI-FINAL</span><span class="final-label">FINAL</span><span>SEMI-FINAL</span>`;
  const wrap=`<div class="bracket-scroll"><div class="bracket-header" style="min-width:520px">${header}</div><div class="bracket-wrap" style="min-width:520px">
    <div class="bracket-col"><div class="bracket-single">${sc256BM('F','FSF',0,false)}</div></div>
    <div class="bracket-center"><div class="bfinal-label">GRAND FINAL</div><div class="bfinal">${sc256BM('F','FF',0,false)}</div>${f.matches.F3?`<div class="bbronze-label">ðŸ¥‰ BRONZE FINAL</div><div class="bbronze">${sc256BM('F','F3',0,false)}</div>`:''}</div>
    <div class="bracket-col"><div class="bracket-single">${sc256BM('F','FSF',1,true)}</div></div>
  </div></div>`;
  return html+sc256BracketStyle()+wrap;
}

function sc256FlatCanBracket(){
  const s=state.sc256,slot=s&&s.chaos;
  return !!(slot&&slot.matches&&slot.matches.R32);
}
function sc256FlatTreeCol(key,count,side){
  const half=count/2,start=side==='left'?0:half,mirror=side==='right';
  let h='<div class="bracket-col">';
  if(half>=2){
    for(let i=0;i<half;i+=2)h+=`<div class="bracket-pair ${side}">`+sc256BM('X',key,start+i,mirror)+sc256BM('X',key,start+i+1,mirror)+`</div>`;
  }else h+=`<div class="bracket-single">`+sc256BM('X',key,start,mirror)+`</div>`;
  h+='</div>';
  return h;
}
function renderSCFlatBracketTree(){
  const s=state.sc256,slot=s&&s.chaos;
  if(!slot)return '';
  if(!sc256FlatCanBracket()){
    return `<div class="sc-round"><div style="text-align:center;padding:28px;color:#777">Bracket view unlocks when the Round of 32 is reached.</div></div>`;
  }
  const cols=[{key:'R32',label:'R32',count:16},{key:'R16',label:'R16',count:8},{key:'QF',label:'QF',count:4},{key:'SF',label:'SF',count:2}];
  const hSpan=t=>`<span>${t}</span>`;
  const header=cols.map(c=>hSpan(c.label)).join('')+`<span class="final-label">FINAL</span>`+cols.slice().reverse().map(c=>hSpan(c.label)).join('');
  const left=cols.map(c=>sc256FlatTreeCol(c.key,c.count,'left')).join('');
  const right=cols.slice().reverse().map(c=>sc256FlatTreeCol(c.key,c.count,'right')).join('');
  const center=`<div class="bracket-center"><div class="bfinal-label">${s.mode==='fa'?'FA CUP FINAL':'GRAND FINAL'}</div><div class="bfinal">${sc256BM('X','FF',0,false)}</div></div>`;
  const head=`<div class="sc-region-head">
    <div class="sc-region-title">${s.mode==='fa'?'FA CUP':'512 CUP'} BRACKET</div>
    <button class="sim-btn" style="padding:6px 14px;background:#2a2a5a;color:#ddd" onclick="sc256SimAll()">SIM TO CHAMPION</button>
    ${s.champion?`<span class="sc-region-win">${sc256Flag(s.champion,T[s.champion])} ${T[s.champion].n.toUpperCase()}</span>`:''}
  </div>`;
  return head+sc256BracketStyle()+`<div class="bracket-scroll"><div class="bracket-header">${header}</div><div class="bracket-wrap">${left}${center}${right}</div></div>`;
}

function renderSuperCup256(){
  if(!state.sc256||!state.sc256.built)sc256Build();
  const s=state.sc256;
  const mode=s.mode||sc256Mode();
  if(!state.sc256View)state.sc256View='list';
  const und=sc256Underdogs(6);state._sc256Und=und;
  let html='';
  if(s.champion){
    const t=T[s.champion];
    html+=`<div class="champion-banner">
      <img src="${flagUrl(t.f)}" onerror="this.onerror=null;this.src='${SC256_FALLBACK_FLAG}'">
      <h2>ðŸ† ${t.n.toUpperCase()} ðŸ†</h2>
      <div class="sub">${mode==='fa'?'FA CUP WINNERS':(mode==='chaos'?'512 CUP CHAMPIONS':'256 SUPER CUP CHAMPIONS')}</div>
    </div>`;
  }
  const flat=sc256IsFlatMode(s);
  const simLabel=mode==='fa'?'FA CUP':(mode==='chaos'?'512 CUP':'SUPER CUP');
  const redrawLabel=mode==='fa'?'FA CUP':(mode==='chaos'?'512 CUP':'256 FIELD');
  const summary=mode==='fa'
    ? `${s.actualCount||128} ENGLISH CLUBS Â· FA CUP Â· STARTS ROUND OF 128`
    : (mode==='chaos'
      ? '512 TEAMS Â· UNSEEDED KNOCKOUT'
      : `${s.actualCount||256} TEAMS Â· ${sc256ModeLabel(mode)} Â· 4 REGIONS OF 64 â†’ FINAL FOUR`);
  html+=`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
    <button class="sim-btn" style="padding:8px 18px;background:linear-gradient(135deg,#d4a843,#e8c76c);color:#1a1330;font-weight:700" onclick="sc256SimAll()">ðŸŽ² SIMULATE ENTIRE ${simLabel}</button>
    <button class="sim-btn" style="padding:8px 18px;background:#1a5c3a;color:#ffd" onclick="sc256Reset()">ðŸ”€ REDRAW ${redrawLabel}</button>
    <span style="align-self:center;font-size:11px;color:#888;font-family:'Bebas Neue';letter-spacing:1.5px">${summary}</span>
  </div>`;
  html+=`<div style="display:flex;gap:5px;flex-wrap:wrap;margin:-4px 0 14px">
    ${['countries','clubs','chaos','fa'].map(m=>`<button class="sim-btn" style="padding:7px 14px;background:${mode===m?'#1a1a3a':'#eee7da'};color:${mode===m?'#d4a843':'#5b5570'}" onclick="sc256SetMode('${m}')">${sc256ModeLabel(m)}</button>`).join('')}
  </div>`;
  if(und.size){
    const chips=[...und].sort((a,b)=>sc256Str(a)-sc256Str(b)).map(c=>{const t=T[c]||{n:c,f:''};return `<span class="sc-und-chip">${sc256Flag(c,t)}${t.n}<i>${Math.round(sc256Str(c))}</i></span>`;}).join('');
    html+=`<div class="sc-underdog-banner"><b>UNDERDOG STORY</b><span>lowest-ranked sides still standing:</span>${chips}</div>`;
  }
  const runs=sc256BestRuns(6);
  if(runs.length){
    html+=`<div class="sc-runs-panel"><div class="sc-runs-title"><b>BEST RUNS SO FAR</b><span>form, stage reached, opponent strength, and upset wins</span></div><div class="sc-runs-grid">`;
    runs.forEach((r,i)=>{
      const t=T[r.id]||{n:r.id,f:''},stage=r.stage?sc256RoundMeta(Object.keys(SC256_STAGE_META).find(k=>SC256_STAGE_META[k].short===r.stage)||r.stage).name:'Opening round';
      const note=r.biggest?`Best upset: ${T[r.biggest.opp]?.n||r.biggest.opp} (+${Math.round(r.biggest.gap)})`:`Avg opp ${Math.round(r.avgOpp||0)} OVR`;
      html+=`<div class="sc-run-card ${i===0?'top':''}" onclick="showTeam('${r.id}')">
        <span class="sc-run-rank">${i+1}</span>${sc256Flag(r.id,t)}
        <div><b>${t.n}</b><small>${stage}${r.alive?' Â· still alive':''}</small><em>${note}</em></div>
        <strong>${r.w}-${r.l}<small>${r.gd>0?'+':''}${r.gd}</small></strong>
      </div>`;
    });
    html+=`</div></div>`;
  }
  if(flat){
    const canBracket=sc256FlatCanBracket();
    if(state.sc256View==='bracket'&&!canBracket)state.sc256View='list';
    html+=`<div style="display:flex;gap:4px;margin-bottom:14px">
      <button class="sim-btn" style="padding:8px 18px;${state.sc256View==='list'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.sc256View='list';render()">ðŸ“‹ LIST VIEW</button>
      <button class="sim-btn" ${canBracket?'':'disabled'} style="padding:8px 18px;${state.sc256View==='bracket'?'background:#1a1a3a;color:#d4a843':(canBracket?'background:#ddd;color:#666':'background:#eee;color:#aaa;cursor:not-allowed')}" onclick="${canBracket?`state.sc256View='bracket';render()`:'return false'}">ðŸ† BRACKET VIEW</button>
    </div>`;
    html+=(state.sc256View==='bracket')?renderSCFlatBracketTree():renderSC512List();
    return html;
  }
  html+=`<div style="display:flex;gap:4px;margin-bottom:14px">
    <button class="sim-btn" style="padding:8px 18px;${state.sc256View==='list'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.sc256View='list';render()">ðŸ“‹ LIST VIEW</button>
    <button class="sim-btn" style="padding:8px 18px;${state.sc256View==='bracket'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.sc256View='bracket';render()">ðŸ† BRACKET VIEW</button>
  </div>`;
  if(state.sc256View==='bracket'){
    const tab=state.sc256Tab||'A';
    html+=`<div class="group-tabs sc-tabs">`+
      ['A','B','C','D'].map(r=>{const reg=s.regions['ABCD'.indexOf(r)];return `<button class="${tab===r?'active':''}" onclick="state.sc256Tab='${r}';render()">REGION ${r}${reg.winner?' ðŸ…':''}</button>`}).join('')+
      `<button class="${tab==='FF'?'active':''}" onclick="state.sc256Tab='FF';render()">ðŸ† FINAL FOUR${s.champion?' âœ“':''}</button></div>`;
    html+=(tab==='FF')?renderSC256Finals():renderSC256RegionBracketTree('ABCD'.indexOf(tab));
  }else{
    html+=renderSC256List();
  }
  return html;
}
