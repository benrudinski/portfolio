// ═══════════════════════════════════════════════════════════════
// SIMULATION ENGINE
// App state, RNG/match sim, standings, bracket generation,
// knockout actions, achievements, awards, advanced sim, betting.
// ═══════════════════════════════════════════════════════════════

// ═══ BETTING SYSTEM ═══

// ═══ ACHIEVEMENTS ═══
const ACHIEVEMENTS={
  giant_killer:{name:"Giant Killer",desc:"A team 30+ OVR lower wins",icon:"⚔️",color:"#cc3333"},
  clean_sweep:{name:"Clean Sweep",desc:"Win all group stage matches",icon:"🧹",color:"#2d8543"},
  heartbreak:{name:"Heartbreak",desc:"Lose on penalties in the Final",icon:"💔",color:"#cc3399"},
  seven_one:{name:"The 7-1",desc:"Score 7+ goals in a match",icon:"7️⃣",color:"#d4a843"},
  golden_gen:{name:"Golden Generation",desc:"Same team wins 3+ tournaments",icon:"👑",color:"#ffd700"},
  hat_trick:{name:"Hat-Trick Hero",desc:"A player scores 3+ in one match",icon:"🎩",color:"#8b4513"},
  red_mist:{name:"Red Mist",desc:"2+ red cards in one match",icon:"🟥",color:"#ff0000"},
  comeback:{name:"Great Escape",desc:"Win from 2+ goals down",icon:"🔄",color:"#4ecdc4"},
  perfect_pen:{name:"Perfect 5",desc:"Score all 5 penalties in shootout",icon:"🎯",color:"#6a5acd"},
  underdog:{name:"Cinderella Story",desc:"Team 40+ OVR lower reaches SF",icon:"✨",color:"#ff69b4"},
  nil_nil:{name:"Snoozefest",desc:"A 0-0 draw happens",icon:"😴",color:"#888888"},
  last_gasp:{name:"Last Gasp",desc:"Goal scored in 90+4 or later",icon:"⏰",color:"#ff8c00"},
  own_goal_chaos:{name:"Wrong Net",desc:"An own goal decides a match",icon:"🙈",color:"#9932cc"},
  var_drama:{name:"VAR Drama",desc:"A goal disallowed by VAR",icon:"📺",color:"#4488cc"},
  double_figures:{name:"Cricket Score",desc:"Combined 10+ goals in a match",icon:"🏏",color:"#006400"},
  host_wins:{name:"Home Glory",desc:"Host nation wins their World Cup",icon:"🏠",color:"#1a5c3a"},
  group_of_death:{name:"Survived",desc:"Qualify from a group with avg OVR 75+",icon:"💀",color:"#4a0a0a"},
  keeper_hero:{name:"Wall",desc:"A team wins with 0 shots on target conceded",icon:"🧱",color:"#555"},
  five_star:{name:"5-Star Rating",desc:"Win a match 5-0 or better",icon:"⭐",color:"#f0c040"},
  marathon:{name:"Marathon Man",desc:"A match goes to penalty shootout after ET",icon:"🏃",color:"#2196F3"}
};
// ═══════════════════════════════════════════════════════════════
// UNDERDOG TRACKER
// ═══════════════════════════════════════════════════════════════
const ROUND_LABEL={'R32':'Round of 32','R16':'Round of 16','QF':'quarter-finals','SF':'semi-finals','F':'the final','3RD':'third place'};
const ROUND_ORDINAL={'R32':'reaching the Round of 32','R16':'reaching the Round of 16','QF':'reaching the quarter-finals','SF':'reaching the semi-finals','F':'reaching the final','3RD':'reaching third place'};
function underdogExitRound(team,rounds){
  for(const rd of rounds){
    const lost=(state.knockout.results[rd]||[]).some(r=>r&&r.winner!==team&&(r.tA===team||r.tB===team));
    if(lost)return rd;
  }
  return null;
}
function underdogReachedRound(winRound,rounds){
  const next=rounds[rounds.indexOf(winRound)+1];
  return next||winRound;
}

function detectUnderdogStories(){
  const stories=[];
  const rounds=['R32','R16','QF','SF','F'];
  rounds.forEach(rd=>{
    const results=state.knockout.results[rd]||[];
    results.forEach(r=>{
      if(!r)return;
      const winner=r.winner;if(!winner)return;
      const loser=winner===r.tA?r.tB:r.tA;
      const wOvr=(T[winner]||{}).ovr||50;
      const lOvr=(T[loser]||{}).ovr||50;
      const gap=lOvr-wOvr;
      if(gap>=15){
        // Check if this team has had a cumulative run (beat multiple higher-ranked teams)
        const wName=(T[winner]||{}).n||winner;
        const lName=(T[loser]||{}).n||loser;
        const wFlag=T[winner]?flagUrl(T[winner].f):'';
        // Count upsets by this team so far
        let upsetCount=0;let notable=[];
        rounds.slice(0,rounds.indexOf(rd)+1).forEach(pr=>{
          (state.knockout.results[pr]||[]).forEach(pr2=>{
            if(!pr2||pr2.winner!==winner)return;
            const pLoser=winner===pr2.tA?pr2.tB:pr2.tA;
            const pGap=(T[pLoser]||{}).ovr-(T[winner]||{}).ovr;
            if(pGap>=10){upsetCount++;notable.push((T[pLoser]||{}).n||pLoser)}
          });
        });
        // Also check group stage wins vs stronger opponents
        Object.values(state.groupResults).forEach(grs=>{
          grs.forEach(gr=>{
            if(gr.winner!==winner)return;
            const pLoser=winner===gr.tA?gr.tB:gr.tA;
            const pGap=(T[pLoser]||{}).ovr-(T[winner]||{}).ovr;
            if(pGap>=15)notable.push((T[pLoser]||{}).n||pLoser);
          });
        });
        // Build narrative. Once the team is knocked out, show that exit round instead of the last
        // round they won; while alive, show the round their latest upset sent them into.
        let narrative;
        const displayRd=underdogExitRound(winner,rounds)||underdogReachedRound(rd,rounds);
        const destLabel=ROUND_ORDINAL[displayRd]||ROUND_LABEL[displayRd]||displayRd;
        if(notable.length>=2){
          narrative=`${wName} have shocked the world, beating ${notable.slice(0,-1).join(', ')} and ${notable[notable.length-1]} on their way to ${destLabel}.`;
        } else {
          narrative=`${wName} pull off a massive upset, defeating ${lName} (OVR ${lOvr}) and ${destLabel}.`;
        }
        // Check if first time this team reached this stage (lifetime)
        const lt=typeof loadLifetime==='function'?loadLifetime():{};
        const teamLt=(lt.teams||{})[winner]||{};
        const stageKey={R32:'r32',R16:'r16',QF:'qf',SF:'sf',F:'finals'}[rd];
        const isHistoric=stageKey&&!(teamLt[stageKey]>0);
        if(isHistoric)narrative+=` For the first time in their history.`;
        stories.push({winner,loser,gap,rd:displayRd,winRd:rd,narrative,flag:wFlag,upsetCount});
      }
    });
  });
  // Deduplicate: only keep the deepest story per underdog team
  const seen={};
  return stories.filter(s=>{
    if(seen[s.winner]&&rounds.indexOf(seen[s.winner])>=rounds.indexOf(s.rd))return false;
    seen[s.winner]=s.rd;return true;
  });
}

// Track achievement details

function unlockAchievement(key,detail){
  if(!state.achievements[key]){
    state.achievements[key]=true;
    state.achievementDetails[key]=detail||'';
    // Popup notification
    const a=ACHIEVEMENTS[key];if(!a)return;
    const popup=document.createElement('div');
    popup.style.cssText='position:fixed;top:20px;right:20px;z-index:9999;background:#1a1a3a;border:2px solid '+a.color+';border-radius:12px;padding:16px 24px;color:#fff;font-family:Bebas Neue;animation:bracketReveal 0.4s ease,glowPulse 1s ease 2;box-shadow:0 8px 30px rgba(0,0,0,0.5)';
    popup.innerHTML='<div style="font-size:10px;color:'+a.color+';letter-spacing:2px">ACHIEVEMENT UNLOCKED</div><div style="font-size:20px;margin:4px 0">'+a.icon+' '+a.name+'</div><div style="font-size:11px;color:#888">'+a.desc+'</div>';
    document.body.appendChild(popup);
    setTimeout(()=>popup.remove(),3500);
  }
}

// ── CONQUEROR MODE: after a win, the winner signs the loser's best upgrade and sends their worst
// player the other way (scope 'all' = every team; 'team' = only your chosen side conquers). ──
function conquestDifficulty(){const d=(state.conqueror&&state.conqueror.difficulty)||'easy';return ['easy','medium','hard'].includes(d)?d:'easy'}
function conquestHardOn(){return !!(state.conqueror&&state.conqueror.on&&conquestDifficulty()==='hard')}
function conquestEasyOn(){return !!(state.conqueror&&state.conqueror.on&&conquestDifficulty()==='easy')}
function conquestEnsure(){
  state.conquest=state.conquest||{log:[]};
  state.conquest.log=state.conquest.log||[];
  state.conquest.steals=state.conquest.steals||[];
  state.conquest.streaks=state.conquest.streaks||{};
  return state.conquest;
}
function conquestScopeAllows(W,L,kind){
  const cq=state.conqueror;if(!cq||!cq.on)return false;
  if(cq.scope!=='team')return true;
  if(!cq.teamId)return false;
  if(kind==='normal')return W===cq.teamId;
  return W===cq.teamId||L===cq.teamId;
}
function conquestPairKey(a,b){return a<b?a+'|'+b:b+'|'+a}
function conquestTeamName(id){return(T[id]&&T[id].n)||(ALL_NATIONS[id]&&ALL_NATIONS[id][0])||id}
function conquestTeamFlag(id){return(T[id]&&T[id].f)||(ALL_NATIONS[id]&&ALL_NATIONS[id][1])||'xx'}
function conquestActiveSteal(thief,origin){
  const c=conquestEnsure();
  for(let i=c.steals.length-1;i>=0;i--){const s=c.steals[i];if(s&&s.active&&s.thief===thief&&s.origin===origin)return s}
  return null;
}
function conquestRegisterSteal(thief,origin,up,reason){
  const c=conquestEnsure();
  (c.steals||[]).forEach(s=>{if(s.active&&s.player===up.inPlayer.name){s.active=false;s.movedOn=Date.now()}});
  c.steals.push({id:'cs_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),active:true,thief,origin,player:up.inPlayer.name,pos:up.pos,ovr:Math.round(up.inPlayer.ovr),reason:reason||'steal',ts:Date.now()});
  if(c.steals.length>160)c.steals=c.steals.slice(-160);
}
function conquestUpdateStreak(W,L){
  const c=conquestEnsure(),key=conquestPairKey(W,L),cur=c.streaks[key]||{};
  const count=cur.winner===W?(cur.count||0)+1:1;
  c.streaks[key]={winner:W,loser:L,count,updated:Date.now()};
  return c.streaks[key];
}
function conquestDuelInfo(a,b){
  if(!conquestHardOn()||!a||!b)return null;
  if(state.conqueror.scope==='team'&&state.conqueror.teamId&&a!==state.conqueror.teamId&&b!==state.conqueror.teamId)return null;
  const rAB=conquestActiveSteal(a,b),rBA=conquestActiveSteal(b,a);
  const c=conquestEnsure(),st=c.streaks[conquestPairKey(a,b)],notes=[];
  if(rAB)notes.push({type:'reclaim',team:b,against:a,player:rAB.player,text:conquestTeamName(b)+' can reclaim '+rAB.player+' if they win'});
  if(rBA)notes.push({type:'reclaim',team:a,against:b,player:rBA.player,text:conquestTeamName(a)+' can reclaim '+rBA.player+' if they win'});
  if(st&&st.count>=2){const victim=st.winner===a?b:a;notes.push({type:'streak',team:st.winner,against:victim,count:st.count,text:conquestTeamName(st.winner)+' has '+st.count+' straight vs '+conquestTeamName(victim)+' - next win steals a player'});}
  return notes.length?notes:null;
}
function applyConquest(r){
  if(!r||r._conq)return null;
  const cq=state.conqueror;if(!cq||!cq.on)return null;
  const shootoutWin=r.gA===r.gB&&r.penA!=null&&r.winner;
  if(r.gA===r.gB&&!(conquestEasyOn()&&shootoutWin))return null;
  const W=r.winner||(r.gA>r.gB?r.tA:r.gB>r.gA?r.tB:null);
  if(!W)return null;
  const L=(W===r.tA)?r.tB:r.tA;
  if(!conquestScopeAllows(W,L,'hard'))return null;
  r._conq=true;
  const hard=conquestHardOn(),entries=[];
  const mk=type=>({type:type||'steal',ts:Date.now(),W,L,wName:conquestTeamName(W),lName:conquestTeamName(L),wf:conquestTeamFlag(W),lf:conquestTeamFlag(L),score:r.gA+'-'+r.gB+(shootoutWin?' pens '+r.penA+'-'+r.penB:'')});
  if(hard){
    const reclaim=conquestActiveSteal(L,W);
    if(reclaim&&typeof conquestReturnPlayer==='function'){
      const ret=conquestReturnPlayer(L,W,reclaim.player);
      if(ret){
        reclaim.active=false;reclaim.returnedTs=Date.now();reclaim.returnedBy=W;
        const e=mk('return');e.inName=ret.inPlayer.name;e.inOvr=Math.round(ret.inPlayer.ovr);e.outName=ret.outPlayer.name;e.outOvr=Math.round(ret.outPlayer.ovr);e.delta=ret.delta;e.pos=ret.pos;e.reclaimFrom=L;
        entries.push(e);
      }
    }
  }
  if(!entries.length&&conquestScopeAllows(W,L,'normal')){
    const up=(typeof conquestBestUpgrade==='function')?conquestBestUpgrade(W,L):null;
    const entry=mk('steal');
    if(up){
      entry.inName=up.inPlayer.name;entry.inOvr=Math.round(up.inPlayer.ovr);
      entry.outName=up.outPlayer.name;entry.outOvr=Math.round(up.outPlayer.ovr);
      entry.delta=up.delta;entry.pos=up.pos;
      if(typeof conquestSwap==='function'&&conquestSwap(W,L,up.inPlayer.name,up.outPlayer.name)){
        if(hard)conquestRegisterSteal(W,L,up,'win');
      }else entry.skipped=true;
    }else entry.skipped=true;
    entries.push(entry);
  }
  if(hard){
    const st=conquestUpdateStreak(W,L);
    if(st.count>=3&&conquestScopeAllows(W,L,'hard')){
      const up=(typeof conquestBestUpgrade==='function'&&conquestBestUpgrade(W,L))||(typeof conquestForcedSteal==='function'&&conquestForcedSteal(W,L));
      const e=mk('streak');e.streakCount=st.count;
      if(up){
        e.inName=up.inPlayer.name;e.inOvr=Math.round(up.inPlayer.ovr);e.outName=up.outPlayer.name;e.outOvr=Math.round(up.outPlayer.ovr);
        e.delta=up.delta;e.pos=up.pos;e.forced=!!up.forced;
        if(typeof conquestSwap==='function'&&conquestSwap(W,L,up.inPlayer.name,up.outPlayer.name))conquestRegisterSteal(W,L,up,'three_streak');
        else e.skipped=true;
      }else e.skipped=true;
      entries.push(e);st.count=0;
    }
  }
  const c=conquestEnsure();
  entries.forEach(e=>c.log.unshift(e));if(c.log.length>250)c.log.length=250;
  r.conquest=(r.conquest||[]).concat(entries);
  if(!state._conquestBatch){
    const top=entries.find(e=>!e.skipped)||entries[0];
    if(!top)return null;
    const msg=
      top.type==='return'?`<b>${top.wName}</b> reclaimed <b>${top.inName}</b> from ${top.lName}`:
      top.type==='streak'&&!top.skipped?`<b>${top.wName}</b> won the hard-mode duel and stole <b>${top.inName}</b>`:
      top.skipped?`<b>${top.wName}</b> won - no conquest upgrade available`:
      `<b>${top.wName}</b> signed <b>${top.inName}</b> (${top.delta>0?'+':''}${top.delta}) from ${top.lName}`;
    if(typeof conquestToast==='function')setTimeout(()=>{try{conquestToast(msg)}catch(e){}},40);
    else if(typeof showConquestReveal==='function')setTimeout(()=>{try{showConquestReveal(top)}catch(e){}},40);
  }
  return entries[0]||null;
}
function checkAchievements(r){
  if(!r)return;
  if(state.conqueror&&state.conqueror.on&&typeof applyConquest==='function')applyConquest(r);
  const ovrA=(T[r.tA].a+T[r.tA].m+T[r.tA].d)/3;
  const ovrB=(T[r.tB].a+T[r.tB].m+T[r.tB].d)/3;
  const w=r.winner;
  if(w&&Math.abs(ovrA-ovrB)>=30)unlockAchievement('giant_killer',T[w].n+' upset!');
  if(r.gA>=7||r.gB>=7)unlockAchievement('seven_one',T[r.tA].n+' '+r.gA+'-'+r.gB+' '+T[r.tB].n);
  if(r.gA>=5&&r.gB===0)unlockAchievement('five_star',T[r.tA].n+' '+r.gA+'-0');
  if(r.gB>=5&&r.gA===0)unlockAchievement('five_star',T[r.tB].n+' '+r.gB+'-0');
  if(r.gA+r.gB>=10)unlockAchievement('double_figures',r.gA+'-'+r.gB);
  if(r.gA===0&&r.gB===0)unlockAchievement('nil_nil',T[r.tA].n+' vs '+T[r.tB].n);
  const scorers={};
  r.events.filter(e=>e.type==='goal'&&!e.og).forEach(e=>{scorers[e.player]=(scorers[e.player]||0)+1});
  Object.entries(scorers).forEach(([p,g])=>{if(g>=3)unlockAchievement('hat_trick',p+' ('+g+' goals)')});
  const redsA=r.events.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===r.tA).length;
  const redsB=r.events.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===r.tB).length;
  if(redsA>=2||redsB>=2)unlockAchievement('red_mist',T[redsA>=2?r.tA:r.tB].n);
  if(r.events.some(e=>e.type==='var_disallowed'))unlockAchievement('var_drama','');
  if(r.events.some(e=>e.type==='goal'&&e.og&&((e.team===r.tA&&r.gA-r.gB===1)||(e.team===r.tB&&r.gB-r.gA===1))))unlockAchievement('own_goal_chaos','');
  if(r.events.some(e=>e.type==='goal'&&e.min>=94))unlockAchievement('last_gasp','');
  if(r.penDetail)unlockAchievement('marathon',T[r.tA].n+' vs '+T[r.tB].n);
  if(r.penDetail){
    const allA=r.penDetail.shooters.map(s=>s.teamA.scored);
    const allB=r.penDetail.shooters.filter(s=>s.teamB).map(s=>s.teamB.scored);
    if(allA.every(Boolean))unlockAchievement('perfect_pen',T[r.tA].n);
    if(allB.length&&allB.every(Boolean))unlockAchievement('perfect_pen',T[r.tB].n);
  }
}

// ═══ PLAYER AWARDS ═══
function calcPlayerAwards(){
  const all=getAllResults();
  const players={};
  all.forEach(r=>{
    r.events.filter(e=>e.type==='goal'&&!e.og).forEach(e=>{
      const k=e.player+'|'+e.team;
      if(!players[k])players[k]={name:e.player,team:e.team,goals:0,assists:0,motm:0};
      players[k].goals++;
    });
    r.events.filter(e=>e.type==='goal'&&e.assist).forEach(e=>{
      const k=e.assist+'|'+e.team;
      if(!players[k])players[k]={name:e.assist,team:e.team,goals:0,assists:0,motm:0};
      players[k].assists++;
    });
  });
  // Score: goals*3 + assists*2
  const sorted=Object.values(players).map(p=>({...p,score:p.goals*3+p.assists*2})).sort((a,b)=>b.score-a.score);
  // Golden Ball: top scorer+assister
  const goldenBall=sorted[0]||null;
  // Golden Boot: pure goals
  const goldenBoot=Object.values(players).sort((a,b)=>b.goals-a.goals)[0]||null;
  // Best GK: team with fewest goals conceded
  const teamGA={};
  all.forEach(r=>{teamGA[r.tA]=(teamGA[r.tA]||0)+r.gB;teamGA[r.tB]=(teamGA[r.tB]||0)+r.gA});
  // Weight: fewer goals conceded + more matches played = better
  const teamMP={};
  all.forEach(r=>{teamMP[r.tA]=(teamMP[r.tA]||0)+1;teamMP[r.tB]=(teamMP[r.tB]||0)+1});
  const gkScores=Object.entries(teamGA).map(([t,ga])=>{
    const mp=teamMP[t]||1;
    const gaPerMatch=ga/mp;
    return{team:t,score:mp*3-gaPerMatch*2,conceded:ga,mp}; // more matches + fewer GA = better
  }).sort((a,b)=>b.score-a.score);
  const bestGKTeam=gkScores[0];
  const goldenGlove=bestGKTeam?{name:(T[bestGKTeam.team]?.s?.GK||['Unknown GK'])[0],team:bestGKTeam.team,conceded:bestGKTeam.conceded,mp:bestGKTeam.mp}:null;
  return{goldenBall,goldenBoot,goldenGlove,top10:sorted.slice(0,10)};
}





// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════
let state={
  tab:'groups',groupTab:'A',
  groupResults:{},// {A:[{tA,tB,gA,gB,events},...]}
  knockout:{round:null,matches:{},results:{}},
  champion:null,customRatings:{},
  settings:{upsetChance:5,guestSwapChance:5,scoreboardNames:'full'},
  conqueror:{on:false,scope:'all',teamId:'',difficulty:'easy'},
  conquest:{log:[],steals:[],streaks:{}},
  history:{wins:{},simCount:0,r32:{},r16:{},qf:{},sf:{},finals:{},grp1:{},grp2:{},grp3:{},grp4:{}},
  betting:{bankroll:1000,bets:[],history:[]},
  achievements:{},
  achievementDetails:{},
  playerSuspensions:{},
  playerInjuries:{},
  teamFatigue:{},
  wcYear:2026,
  wcFormat:48,  // 48 (12 groups of 4), 64 (16 groups of 4) or 256 (Super Cup knockout)
  sc256:null,sc256Tab:'A',
  confOverrides:{},
  jointConfPick:[],
  confDrawConfs:[],
  groupFixtures:{}
};

// ═══════════════════════════════════════════════════════════════
// SIMULATION ENGINE
// ═══════════════════════════════════════════════════════════════
function poisson(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random()}while(p>L);return k-1}

function winProb(aId,bId,home=false){
  const tA=T[aId]||{},tB=T[bId]||{};
  const rv=v=>Number.isFinite(Number(v))?Number(v):60;
  const homeCtx=typeof matchHomeContext==='function'?matchHomeContext(home,aId,bId):{side:null,worldCup:false};
  const homeEdge=homeCtx.side==='A'?(homeCtx.worldCup?1.4:2):homeCtx.side==='B'?(homeCtx.worldCup?-1.4:-2):0;
  const ovrA=(rv(tA.a)+rv(tA.m)+rv(tA.d))/3,ovrB=(rv(tB.a)+rv(tB.m)+rv(tB.d))/3;
  const gap=ovrA-ovrB;
  const adjGap=gap+homeEdge,adjAbs=Math.abs(adjGap);
  const drawCurve=Math.max(1.2,Math.min(28,27-adjAbs*.62));
  const favorite=1/(1+Math.exp(-adjGap/7));
  const nonDraw=100-drawCurve;
  let a=nonDraw*favorite,d=drawCurve,b=nonDraw*(1-favorite);
  const floor=Math.max(.05,Math.min(2.2,1.8-adjAbs*.035));
  a=Math.max(floor,a);d=Math.max(floor,d);b=Math.max(floor,b);
  const sum=a+d+b;
  return{a:+(a/sum*100).toFixed(1),d:+(d/sum*100).toFixed(1),b:+(b/sum*100).toFixed(1)};
}

const MATCH_PLAYSTYLES={
  possession:{name:'Possession',icon:'◎',desc:'Patient • Control',color:'#60a5fa',poss:7,shot:0,tempo:.92,risk:.08,press:.10,direct:.30,width:.45,patience:5},
  tiki_taka:{name:'Tiki-Taka',icon:'◇',desc:'Short • Rotations',color:'#22d3ee',poss:9,shot:0,tempo:1.12,risk:.06,press:.15,direct:.18,width:.38,patience:6},
  high_press:{name:'High Press',icon:'↟',desc:'Front Foot • Intense',color:'#fb7185',poss:3,shot:2,tempo:1.20,risk:.14,press:.28,direct:.52,width:.50,patience:3},
  gegenpress:{name:'Gegenpress',icon:'⟳',desc:'Recover • Attack',color:'#f97316',poss:2,shot:2,tempo:1.28,risk:.17,press:.34,direct:.65,width:.50,patience:2},
  wing_play:{name:'Wing Play',icon:'↔',desc:'Wide • Crosses',color:'#a78bfa',poss:1,shot:1,tempo:1.08,risk:.12,press:.12,direct:.58,width:.90,patience:3},
  counter:{name:'Counter Attack',icon:'➜',desc:'Compact • Break Fast',color:'#facc15',poss:-6,shot:2,tempo:1.30,risk:.16,press:.08,direct:.88,width:.65,patience:2},
  low_block:{name:'Low Block',icon:'▤',desc:'Deep • Disciplined',color:'#94a3b8',poss:-8,shot:-1,tempo:.82,risk:.06,press:.04,direct:.62,width:.48,patience:4},
  direct:{name:'Direct Play',icon:'↑',desc:'Early • Forward',color:'#f59e0b',poss:-4,shot:1,tempo:1.16,risk:.20,press:.09,direct:.92,width:.54,patience:2},
  vertical:{name:'Vertical Passing',icon:'⇈',desc:'Lines • Third Man',color:'#34d399',poss:1,shot:2,tempo:1.18,risk:.15,press:.14,direct:.76,width:.45,patience:3},
  fluid_attack:{name:'Fluid Attack',icon:'∞',desc:'Movement • Overloads',color:'#c084fc',poss:4,shot:2,tempo:1.15,risk:.13,press:.17,direct:.58,width:.62,patience:4},
  mid_block:{name:'Mid-Block',icon:'═',desc:'Shape • Triggers',color:'#2dd4bf',poss:-2,shot:0,tempo:.96,risk:.09,press:.18,direct:.55,width:.52,patience:3},
  catenaccio:{name:'Catenaccio',icon:'◆',desc:'Secure • Counter',color:'#818cf8',poss:-7,shot:-1,tempo:.80,risk:.04,press:.05,direct:.72,width:.42,patience:4},
  balanced:{name:'Balanced',icon:'◈',desc:'Adapt • Compete',color:'#e2e8f0',poss:0,shot:0,tempo:1,risk:.11,press:.12,direct:.52,width:.54,patience:3}
};
function chooseMatchPlaystyle(ovr,oppOvr){
  const gap=ovr-oppOvr;
  const pool=gap>=8?['possession','tiki_taka','high_press','gegenpress','wing_play','vertical','fluid_attack','balanced','possession']:
    gap<=-8?['counter','low_block','direct','mid_block','catenaccio','balanced','counter']:
    ['balanced','possession','tiki_taka','high_press','gegenpress','wing_play','counter','low_block','direct','vertical','fluid_attack','mid_block','catenaccio'];
  return pool[Math.floor(Math.random()*pool.length)];
}
const TEAM_PASS_TENDENCY={ESP:9,ARG:7,BRA:6,FRA:5,ENG:6,GER:7,NED:7,POR:6,ITA:6,CRO:7,JPN:7,KOR:5,USA:5,MEX:6,MAR:6,RSA:4,CAN:4,URU:4,COL:5};
function teamPassTendency(id){
  if(T[id]&&Number.isFinite(T[id].shootPassTendency))return T[id].shootPassTendency;
  let h=0;for(const c of id)h=(h*33+c.charCodeAt(0))>>>0;
  const value=TEAM_PASS_TENDENCY[id]!=null?TEAM_PASS_TENDENCY[id]:3+(h%5);
  if(T[id])T[id].shootPassTendency=value;
  return value;
}

function ensureAvailabilityState(){
  if(!state.playerSuspensions)state.playerSuspensions={};
  if(!state.playerInjuries)state.playerInjuries={};
  if(!state.suspensions)state.suspensions={};
  if(!state.injuries)state.injuries={};
  if(!state.teamFatigue)state.teamFatigue={};
}
function playerRoleInfo(tid,name){
  const tm=T[tid]||{};
  for(const pos of['GK','DEF','MID','FWD']){
    const arr=(tm.s&&tm.s[pos])||[];
    const idx=arr.indexOf(name);
    if(idx!==-1)return{pos,idx};
  }
  return{pos:'MID',idx:2};
}
function playerOvrEstimate(tid,name,pos,idx){
  const info=(typeof playerInfo==='function')?playerInfo(tid,name):null;
  if(info&&Number.isFinite(info.ovr))return info.ovr;
  const star=(typeof STAR_OVR!=='undefined')?STAR_OVR[name]:null;
  if(star!=null)return Array.isArray(star)?star[0]:star;
  const tm=T[tid]||{};
  const base=pos==='FWD'?tm.a:pos==='MID'?tm.m:tm.d;
  return Math.max(35,Math.min(88,(base||58)+2-(idx||0)*1.35));
}
function availabilityRows(tid){
  ensureAvailabilityState();
  const rows=[];
  const add=(store,kind)=>{
    const team=store[tid]||{};
    Object.keys(team).forEach(name=>{
      const rec=team[name];
      const games=typeof rec==='number'?rec:(rec&&rec.games)||0;
      if(games>0)rows.push({name,kind,games,reason:rec&&rec.reason});
    });
  };
  add(state.playerSuspensions,'suspension');
  add(state.playerInjuries,'injury');
  return rows;
}
function unavailablePlayerSet(tid){
  const s=new Set();
  availabilityRows(tid).forEach(r=>s.add(r.name));
  return s;
}
function teamAvailabilityDebuff(tid){
  const rows=availabilityRows(tid);
  let debuff=rows.length?0:Math.min(4,((state.suspensions||{})[tid]||0)*1.35+((state.injuries||{})[tid]||0)*1.1);
  rows.forEach(r=>{
    const role=playerRoleInfo(tid,r.name);
    const ovr=playerOvrEstimate(tid,r.name,role.pos,role.idx);
    const roleMul=role.pos==='GK'?1.15:role.pos==='FWD'?1.05:role.pos==='MID'?1:0.92;
    const kindMul=r.kind==='injury'?1.08:1;
    const starBump=ovr>=86?1.2:ovr>=82?.8:ovr>=78?.45:0;
    debuff+=Math.max(.45,(ovr-58)/13)*roleMul*kindMul+starBump;
  });
  return Math.min(9,debuff);
}
function serveAvailabilityForMatch(tid){
  ensureAvailabilityState();
  [state.playerSuspensions,state.playerInjuries].forEach(store=>{
    const team=store[tid]||{};
    Object.keys(team).forEach(name=>{
      const rec=team[name];
      const next=(typeof rec==='number'?rec:(rec&&rec.games)||0)-1;
      if(next>0){
        if(typeof rec==='number')team[name]=next;
        else team[name]={...rec,games:next};
      }else delete team[name];
    });
  });
  state.suspensions[tid]=0;
  state.injuries[tid]=0;
}
function addPlayerAbsence(kind,tid,name,games,reason){
  ensureAvailabilityState();
  const store=kind==='injury'?state.playerInjuries:state.playerSuspensions;
  if(!store[tid])store[tid]={};
  const cur=store[tid][name];
  const curGames=typeof cur==='number'?cur:(cur&&cur.games)||0;
  if(games>curGames)store[tid][name]={games,reason};
}
function teamFatigueDebuff(tid){
  ensureAvailabilityState();
  return Math.max(0,Math.min(5.5,(state.teamFatigue[tid]||0)*0.85));
}
function updateTeamFatigueAfterMatch(tid,minutes,hadRed){
  ensureAvailabilityState();
  const cur=state.teamFatigue[tid]||0;
  const recovery=Math.max(0,cur-0.65);
  const load=minutes>=120?2.25:minutes>=105?1.75:1.25;
  const cardLoad=hadRed?0.55:0;
  state.teamFatigue[tid]=Math.max(0,Math.min(8,recovery+load+cardLoad));
}
function redSuspensionLength(severity){
  if(severity==='second_yellow')return 1;
  const x=Math.random();
  if(x<0.035)return 3;
  if(x<0.16)return 2;
  return 1;
}
function injuryAbsenceLength(){
  const x=Math.random();
  if(x<0.58)return 1;
  if(x<0.82)return 2;
  if(x<0.94)return 3;
  if(x<0.99)return 4;
  return 5;
}
function chooseGoalType(style){
  // NB: this is for SCORED goals only. Ambient/in-play free kicks shown during open play
  // still never score (they hit the wall for a corner, are tipped over, or drift wide).
  const bag=['open_play','open_play','open_play','through_ball','through_ball','cross','cross_header','volley','rebound','tap_in'];
  if(style==='wing_play')bag.push('cross','cross','cross_header');
  if(style==='counter'||style==='gegenpress')bag.push('through_ball','through_ball','open_play');
  if(style==='direct')bag.push('long_range','volley','cross_header');
  if(style==='possession'||style==='tiki_taka')bag.push('open_play','through_ball','tap_in','tap_in');
  if(style==='vertical'||style==='fluid_attack')bag.push('through_ball','volley','open_play');
  if(Math.random()<.12)return 'corner_header'; // corner goals — common enough to see regularly
  if(Math.random()<.04)return 'free_kick';     // the occasional direct free-kick goal
  if(Math.random()<.025)return 'long_range';
  return bag[Math.floor(Math.random()*bag.length)];
}

function matchHomeContext(home,aId,bId){
  if(!home)return{side:null,venueHost:null,worldCup:false};
  if(home===true)return{side:'A',venueHost:aId,worldCup:false};
  if(home==='A'||home==='B')return{side:home,venueHost:home==='A'?aId:bId,worldCup:false};
  if(typeof home==='object'){
    let side=home.side||home.homeSide||null;
    const venueHost=home.venueHost||home.host||null;
    if(!side&&venueHost){if(venueHost===aId)side='A';else if(venueHost===bId)side='B';}
    return{side,venueHost,worldCup:!!home.worldCup};
  }
  return{side:null,venueHost:null,worldCup:false};
}

function simMatch(aId,bId,ko=false,home=false,force=null){
  ensureAvailabilityState();
  const homeCtx=matchHomeContext(home,aId,bId);
  const a={...T[aId],...(state.customRatings[aId]||{})};
  const b={...T[bId],...(state.customRatings[bId]||{})};
  const unavailableA=unavailablePlayerSet(aId),unavailableB=unavailablePlayerSet(bId);
  const availDebA=teamAvailabilityDebuff(aId),availDebB=teamAvailabilityDebuff(bId);
  const fatigueDebA=teamFatigueDebuff(aId),fatigueDebB=teamFatigueDebuff(bId);
  const debA=availDebA+fatigueDebA,debB=availDebB+fatigueDebB;
  const ovrA=((a.a-debA)+(a.m-debA)+(a.d-debA))/3;
  const ovrB=((b.a-debB)+(b.m-debB)+(b.d-debB))/3;
  const styleA=chooseMatchPlaystyle(ovrA,ovrB),styleB=chooseMatchPlaystyle(ovrB,ovrA);
  const shootPassA=teamPassTendency(aId),shootPassB=teamPassTendency(bId);
  serveAvailabilityForMatch(aId);serveAvailabilityForMatch(bId);
  const atkA=Math.max(25,(a.a-debA)*0.55+a.m*0.3+a.d*0.05),defB=Math.max(25,(b.d-debB)*0.55+b.m*0.3+b.a*0.05);
  const atkB=Math.max(25,(b.a-debB)*0.55+b.m*0.3+b.d*0.05),defA=Math.max(25,(a.d-debA)*0.55+a.m*0.3+a.a*0.05);
  let lA=Math.max(0.2, 1.0*Math.pow(Math.max(0.5,atkA/defB),2.5));
  let lB=Math.max(0.2, 1.0*Math.pow(Math.max(0.5,atkB/defA),2.5));
  const dr=Math.random();
  if(dr<0.04){lA*=1.3;lB*=1.3}else if(dr<0.07){lA*=0.6;lB*=0.6}
  // Home advantage: qualifiers keep the stronger old boost. World Cup
  // host-country games use a smaller lift because they are neutral-site tournament matches.
  if(homeCtx.side){
    const hf=homeCtx.worldCup?1.11:1.20,af=homeCtx.worldCup?0.94:0.88;
    if(homeCtx.side==='A'){lA*=hf;lB*=af}
    else if(homeCtx.side==='B'){lB*=hf;lA*=af}
  }
  // Form / momentum / morale: a team on a hot streak scores a little more, a cold one less
  const formMod=c=>{const f=(typeof loadElo==='function'&&loadElo().form&&loadElo().form[c])||[];if(!f.length)return 0;let s=0;f.slice(-5).forEach(x=>s+=x==='W'?1:x==='L'?-1:0);return Math.max(-0.09,Math.min(0.09,s*0.022))};
  lA*=(1+formMod(aId));lB*=(1+formMod(bId));
  // Playstyle now visibly shapes the scoreline: attacking styles create more (and leave
  // more space at the back), disciplined/deep styles smother the opponent's chances.
  const sAtk=s=>Math.max(.72,Math.min(1.36,1+s.shot*.05+(s.risk-.11)*.95+Math.max(0,s.direct-.55)*.13-Math.max(0,s.patience-3)*.015));
  const sConcede=s=>Math.max(.68,Math.min(1.32,1-Math.max(0,-s.poss)*.012-Math.max(0,-s.shot)*.06+s.risk*.55-.06+Math.max(0,s.press-.18)*.5));
  const smA=MATCH_PLAYSTYLES[styleA]||MATCH_PLAYSTYLES.balanced,smB=MATCH_PLAYSTYLES[styleB]||MATCH_PLAYSTYLES.balanced;
  lA*=sAtk(smA)*sConcede(smB);
  lB*=sAtk(smB)*sConcede(smA);
  // Cap expected goals BEFORE the upset adjustment so the weaker team isn't
  // dragged up by a runaway average in a big mismatch.
  lA=Math.min(lA,5.5);lB=Math.min(lB,5.5);
  // Upset slider: 0=extreme domination … 10=even. Pivot raised from 3→4 so that at any
  // given setting the better team is favoured a little more than before (fewer upsets).
  const ucRaw=parseFloat(state.settings&&state.settings.upsetChance!=null?state.settings.upsetChance:5);
  const uc=Math.max(0,Math.min(10,ucRaw-2.5));
  if(uc<4){
    // Amplify gap: boost strong team, crush weak team
    const amp=(4-uc)/4; // 1.0 at 0, 0 at 4
    if(lA>=lB){lA*=(1+amp*0.9);lB*=Math.max(0.15,(1-amp*0.5))}
    else{lB*=(1+amp*0.9);lA*=Math.max(0.15,(1-amp*0.5))}
  }else{
    // Compress gap toward average. Above the midpoint, ramp much faster so 10/10
    // plays close to neutral while 5/10 keeps the current favourite bias.
    const hi=Math.max(0,Math.min(1,(uc-4)/3.5));
    const comp=Math.min(.94,Math.pow(hi,1.25)*.94);
    const avg=(lA+lB)/2;
    lA=lA*(1-comp)+avg*comp;
    lB=lB*(1-comp)+avg*comp;
  }
  // A small, constant extra edge to the stronger side (keeps favourites a touch ahead even
  // in close matchups, on top of the slider).
  const favEdgeFade=uc>4?Math.max(0,1-Math.min(1,(uc-4)/3.5)):1;
  const favBoost=1+0.065*favEdgeFade,weakTrim=1-0.045*favEdgeFade;
  if(lA>lB){lA*=favBoost;lB*=weakTrim}else if(lB>lA){lB*=favBoost;lA*=weakTrim}
  // Rivalry / derby: nations that have met often play tighter and more volatile games
  let rivalry=false,rivalryLevel=0;
  if(typeof rivalryMatchInfo==='function'){const ri=rivalryMatchInfo(aId,bId);rivalry=!!ri.active;rivalryLevel=ri.level||0;}
  else if(typeof loadLifetime==='function'){const lt=loadLifetime();const hk=aId<bId?aId+'|'+bId:bId+'|'+aId;const h=lt.h2h&&lt.h2h[hk];if(h&&h.gp>=6){rivalry=true;rivalryLevel=.82}}
  if(rivalry){const avg=(lA+lB)/2,tight=Math.min(.30,.16+rivalryLevel*.08);lA=lA*(1-tight)+avg*tight;lB=lB*(1-tight)+avg*tight;if(Math.random()<0.42+rivalryLevel*.13){const sw=0.82+Math.random()*0.5;lA*=sw;lB*=(2-sw);}}
  // Rare red cards, pre-decided here so a sending-off actually shapes THIS match's
  // scoreline: the side down to 10 men concedes more and creates less for the rest
  // of the game. The card event itself is emitted (at a real minute) in giveCards below.
  let straightRedChance=0.025+((state.settings&&state.settings.cardFreq!=null?state.settings.cardFreq:5)-5)*0.004;
  if(rivalry)straightRedChance+=0.008+0.006*rivalryLevel;
  const redPlanForSide=()=>{
    const chance=Math.max(0.006,straightRedChance);
    const list=[];
    if(Math.random()<chance)list.push({min:18+Math.floor(Math.random()*67),bad:Math.random()<0.055});
    if(list.length&&Math.random()<0.12)list.push({min:Math.max(list[0].min+4,25+Math.floor(Math.random()*64)),bad:Math.random()<0.065});
    if(list.length>1&&Math.random()<0.035)list.push({min:Math.max(list[1].min+3,35+Math.floor(Math.random()*55)),bad:Math.random()<0.075});
    if(list.length>2&&Math.random()<0.012)list.push({min:Math.max(list[2].min+2,45+Math.floor(Math.random()*45)),bad:Math.random()<0.09});
    return list.map(x=>({...x,min:Math.min(89,x.min)}));
  };
  const redPlan={A:redPlanForSide(),B:redPlanForSide()};
  const redDropForCard=(min,idx,bad)=>{
    const timeCost=Math.max(0,90-min)*0.022;
    return Math.round((6.7+timeCost+(idx||0)*2.8+(bad?1.8:0))*10)/10;
  };
  const redMetaTotals={};
  const redImpactMeta=(tid,min,idx,bad)=>{
    const base=tid===aId?ovrA:ovrB;
    const drop=redDropForCard(min,idx,bad),total=Math.round(((redMetaTotals[tid]||0)+drop)*10)/10;
    redMetaTotals[tid]=total;
    return{ovrDrop:drop,cumulativeOvrDrop:total,redIndex:(idx||0)+1,ovrBefore:Math.round(base*10)/10,ovrAfter:Math.max(25,Math.round((base-total)*10)/10)};
  };
  const applyRedPlanImpact=(side,card,i)=>{
    const impact=Math.max(.08,(96-card.min)/86);
    const severity=redDropForCard(card.min,i,card.bad)/8;
    const compound=1+i*.45;
    const createDrop=Math.min(.72,(.26+i*.06)*impact*severity*compound);
    const concedeBoost=Math.min(1.35,(.44+i*.10)*impact*severity*compound);
    if(side==='A'){lA*=Math.max(.18,1-createDrop);lB*=1+concedeBoost}
    else{lB*=Math.max(.18,1-createDrop);lA*=1+concedeBoost}
  };
  redPlan.A.forEach((card,i)=>applyRedPlanImpact('A',card,i));
  redPlan.B.forEach((card,i)=>applyRedPlanImpact('B',card,i));
  // Final safety cap, then a small scoring trim so tournament scorelines
  // breathe a bit more without turning the engine defensive.
  lA=Math.min(lA,6);lB=Math.min(lB,6);
  const scoringTone=0.93;
  lA=Math.max(0.05,lA*scoringTone);
  lB=Math.max(0.05,lB*scoringTone);
  // Manual score override: the user-entered scoreline stands; the engine still generates
  // realistic scorers/cards/stats around it (the random pen/own-goal/VAR add-ons below and
  // ET goals are skipped so the final score matches exactly).
  let gA,gB;
  if(force){gA=Math.max(0,force.gA|0);gB=Math.max(0,force.gB|0);}
  else{
    // Slightly raise the overall draw rate: a small SHARED scoring component couples the two
    // teams' goals (bivariate-Poisson style). This adds positive correlation between gA and gB
    // — nudging more games level — WITHOUT changing either side's expected goals (mean is
    // preserved because the shared part is subtracted from each independent rate first).
    const shared=Math.min(lA,lB)*0.16;
    const sh=poisson(shared);
    gA=poisson(Math.max(0.05,lA-shared))+sh;
    gB=poisson(Math.max(0.05,lB-shared))+sh;
  }
  
  const events=[];const used=new Set();
  const htStop=Math.floor(Math.random()*3)+1; // 1-3 min HT stoppage
  const ftStop=Math.floor(Math.random()*8)+2; // 2-9 min FT stoppage
  const getMin=(base=0,range=45)=>{let m,t=0;do{m=base+Math.floor(Math.random()*range)+1;t++}while(used.has(m)&&t<50);used.add(m);return m};
  const goalUsed=new Set();
  const goalKey=(m,add=0)=>`${m}|${add||0}`;
  const goalClockValue=(m,add=0)=>m+(add||0);
  const reserveGoalSlot=s=>{goalUsed.add(goalKey(s.m,s.add));if(!(s.add>0))used.add(s.m);return s};
  const goalHasNeighbor=s=>{
    const v=goalClockValue(s.m,s.add);
    for(const k of goalUsed){const p=k.split('|').map(Number);if(Math.abs(goalClockValue(p[0],p[1])-v)===1)return true}
    return false;
  };
  const chooseGoalSlot=(candidates,adjacentChance=0.07)=>{
    const ordered=[...candidates];
    for(let i=ordered.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]]}
    const exactFree=s=>!goalUsed.has(goalKey(s.m,s.add))&&(s.add>0||!used.has(s.m));
    const allowAdjacent=Math.random()<adjacentChance;
    let pick=ordered.find(s=>exactFree(s)&&(!goalHasNeighbor(s)||allowAdjacent));
    if(!pick)pick=ordered.find(s=>exactFree(s)&&!goalHasNeighbor(s));
    if(!pick)pick=ordered.find(exactFree);
    if(!pick)pick=ordered.find(s=>!goalUsed.has(goalKey(s.m,s.add)));
    if(!pick){let m=1;while(goalUsed.has(goalKey(m,0)))m++;pick={m,add:0}}
    return reserveGoalSlot(pick);
  };
  const goalCandidates=(base,range)=>Array.from({length:Math.max(0,range|0)},(_,i)=>({m:base+i+1,add:0}));
  const chooseGoalMinute=(base,range,opts={})=>{
    const candidates=[];
    if(opts.stoppageBase&&opts.stoppageCount>0&&opts.useStoppage){
      for(let add=1;add<=opts.stoppageCount;add++)candidates.push({m:opts.stoppageBase,add});
    }
    candidates.push(...goalCandidates(base,range));
    return chooseGoalSlot(candidates,opts.adjacentChance);
  };
  const wt={FWD:14,MID:4,DEF:1.5,GK:0.03};
  const redCards={};// track red-carded players {name:minute}

  const playerOvrForMatch=(tid,name,pos,idx)=>{
    return playerOvrEstimate(tid,name,pos,idx);
  };
  const scorerWeight=(tid,name,pos,idx)=>{
    const ovr=playerOvrForMatch(tid,name,pos,idx);
    const role=pos==='FWD'?(idx===0?2.65:idx===1?2.05:idx===2?1.55:1.05):
      pos==='MID'?(idx===0?1.55:idx===1?1.35:idx===2?1.15:.88):
      pos==='DEF'?(idx<2?1.08:.78):.08;
    const quality=Math.pow(Math.max(.28,Math.min(1.55,(ovr-42)/36)),2.35);
    return (wt[pos]||1)*role*quality;
  };
  const assistWeight=(tid,name,pos,idx)=>{
    const ovr=playerOvrForMatch(tid,name,pos,idx);
    const base=pos==='MID'?5.2:pos==='FWD'?3.4:pos==='DEF'?1.45:.1;
    const role=pos==='MID'?(idx===0?1.7:idx===1?1.35:1):pos==='FWD'?(idx<3?1.2:.9):1;
    const quality=Math.pow(Math.max(.35,Math.min(1.5,(ovr-42)/38)),1.9);
    return base*role*quality;
  };
  const pick=(t,tid,afterMin=0)=>{const pool=[];Object.entries(t.s).forEach(([p,ps])=>{const w=wt[p]||1;ps.forEach((n,idx)=>{
    const unavailable=tid===aId?unavailableA:unavailableB;
    if(unavailable.has(n))return;
    if(redCards[tid+'|'+n]&&redCards[tid+'|'+n]<=afterMin)return;// skip red-carded
    const sw=scorerWeight(tid,n,p,idx);
    for(let i=0;i<Math.max(1,Math.ceil(sw*4));i++)pool.push({name:n,pos:p})})});
    return pool.length?pool[Math.floor(Math.random()*pool.length)]:{name:'Unknown',pos:'MID'}};
  const pickDef=(t)=>{const d=t.s.DEF||[];return d.length?d[Math.floor(Math.random()*d.length)]:'Unknown'};
  const pickAssist=(t,sc,tid,m)=>{const pool=[];const unavailable=tid===aId?unavailableA:unavailableB;Object.entries(t.s).forEach(([p,ps])=>{ps.forEach((n,idx)=>{const rk=tid+'|'+n;if(n!==sc&&!unavailable.has(n)&&!(redCards[rk]&&redCards[rk]<=m))for(let i=0;i<Math.ceil(assistWeight(tid,n,p,idx)*5);i++)pool.push(n)})});return pool.length?pool[Math.floor(Math.random()*pool.length)]:null};
  const straightRedKeys=new Set();
  const planStraightRed=(side,tm,tid)=>{
    (redPlan[side]||[]).forEach(card=>{
      let s=pick(tm,tid,0),key=tid+'|'+s.name,tries=0;
      while(straightRedKeys.has(key)&&tries++<16){s=pick(tm,tid,0);key=tid+'|'+s.name;}
      if(straightRedKeys.has(key))return;
      straightRedKeys.add(key);redCards[key]=card.min;
      const games=card.bad?3:redSuspensionLength('red');
      events.push({min:card.min,team:tid,type:'red',player:s.name,impact:true,suspensionGames:games,reason:card.bad?'violent conduct':'straight red',...redImpactMeta(tid,card.min,(redPlan[side]||[]).indexOf(card),card.bad)});
      addPlayerAbsence('suspension',tid,s.name,games,card.bad?'violent conduct':'red card');
      state.suspensions[tid]=(state.suspensions[tid]||0)+1;
    });
  };
  planStraightRed('A',a,aId);planStraightRed('B',b,bId);

  // Goals across both halves. Stoppage-time goals are tagged with `add` (e.g. 45+2, 90+4)
  // so they never collide with real second-half minutes.
  const placeGoal=(tm,tid,isLast,style,fixedName)=>{
    const isFirst=Math.random()<0.5,stoppage=isLast&&Math.random()<0.2;
    const slot=isFirst?chooseGoalMinute(0,45,{useStoppage:stoppage,stoppageBase:45,stoppageCount:htStop}):chooseGoalMinute(45,45,{useStoppage:stoppage,stoppageBase:90,stoppageCount:ftStop});
    const m=slot.m,add=slot.add||0;
    const goalType=chooseGoalType(style);
    const s=fixedName?{name:fixedName,pos:'FWD'}:pick(tm,tid,m);
    events.push({min:m,add,team:tid,type:'goal',player:s.name,assist:fixedName?null:pickAssist(tm,s.name,tid,m),pen:false,goalType});
  };
  const fScA=force&&force.scorersA,fScB=force&&force.scorersB;
  for(let i=0;i<gA;i++)placeGoal(a,aId,i===gA-1,styleA,fScA&&fScA[i]?fScA[i]:null);
  for(let i=0;i<gB;i++)placeGoal(b,bId,i===gB-1,styleB,fScB&&fScB[i]?fScB[i]:null);
  
  // Penalty goals in-match (~10%).
  const addPenaltyGoal=(tid)=>{
    const tm=tid===aId?a:b,slot=chooseGoalMinute(0,90),s=pick(tm,tid,slot.m);
    events.push({min:slot.m,add:slot.add||0,team:tid,type:'goal',player:s.name,assist:null,pen:true,goalType:'penalty'});
    if(tid===aId)gA++;else gB++;
  };
  if(!force&&Math.random()<0.085)addPenaltyGoal(Math.random()<0.5?aId:bId);
  // Own goals (kept rare so they add flavor without bloating scorelines)
  if(!force&&Math.random()<0.016){const slot=chooseGoalMinute(0,90);events.push({min:slot.m,add:slot.add||0,team:aId,type:'goal',player:pickDef(b),assist:null,pen:false,og:true,ogTeam:bId,goalType:'own_goal'});gA++}
  if(!force&&Math.random()<0.016){const slot=chooseGoalMinute(0,90);events.push({min:slot.m,add:slot.add||0,team:bId,type:'goal',player:pickDef(a),assist:null,pen:false,og:true,ogTeam:aId,goalType:'own_goal'});gB++}

  // VAR checks (a disallowed goal would change the score, so never disallow on a manual score)
  events.filter(e=>e.type==='goal'&&!e.og).forEach(e=>{
    const reviewChance=0.08,overturnChance=0.25;
    if(Math.random()<reviewChance){e.var=true;if(!force&&Math.random()<overturnChance){e.varDisallowed=true;e.type='var_disallowed';if(e.team===aId)gA--;else gB--}}
  });
  
  // ═══ CARD SYSTEM (overhauled) ═══
  const yellowedPlayers=new Set(); // players with 1 yellow
  const sentOff=new Set(); // players sent off (can't get more cards)
  straightRedKeys.forEach(k=>sentOff.add(k));
  
  const giveCards=(tm,tid,teamObj)=>{
    const teamYellowed=[];
    let numYellows=Math.floor(Math.random()*3)+1+(rivalry&&Math.random()<0.45?1:0); // 1-3 yellows per team, derby edge
    for(let i=0;i<numYellows;i++){
      let s=pick(teamObj,tid),key=tid+'|'+s.name,tries=0;
      while((sentOff.has(key)||yellowedPlayers.has(key))&&tries++<12){s=pick(teamObj,tid);key=tid+'|'+s.name;}
      if(sentOff.has(key)||yellowedPlayers.has(key))continue;
      const m=getMin(0,90);
      yellowedPlayers.add(key);teamYellowed.push({key,name:s.name,min:m});
      events.push({min:m,team:tid,type:'yellow',player:s.name});
    }
    // A genuinely rare second booking, explicitly selected from this team's booked players.
    if(teamYellowed.length&&Math.random()<0.008){
      const y=teamYellowed[Math.floor(Math.random()*teamYellowed.length)];
      if(!sentOff.has(y.key)){
        const m=Math.min(89,Math.max(y.min+8,getMin(20,70)));
        const redIdx=events.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===tid).length;
        events.push({min:m,team:tid,type:'second_yellow',player:y.name,suspensionGames:1,reason:'second yellow',...redImpactMeta(tid,m,redIdx,false)});
        sentOff.add(y.key);redCards[y.key]=m;
        addPlayerAbsence('suspension',tid,y.name,1,'second yellow');
        state.suspensions[tid]=(state.suspensions[tid]||0)+1;
        if(!force&&Math.random()<Math.max(.04,(92-m)*.004)){
          const opp=tid===aId?bId:aId,oppTm=tid===aId?b:a;
          const start=Math.min(90,Math.max(m+3,m+1)),slot=chooseGoalMinute(start-1,Math.max(1,91-start),{adjacentChance:0.05});
          const sc=pick(oppTm,opp,slot.m);
          events.push({min:slot.m,add:slot.add||0,team:opp,type:'goal',player:sc.name,assist:pickAssist(oppTm,sc.name,opp,slot.m),pen:false,goalType:'red_card_pressure'});
          if(opp===aId)gA++;else gB++;
        }
      }
    }
  };
  giveCards(a,aId,a);giveCards(b,bId,b);
  
  // Injuries (rare ~1.2%) — carry over to a team's next matches (debuff above)
  const addInjury=(tm,tid)=>{
    const s=pick(tm,tid),games=injuryAbsenceLength();
    events.push({min:getMin(0,90),team:tid,type:'injury',player:s.name,injuryGames:games});
    addPlayerAbsence('injury',tid,s.name,games,'injury');
    state.injuries[tid]=(state.injuries[tid]||0)+1;
  };
  if(Math.random()<0.012)addInjury(a,aId);
  if(Math.random()<0.012)addInjury(b,bId);
  
  // Starting XI & Bench system
  const buildXI=(tm,tid)=>{
    const unavailable=tid===aId?unavailableA:unavailableB;
    const available=arr=>(arr||[]).filter(p=>!unavailable.has(p));
    const gk=available(tm.s.GK).slice(0,1);
    const def=available(tm.s.DEF);const mid=available(tm.s.MID);const fwd=available(tm.s.FWD);
    // Slight rotation: 15% chance each non-first player starts over the regular
    const shuffle=(arr,take)=>{
      const a=[...arr];for(let i=a.length-1;i>0;i--){if(Math.random()<0.15){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
      return a.slice(0,Math.min(take,a.length));
    };
    const xi=[...gk,...shuffle(def,4),...shuffle(mid,3),...shuffle(fwd,3)];
    const all=Object.values(tm.s).flat().filter(p=>!unavailable.has(p));
    const bench=all.filter(p=>!xi.includes(p));
    return{xi,bench};
  };
  const xiA=buildXI(a,aId),xiB=buildXI(b,bId);
  
  // Subs: pick from bench, replacing a starter
  const subImpactScore=(tid,off,on)=>{
    const ro=playerRoleInfo(tid,off),rn=playerRoleInfo(tid,on);
    const offO=playerOvrEstimate(tid,off,ro.pos,ro.idx),onO=playerOvrEstimate(tid,on,rn.pos,rn.idx);
    const posBoost=rn.pos==='FWD'?1.15:rn.pos==='MID'?1:rn.pos==='DEF'?.75:.35;
    return Math.round((onO-offO)*posBoost*10)/10;
  };
  const maybeSubGoal=(tid,tm,on,impact,min)=>{
    if(force||impact<2.5)return;
    const chance=Math.min(.18,.028+impact*.012);
    if(Math.random()>chance)return;
    const start=Math.min(90,Math.max(min+3,70)),slot=chooseGoalMinute(start-1,Math.max(1,91-start),{adjacentChance:0.05});
    const s=Math.random()<.58?{name:on}:pick(tm,tid,slot.m);
    events.push({min:slot.m,add:slot.add||0,team:tid,type:'goal',player:s.name,assist:s.name===on?pickAssist(tm,on,tid,slot.m):on,pen:false,goalType:'sub_impact',subImpact:true});
    if(tid===aId)gA++;else gB++;
  };
  const numSubsA=Math.floor(Math.random()*3)+3,numSubsB=Math.floor(Math.random()*3)+3;
  for(let i=0;i<numSubsA;i++){
    if(xiA.bench.length===0)break;
    const onIdx=Math.floor(Math.random()*xiA.bench.length);
    const offIdx=Math.floor(Math.random()*xiA.xi.length);
    if(offIdx===0)continue; // don't sub GK
    const on=xiA.bench[onIdx],off=xiA.xi[offIdx];
    xiA.bench.splice(onIdx,1);xiA.xi[offIdx]=on;xiA.bench.push(off);
    const min=55+Math.floor(Math.random()*30),impact=subImpactScore(aId,off,on);
    events.push({min,team:aId,type:'sub',off,on,impact});
    maybeSubGoal(aId,a,on,impact,min);
  }
  for(let i=0;i<numSubsB;i++){
    if(xiB.bench.length===0)break;
    const onIdx=Math.floor(Math.random()*xiB.bench.length);
    const offIdx=Math.floor(Math.random()*xiB.xi.length);
    if(offIdx===0)continue;
    const on=xiB.bench[onIdx],off=xiB.xi[offIdx];
    xiB.bench.splice(onIdx,1);xiB.xi[offIdx]=on;xiB.bench.push(off);
    const min=55+Math.floor(Math.random()*30),impact=subImpactScore(bId,off,on);
    events.push({min,team:bId,type:'sub',off,on,impact});
    maybeSubGoal(bId,b,on,impact,min);
  }
  
  // Phase markers (stoppage announcements + half/full time). Stoppage uses `min` = the
  // half's last minute so the clock shows 45+N / 90+N rather than rolling into the next half.
  events.push({min:45,add:0,team:null,type:'stoppage',added:htStop,half:1});
  events.push({min:45,add:99,team:null,type:'halftime'});
  events.push({min:90,add:0,team:null,type:'stoppage',added:ftStop,half:2});
  events.push({min:90,add:99,team:null,type:'fulltime'});

  const sortEvents=()=>events.sort((x,y)=>(x.min+(x.add||0)*0.001)-(y.min+(y.add||0)*0.001));
  sortEvents();

  // Red card debuff for ET
  const redsA=Object.keys(redCards).filter(k=>k.startsWith(aId+'|')).length;
  const redsB=Object.keys(redCards).filter(k=>k.startsWith(bId+'|')).length;

  let penA=null,penB=null,penDetail=null,winner=null,etStop1=0,etStop2=0;
  // Extra time ONLY when the knockout match is still level after 90 minutes
  if(ko&&gA===gB&&force&&force.penA!=null){
    // Manual entry already specified the shootout result — skip ET, go straight to pens.
    penA=force.penA;penB=force.penB;
  }else if(ko&&gA===gB){
    events.push({min:90,add:100,team:null,type:'et_start'});
    etStop1=Math.floor(Math.random()*2)+1;etStop2=Math.floor(Math.random()*3)+1;
    const etLA=lA*0.25*Math.pow(0.8,redsA),etLB=lB*0.25*Math.pow(0.8,redsB);
    const etgA=force?0:poisson(etLA),etgB=force?0:poisson(etLB);
    const placeET=(n,tm,tid)=>{for(let i=0;i<n;i++){
      const firstHalf=Math.random()<0.5,slot=firstHalf?chooseGoalMinute(90,15,{adjacentChance:0.05}):chooseGoalMinute(105,15,{adjacentChance:0.05});
      const s=pick(tm,tid,91);events.push({min:slot.m,add:0,team:tid,type:'goal',player:s.name,assist:pickAssist(tm,s.name,tid,91),pen:false,et:true,goalType:chooseGoalType(tid===aId?styleA:styleB)});
    }};
    placeET(etgA,a,aId);placeET(etgB,b,bId);
    gA+=etgA;gB+=etgB;
    events.push({min:105,add:0,team:null,type:'stoppage',added:etStop1,half:3});
    events.push({min:105,add:99,team:null,type:'et_halftime'});
    events.push({min:120,add:0,team:null,type:'stoppage',added:etStop2,half:4});
    events.push({min:120,add:99,team:null,type:'fulltime_et'});
    sortEvents();
    if(gA===gB){
      // Penalty shootout — stops as soon as it's mathematically decided
      const sh=penaltyShootout(a,aId,b,bId,redCards);
      penA=sh.penA;penB=sh.penB;penDetail=sh.detail;
    }
  }
  winner=penA!==null?(penA>penB?aId:bId):(gA>gB?aId:(gB>gA?bId:null));
  const matchMinutes=etStop1||etStop2||penA!==null?120:90;
  updateTeamFatigueAfterMatch(aId,matchMinutes,redsA>0);
  updateTeamFatigueAfterMatch(bId,matchMinutes,redsB>0);
  // Generate match stats
  const styleModA=MATCH_PLAYSTYLES[styleA],styleModB=MATCH_PLAYSTYLES[styleB];
  const redPressureFor=tid=>(events||[]).filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===tid).reduce((s,e,i)=>s+Math.max(.08,(96-e.min)/86)*(1+i*.45),0);
  const redPressureA=redPressureFor(aId),redPressureB=redPressureFor(bId);
  // Quality is the primary possession driver; playstyle and home advantage shape it,
  // but no longer overpower the underlying matchup.
  const qualityPoss=Math.max(-24,Math.min(24,(ovrA-ovrB)*.72+(redPressureB-redPressureA)*10));
  const homePoss=homeCtx.side==='A'?(homeCtx.worldCup?1.4:2):homeCtx.side==='B'?(homeCtx.worldCup?-1.4:-2):0;
  const possA=Math.max(24,Math.min(76,Math.round(50+qualityPoss+(styleModA.poss-styleModB.poss)*.6+homePoss+(Math.random()*3-1.5))));
  const shotModA=Math.max(.45,1-redPressureA*.22)*(1+redPressureB*.12),shotModB=Math.max(.45,1-redPressureB*.22)*(1+redPressureA*.12);
  const shotsA=Math.max(gA,Math.round((gA*3.5+Math.random()*8+2+styleModA.shot+(5-shootPassA)*.55)*shotModA)),shotsB=Math.max(gB,Math.round((gB*3.5+Math.random()*8+2+styleModB.shot+(5-shootPassB)*.55)*shotModB));
  const sotA=Math.round(gA+Math.random()*4+1),sotB=Math.round(gB+Math.random()*4+1);
  // Corners are real timeline events. The 2D engine receives these exact
  // events instead of randomly turning unrelated wide shots into corners.
  const cornA=Math.floor(Math.random()*6)+1,cornB=Math.floor(Math.random()*6)+1;
  for(let i=0;i<cornA;i++)events.push({min:getMin(0,90),add:0,team:aId,type:'corner'});
  for(let i=0;i<cornB;i++)events.push({min:getMin(0,90),add:0,team:bId,type:'corner'});
  sortEvents();
  let foulsA=Math.floor(Math.random()*10)+6,foulsB=Math.floor(Math.random()*10)+6;
  const passA=Math.round(72+ovrA/10+Math.random()*8-4-redPressureA*7+redPressureB*2),passB=Math.round(72+ovrB/10+Math.random()*8-4-redPressureB*7+redPressureA*2);
  const xgA=Math.round((sotA*0.33+shotsA*0.05+gA*0.12+Math.random()*0.5)*10)/10;
  const xgB=Math.round((sotB*0.33+shotsB*0.05+gB*0.12+Math.random()*0.5)*10)/10;
  const stats={possA,possB:100-possA,shotsA,shotsB,sotA,sotB,xgA,xgB,cornA,cornB,foulsA,foulsB,passA:Math.max(45,Math.min(95,passA)),passB:Math.max(45,Math.min(95,passB))};
  return{tA:aId,tB:bId,gA,gB,events,winner,penA,penB,penDetail,htStop,ftStop,etStop1,etStop2,stats,lineup:{A:xiA.xi,B:xiB.xi},styleA,styleB,shootPassA,shootPassB,rivalry,isKO:!!ko,baseOvrA:Math.round(ovrA*10)/10,baseOvrB:Math.round(ovrB*10)/10,stadium:getRandomStadium(),venueHost:homeCtx.venueHost||null,homeSide:homeCtx.side||null,worldCupHostAdvantage:!!(homeCtx.worldCup&&homeCtx.side)};
}

// Penalty shootout that STOPS as soon as it's mathematically decided (best of 5, then sudden death).
// penA/penB are the score at the moment it ended — not a forced 5 rounds.
function penaltyShootout(a,aId,b,bId,redCards){
  const ord=t=>[...(t.s.FWD||[]),...(t.s.MID||[]),...(t.s.DEF||[]),...(t.s.GK||[])];
  let oA=ord(a).filter(n=>!(redCards&&redCards[aId+'|'+n])),oB=ord(b).filter(n=>!(redCards&&redCards[bId+'|'+n]));
  if(!oA.length)oA=['Player'];if(!oB.length)oB=['Player'];
  const keeperCovers=(kz,kl,sz,sl)=>{
    if(kz!==sz)return false;
    if(sz===0)return true;      // central shots hit the keeper/body/head if he stays there
    if(!sl)return true;         // high same-side dives reach it with hands/head area
    return kl===sl;             // low side shots need the keeper down in that lane
  };
  const closeKeeper=(sz,sl)=>{
    if(!sl){
      const near=sz===0?(Math.random()<.5?-1:1):0;
      return{zone:near,low:false};
    }
    return{zone:sz,low:false};
  };
  const take=()=>{
    const shotZone=[-1,0,1][Math.floor(Math.random()*3)];
    const stutter=Math.random()<0.18;
    const panenka=Math.random()<0.045;
    const low=panenka?false:Math.random()<0.58;
    let scored=Math.random()<(stutter?0.765:0.745);
    if(panenka)scored=Math.random()<.80;
    let keeperZone,keeperLow,keeperTouch=false,keeperAlmost=false,outcome;
    if(scored){
      const x=Math.random();
      outcome=panenka?'panenka':x<.20?'bottom_corner':x<.37?'top_corner':x<.52?'inside_post':x<.65?'roof_net':x<.77?'keeper_wrong':x<.90?'keeper_close_goal':'goal';
      if(outcome==='keeper_close_goal'){
        const near=closeKeeper(shotZone,low);
        keeperZone=near.zone;keeperLow=near.low;keeperAlmost=true;
      }else{
        const sameDive=Math.random()<.18;
        keeperZone=sameDive?shotZone:[-1,0,1].filter(z=>z!==shotZone)[Math.floor(Math.random()*2)];
        keeperLow=sameDive?(!low):Math.random()<.5;
        keeperAlmost=sameDive&&Math.random()<.28;
      }
      if(panenka){keeperZone=Math.random()<.5?-1:1;keeperLow=true;}
    }else{
      const x=Math.random();
      outcome=x<.50?'saved':x<.64?'post':x<.75?'crossbar':x<.84?'wide':x<.92?'over':x<.97?'skied':'dragged_wide';
      if(outcome==='saved'){
        keeperZone=shotZone;keeperLow=low;keeperTouch=true;
      }else{
        keeperZone=Math.random()<.34?shotZone:[-1,0,1][Math.floor(Math.random()*3)];
        keeperLow=Math.random()<.5;
      }
    }
    if(scored&&keeperCovers(keeperZone,keeperLow,shotZone,low)){
      scored=false;outcome='saved';keeperTouch=true;keeperAlmost=false;keeperLow=low;
    }
    return{scored,outcome,shotZone,low,keeperZone,keeperLow,keeperTouch,keeperAlmost,stutter,runup:stutter?'stutter':'normal'};
  };
  const detail={shooters:[],sudden:[]};let pA=0,pB=0,ka=0,kb=0;
  for(let i=0;i<5;i++){
    const sA=take();if(sA.scored)pA++;ka++;
    if(pA>pB+(5-kb)){
      detail.shooters.push({round:i+1,teamA:{player:oA[i%oA.length],...sA},teamB:null});
      break;
    }
    const sB=take();if(sB.scored)pB++;kb++;
    detail.shooters.push({round:i+1,teamA:{player:oA[i%oA.length],...sA},teamB:{player:oB[i%oB.length],...sB}});
    if(pA>pB+(5-kb)||pB>pA+(5-ka))break; // outcome can no longer change
  }
  let sd=0;
  while(pA===pB&&ka>=5&&sd<15){
    const sA=take();if(sA.scored)pA++;ka++;
    const sB=take();if(sB.scored)pB++;kb++;
    detail.sudden.push({round:5+sd+1,teamA:{player:oA[(ka-1)%oA.length],...sA},teamB:{player:oB[(kb-1)%oB.length],...sB}});
    sd++;
  }
  if(pA===pB)pA++;
  return{penA:pA,penB:pB,detail,winner:pA>pB?aId:bId};
}
// Minute label for an event (handles stoppage time → "45+2")
function fmtMin(e){return e&&e.add?e.min+'+'+e.add:(e?e.min:'')}

// ═══════════════════════════════════════════════════════════════
// GROUP HELPERS
// ═══════════════════════════════════════════════════════════════
function wcShuffleCopy(a){const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function clearGroupFixtures(){state.groupFixtures={}}
function randomGroupFixtureOrder(t){
  if(t.length===4){
    const days=[
      [[t[0],t[1]],[t[2],t[3]]],
      [[t[0],t[2]],[t[1],t[3]]],
      [[t[0],t[3]],[t[1],t[2]]]
    ];
    return wcShuffleCopy(days).flatMap(day=>wcShuffleCopy(day).map(([a,b])=>Math.random()<.5?[b,a]:[a,b]));
  }
  const pairs=[];
  for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++)pairs.push(Math.random()<.5?[t[j],t[i]]:[t[i],t[j]]);
  return wcShuffleCopy(pairs);
}
function getFixtures(gId){
  const t=(G[gId]||[]).filter(Boolean),key=t.join('|');
  state.groupFixtures=state.groupFixtures||{};
  const cached=state.groupFixtures[gId];
  if(cached&&cached.key===key&&Array.isArray(cached.fixtures))return cached.fixtures.filter(x=>x&&x[0]&&x[1]);
  const fixtures=randomGroupFixtureOrder(t);
  state.groupFixtures[gId]={key,fixtures};
  return fixtures;
}
function getStandings(gId){
  const res=state.groupResults[gId]||[];
  return G[gId].map(id=>{
    const s={id,pts:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,mp:0};
    res.forEach(r=>{
      if(r.tA!==id&&r.tB!==id)return;s.mp++;
      const isA=r.tA===id;const gf=isA?r.gA:r.gB;const ga=isA?r.gB:r.gA;
      s.gf+=gf;s.ga+=ga;s.gd+=gf-ga;
      if(gf>ga){s.w++;s.pts+=3}else if(gf===ga){s.d++;s.pts+=1}else s.l++;
    });return s;
  }).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf);
}
function getAllThirdPlaced(){
  return Object.keys(G).map(g=>{const s=getStandings(g);return s.length>=3?{...s[2],group:g}:null}).filter(Boolean).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf);
}
function allGroupsDone(){return Object.keys(G).every(g=>(state.groupResults[g]||[]).length===6)}

// ═══════════════════════════════════════════════════════════════
// BRACKET GENERATION (FIFA 2026 structure)
// ═══════════════════════════════════════════════════════════════
// R32 bracket labels (FIFA official structure)
const R32_LABELS=[
  {lA:'A2',lB:'B2',city:'Los Angeles'},
  {lA:'E1',lB:'ABCDF 3rd',city:'Boston'},
  {lA:'F1',lB:'C2',city:'Monterrey'},
  {lA:'C1',lB:'F2',city:'Houston'},
  {lA:'I1',lB:'CDFGH 3rd',city:'New York'},
  {lA:'E2',lB:'I2',city:'Dallas'},
  {lA:'A1',lB:'CEFHI 3rd',city:'Mexico City'},
  {lA:'L1',lB:'EHIJK 3rd',city:'Atlanta'},
  {lA:'D1',lB:'BEFIJ 3rd',city:'San Francisco'},
  {lA:'G1',lB:'AEHIJ 3rd',city:'Seattle'},
  {lA:'K2',lB:'L2',city:'Toronto'},
  {lA:'H1',lB:'J2',city:'Los Angeles'},
  {lA:'B1',lB:'EFGIJ 3rd',city:'Vancouver'},
  {lA:'J1',lB:'H2',city:'Miami'},
  {lA:'K1',lB:'DEIJL 3rd',city:'Kansas City'},
  {lA:'D2',lB:'G2',city:'Dallas'}
];

// Official FIFA match-number paths. Array indexes correspond to M73–M88,
// M89–M96, M97–M100 and M101–M102 respectively.
// Official FIFA 2026 match-number paths (M73–M88 → M89–M96 → M97–M100 → M101–M102).
// The visual bracket (renderVisualBracket) draws matches in BRACKET-LEAF order — derived
// from these paths — so the tree both matches the real 2026 bracket AND flows adjacently
// on screen with no "teleporting".
const FIFA_KO_PATH={
  R32:[[1,4],[0,2],[3,5],[6,7],[10,11],[8,9],[13,15],[12,14]],
  R16:[[0,1],[4,5],[2,3],[6,7]],
  QF:[[0,1],[2,3]],
  SF:[[0,1]]
};
// Bracket-leaf display order so each match is drawn beside the matches that feed it.
// Left half = SF[0]'s sub-tree, right half = SF[1]'s. (Indices into each round's array.)
const KO_DISPLAY={
  R32:{left:[1,4,0,2,10,11,8,9],right:[3,5,6,7,13,15,12,14]},
  R16:{left:[0,1,4,5],right:[2,3,6,7]},
  QF:{left:[0,1],right:[2,3]},
  SF:{left:[0],right:[1]}
};

// FIFA Regulations Annex C: 495 qualifying-third combinations. Each 16-char
// record is eight qualifying groups followed by their opponents for 1A,1B,1D,1E,1G,1I,1K,1L.
const FIFA_THIRD_COMBINATIONS='EFGHIJKLEJIFHGLKDFGHIJKLHGIDJFLKDEGHIJKLEJIDHGLKDEFHIJKLEJIDHFLKDEFGIJKLEGIDJFLKDEFGHJKLEGJDHFLKDEFGHIKLEGIDHFLKDEFGHIJLEGJDHFLIDEFGHIJKEGJDHFIKCFGHIJKLHGICJFLKCEGHIJKLEJICHGLKCEFHIJKLEJICHFLKCEFGIJKLEGICJFLKCEFGHJKLEGJCHFLKCEFGHIKLEGICHFLKCEFGHIJLEGJCHFLICEFGHIJKEGJCHFIKCDGHIJKLHGICJDLKCDFHIJKLCJIDHFLKCDFGIJKLCGIDJFLKCDFGHJKLCGJDHFLKCDFGHIKLCGIDHFLKCDFGHIJLCGJDHFLICDFGHIJKCGJDHFIKCDEHIJKLEJICHDLKCDEGIJKLEGICJDLKCDEGHJKLEGJCHDLKCDEGHIKLEGICHDLKCDEGHIJLEGJCHDLICDEGHIJKEGJCHDIKCDEFIJKLCJEDIFLKCDEFHJKLCJEDHFLKCDEFHIKLCEIDHFLKCDEFHIJLCJEDHFLICDEFHIJKCJEDHFIKCDEFGJKLCGEDJFLKCDEFGIKLCGEDIFLKCDEFGIJLCGEDJFLICDEFGIJKCGEDJFIKCDEFGHKLCGEDHFLKCDEFGHJLCGJDHFLECDEFGHJKCGJDHFEKCDEFGHILCGEDHFLICDEFGHIKCGEDHFIKCDEFGHIJCGJDHFEIBFGHIJKLHJBFIGLKBEGHIJKLEJIBHGLKBEFHIJKLEJBFIHLKBEFGIJKLEJBFIGLKBEFGHJKLEJBFHGLKBEFGHIKLEGBFIHLKBEFGHIJLEJBFHGLIBEFGHIJKEJBFHGIKBDGHIJKLHJBDIGLKBDFHIJKLHJBDIFLKBDFGIJKLIGBDJFLKBDFGHJKLHGBDJFLKBDFGHIKLHGBDIFLKBDFGHIJLHGBDJFLIBDFGHIJKHGBDJFIKBDEHIJKLEJBDIHLKBDEGIJKLEJBDIGLKBDEGHJKLEJBDHGLKBDEGHIKLEGBDIHLKBDEGHIJLEJBDHGLIBDEGHIJKEJBDHGIKBDEFIJKLEJBDIFLKBDEFHJKLEJBDHFLKBDEFHIKLEIBDHFLKBDEFHIJLEJBDHFLIBDEFHIJKEJBDHFIKBDEFGJKLEGBDJFLKBDEFGIKLEGBDIFLKBDEFGIJLEGBDJFLIBDEFGIJKEGBDJFIKBDEFGHKLEGBDHFLKBDEFGHJLHGBDJFLEBDEFGHJKHGBDJFEKBDEFGHILEGBDHFLIBDEFGHIKEGBDHFIKBDEFGHIJHGBDJFEIBCGHIJKLHJBCIGLKBCFHIJKLHJBCIFLKBCFGIJKLIGBCJFLKBCFGHJKLHGBCJFLKBCFGHIKLHGBCIFLKBCFGHIJLHGBCJFLIBCFGHIJKHGBCJFIKBCEHIJKLEJBCIHLKBCEGIJKLEJBCIGLKBCEGHJKLEJBCHGLKBCEGHIKLEGBCIHLKBCEGHIJLEJBCHGLIBCEGHIJKEJBCHGIKBCEFIJKLEJBCIFLKBCEFHJKLEJBCHFLKBCEFHIKLEIBCHFLKBCEFHIJLEJBCHFLIBCEFHIJKEJBCHFIKBCEFGJKLEGBCJFLKBCEFGIKLEGBCIFLKBCEFGIJLEGBCJFLIBCEFGIJKEGBCJFIKBCEFGHKLEGBCHFLKBCEFGHJLHGBCJFLEBCEFGHJKHGBCJFEKBCEFGHILEGBCHFLIBCEFGHIKEGBCHFIKBCEFGHIJHGBCJFEIBCDHIJKLHJBCIDLKBCDGIJKLIGBCJDLKBCDGHJKLHGBCJDLKBCDGHIKLHGBCIDLKBCDGHIJLHGBCJDLIBCDGHIJKHGBCJDIKBCDFIJKLCJBDIFLKBCDFHJKLCJBDHFLKBCDFHIKLCIBDHFLKBCDFHIJLCJBDHFLIBCDFHIJKCJBDHFIKBCDFGJKLCGBDJFLKBCDFGIKLCGBDIFLKBCDFGIJLCGBDJFLIBCDFGIJKCGBDJFIKBCDFGHKLCGBDHFLKBCDFGHJLCGBDHFLJBCDFGHJKHGBCJFDKBCDFGHILCGBDHFLIBCDFGHIKCGBDHFIKBCDFGHIJHGBCJFDIBCDEIJKLEJBCIDLKBCDEHJKLEJBCHDLKBCDEHIKLEIBCHDLKBCDEHIJLEJBCHDLIBCDEHIJKEJBCHDIKBCDEGJKLEGBCJDLKBCDEGIKLEGBCIDLKBCDEGIJLEGBCJDLIBCDEGIJKEGBCJDIKBCDEGHKLEGBCHDLKBCDEGHJLHGBCJDLEBCDEGHJKHGBCJDEKBCDEGHILEGBCHDLIBCDEGHIKEGBCHDIKBCDEGHIJHGBCJDEIBCDEFJKLCJBDEFLKBCDEFIKLCEBDIFLKBCDEFIJLCJBDEFLIBCDEFIJKCJBDEFIKBCDEFHKLCEBDHFLKBCDEFHJLCJBDHFLEBCDEFHJKCJBDHFEKBCDEFHILCEBDHFLIBCDEFHIKCEBDHFIKBCDEFHIJCJBDHFEIBCDEFGKLCGBDEFLKBCDEFGJLCGBDJFLEBCDEFGJKCGBDJFEKBCDEFGILCGBDEFLIBCDEFGIKCGBDEFIKBCDEFGIJCGBDJFEIBCDEFGHLCGBDHFLEBCDEFGHKCGBDHFEKBCDEFGHJHGBCJFDEBCDEFGHICGBDHFEIAFGHIJKLHJIFAGLKAEGHIJKLEJIAHGLKAEFHIJKLEJIFAHLKAEFGIJKLEJIFAGLKAEFGHJKLEGJFAHLKAEFGHIKLEGIFAHLKAEFGHIJLEGJFAHLIAEFGHIJKEGJFAHIKADGHIJKLHJIDAGLKADFHIJKLHJIDAFLKADFGIJKLIGJDAFLKADFGHJKLHGJDAFLKADFGHIKLHGIDAFLKADFGHIJLHGJDAFLIADFGHIJKHGJDAFIKADEHIJKLEJIDAHLKADEGIJKLEJIDAGLKADEGHJKLEGJDAHLKADEGHIKLEGIDAHLKADEGHIJLEGJDAHLIADEGHIJKEGJDAHIKADEFIJKLEJIDAFLKADEFHJKLHJEDAFLKADEFHIKLHEIDAFLKADEFHIJLHJEDAFLIADEFHIJKHJEDAFIKADEFGJKLEGJDAFLKADEFGIKLEGIDAFLKADEFGIJLEGJDAFLIADEFGIJKEGJDAFIKADEFGHKLHGEDAFLKADEFGHJLHGJDAFLEADEFGHJKHGJDAFEKADEFGHILHGEDAFLIADEFGHIKHGEDAFIKADEFGHIJHGJDAFEIACGHIJKLHJICAGLKACFHIJKLHJICAFLKACFGIJKLIGJCAFLKACFGHJKLHGJCAFLKACFGHIKLHGICAFLKACFGHIJLHGJCAFLIACFGHIJKHGJCAFIKACEHIJKLEJICAHLKACEGIJKLEJICAGLKACEGHJKLEGJCAHLKACEGHIKLEGICAHLKACEGHIJLEGJCAHLIACEGHIJKEGJCAHIKACEFIJKLEJICAFLKACEFHJKLHJECAFLKACEFHIKLHEICAFLKACEFHIJLHJECAFLIACEFHIJKHJECAFIKACEFGJKLEGJCAFLKACEFGIKLEGICAFLKACEFGIJLEGJCAFLIACEFGIJKEGJCAFIKACEFGHKLHGECAFLKACEFGHJLHGJCAFLEACEFGHJKHGJCAFEKACEFGHILHGECAFLIACEFGHIKHGECAFIKACEFGHIJHGJCAFEIACDHIJKLHJICADLKACDGIJKLIGJCADLKACDGHJKLHGJCADLKACDGHIKLHGICADLKACDGHIJLHGJCADLIACDGHIJKHGJCADIKACDFIJKLCJIDAFLKACDFHJKLHJFCADLKACDFHIKLHFICADLKACDFHIJLHJFCADLIACDFHIJKHJFCADIKACDFGJKLCGJDAFLKACDFGIKLCGIDAFLKACDFGIJLCGJDAFLIACDFGIJKCGJDAFIKACDFGHKLHGFCADLKACDFGHJLCGJDAFLHACDFGHJKHGJCAFDKACDFGHILHGFCADLIACDFGHIKHGFCADIKACDFGHIJHGJCAFDIACDEIJKLEJICADLKACDEHJKLHJECADLKACDEHIKLHEICADLKACDEHIJLHJECADLIACDEHIJKHJECADIKACDEGJKLEGJCADLKACDEGIKLEGICADLKACDEGIJLEGJCADLIACDEGIJKEGJCADIKACDEGHKLHGECADLKACDEGHJLHGJCADLEACDEGHJKHGJCADEKACDEGHILHGECADLIACDEGHIKHGECADIKACDEGHIJHGJCADEIACDEFJKLCJEDAFLKACDEFIKLCEIDAFLKACDEFIJLCJEDAFLIACDEFIJKCJEDAFIKACDEFHKLHEFCADLKACDEFHJLHJFCADLEACDEFHJKHJECAFDKACDEFHILHEFCADLIACDEFHIKHEFCADIKACDEFHIJHJECAFDIACDEFGKLCGEDAFLKACDEFGJLCGJDAFLEACDEFGJKCGJDAFEKACDEFGILCGEDAFLIACDEFGIKCGEDAFIKACDEFGIJCGJDAFEIACDEFGHLHGFCADLEACDEFGHKHGECAFDKACDEFGHJHGJCAFDEACDEFGHIHGECAFDIABGHIJKLHJBAIGLKABFHIJKLHJBAIFLKABFGIJKLIJBFAGLKABFGHJKLHJBFAGLKABFGHIKLHGBAIFLKABFGHIJLHJBFAGLIABFGHIJKHJBFAGIKABEHIJKLEJBAIHLKABEGIJKLEJBAIGLKABEGHJKLEJBAHGLKABEGHIKLEGBAIHLKABEGHIJLEJBAHGLIABEGHIJKEJBAHGIKABEFIJKLEJBAIFLKABEFHJKLEJBFAHLKABEFHIKLEIBFAHLKABEFHIJLEJBFAHLIABEFHIJKEJBFAHIKABEFGJKLEJBFAGLKABEFGIKLEGBAIFLKABEFGIJLEJBFAGLIABEFGIJKEJBFAGIKABEFGHKLEGBFAHLKABEFGHJLHJBFAGLEABEFGHJKHJBFAGEKABEFGHILEGBFAHLIABEFGHIKEGBFAHIKABEFGHIJHJBFAGEIABDHIJKLIJBDAHLKABDGIJKLIJBDAGLKABDGHJKLHJBDAGLKABDGHIKLIGBDAHLKABDGHIJLHJBDAGLIABDGHIJKHJBDAGIKABDFIJKLIJBDAFLKABDFHJKLHJBDAFLKABDFHIKLHIBDAFLKABDFHIJLHJBDAFLIABDFHIJKHJBDAFIKABDFGJKLFJBDAGLKABDFGIKLIGBDAFLKABDFGIJLFJBDAGLIABDFGIJKFJBDAGIKABDFGHKLHGBDAFLKABDFGHJLHGBDAFLJABDFGHJKHGBDAFJKABDFGHILHGBDAFLIABDFGHIKHGBDAFIKABDFGHIJHGBDAFIJABDEIJKLEJBAIDLKABDEHJKLEJBDAHLKABDEHIKLEIBDAHLKABDEHIJLEJBDAHLIABDEHIJKEJBDAHIKABDEGJKLEJBDAGLKABDEGIKLEGBAIDLKABDEGIJLEJBDAGLIABDEGIJKEJBDAGIKABDEGHKLEGBDAHLKABDEGHJLHJBDAGLEABDEGHJKHJBDAGEKABDEGHILEGBDAHLIABDEGHIKEGBDAHIKABDEGHIJHJBDAGEIABDEFJKLEJBDAFLKABDEFIKLEIBDAFLKABDEFIJLEJBDAFLIABDEFIJKEJBDAFIKABDEFHKLHEBDAFLKABDEFHJLHJBDAFLEABDEFHJKHJBDAFEKABDEFHILHEBDAFLIABDEFHIKHEBDAFIKABDEFHIJHJBDAFEIABDEFGKLEGBDAFLKABDEFGJLEGBDAFLJABDEFGJKEGBDAFJKABDEFGILEGBDAFLIABDEFGIKEGBDAFIKABDEFGIJEGBDAFIJABDEFGHLHGBDAFLEABDEFGHKHGBDAFEKABDEFGHJHGBDAFEJABDEFGHIHGBDAFEIABCHIJKLIJBCAHLKABCGIJKLIJBCAGLKABCGHJKLHJBCAGLKABCGHIKLIGBCAHLKABCGHIJLHJBCAGLIABCGHIJKHJBCAGIKABCFIJKLIJBCAFLKABCFHJKLHJBCAFLKABCFHIKLHIBCAFLKABCFHIJLHJBCAFLIABCFHIJKHJBCAFIKABCFGJKLCJBFAGLKABCFGIKLIGBCAFLKABCFGIJLCJBFAGLIABCFGIJKCJBFAGIKABCFGHKLHGBCAFLKABCFGHJLHGBCAFLJABCFGHJKHGBCAFJKABCFGHILHGBCAFLIABCFGHIKHGBCAFIKABCFGHIJHGBCAFIJABCEIJKLEJBAICLKABCEHJKLEJBCAHLKABCEHIKLEIBCAHLKABCEHIJLEJBCAHLIABCEHIJKEJBCAHIKABCEGJKLEJBCAGLKABCEGIKLEGBAICLKABCEGIJLEJBCAGLIABCEGIJKEJBCAGIKABCEGHKLEGBCAHLKABCEGHJLHJBCAGLEABCEGHJKHJBCAGEKABCEGHILEGBCAHLIABCEGHIKEGBCAHIKABCEGHIJHJBCAGEIABCEFJKLEJBCAFLKABCEFIKLEIBCAFLKABCEFIJLEJBCAFLIABCEFIJKEJBCAFIKABCEFHKLHEBCAFLKABCEFHJLHJBCAFLEABCEFHJKHJBCAFEKABCEFHILHEBCAFLIABCEFHIKHEBCAFIKABCEFHIJHJBCAFEIABCEFGKLEGBCAFLKABCEFGJLEGBCAFLJABCEFGJKEGBCAFJKABCEFGILEGBCAFLIABCEFGIKEGBCAFIKABCEFGIJEGBCAFIJABCEFGHLHGBCAFLEABCEFGHKHGBCAFEKABCEFGHJHGBCAFEJABCEFGHIHGBCAFEIABCDIJKLIJBCADLKABCDHJKLHJBCADLKABCDHIKLHIBCADLKABCDHIJLHJBCADLIABCDHIJKHJBCADIKABCDGJKLCJBDAGLKABCDGIKLIGBCADLKABCDGIJLCJBDAGLIABCDGIJKCJBDAGIKABCDGHKLHGBCADLKABCDGHJLHGBCADLJABCDGHJKHGBCADJKABCDGHILHGBCADLIABCDGHIKHGBCADIKABCDGHIJHGBCADIJABCDFJKLCJBDAFLKABCDFIKLCIBDAFLKABCDFIJLCJBDAFLIABCDFIJKCJBDAFIKABCDFHKLHFBCADLKABCDFHJLCJBDAFLHABCDFHJKHJBCAFDKABCDFHILHFBCADLIABCDFHIKHFBCADIKABCDFHIJHJBCAFDIABCDFGKLCGBDAFLKABCDFGJLCGBDAFLJABCDFGJKCGBDAFJKABCDFGILCGBDAFLIABCDFGIKCGBDAFIKABCDFGIJCGBDAFIJABCDFGHLCGBDAFLHABCDFGHKHGBCAFDKABCDFGHJHGBCAFDJABCDFGHIHGBCAFDIABCDEJKLEJBCADLKABCDEIKLEIBCADLKABCDEIJLEJBCADLIABCDEIJKEJBCADIKABCDEHKLHEBCADLKABCDEHJLHJBCADLEABCDEHJKHJBCADEKABCDEHILHEBCADLIABCDEHIKHEBCADIKABCDEHIJHJBCADEIABCDEGKLEGBCADLKABCDEGJLEGBCADLJABCDEGJKEGBCADJKABCDEGILEGBCADLIABCDEGIKEGBCADIKABCDEGIJEGBCADIJABCDEGHLHGBCADLEABCDEGHKHGBCADEKABCDEGHJHGBCADEJABCDEGHIHGBCADEIABCDEFKLCEBDAFLKABCDEFJLCJBDAFLEABCDEFJKCJBDAFEKABCDEFILCEBDAFLIABCDEFIKCEBDAFIKABCDEFIJCJBDAFEIABCDEFHLHFBCADLEABCDEFHKHEBCAFDKABCDEFHJHJBCAFDEABCDEFHIHEBCAFDIABCDEFGLCGBDAFLEABCDEFGKCGBDAFEKABCDEFGJCGBDAFEJABCDEFGICGBDAFEIABCDEFGHHGBCAFDE';
function fifaThirdAllocation(thirds){
  const byGroup={};thirds.forEach(x=>byGroup[x.group]=x.id);
  const key=Object.keys(byGroup).sort().join('');
  let allocation=null;
  for(let i=0;i<FIFA_THIRD_COMBINATIONS.length;i+=16){
    const row=FIFA_THIRD_COMBINATIONS.slice(i,i+16);
    if(row.slice(0,8)===key){allocation=row.slice(8);break;}
  }
  if(!allocation)return{};
  const winners='ABDEGIKL',out={};
  [...winners].forEach((winner,i)=>out[winner]=byGroup[allocation[i]]);
  return out;
}

// ═══════════════════════════════════════════════════════════════
// 64-TEAM WORLD CUP MODE (16 groups of 4 → 32-team Round of 32)
// Reuses the exact group + bracket panels; only group data, the R32
// seeding and the R32 projection differ from the 48-team format.
// ═══════════════════════════════════════════════════════════════
function wcTeamStr(c){const t=T[c]||(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c])||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[c]);return t?((t.a||0)+(t.m||0)+(t.d||0))/3:20}
function wcShuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function wcGroupBalanceScore(groups){
  const sums=groups.map(g=>g.reduce((s,c)=>s+wcTeamStr(c),0));
  const mean=sums.reduce((a,b)=>a+b,0)/(sums.length||1);
  const spread=Math.max(...sums)-Math.min(...sums);
  const variance=sums.reduce((s,v)=>s+Math.pow(v-mean,2),0)/(sums.length||1);
  return spread*3+Math.sqrt(variance);
}
function wcBalancedPotDraw(sorted,nGroups,opts){
  opts=opts||{};
  const attempts=opts.randomize===false?1:(opts.attempts||650);
  let best=null,bestScore=Infinity;
  for(let attempt=0;attempt<attempts;attempt++){
    const groups=Array.from({length:nGroups},()=>[]);
    for(let pot=0;pot<4;pot++){
      let potTeams=sorted.slice(pot*nGroups,pot*nGroups+nGroups);
      if(opts.randomize!==false)potTeams=wcShuffle(potTeams.slice());
      const order=pot%2===0?Array.from({length:nGroups},(_,i)=>i):Array.from({length:nGroups},(_,i)=>nGroups-1-i);
      potTeams.forEach((c,i)=>{if(order[i]!=null)groups[order[i]].push(c)});
    }
    const score=wcGroupBalanceScore(groups);
    if(score<bestScore){bestScore=score;best=groups}
  }
  return best||Array.from({length:nGroups},()=>[]);
}
function wc64Letters(){const a=[];for(let i=0;i<16;i++)a.push(String.fromCharCode(65+i));return a}
// Build a 64-team field and draw it into 16 seeded groups of four via a four-pot snake.
// The guest slider controls how many curated guest nations enter: 5/10 keeps the old
// 16-guest feel, while 10/10 creates a very alternate field with roughly 32 guests.
function buildGroups64(randomize,guestRate){
  if(typeof syncConfOverrides==='function')syncConfOverrides();
  if(typeof clearGroupFixtures==='function')clearGroupFixtures();
  const rate=typeof drawGuestSwapRate==='function'?drawGuestSwapRate(guestRate):(guestRate!=null?guestRate:(state.settings&&state.settings.guestSwapChance!=null?state.settings.guestSwapChance:5));
  const guestTarget=Math.min(Object.keys(typeof GUEST_TEAMS!=='undefined'?GUEST_TEAMS:{}).length,Math.round((Math.max(0,Math.min(10,Number(rate)||0))/10)*32));
  const defaultIds=[];Object.keys(DEFAULT_GROUPS).forEach(g=>defaultIds.push(...DEFAULT_GROUPS[g]));
  const allBaseIds=[...new Set([
    ...defaultIds,
    ...Object.keys(typeof T!=='undefined'?T:{}),
    ...Object.keys(typeof ALL_NATIONS!=='undefined'?ALL_NATIONS:{})
  ])].filter(c=>!(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c])&&!(typeof isClubTeam==='function'&&isClubTeam(c)));
  const ensure=c=>{
    if(T[c])return T[c];
    const src=(typeof nationToTeam==='function'?nationToTeam(c):null);
    if(src){T[c]={...src};return T[c]}
    return null;
  };
  const base=allBaseIds
    .filter(c=>ensure(c))
    .sort((a,b)=>wcTeamStr(b)-wcTeamStr(a))
    .slice(0,64-guestTarget);
  const extras=Object.keys(typeof GUEST_TEAMS!=='undefined'?GUEST_TEAMS:{})
    .filter(c=>!base.includes(c))
    .map(c=>{if(!T[c])T[c]={...GUEST_TEAMS[c]};return c})
    .sort((a,b)=>wcTeamStr(b)-wcTeamStr(a)+Math.random()*2-1)
    .slice(0,guestTarget);
  const field=[...base,...extras].slice(0,64);
  if(field.length<64){
    allBaseIds.filter(c=>!field.includes(c)&&ensure(c)).slice(0,64-field.length).forEach(c=>field.push(c));
  }
  field.forEach(c=>{if(!T[c]&&typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c])T[c]={...GUEST_TEAMS[c]}});
  const sorted=[...field].sort((a,b)=>wcTeamStr(b)-wcTeamStr(a));
  const letters=wc64Letters();
  Object.keys(G).forEach(g=>delete G[g]);
  letters.forEach(g=>G[g]=[]);
  const groups=wcBalancedPotDraw(sorted,16,{randomize:!!randomize,attempts:900});
  letters.forEach((g,i)=>G[g]=groups[i]||[]);
}
// Seed 16 group winners + 16 runners-up into the Round of 32: within each pair of
// consecutive groups, W(X) v RU(Y) and W(Y) v RU(X) — no same-group meetings.
const WC64_R32_LABELS=[
  {lA:'C1',lB:'K2',city:'Match 1'},
  {lA:'A1',lB:'I2',city:'Match 2'},
  {lA:'D1',lB:'L2',city:'Match 3'},
  {lA:'I1',lB:'A2',city:'Match 4'},
  {lA:'B1',lB:'J2',city:'Match 5'},
  {lA:'J1',lB:'B2',city:'Match 6'},
  {lA:'K1',lB:'C2',city:'Match 7'},
  {lA:'L1',lB:'D2',city:'Match 8'},
  {lA:'G1',lB:'O2',city:'Match 9'},
  {lA:'H1',lB:'P2',city:'Match 10'},
  {lA:'E1',lB:'M2',city:'Match 11'},
  {lA:'F1',lB:'N2',city:'Match 12'},
  {lA:'O1',lB:'G2',city:'Match 13'},
  {lA:'M1',lB:'E2',city:'Match 14'},
  {lA:'P1',lB:'H2',city:'Match 15'},
  {lA:'N1',lB:'F2',city:'Match 16'}
];
function bracket64Pairs(slotFn){
  const resolve=lab=>slotFn(lab[0],+lab[1]);
  return WC64_R32_LABELS.map(x=>[resolve(x.lA),resolve(x.lB)]);
}
function generateBracket64(){
  const w={},r={};
  Object.keys(G).forEach(g=>{const s=getStandings(g);w[g]=s[0]&&s[0].id;r[g]=s[1]&&s[1].id});
  const all=bracket64Pairs((g,pos)=>pos===1?w[g]:r[g]);
  return{left:all.slice(0,8),right:all.slice(8,16)};
}
function projectedR32_64(){
  const groupDone=g=>(state.groupResults[g]||[]).length===6;
  const slot=(g,pos)=>{if(!groupDone(g))return null;const s=getStandings(g);return s[pos-1]?s[pos-1].id:null};
  return bracket64Pairs(slot);
}
// ═══════════════════════════════════════════════════════════════
// 32-TEAM WORLD CUP MODE (8 groups of 4 → Round of 16 → QF → SF → F)
// Used by the historic 2018/2022 editions. The knockout machinery
// (R16→QF→SF→F) is already generic, so only the first-round seeding
// and the round order differ from the 48/64 formats.
// ═══════════════════════════════════════════════════════════════
// Classic FIFA R16 seeding: W(A)vRU(B), C1vD2, E1vF2, G1vH2, B1vA2, D1vC2, F1vE2, H1vG2.
// Index order chosen so FIFA_KO_PATH.R16 / KO_DISPLAY.R16 lay the tree out with groups
// A-D on one half of the final and E-H on the other (same as the real 2018/2022 bracket).
const WC32_R16_LABELS=[
  {lA:'A1',lB:'B2'},{lA:'C1',lB:'D2'},{lA:'E1',lB:'F2'},{lA:'G1',lB:'H2'},
  {lA:'B1',lB:'A2'},{lA:'D1',lB:'C2'},{lA:'F1',lB:'E2'},{lA:'H1',lB:'G2'}
];
function bracket32Pairs(slotFn){
  const resolve=lab=>slotFn(lab[0],+lab[1]);
  return WC32_R16_LABELS.map(x=>[resolve(x.lA),resolve(x.lB)]);
}
function generateBracket32(){
  const w={},r={};
  Object.keys(G).forEach(g=>{const s=getStandings(g);w[g]=s[0]&&s[0].id;r[g]=s[1]&&s[1].id});
  const all=bracket32Pairs((g,pos)=>pos===1?w[g]:r[g]);
  return{left:all.slice(0,4),right:all.slice(4,8)};
}
function projectedR16_32(){
  const groupDone=g=>(state.groupResults[g]||[]).length===6;
  const slot=(g,pos)=>{if(!groupDone(g))return null;const s=getStandings(g);return s[pos-1]?s[pos-1].id:null};
  return bracket32Pairs(slot);
}
// Round progression for the active format. 32-team WC starts at the Round of 16.
function koRounds(){return (state.wcFormat===32)?['R16','QF','SF','F']:['R32','R16','QF','SF','F']}
function firstKORound(){return koRounds()[0]}

// Switch the whole app between the 48- and 64-team World Cup. Rebuilds the group
// draw for the active year and starts that format's tournament fresh.
function applyWCFormat(f){
  f=(+f===64)?64:(+f===256?256:48);state.wcFormat=f;
  state.confDraw=null;state.confDrawLabel='';state.confDrawConfs=[];state.loadedWcSaveId=null;if(typeof clearConfFillers==='function')clearConfFillers();
  state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;
  state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};state._ltRecorded=false;
  if(f===256){
    // Super Cup: no groups/qualifying — build the 256-team knockout field and jump to the bracket.
    if(typeof sc256Build==='function')sc256Build();state.sc256Tab='A';state.tab='bracket';
    if(typeof render==='function')render();return;
  }
  state.sc256=null;
  if(f===64){buildGroups64();}
  else{Object.keys(G).forEach(g=>{if(!DEFAULT_GROUPS[g])delete G[g]});Object.keys(DEFAULT_GROUPS).forEach(g=>{G[g]=[...DEFAULT_GROUPS[g]]});}
  if(state.groupTab!=='ALL'&&!G[state.groupTab])state.groupTab='A';
  state.tab='groups';
  if(typeof render==='function')render();
}
function toggleWCFormat(){if(state.wcFormat===32)return;const f=state.wcFormat||48;applyWCFormat(f===48?64:f===64?256:48)}
// Keep the header toggle button label in sync with the active format. The historic 32-team
// editions have a fixed field, so the toggle is hidden while one is selected.
function updateFormatToggle(){
  const sel=document.getElementById('wcFormatSelect');
  if(state.wcFormat===32){
    if(sel)sel.style.display='none';
    return;
  }
  if(sel){
    const fmt=String((state.wcFormat||48)===256?256:(state.wcFormat||48)===64?64:48);
    sel.style.display='inline-flex';
    sel.querySelectorAll('button[data-format]').forEach(b=>b.classList.toggle('active',b.dataset.format===fmt));
  }
}

function generateBracket(){
  if(!allGroupsDone())return null;
  if(state.wcFormat===32)return generateBracket32();
  if((state.wcFormat||48)===64)return generateBracket64();
  const w={},r={};
  Object.keys(G).forEach(g=>{const s=getStandings(g);w[g]=s[0].id;r[g]=s[1].id});
  const thirdRows=getAllThirdPlaced().slice(0,8);
  const thirdFor=fifaThirdAllocation(thirdRows);
  // FIFA 2026 official R32 bracket (matches 73-88)
  const all=[
    [r.A, r.B],                    // M73: A2 vs B2
    [w.E, thirdFor.E||r.A],       // M74: E1 vs allocated 3rd
    [w.F, r.C],                    // M75: F1 vs C2
    [w.C, r.F],                    // M76: C1 vs F2
    [w.I, thirdFor.I||r.C],       // M77: I1 vs allocated 3rd
    [r.E, r.I],                    // M78: E2 vs I2
    [w.A, thirdFor.A||r.E],       // M79: A1 vs allocated 3rd
    [w.L, thirdFor.L||r.G],       // M80: L1 vs allocated 3rd
    [w.D, thirdFor.D||r.B],       // M81: D1 vs allocated 3rd
    [w.G, thirdFor.G||r.D],       // M82: G1 vs allocated 3rd
    [r.K, r.L],                    // M83: K2 vs L2
    [w.H, r.J],                    // M84: H1 vs J2
    [w.B, thirdFor.B||r.F],       // M85: B1 vs allocated 3rd
    [w.J, r.H],                    // M86: J1 vs H2
    [w.K, thirdFor.K||r.I],       // M87: K1 vs allocated 3rd
    [r.D, r.G]                     // M88: D2 vs G2
  ];
  return{left:all.slice(0,8),right:all.slice(8,16)};
}

// Projected R32 matchups for display BEFORE knockouts start: group winner/runner-up slots
// fill in as each group finishes; third-place slots stay TBD until every group is complete.
// Returns 16 [teamA|null, teamB|null] pairs in the same order as R32_LABELS / the real bracket.
function projectedR32(){
  if(state.wcFormat===32)return projectedR16_32();
  if((state.wcFormat||48)===64)return projectedR32_64();
  if(allGroupsDone()){const b=generateBracket();return b?[...b.left,...b.right]:[];}
  const groupDone=g=>(state.groupResults[g]||[]).length===6;
  const resolve=lab=>{
    const m=/^([A-L])([12])$/.exec(lab);
    if(!m)return null;                       // third-place slot — unknown until all groups done
    const grp=m[1],pos=+m[2];
    if(!groupDone(grp))return null;
    const s=getStandings(grp);return s[pos-1]?s[pos-1].id:null;
  };
  return R32_LABELS.map(x=>[resolve(x.lA),resolve(x.lB)]);
}

// ═══════════════════════════════════════════════════════════════
// ALL RESULTS (for golden boot)
// ═══════════════════════════════════════════════════════════════
function getAllResults(){
  const r=[];
  Object.values(state.groupResults).forEach(gr=>r.push(...gr));
  Object.values(state.knockout.results).forEach(kr=>kr.forEach(x=>{if(x)r.push(x)}));
  if((state.wcFormat||48)===256&&typeof sc256AllResults==='function')r.push(...sc256AllResults());
  return r;
}


// ═══════════════════════════════════════════════════════════════
// ACTIONS
// ═══════════════════════════════════════════════════════════════

// Competition label for a World Cup match (shown in a team's last-5-games panel)
function wcGroupComp(gId){return 'World Cup '+(state.wcYear||2026)+' Group Stage'+(gId?' - Group '+gId:'');}
function koRoundName(r){return {R32:'Round of 32',R16:'Round of 16',QF:'Quarter-final',SF:'Semi-final',F:'Final','3RD':'Third-place Match'}[r]||r;}
function wcKOComp(round){return 'World Cup '+(state.wcYear||2026)+' '+koRoundName(round);}
function sameFixtureResult(r,a,b){return r&&((r.tA===a&&r.tB===b)||(r.tA===b&&r.tB===a));}
function wcHostList(){return ((typeof WC_HOSTS!=='undefined'&&WC_HOSTS[state.wcYear||2026])||[]).filter(h=>T[h]||ALL_NATIONS[h])}
function wcGroupVenueHost(gId){
  const hosts=wcHostList();if(!hosts.length)return null;
  const teams=G[gId]||[],hostInGroup=hosts.find(h=>teams.includes(h));
  if(hostInGroup)return hostInGroup;
  const idx=Math.max(0,(String(gId||'A').toUpperCase().charCodeAt(0)||65)-65);
  return hosts[idx%hosts.length]||null;
}
function wcHash(s){let h=2166136261;for(let i=0;i<String(s).length;i++){h^=String(s).charCodeAt(i);h=Math.imul(h,16777619)}return Math.abs(h>>>0)}
function wcKOVenueHost(round,idx,a,b){
  const hosts=wcHostList();if(!hosts.length)return null;
  const hostTeam=hosts.find(h=>h===a||h===b);
  if(hostTeam){
    const chance={R32:.78,R16:.68,QF:.54,SF:.38,F:.28,'3RD':.34}[round]||.45;
    if((wcHash(`${state.wcYear}|${round}|${idx}|${hostTeam}`)%1000)/1000<chance)return hostTeam;
  }
  return hosts[wcHash(`${state.wcYear}|${round}|${idx}|venue`)%hosts.length]||null;
}
function wcMatchVenueHost(a,b,ctx){
  ctx=ctx||{};
  if(ctx.gId)return wcGroupVenueHost(ctx.gId);
  if(ctx.round)return wcKOVenueHost(ctx.round,ctx.idx||0,a,b);
  return null;
}
function wcSimMatch(a,b,ko=false,ctx=null,force=null){
  const venueHost=wcMatchVenueHost(a,b,ctx||{});
  const r=simMatch(a,b,ko,venueHost?{venueHost,worldCup:true}:false,force);
  if(ctx&&ctx.gId)r.comp=wcGroupComp(ctx.gId);
  if(ctx&&ctx.round)r.comp=wcKOComp(ctx.round);
  return r;
}
function simulateMissingGroupFixtures(gId){
  const fixtures=getFixtures(gId);
  const existing=(state.groupResults[gId]||[]).filter(Boolean);
  const fresh=[];
  fixtures.forEach(([a,b])=>{
    if(existing.some(r=>sameFixtureResult(r,a,b)))return;
    const r=wcSimMatch(a,b,false,{gId});
    existing.push(r);fresh.push(r);
    checkAchievements(r);resolveBets(r);
  });
  state.groupResults[gId]=existing;
  return fresh;
}
function stampWorldCupComps(){
  Object.entries(state.groupResults||{}).forEach(([gId,arr])=>(arr||[]).forEach(r=>{if(r)r.comp=wcGroupComp(gId)}));
  Object.entries((state.knockout&&state.knockout.results)||{}).forEach(([rd,arr])=>(arr||[]).forEach(r=>{if(r)r.comp=wcKOComp(rd)}));
  if((state.wcFormat||48)===256&&typeof sc256AllResults==='function')sc256AllResults();
  return getAllResults();
}

function simGroupMatch(gId,a,b){
  const r=wcSimMatch(a,b,false,{gId});
  if(!state.groupResults[gId])state.groupResults[gId]=[];
  state.groupResults[gId]=state.groupResults[gId].filter(x=>!(x.tA===a&&x.tB===b));
  state.groupResults[gId].push(r);
  checkAchievements(r);
  resolveBets(r);
  if(typeof eloCommit==='function')eloCommit([r],1,wcGroupComp(gId));
  render();
}

// ── Manual score entry (group + knockout) — opens the styled modal in ui.js ──
function enterGroupScore(gId,a,b){if(typeof showScoreEntry==='function')showScoreEntry('group',a,b,{gId});}
function enterKOScore(round,idx){
  if(!state.knockout.matches[round]||!state.knockout.matches[round][idx])return;
  const [a,b]=state.knockout.matches[round][idx];if(!a||!b)return;
  if(typeof showScoreEntry==='function')showScoreEntry('ko',a,b,{round,idx});
}
// Commit a manually-entered result (force = {gA,gB,scorersA?,scorersB?,penA?,penB?})
function commitGroupScore(gId,a,b,force){
  const r=wcSimMatch(a,b,false,{gId},force);
  if(!state.groupResults[gId])state.groupResults[gId]=[];
  state.groupResults[gId]=state.groupResults[gId].filter(x=>!(x.tA===a&&x.tB===b));
  state.groupResults[gId].push(r);
  checkAchievements(r);resolveBets(r);
  if(typeof eloCommit==='function')eloCommit([r],1,wcGroupComp(gId));
  render();
}
function commitKOScore(round,idx,force){
  if(!state.knockout.matches[round]||!state.knockout.matches[round][idx])return;
  const [a,b]=state.knockout.matches[round][idx];
  const r=wcSimMatch(a,b,true,{round,idx},force);
  if(!state.knockout.results[round])state.knockout.results[round]=[];
  while(state.knockout.results[round].length<=idx)state.knockout.results[round].push(null);
  state.knockout.results[round][idx]=r;
  checkAchievements(r);resolveBets(r);
  if(typeof eloCommit==='function')eloCommit([r],1,wcKOComp(round));
  if(round!=='3RD'){state.knockout.round=round;propagateKnockout(round);}
  state.tab='bracket';render();
}

// ── Load hardcoded current FIFA World Cup 2026 group-stage results ─────────────
// Uses js/results2026.js instead of a live API call, so replaying the button always
// gives the same real/current scorelines, event minutes, scorers, assists and cards.
let _live2026Timer=null;
function _liveNorm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');}
function _liveNameMap(){
  const map={},add=(n,c)=>{const k=_liveNorm(n);if(k&&!map[k])map[k]=c;};
  if(typeof ALL_NATIONS!=='undefined')Object.keys(ALL_NATIONS).forEach(c=>add(ALL_NATIONS[c][0],c));
  Object.keys(T).forEach(c=>{if(T[c]&&T[c].n)add(T[c].n,c)});
  if(typeof GUEST_TEAMS!=='undefined')Object.keys(GUEST_TEAMS).forEach(c=>{if(GUEST_TEAMS[c].n)add(GUEST_TEAMS[c].n,c)});
  const alias={southkorea:'KOR',korearepublic:'KOR',unitedstates:'USA',usa:'USA',iran:'IRN',iranislamicrepublic:'IRN',turkey:'TUR',turkiye:'TUR',czechrepublic:'CZE',czechia:'CZE',ivorycoast:'CIV',cotedivoire:'CIV',drcongo:'COD',democraticrepublicofthecongo:'COD',capeverde:'CPV',bosniaherzegovina:'BIH',bosniaandherzegovina:'BIH',republicofireland:'IRL',northmacedonia:'MKD',saudiarabia:'KSA'};
  Object.entries(alias).forEach(([k,v])=>{if(!map[k])map[k]=v});
  return map;
}
function _real2026ExistingName(team,name){
  const tm=T[team],needle=_liveNorm(name);
  if(!tm||!tm.s||!needle)return null;
  for(const arr of Object.values(tm.s)){const hit=(arr||[]).find(p=>_liveNorm(p)===needle);if(hit)return hit;}
  return null;
}
function _real2026PlayerTeam(name){
  const needle=_liveNorm(name);if(!needle)return null;
  for(const code of Object.keys(T)){
    const hit=_real2026ExistingName(code,name);
    if(hit)return code;
  }
  return null;
}
function _real2026AddPlayer(team,name,pos){
  const tm=T[team];if(!tm||!tm.s||!name)return _real2026ExistingName(team,name)||name;
  const existing=_real2026ExistingName(team,name);if(existing)return existing;
  const slot=tm.s[pos]||tm.s.MID||[];
  if(!tm.s[pos])tm.s[pos]=slot;
  slot.push(name);
  if(typeof NATION_SQUADS!=='undefined'){
    if(!NATION_SQUADS[team])NATION_SQUADS[team]=JSON.parse(JSON.stringify(tm.s));
    if(!NATION_SQUADS[team][pos])NATION_SQUADS[team][pos]=[];
    if(!NATION_SQUADS[team][pos].some(p=>_liveNorm(p)===_liveNorm(name)))NATION_SQUADS[team][pos].push(name);
  }
  if(typeof world!=='undefined'&&world&&world.snapshots&&world.snapshots[2026]&&world.snapshots[2026].players&&world.snapshots[2026].players[team]){
    const ps=world.snapshots[2026].players[team];
    if(!ps.some(p=>_liveNorm(p.name)===_liveNorm(name))){
      const base=Math.round(((tm.a||58)+(tm.m||58)+(tm.d||58))/3);
      ps.push({name,pos,age:24,ovr:Math.max(45,Math.min(82,base-2)),pot:Math.max(48,Math.min(86,base+2))});
    }
  }
  return name;
}
function _real2026ResolveName(team,name,pos){return _real2026ExistingName(team,name)||_real2026AddPlayer(team,name,pos);}
function _real2026ApplySquadAdds(){
  (typeof WC2026_RESULTS_DB!=='undefined'?WC2026_RESULTS_DB:[]).forEach(m=>{
    (m.ev||[]).forEach(e=>{
      const sideTeam=e.s==='h'?m.h:m.a;
      const otherTeam=e.s==='h'?m.a:m.h;
      const knownElsewhere=(e.t==='goal'||e.t==='penalty'||e.t==='own')&&_real2026PlayerTeam(e.p);
      const playerTeam=knownElsewhere&&knownElsewhere!==sideTeam?knownElsewhere:sideTeam;
      const actualTeam=e.t==='own'?otherTeam:playerTeam;
      const pos=(e.t==='goal'||e.t==='penalty')?'FWD':'MID';
      e.p=_real2026ResolveName(actualTeam,e.p,pos);
      if(e.a&&(e.t==='goal'||e.t==='penalty'))e.a=_real2026ResolveName(sideTeam,e.a,'MID');
    });
  });
}
function buildHardcoded2026Result(m){
  const r=simMatch(m.h,m.a,false,false,{gA:m.hs,gB:m.as}); // valid stats at the real score
  const events=[];
  (m.ev||[]).forEach(e=>{
    const scoreTeam=e.s==='h'?m.h:m.a,other=e.s==='h'?m.a:m.h,min=Math.max(1,Math.min(120,e.m||1));
    if(e.t==='goal'||e.t==='penalty'||e.t==='own'){
      const actualTeam=_real2026PlayerTeam(e.p);
      const own=e.t==='own'||(actualTeam&&actualTeam!==scoreTeam);
      events.push({min,add:0,team:scoreTeam,type:'goal',player:e.p,assist:own?null:e.a,pen:e.t==='penalty',og:own,ogTeam:own?actualTeam:undefined,goalType:own?'own_goal':e.t==='penalty'?'penalty':'open_play'});
    }else if(e.t==='yellow'||e.t==='red'||e.t==='second_yellow'){
      events.push({min,add:0,team:scoreTeam,type:e.t,player:e.p});
    }
  });
  r.events=events.length?r.events.filter(e=>!['goal','yellow','red','second_yellow'].includes(e.type)).concat(events):[];
  r.events.sort((x,y)=>(x.min+(x.add||0)*0.001)-(y.min+(y.add||0)*0.001));
  r.gA=m.hs;r.gB=m.as;r.winner=m.hs>m.as?m.h:(m.as>m.hs?m.a:null);
  r.real2026=true;r.real2026Id=m.id;r.real2026Date=m.date;
  return r;
}
function loadLive2026(btn){
  if((state.wcYear||2026)!==2026){alert('Live results are only available for the 2026 World Cup.');return;}
  if(btn){btn.disabled=true;btn.textContent='⏳ LOADING…';}
  let applied=0;
  try{
    const db=typeof WC2026_RESULTS_DB!=='undefined'?WC2026_RESULTS_DB:[];
    if(!db.length){alert('The hardcoded 2026 results database is missing.');return;}
    _real2026ApplySquadAdds();
    db.forEach(m=>{
      const grp=Object.entries(G).find(([g,cs])=>cs.includes(m.h)&&cs.includes(m.a));if(!grp)return;
      const gId=grp[0],fx=getFixtures(gId).find(([x,y])=>(x===m.h&&y===m.a)||(x===m.a&&y===m.h));
      let rec={...m};
      if(fx&&fx[0]===m.a&&fx[1]===m.h){
        rec={...m,h:m.a,a:m.h,hs:m.as,as:m.hs,ev:(m.ev||[]).map(e=>({...e,s:e.s==='h'?'a':'h'}))};
      }
      const r=buildHardcoded2026Result(rec);
      if(!state.groupResults[gId])state.groupResults[gId]=[];
      state.groupResults[gId]=state.groupResults[gId].filter(x=>!((x.tA===m.h&&x.tB===m.a)||(x.tA===m.a&&x.tB===m.h)));
      state.groupResults[gId].push(r);
      if(typeof eloCommit==='function')eloCommit([r],1,wcGroupComp(gId));
      applied++;
    });
  }catch(e){console.error('Hardcoded 2026 load failed',e);alert('Could not load the hardcoded 2026 results database.');}
  state.live2026On=true;
  if(_live2026Timer)clearInterval(_live2026Timer);
  _live2026Timer=null;
  render();
  if(!applied)alert('No hardcoded 2026 group results matched the current group draw.');
}

function simGroup(gId){
  state._conquestBatch=true;
  let fresh=[];
  try{
    fresh=simulateMissingGroupFixtures(gId);
    if(fresh.length&&typeof eloCommit==='function')eloCommit(fresh,1,wcGroupComp(gId));
  }finally{
    state._conquestBatch=false;
  }
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}

function inferKnockoutRound(){
  const order=koRounds();
  for(const round of order){
    const matches=(state.knockout.matches&&state.knockout.matches[round])||[];
    if(!matches.length)continue;
    const results=(state.knockout.results&&state.knockout.results[round])||[];
    if(results.length<matches.length||results.slice(0,matches.length).some(r=>!r))return round;
  }
  const fr=firstKORound();
  return state.champion?'DONE':((state.knockout.matches&&state.knockout.matches[fr]&&state.knockout.matches[fr].length)?fr:null);
}

function ensureKnockoutStarted(){
  if(!state.knockout)state.knockout={round:null,matches:{},results:{}};
  if(!state.knockout.matches)state.knockout.matches={};
  if(!state.knockout.results)state.knockout.results={};
  const fr=firstKORound();
  if(state.knockout.matches[fr]&&state.knockout.matches[fr].length){
    if(!state.knockout.round)state.knockout.round=inferKnockoutRound()||fr;
    return true;
  }
  const bracket=generateBracket();
  if(!bracket)return false;
  state.knockout.matches[fr]=[...bracket.left,...bracket.right];
  state.knockout.round=fr;
  if(typeof markScope==='function')markScope('round');
  return true;
}

function startKnockouts(){
  if(!ensureKnockoutStarted())return;
  state.tab='bracket';
  state.bracketView=state.bracketView||'bracket';
  document.querySelectorAll('.nav button').forEach((b,i)=>b.classList.toggle('active',i===2));
  render();
}

function simKO(round,idx){
  if(!state.knockout.matches[round]||!state.knockout.matches[round][idx])return;
  if((state.knockout.results[round]||[])[idx])return;
  const [a,b]=state.knockout.matches[round][idx];
  const r=wcSimMatch(a,b,true,{round,idx});
  if(!state.knockout.results[round])state.knockout.results[round]=[];
  while(state.knockout.results[round].length<=idx)state.knockout.results[round].push(null);
  state.knockout.results[round][idx]=r;
  checkAchievements(r);resolveBets(r);
  if(typeof eloCommit==='function')eloCommit([r],1,wcKOComp(round));
  if(round!=='3RD'){state.knockout.round=round;propagateKnockout(round);}
  state.tab='bracket';render();
}

function simAllKnockout(round){
  state._conquestBatch=true;
  const matches=state.knockout.matches[round];
  const existing=state.knockout.results[round]||[],fresh=[];
  state.knockout.results[round]=matches.map(([a,b],i)=>existing[i]||(()=>{const r=wcSimMatch(a,b,true,{round,idx:i});checkAchievements(r);fresh.push(r);return r})());
  if(typeof eloCommit==='function'&&fresh.length)eloCommit(fresh,1,wcKOComp(round));
  if(round!=='3RD'){state.knockout.round=round;propagateKnockout(round);}
  state._conquestBatch=false;
  state.tab='bracket';
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}

function advanceKnockout(){
  const order=koRounds();
  const ci=order.indexOf(state.knockout.round);
  const results=state.knockout.results[state.knockout.round];
  if(!results||results.length!==(state.knockout.matches[state.knockout.round]||[]).length||results.some(r=>!r))return;
  const winners=results.map(r=>r.winner);
  const next=order[ci+1];
  const path=FIFA_KO_PATH[state.knockout.round]||[];
  const nextMatches=path.map(([a,b])=>[winners[a],winners[b]]);
  state.knockout.matches[next]=nextMatches;
  // Generate third place match from SF losers.
  if(state.knockout.round==='SF'){
    const losers=results.map(r=>r.tA===r.winner?r.tB:r.tA);
    state.knockout.matches['3RD']=[losers];
  }
  state.knockout.round=next;
  if(typeof markScope==='function')markScope('round');
  render();
}

// Push known winners forward into the next round's slots as soon as matches are decided,
// so the bracket fills in live (a half-known next match shows one team + a pending slot).
function propagateKnockout(round){
  const order=koRounds();
  const ci=order.indexOf(round);
  if(ci<0||ci>=order.length-1)return;
  const matches=state.knockout.matches[round]||[];
  const results=state.knockout.results[round]||[];
  if(!matches.length)return;
  const winners=matches.map((m,i)=>{const r=results[i];return r?r.winner:null;});
  const path=FIFA_KO_PATH[round]||[];
  if(!path.length)return;
  const next=order[ci+1];
  state.knockout.matches[next]=path.map(([a,b])=>[winners[a]||null,winners[b]||null]);
  if(round==='SF'){
    const losers=matches.map((m,i)=>{const r=results[i];return r?(r.tA===r.winner?r.tB:r.tA):null;});
    if(losers.length>=2&&losers[0]&&losers[1])state.knockout.matches['3RD']=[[losers[0],losers[1]]];
  }
}

function crownChampion(){
  const results=state.knockout.results.F;
  if(!results||!results.length)return;
  state.champion=results[0].winner;
  state.knockout.round='DONE';
  // Track group positions
  Object.keys(G).forEach(g=>{
    const s=getStandings(g);
    s.forEach((t,i)=>{
      const key='grp'+(i+1);
      if(!state.history[key])state.history[key]={};
      state.history[key][t.id]=(state.history[key][t.id]||0)+1;
    });
  });
  // Track history (same as simulateAll)
  state.history.simCount++;
  state.history.wins[state.champion]=(state.history.wins[state.champion]||0)+1;
  koRounds().forEach(rd=>{
    const res=state.knockout.results[rd]||[];
    const teams=new Set();
    (state.knockout.matches[rd]||[]).forEach(([a,b])=>{teams.add(a);teams.add(b)});
    teams.forEach(t=>{if(!state.history[rd.toLowerCase()])state.history[rd.toLowerCase()]={};state.history[rd.toLowerCase()][t]=(state.history[rd.toLowerCase()][t]||0)+1});
  });
  // Check host wins achievement
  const hosts=(WC_HOSTS[state.wcYear||2026]||[]);
  if(hosts.includes(state.champion))unlockAchievement('host_wins',T[state.champion].n+' wins at home!');
  recordWCResultToLifetime();
  triggerConfetti();
  render();
}

// Record the completed World Cup into persistent lifetime stats (once per tournament)
function recordWCResultToLifetime(){
  if(typeof recordTournamentLifetime!=='function'||state._ltRecorded||!state.champion)return;
  state._ltRecorded=true;
  const fin=(state.knockout.results.F||[])[0];
  const runnerUp=fin?(fin.winner===fin.tA?fin.tB:fin.tA):null;
  const sf=[];(state.knockout.matches.SF||[]).forEach(([a,b])=>{sf.push(a);sf.push(b)});
  const participants=Object.values(G).reduce((acc,g)=>acc.concat(g),[]);
  const fmt=state.wcFormat===64?64:(state.wcFormat===32?32:48);
  recordTournamentLifetime(getAllResults(),{champion:state.champion,runnerUp,semifinalists:sf,participants,format:fmt,finishKey:fmt===64?'wc64':(fmt===32?'wc32':'wc48'),year:state.wcYear||2026});
}

function simulateAll(){
  if((state.wcFormat||48)===256){if(typeof sc256SimAll==='function')sc256SimAll();return;}
  state._conquestBatch=true;
  state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};state._ltRecorded=false;
  state.knockout={round:null,matches:{},results:{}};
  state.champion=null;
  state.bracketView='bracket';
  // Sim all groups
  Object.keys(G).forEach(g=>{
    const fixtures=getFixtures(g);
    state.groupResults[g]=fixtures.map(([a,b])=>{const r=wcSimMatch(a,b,false,{gId:g});checkAchievements(r);return r});
  });
  // Track group positions
  Object.keys(G).forEach(g=>{
    const s=getStandings(g);
    s.forEach((t,i)=>{
      const key='grp'+(i+1);
      if(!state.history[key])state.history[key]={};
      state.history[key][t.id]=(state.history[key][t.id]||0)+1;
    });
  });
  // Generate bracket
  const bracket=generateBracket();
  if(!bracket){state.tab='groups';render();return;}
  const fr=firstKORound();
  state.knockout.matches[fr]=[...bracket.left,...bracket.right];
  let currentMatches=state.knockout.matches[fr];
  for(const round of koRounds()){
    state.knockout.matches[round]=currentMatches;
    state.knockout.results[round]=currentMatches.map(([a,b],idx)=>{const r=wcSimMatch(a,b,true,{round,idx});checkAchievements(r);return r});
    const winners=state.knockout.results[round].map(r=>r.winner);
    const next=(FIFA_KO_PATH[round]||[]).map(([a,b])=>[winners[a],winners[b]]);
    currentMatches=next;
    if(round==='F'){
      state.champion=state.knockout.results.F[0].winner;
      state.knockout.round='DONE';
      // Track history
      state.history.simCount++;
      state.history.wins[state.champion]=(state.history.wins[state.champion]||0)+1;
      // Track round progression
      koRounds().forEach(rd=>{
        const res=state.knockout.results[rd]||[];
        const teams=new Set();
        (state.knockout.matches[rd]||[]).forEach(([a,b])=>{teams.add(a);teams.add(b)});
        teams.forEach(t=>{if(!state.history[rd.toLowerCase()])state.history[rd.toLowerCase()]={};state.history[rd.toLowerCase()][t]=(state.history[rd.toLowerCase()][t]||0)+1});
      });
    }
    if(round==='SF'){
      const sfResults=state.knockout.results.SF;
      const losers=sfResults.map(r=>r.tA===r.winner?r.tB:r.tA);
      state.knockout.matches['3RD']=[losers];
      state.knockout.results['3RD']=[wcSimMatch(losers[0],losers[1],true,{round:'3RD',idx:0})];
    }
  }
  recordWCResultToLifetime();
  if(typeof eloCommit==='function')eloCommit(stampWorldCupComps(),1); // whole-tournament movers, preserving stage labels
  state.tab='bracket';
  state.bracketView='bracket';
  document.querySelectorAll('.nav button').forEach((b,i)=>b.classList.toggle('active',i===2));
  triggerConfetti();
  state._conquestBatch=false;
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}


// ═══════════════════════════════════════════════════════════════
// ADVANCED SIM MODAL
// ═══════════════════════════════════════════════════════════════

let advSim=null;
let advTimer=null;

function showAdvancedSim(aId,bId,ko,gId,opts){
  opts=opts||{};
  const neutral=opts.sc256Ref;
  const r=neutral?simMatch(aId,bId,ko):wcSimMatch(aId,bId,ko,gId?{gId}:null);
  advSim={r,min:0,paused:false,speed:1,done:false,revealed:[],gId,ko:false,koRound:null,koIdx:null,sc256Ref:opts.sc256Ref||null,competitionName:opts.competitionName||null,stageName:opts.stageName||null,scoreboardStyle:opts.scoreboardStyle||null};
  renderAdvSimShell();
  advTimer=setTimeout(advSimTick,advTickDelay());
}
function showAdvancedSimKO(round,idx){
  clearTimeout(advTimer);
  if(!state.knockout.matches[round]||!state.knockout.matches[round][idx])return;
  if((state.knockout.results[round]||[])[idx])return;
  const [a,b]=state.knockout.matches[round][idx];
  const r=wcSimMatch(a,b,true,{round,idx});
  advSim={r,min:0,paused:false,speed:1,done:false,revealed:[],gId:null,ko:true,koRound:round,koIdx:idx};
  renderAdvSimShell();
  advTimer=setTimeout(advSimTick,advTickDelay());
}

function advTogglePause(){
  if(!advSim)return;
  advSim.paused=!advSim.paused;
  document.getElementById('advPauseBtn').textContent=advSim.paused?'▶ PLAY':'⏸ PAUSE';
  document.getElementById('advPauseBtn').style.background=advSim.paused?'#4ecdc4':'#555';
  if(!advSim.paused){clearTimeout(advTimer);advTimer=setTimeout(advSimTick,advTickDelay())}
}
function advSetSpeed(s){
  if(!advSim)return;
  s=Math.max(1,Math.min(5,parseInt(s,10)||1));
  const prev=advSim.speed;
  advSim.speed=s;
  document.querySelectorAll('.adv-speed-btn').forEach(b=>{
    b.style.background=parseInt(b.dataset.speed)===s?'#d4a843':'#333';
    b.style.color=parseInt(b.dataset.speed)===s?'#1a1a2e':'#aaa';
  });
  if(s!==prev&&!advSim.paused&&!advSim.waitingResume&&!advSim.done){
    clearTimeout(advTimer);
    advTimer=setTimeout(advSimTick,advTickDelay());
    if(typeof advStartClock==='function')advStartClock();
  }
}
function advSpeedablePitch(){
  return !!advSim;
}
function advEffectiveSpeed(){
  const sp=advSim&&advSim.speed?parseInt(advSim.speed,10)||1:1;
  if(sp>=5)return 18;
  return sp;
}
// Six clock updates per match minute. Total match duration stays close to the
// old pacing, but viewers now see the seconds race between event minutes.
function advTickDelay(){
  const sp=advEffectiveSpeed();
  return advSim&&advSim.view==='pitch'?105/(advSpeedablePitch()?sp:1):34/sp;
}
function advUpdateViewControls(){
  if(!advSim)return;
  const pitch=advSim.view==='pitch';
  const speeds=document.getElementById('advSpeedControls'),fixed=document.getElementById('advPitchSpeed');
  if(speeds)speeds.style.display='flex';
  if(fixed)fixed.style.display='none';
}

// Build a phase-aware clock schedule: real minutes, then stoppage (45+N), with pauses.
function buildAdvSchedule(r){
  const hasET=r.events.some(e=>e.type==='et_start');
  const phases=[
    {base:0,reg:45,stop:r.htStop||3,end:'halftime'},
    {base:45,reg:45,stop:r.ftStop||4,end:'fulltime'}
  ];
  if(hasET){
    phases.push({base:90,reg:15,stop:r.etStop1||1,end:'et_halftime'});
    phases.push({base:105,reg:15,stop:r.etStop2||1,end:'fulltime_et'});
  }
  const sched=[];
  const clocked=(r.events||[]).filter(e=>e.team);
  clocked.forEach((e,i)=>{if(e._clockSec==null)e._clockSec=[10,20,30,40,50][i%5]});
  const addMinute=(min,add)=>{for(let sec=0;sec<60;sec+=10)sched.push({label:(add?min+'+'+add:min)+':'+String(sec).padStart(2,'0'),min,add:add||0,sec})};
  phases.forEach(ph=>{
    for(let k=1;k<=ph.reg;k++)addMinute(ph.base+k,0);
    const endBase=ph.base+ph.reg;
    for(let k=1;k<=ph.stop;k++)addMinute(endBase,k);
    sched.push({marker:ph.end});
  });
  return sched;
}

function advRenderEvent(e,evBox){
  const div=document.createElement('div');
  if(e.type==='corner'){div.className='adv-event corner-event';div.style.borderLeftColor='#4ecdc4';div.innerHTML=`<strong>${fmtMin(e)}'</strong> CORNER · ${T[e.team].n}`}
  else if(e.type==='sub'){div.className='adv-event sub-event';div.style.borderLeftColor='#2d8543';div.innerHTML=`<strong>${fmtMin(e)}'</strong> SUB: ${e.off} OFF, ${e.on} ON (${T[e.team].n})`}
  else if(e.type==='injury'){div.className='adv-event';div.style.borderLeftColor='#cc6600';div.innerHTML=`<strong>${fmtMin(e)}'</strong> INJURY: ${e.player}${e.injuryGames?` - out ${e.injuryGames} match${e.injuryGames>1?'es':''}`:''} (${T[e.team].n})`}
  else if(e.type==='var_disallowed'){div.className='adv-event var-event';div.style.borderLeftColor='#999';div.style.textDecoration='line-through';div.innerHTML=`<strong>${fmtMin(e)}'</strong> VAR REVIEW: ${e.player} — GOAL DISALLOWED (${T[e.team].n})`}
  else if(e.type==='second_yellow'){div.className='adv-event red-card';div.innerHTML=`<strong>${fmtMin(e)}'</strong> SECOND YELLOW: ${e.player} - SENT OFF, suspended 1 match (${T[e.team].n})${e.ovrAfter!=null?` <small>OVR ${e.ovrBefore} -> ${e.ovrAfter}</small>`:''}`}
  else{
    const icon=e.type==='goal'?(e.og?'\u{1F534}':e.pen?'\u{1F3AF}':'\u26BD'):e.type==='yellow'?'\u{1F7E8}':'\u{1F7E5}';
    const cls=e.type==='goal'?'goal':e.type==='red'?'red-card':'card';
    div.className='adv-event '+cls;
    let txt=`<strong>${fmtMin(e)}'</strong> ${icon} ${e.player} (${T[e.team].n})`;
    if(e.type==='goal'&&e.og)txt+=' [OWN GOAL]';else if(e.assist)txt+=' — assist: '+e.assist;
    if(e.pen)txt+=' [PEN]';if(e.et)txt+=' [ET]';
    if(e.type==='goal'&&e.goalType&&!e.og&&!e.pen){
      const labels={long_range:'LONG RANGE',corner_header:'CORNER HEADER',cross_header:'HEADER',cross:'CROSS',free_kick:'FREE KICK',volley:'VOLLEY',rebound:'REBOUND',tap_in:'TAP-IN',through_ball:'THROUGH BALL',red_card_pressure:'RED CARD PRESSURE',sub_impact:'SUB IMPACT'};
      if(labels[e.goalType])txt+=' ['+labels[e.goalType]+']';
    }
    if(e.var&&!e.varDisallowed)txt+=' ✅ VAR CONFIRMED';
    if(e.type==='red')txt+=` - SENT OFF${e.suspensionGames?`, suspended ${e.suspensionGames} match${e.suspensionGames>1?'es':''}`:''}${e.ovrAfter!=null?` - OVR ${e.ovrBefore} -> ${e.ovrAfter}`:''}`;
    div.innerHTML=txt;
    if(e.type==='goal'){
      const ga=(advSim.revealed||[]).filter(x=>x.type==='goal'&&x.team===advSim.r.tA).length;
      const gb=(advSim.revealed||[]).filter(x=>x.type==='goal'&&x.team===advSim.r.tB).length;
      const tag=e.og?'OWN GOAL':e.pen?'PENALTY':e.goalType?e.goalType.replaceAll('_',' '):'';
      div.classList.remove('goal');div.classList.add('adv-goal-line');
      div.innerHTML=`<span class="agl-min">${fmtMin(e)}'</span><span class="agl-ball">⚽</span><span class="agl-main"><b>${e.player}</b><small>${T[e.team].n}${tag?' · '+tag:''}${e.assist?' · assist '+e.assist:''}</small></span><span class="agl-score">${ga}<i>–</i>${gb}</span>`;
      const score=document.getElementById('advScore');if(score){score.classList.remove('adv-score-hit');void score.offsetWidth;score.classList.add('adv-score-hit');}
      if(typeof advScoreboardGoal==='function')advScoreboardGoal(e.team===advSim.r.tA?'A':'B');
      if(advSim.view!=='pitch')advGoalImpact(e,ga,gb);
    }
  }
  evBox.appendChild(div);evBox.scrollTop=evBox.scrollHeight;
}

function advGoalImpact(e,ga,gb){
  // The big "sun"/rays goal card is gone — goals now pop on the scoreboard itself.
  if(typeof advScoreboardGoal==='function')advScoreboardGoal(e.team===advSim.r.tA?'A':'B');
  return;
}

function advRefreshGoalSummary(){
  if(!advSim)return;
  const list=team=>(advSim.revealed||[]).filter(e=>e.type==='goal'&&e.team===team).map(e=>`<span><b>${e.player}</b> ${fmtMin(e)}'${e.og?' OG':e.pen?' PEN':''}</span>`).join('');
  const a=document.getElementById('advGoalsA'),b=document.getElementById('advGoalsB');
  if(a)a.innerHTML=list(advSim.r.tA)||'<span class="none">NO GOALS</span>';
  if(b)b.innerHTML=list(advSim.r.tB)||'<span class="none">NO GOALS</span>';
}

function advMarker(marker,evBox){
  const banner=t=>{const d=document.createElement('div');d.className='adv-event';d.style.cssText='background:rgba(212,168,67,.15);color:#d4a843;font-weight:700;text-align:center';d.innerHTML=t;evBox.appendChild(d);evBox.scrollTop=evBox.scrollHeight};
  const ctrl=document.getElementById('advResumeControls')||document.getElementById('advControls');
  advSim.waitingResume=true;
  advSetAddedTimeBadge('advAddedTime',null);
  advSetAddedTimeBadge('p2dAddedTime',null);
  const B=(label,bg,onclick,pulse)=>`<button onclick="${onclick}" style="padding:10px 28px;border:none;border-radius:6px;background:${bg};color:${bg==='#d4a843'?'#1a1a2e':'#fff'};cursor:pointer;font-family:Bebas Neue;font-size:14px;letter-spacing:1px;${pulse?'animation:pulse 1s infinite':''}">${label}</button>`;
  const hasET=advSim.sched.some(s=>s.marker==='et_halftime');
  if(advSim.view==='pitch'&&typeof pitch2dMarker==='function')pitch2dMarker(marker);
  const resume="advSim.waitingResume=false;advClearResumeField();const rc=document.getElementById('advResumeControls');if(rc)rc.innerHTML='';if(advSim.view==='pitch'&&typeof pitch2dResume==='function')pitch2dResume();advUpdateViewControls();advSimTick()";
  if(marker==='halftime'){banner('\u23F8 HALF TIME');ctrl.innerHTML=B('\u25B6 START 2ND HALF','#d4a843',resume,true)}
  else if(marker==='fulltime'){
    banner('\u{1F3C1} FULL TIME — 90 MINUTES');
    if(hasET)ctrl.innerHTML=B('\u26A1 EXTRA TIME','#cc6600',resume,true);
    else if(advSim.r.penDetail)ctrl.innerHTML=B('\u{1F3AF} PENALTY SHOOTOUT','#cc3333','advShowPenalties()',true);
    else ctrl.innerHTML=B('CLOSE & SAVE','#d4a843','advFinishAndClose()');
  }
  else if(marker==='et_halftime'){banner('\u23F8 HALF TIME (EXTRA TIME)');ctrl.innerHTML=B('\u25B6 START ET 2ND HALF','#d4a843',resume,true)}
  else if(marker==='fulltime_et'){
    banner('\u{1F3C1} FULL TIME — AFTER EXTRA TIME');
    if(advSim.r.penDetail)ctrl.innerHTML=B('\u{1F3AF} PENALTY SHOOTOUT','#cc3333','advShowPenalties()',true);
    else ctrl.innerHTML=B('CLOSE & SAVE','#d4a843','advFinishAndClose()');
  }
  // Mirror the same control(s) onto the pitch as an easy-to-reach popup button.
  advSim._resumeHTML=ctrl.innerHTML;
  if(advSim.view==='pitch'&&typeof p2dShowResumeField==='function')p2dShowResumeField(advSim._resumeHTML);
}
// Remove the on-pitch resume popup (used when a break ends or the modal moves on).
function advClearResumeField(){const rf=document.getElementById('p2dResumeField');if(rf)rf.remove();if(advSim)advSim._resumeHTML=null;}

function advSimTick(){
  if(!advSim||advSim.paused||advSim.done||advSim.waitingResume)return;
  if(!advSim.sched){advSim.sched=buildAdvSchedule(advSim.r);advSim.step=0}
  if(advSim.step>=advSim.sched.length){advFinish();return}
  const step=advSim.sched[advSim.step++];
  const evBox=document.getElementById('advEvents');
  if(step.marker){advMarker(step.marker,evBox);return}
  advSim.lastMin=step.min;
  advSim._clk={min:step.min,add:step.add||0,at:performance.now(),sec:0};
  advUpdateClockDisplay();
  // Entering extra time
  if(step.min===91&&!step.add&&step.sec===0){const d=document.createElement('div');d.className='adv-event goal';d.style.color='#4ecdc4';d.style.textAlign='center';d.innerHTML='<strong>\u26A1 EXTRA TIME</strong>';evBox.appendChild(d)}
  // Added-time announcement at the first stoppage minute
  if(step.add===1&&step.sec===0){const st=advSim.r.events.find(e=>e.type==='stoppage'&&e.min===step.min);if(st){const d=document.createElement('div');d.className='adv-event';d.innerHTML=`<strong>${step.min}'</strong> ADDED TIME: +${st.added} min`;evBox.appendChild(d);evBox.scrollTop=evBox.scrollHeight}}
  // Reveal player events for this tick
  const evs=advSim.r.events.filter(e=>e.team&&e.min===step.min&&(e.add||0)===(step.add||0)&&(e._clockSec||0)===step.sec&&['goal','yellow','red','second_yellow','sub','injury','var_disallowed','corner'].includes(e.type));
  evs.forEach(e=>{advSim.revealed.push(e);advRenderEvent(e,evBox)});
  advRefreshGoalSummary();
  advUpdateRedCards();
  if(advSim.view==='pitch'&&typeof pitch2dEvents==='function')pitch2dEvents(evs,step);
  const ga=advSim.revealed.filter(e=>e.type==='goal'&&e.team===advSim.r.tA).length;
  const gb=advSim.revealed.filter(e=>e.type==='goal'&&e.team===advSim.r.tB).length;
  advSetScoreboardScore(ga,gb);
  advTimer=setTimeout(advSimTick,advTickDelay());
}

function advFinish(){
  if(!advSim)return;
  clearTimeout(advTimer);
  advSim.done=true;
  const r=advSim.r;
  if(!advSim.committed&&advSim.koRound){
    if(!state.knockout.results[advSim.koRound])state.knockout.results[advSim.koRound]=[];
    while(state.knockout.results[advSim.koRound].length<=advSim.koIdx)state.knockout.results[advSim.koRound].push(null);
    state.knockout.results[advSim.koRound][advSim.koIdx]=r;
    if(advSim.koRound!=='3RD'&&typeof propagateKnockout==='function')propagateKnockout(advSim.koRound);
  }else if(!advSim.committed&&advSim.qualRef){
    if(typeof saveQualMatchResult==='function')saveQualMatchResult(advSim.qualRef,r);
  }else if(!advSim.committed&&advSim.gId){
    if(!state.groupResults[advSim.gId])state.groupResults[advSim.gId]=[];
    state.groupResults[advSim.gId]=state.groupResults[advSim.gId].filter(x=>!(x.tA===r.tA&&x.tB===r.tB));
    state.groupResults[advSim.gId].push(r);
  }else if(!advSim.committed&&advSim.sc256Ref){
    if(typeof sc256StoreResult==='function')sc256StoreResult(advSim.sc256Ref,r);
    advSim.committed=true;
  }
  if(!advSim.committed&&!advSim.qualRef&&!advSim.sc256Ref&&typeof eloCommit==='function')eloCommit([r],1,advSim.koRound?wcKOComp(advSim.koRound):wcGroupComp(advSim.gId)); // qual path commits inside saveQualMatchResult
  advSim.committed=true;
  const status=document.getElementById('advStatus');if(status)status.textContent='FULL TIME';
  const board=document.querySelector('.asb');if(board)board.classList.add('is-fulltime');
  advRefreshGoalSummary();
  if(r.penA!==null)document.getElementById('advPenalties').textContent='PENALTIES: '+r.penA+' \u2014 '+r.penB;
  if(advSim.view==='pitch'&&typeof pitch2dFinish==='function')pitch2dFinish();
  const rc=document.getElementById('advResumeControls')||document.getElementById('advControls');
  rc.innerHTML=`<button onclick="advCloseSave()" style="padding:10px 28px;border:none;border-radius:6px;background:#d4a843;color:#1a1a2e;cursor:pointer;font-family:Bebas Neue;font-size:14px;letter-spacing:1px">CLOSE & SAVE</button>`;
}

function advCloseSave(){
  clearTimeout(advTimer);clearInterval(advClockTimer);
  if(advSim&&advSim.view==='pitch'&&typeof pitch2dTeardown==='function')pitch2dTeardown();
  const wasKO=!!(advSim&&advSim.koRound);
  advSim=null;
  const modal=document.getElementById('modalContainer');if(modal)modal.innerHTML='';
  if(wasKO){state.tab='bracket';state.scActive=false;}
  render();
}
function advFinishAndClose(){
  if(!advSim)return;
  if(typeof advClearResumeField==='function')advClearResumeField();
  advFinish();
  if(advSim&&advSim.done)advCloseSave();
}

// Interactive penalty shootout — faithfully replays the recorded kicks (which already
// stop the instant the shootout is decided), so the table and score stay consistent.
function advShowPenalties(){
  if(!advSim||!advSim.r||!advSim.r.penDetail)return;
  if(typeof advClearResumeField==='function')advClearResumeField();
  // Always use the polished 2D shootout. Force pitch view so its container + state exist
  // (works even when the user was watching the text Commentary feed).
  if(advSim.view!=='pitch'||typeof P2D==='undefined'||!P2D){if(typeof pitch2dSetView==='function')pitch2dSetView('pitch');}
  if(typeof pitch2dPenalties==='function')pitch2dPenalties();
}

// Per-World-Cup themed scoreboard (used by both 2D pitch and commentary views).
// Each edition gets a dramatically different look via a theme variant + that year's palette.
function advScoreboardTheme(){
  const yr=state.wcYear||2026;
  const ed=(typeof WC_EDITIONS!=='undefined'&&WC_EDITIONS[yr])||{};
  const yrs=(typeof WC_EDITIONS!=='undefined')?Object.keys(WC_EDITIONS).map(Number).filter(n=>!isNaN(n)).sort((a,b)=>a-b):[yr];
  const variant=Math.max(0,yrs.indexOf(yr))%6;
  return {yr,variant,name:(advSim&&advSim.competitionName)||ed.name||('FIFA World Cup '+yr+'™'),accent:ed.accent||'#d4a843',headerTxt:ed.headerTxt||'#d4a843',headerBg:ed.headerBg||'linear-gradient(135deg,#1a1a3a,#2a2050)'};
}
// Gold FIFA World Cup trophy emblem (inline, always renders) for the scoreboard centre.
const ASB_TROPHY=`<svg class="asb-trophy-svg" viewBox="0 0 44 58" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="asbGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6dd88"/><stop offset=".5" stop-color="#e6b94e"/><stop offset="1" stop-color="#a9781f"/></linearGradient></defs><path fill="url(#asbGold)" d="M13 3h18c.4 5.2.2 11.4-2.2 15.8-1.7 3.1-4.2 5.2-4.8 8.2-.5 2.6-.5 5.3-.5 8.4h3.7v4.2h3.1v4.1H13.7v-4.1h3.1v-4.2h3.7c0-3.1 0-5.8-.5-8.4-.6-3-3.1-5.1-4.8-8.2C12.8 14.4 12.6 8.2 13 3z"/><path fill="url(#asbGold)" d="M9 4c0 6 1.4 10.6 6 12.2l-.9-3.2C11 11.6 11 7.6 11.2 4.6 11.2 4.3 9 4 9 4zM35 4c0 6-1.4 10.6-6 12.2l.9-3.2C33 11.6 33 7.6 32.8 4.6 32.8 4.3 35 4 35 4z"/><rect x="11" y="50" width="22" height="5" rx="1.5" fill="url(#asbGold)"/></svg>`;
function advStageLabel(){
  if(advSim&&advSim.stageName)return String(advSim.stageName).toUpperCase();
  if(advSim&&advSim.koRound)return koRoundName(advSim.koRound).toUpperCase();
  if(advSim&&advSim.gId)return 'GROUP '+String(advSim.gId).toUpperCase()+' · MATCHDAY';
  if(advSim&&advSim.qualRef)return 'QUALIFIER';
  return 'GROUP STAGE';
}
function advSetScoreboardScore(ga,gb){
  const a=document.getElementById('advScoreA'),b=document.getElementById('advScoreB'),s=document.getElementById('advScore');
  if(a&&b){a.textContent=ga;b.textContent=gb;}else if(s)s.textContent=ga+' — '+gb;
}
// Clock that ticks by the second within each minute, e.g. "59:09'".
let advClockTimer=null;
function advClockText(){
  if(!advSim)return '0:00';
  const c=advSim._clk;if(!c)return '0:00';
  let sec=c.sec||0;
  if(!advSim.paused&&!advSim.waitingResume&&!advSim.done){
    const tick=(typeof advTickDelay==='function'?advTickDelay():400);
    const floor=(typeof advSpeedablePitch==='function'&&advSpeedablePitch())?Math.max(4,105/advEffectiveSpeed()):120;
    const frac=Math.min(1,(performance.now()-c.at)/Math.max(floor,tick));
    sec=Math.min(59,Math.floor(frac*60));c.sec=sec;
  }
  return (c.min+(c.add||0))+':'+String(sec).padStart(2,'0');
}
function advAddedTimeAllowance(c){
  if(!c||!c.add||!advSim||!advSim.r||advSim.waitingResume||advSim.done)return 0;
  const stoppage=(advSim.r.events||[]).find(e=>e.type==='stoppage'&&e.min===c.min);
  return stoppage?stoppage.added:(c.add||0);
}
function advSetAddedTimeBadge(id,c){
  const badge=document.getElementById(id);if(!badge)return;
  const allowance=advAddedTimeAllowance(c);
  badge.textContent='+'+allowance+"'";
  badge.hidden=!allowance;
}
function advUpdateClockDisplay(){
  const el=document.getElementById('advClock');if(el)el.textContent=advClockText();
  advSetAddedTimeBadge('advAddedTime',advSim&&advSim._clk);
}
function advStartClock(){
  clearInterval(advClockTimer);
  const interval=(typeof advSpeedablePitch==='function'&&advSpeedablePitch())?Math.max(16,Math.round(90/Math.max(1,advEffectiveSpeed()))):120;
  advClockTimer=setInterval(()=>{const el=document.getElementById('advClock');if(!el||!advSim){clearInterval(advClockTimer);return;}advUpdateClockDisplay();},interval);
}
// Small, noticeable goal pop on the scoreboard (replaces the big pitch "sun" celebration).
function advScoreboardGoal(team){
  const box=document.getElementById(team==='A'?'advScoreA':'advScoreB');
  if(box){box.classList.remove('asb-goal');void box.offsetWidth;box.classList.add('asb-goal');setTimeout(()=>box&&box.classList.remove('asb-goal'),1300);}
  // Flash the frame of the TOP board — themed board uses .asb-frame, the abbreviation pitch-clone
  // uses .p2d-sb-frame (scoped to .asb-top so the in-pitch HUD's own scorebar isn't touched).
  const frame=document.querySelector('.asb-top .asb-frame, .asb-top .p2d-sb-frame');
  if(frame){frame.classList.remove('asb-goal-flash');void frame.offsetWidth;frame.classList.add('asb-goal-flash');setTimeout(()=>frame&&frame.classList.remove('asb-goal-flash'),900);}
}
// Show a 🟥 chip next to a team's name on every live scoreboard style once it has
// had a player sent off (count appended when more than one).
function advUpdateRedCards(){
  if(!advSim||!advSim.r)return;
  const r=advSim.r,shown=advSim.revealed||[];
  const cnt=tid=>shown.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===tid).length;
  const set=(id,n)=>{const el=document.getElementById(id);if(!el)return;el.hidden=n<1;el.classList.toggle('multi',n>1);el.dataset.count=n>1?n:'';};
  const a=cnt(r.tA),b=cnt(r.tB);
  set('asbRedA',a);set('asbRedB',b);set('p2dRedA',a);set('p2dRedB',b);
}
function advScoreColors(a,b){
  const bright=['#ff4f87','#ff6b35','#facc15','#42e8d1','#28a8ff','#7868ff','#a855f7','#ed4cff','#34d399','#fb7185'];
  let h=17;for(const c of a+'|'+b)h=(h*33+c.charCodeAt(0))>>>0;
  const pool=[...bright];for(let i=pool.length-1;i>0;i--){h=(h*1664525+1013904223)>>>0;const j=h%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,4);
}
function advScoreboardHTML(r,tA,tB){
  const th=advScoreboardTheme();
  const mark=(typeof tournamentMark==='function')?tournamentMark('asb-centre-logo'):`<b class="asb-cup">CUP</b>`;
  const isFinal=advSim&&advSim.koRound==='F';
  const compTxt=`${(th.name||'').replace(/™/g,'').toUpperCase()} &middot; ${advStageLabel()}`;
  const colors=advScoreColors(r.tA,r.tB);
  const _selA=typeof p2dKit==='function'?p2dKit(r.tA):0,kitA=typeof p2dKitStyle==='function'?p2dKitStyle(r.tA,_selA).p:'#fff';
  const _selB=typeof p2dKit==='function'?p2dKit(r.tB,kitA):0,kitB=typeof p2dKitStyle==='function'?p2dKitStyle(r.tB,_selB).p:'#fff';
  const isWC=!(advSim&&advSim.qualRef);
  const useAbbr=(state.settings&&state.settings.scoreboardNames)==='abbr';
  const labelA=useAbbr?r.tA:tA.n,labelB=useAbbr?r.tB:tB.n;
  const styleSuffix=!isWC?'basic':({2018:'2018',2022:'2022',2026:'2026',2034:'2034',2038:'2038',2042:'2042',2046:'2046',2050:'2050',2054:'2054',2058:'2058'}[th.yr]||'alt');
  const styleClass='asb-'+styleSuffix;
  // The historic 2018/2022 boards are defined only as the pitch-style broadcast bug, so render the
  // TOP scoreboard with that exact markup too (matches the lower pitch scorebar in every view).
  const useP2dMirror=useAbbr||styleSuffix==='2018'||styleSuffix==='2022';
  // Abbreviation mode: draw the TOP board as an exact (enlarged) copy of the lower 2D-pitch
  // scoreboard, so both broadcast bars share one uniform design. Live updates stay wired through the
  // same element IDs (advScoreA/B, advScore, advClock, advAddedTime, asbRedA/B, advStatus, advPenalties);
  // only the class/markup mirror the pitch HUD's scorebar (p2d-sb-*).
  if(useP2dMirror){
    const pmark=(typeof tournamentMark==='function')?tournamentMark('p2d-wc-logo'):`<b class="p2d-cup-mark">CUP</b>`;
    return `<div class="asb asb-top asb-abbrpitch" style="--acc:${th.accent};--ka:${kitA};--kb:${kitB}">
      <span id="advStatus" class="asb-status" hidden aria-live="polite">LIVE</span>
      <div class="p2d-scorebar p2d-sb-${styleSuffix}" style="--ka:${kitA};--kb:${kitB}">
        <div class="p2d-sb-comp">${compTxt}</div>
        <div class="p2d-sb-line">
          <div class="p2d-sb-frame" style="--f1:${colors[0]};--f2:${colors[1]};--f3:${colors[2]};--f4:${colors[3]}">
            <div class="p2d-sb-strip">
              <div class="p2d-sb-team"><i style="--kit:${kitA}"></i><img src="${flagUrl(tA.f)}"><span>${labelA}</span><span id="asbRedA" class="p2d-sb-red" hidden></span></div>
              <b id="advScoreA" class="p2d-sb-num">0</b>
              <div id="advScore" class="p2d-sb-mark">${pmark}</div>
              <b id="advScoreB" class="p2d-sb-num">0</b>
              <div class="p2d-sb-team rev"><span id="asbRedB" class="p2d-sb-red" hidden></span><span>${labelB}</span><img src="${flagUrl(tB.f)}"><i style="--kit:${kitB}"></i></div>
            </div>
          </div>
          <div class="p2d-clockline"><div id="advClock" class="p2d-clock">0:00</div><span id="advAddedTime" class="scoreboard-added-time" hidden>+0'</span></div>
        </div>
        <div id="advPenalties" class="asb-pens"></div>
      </div>
    </div>`;
  }
  // FULL-NAMES mode keeps the themed per-edition broadcast board (rendered larger via CSS).
  return `<div class="asb asb-top ${styleClass} asb-v${th.variant}" style="--acc:${th.accent};--ka:${kitA};--kb:${kitB}">
    <span id="advStatus" class="asb-status" aria-live="polite">LIVE</span>
    <div class="asb-compbox ${isFinal?'final':''}">${compTxt}</div>
    <div class="asb-strip">
      <div class="asb-frame" style="--f1:${colors[0]};--f2:${colors[1]};--f3:${colors[2]};--f4:${colors[3]}">
        <div class="asb-row">
          <div class="asb-team"><i class="asb-kit" style="--kit:${kitA}"></i><img class="asb-flag" src="${flagUrl(tA.f)}"><span class="asb-code" data-abbr="${r.tA}">${labelA}</span><span id="asbRedA" class="asb-red" hidden></span></div>
          <span id="advScoreA" class="asb-num">0</span>
          <span id="advScore" class="asb-emblem">${mark}</span>
          <span id="advScoreB" class="asb-num">0</span>
          <div class="asb-team right"><span id="asbRedB" class="asb-red" hidden></span><span class="asb-code" data-abbr="${r.tB}">${labelB}</span><img class="asb-flag" src="${flagUrl(tB.f)}"><i class="asb-kit" style="--kit:${kitB}"></i></div>
        </div>
      </div>
      <span class="asb-clockline"><span id="advClock" class="asb-clock">0:00</span><span id="advAddedTime" class="scoreboard-added-time" hidden>+0'</span></span>
    </div>
    <div id="advPenalties" class="asb-pens"></div>
  </div>`;
}

function renderAdvSimShell(){
  if(!advSim)return;
  const r=advSim.r;const tA=T[r.tA],tB=T[r.tB];
  const view=advSim.view||(state.settings&&state.settings.liveView)||'pitch';
  advSim.view=view;
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay">
    <div class="modal" style="max-width:860px">
      <div class="adv-sim">
        <div class="adv-header">
          ${advScoreboardHTML(r,tA,tB)}
        </div>
        <div id="advControls" class="adv-controls">
          <div id="advTransport" class="adv-transport">
          <button id="advPauseBtn" onclick="advTogglePause()" style="background:#555;color:#fff;padding:8px 18px;border:none;border-radius:6px;cursor:pointer;font-family:Bebas Neue;font-size:13px;letter-spacing:1px">⏸ PAUSE</button>
          <span id="advPitchSpeed" class="adv-pitch-speed">LIVE PACE</span>
          <span id="advSpeedControls" class="adv-speed-controls" style="display:none">
            <button class="adv-speed-btn" data-speed="1" onclick="advSetSpeed(1)" style="background:#d4a843;color:#1a1a2e;padding:8px 14px;border:none;border-radius:6px;cursor:pointer;font-family:Bebas Neue;font-size:13px">1x</button>
            <button class="adv-speed-btn" data-speed="2" onclick="advSetSpeed(2)" style="background:#333;color:#aaa;padding:8px 14px;border:none;border-radius:6px;cursor:pointer;font-family:Bebas Neue;font-size:13px">2x</button>
            <button class="adv-speed-btn" data-speed="5" onclick="advSetSpeed(5)" style="background:#333;color:#aaa;padding:8px 14px;border:none;border-radius:6px;cursor:pointer;font-family:Bebas Neue;font-size:13px">5x</button>
          </span>
          </div>
          <div id="advResumeControls" class="adv-resume-controls"></div>
        </div>
        <div class="adv-view-tabs">
          <button id="p2dTabPitch" class="adv-view-tab ${view==='pitch'?'active':''}" onclick="pitch2dSetView('pitch')">⚽ 2D PITCH</button>
          <button id="p2dTabFeed" class="adv-view-tab ${view==='feed'?'active':''}" onclick="pitch2dSetView('feed')">📋 COMMENTARY</button>
        </div>
        <div id="advPitchWrap" class="adv-pitch-wrap" style="display:${view==='pitch'?'block':'none'}"></div>
        <div id="advFeedWrap" style="display:${view==='feed'?'block':'none'}">
          <div id="advEvents" class="adv-events" style="min-height:120px"></div>
        </div>
      </div>
    </div>
  </div>`;
  if(view==='pitch'&&typeof pitch2dInit==='function')pitch2dInit();
  advUpdateViewControls();
  advUpdateRedCards();
  advStartClock();
}


// ═══ BETTING (resolve logic) ═══
function placeBet(aId,bId,gId,pick,odds){
  const bet=50;
  if(state.betting.bankroll<bet){alert('Not enough funds!');return}
  state.betting.bankroll-=bet;
  // Save pending bet — resolves when the match is actually simmed
  state.betting.bets.push({a:aId,b:bId,gId,pick,odds,bet,resolved:false});
  render();
}

// Call after every match sim to resolve pending bets
function resolveBets(r){
  if(!state.betting||!state.betting.bets)return;
  state.betting.bets.forEach(b=>{
    if(b.resolved)return;
    if(b.a===r.tA&&b.b===r.tB){
      b.resolved=true;
      const result=r.gA>r.gB?'A':r.gA===r.gB?'D':'B';
      const won=result===b.pick;
      const payout=won?Math.round(b.bet*b.odds):0;
      if(won)state.betting.bankroll+=payout;
      state.betting.history.push({desc:`${T[r.tA].n} ${r.gA}-${r.gB} ${T[r.tB].n} (bet: ${b.pick==='A'?T[r.tA].n:b.pick==='B'?T[r.tB].n:'Draw'})`,won,payout:won?payout-b.bet:-b.bet});
    }
  });
  state.betting.bets=state.betting.bets.filter(b=>!b.resolved);
}
