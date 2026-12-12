// ═══════════════════════════════════════════════════════════════
// QUALIFICATION SYSTEM
// Realistic per-confederation qualifying with on-demand match sim,
// standings, top scorers, drama tracker, and an animated draw.
// ═══════════════════════════════════════════════════════════════

// ═══ LIGHTWEIGHT GROUP DRAW (used by the WC year-switcher in ui.js) ═══
function drawGuestSwapRate(v){
  const raw=v!=null?Number(v):(state.settings&&state.settings.guestSwapChance!=null?Number(state.settings.guestSwapChance):5);
  return Math.max(0,Math.min(10,isFinite(raw)?raw:5));
}

function drawDefaultField(){
  const ids=[];
  if(typeof DEFAULT_GROUPS!=='undefined')Object.keys(DEFAULT_GROUPS).forEach(g=>(DEFAULT_GROUPS[g]||[]).forEach(c=>ids.push(c)));
  return ids;
}

function drawCandidateTeam(id,cache){
  if(cache[id])return cache[id];
  const t=(T[id]||(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[id])||(typeof nationToTeam==='function'?nationToTeam(id):null));
  if(!t||!t.n)return null;
  cache[id]={...t};
  return cache[id];
}

function qualifyAndDraw(yr,guestRate){
  if(typeof syncConfOverrides==='function')syncConfOverrides();
  // Hosts auto-qualify
  const hosts=WC_HOSTS[yr]||[];
  const rate=drawGuestSwapRate(guestRate);
  const target=48,cache={},allTeams={};
  const defaultIds=drawDefaultField();
  const isClub=id=>typeof isClubTeam==='function'&&isClubTeam(id);
  const allBaseIds=[...new Set([
    ...defaultIds,
    ...Object.keys(typeof T!=='undefined'?T:{}).filter(id=>!isClub(id)),
    ...Object.keys(typeof ALL_NATIONS!=='undefined'?ALL_NATIONS:{})
  ])];
  const isGuest=id=>typeof GUEST_TEAMS!=='undefined'&&!!GUEST_TEAMS[id];
  const lockTeam=id=>{
    const t=drawCandidateTeam(id,cache);if(!t)return null;
    if(!T[id])T[id]={...t};
    allTeams[id]=T[id]||t;
    return allTeams[id];
  };
  hosts.forEach(lockTeam);
  const qualified=[...hosts.filter(id=>allTeams[id])];
  const guestPool=Object.keys(typeof GUEST_TEAMS!=='undefined'?GUEST_TEAMS:{})
    .filter(id=>!qualified.includes(id))
    .filter(id=>drawCandidateTeam(id,cache));
  const guestTarget=Math.min(guestPool.length,target-qualified.length,Math.round((rate/10)*24));
  const scoreTeam=(id,guest)=>{
    const t=drawCandidateTeam(id,cache);const ovr=((t.a||0)+(t.m||0)+(t.d||0))/3;
    return ovr*0.82+Math.random()*26+(guest?rate*0.8:0);
  };
  guestPool.map(id=>({id,score:scoreTeam(id,true)}))
    .sort((a,b)=>b.score-a.score)
    .slice(0,guestTarget)
    .forEach(s=>{if(!qualified.includes(s.id)){lockTeam(s.id);qualified.push(s.id)}});
  const basePool=allBaseIds
    .filter(id=>!qualified.includes(id)&&!isGuest(id)&&!isClub(id))
    .filter(id=>drawCandidateTeam(id,cache));
  basePool.map(id=>({id,score:scoreTeam(id,false)}))
    .sort((a,b)=>b.score-a.score)
    .slice(0,target-qualified.length)
    .forEach(s=>{lockTeam(s.id);qualified.push(s.id)});
  if(qualified.length<target){
    guestPool.filter(id=>!qualified.includes(id))
      .map(id=>({id,score:scoreTeam(id,true)}))
      .sort((a,b)=>b.score-a.score)
      .slice(0,target-qualified.length)
      .forEach(s=>{lockTeam(s.id);qualified.push(s.id)});
  }
  // Seed into 4 pots by OVR
  qualified.sort((a,b)=>{const oA=(allTeams[a].a+allTeams[a].m+allTeams[a].d)/3;const oB=(allTeams[b].a+allTeams[b].m+allTeams[b].d)/3;return oB-oA});
  // Hosts into pot 1, rest seeded by OVR
  const ordered=hosts.concat(qualified.filter(id=>!hosts.includes(id)));
  const pots=[[],[],[],[]];
  ordered.forEach((id,i)=>pots[Math.min(3,Math.floor(i/12))].push(id));
  // Confederation-constrained draw (real FIFA rules)
  const groups=constrainedDrawGroups(pots,hosts);
  Object.keys(G).forEach(k=>{if(!DEFAULT_GROUPS[k])delete G[k]});
  Object.keys(G).forEach((k,i)=>{G[k]=groups[i]&&groups[i].length===4?groups[i]:(groups[i]||[]).concat(qualified.slice(0,4-(groups[i]||[]).length))});
}

// ═══════════════════════════════════════════════════════════════
// ENGINE — small helpers
// ═══════════════════════════════════════════════════════════════
const CONF_ORDER=['UEFA','CONMEBOL','CONCACAF','AFC','CAF','OFC'];
const CONF_SPOTS={UEFA:16,CONMEBOL:6,CONCACAF:3,AFC:8,CAF:9,OFC:1,ICP:2};
// 64-team World Cup direct allocation (60 direct + 4 via a 16-team intercontinental playoff).
const CONF_SPOTS_64={UEFA:22,CONMEBOL:7,CONCACAF:7,AFC:10,CAF:12,OFC:2,ICP:4};
// 32-team World Cup direct allocation (29 direct + 1 host reserved + 2 via a 4-team playoff).
const CONF_SPOTS_32={UEFA:13,CONMEBOL:4,CONCACAF:3,AFC:4,CAF:5,OFC:0,ICP:2};
function qTarget(q){return (q&&q.format===64)?64:((q&&q.format===32)?32:48)}
function qPlanFor(q){return (q&&q.format===64)?QUAL_PLAN_64:((q&&q.format===32)?QUAL_PLAN_32:QUAL_PLAN)}
function qSpotsFor(q){return (q&&q.format===64)?CONF_SPOTS_64:((q&&q.format===32)?CONF_SPOTS_32:CONF_SPOTS)}

function qOvr(id){const t=T[id];return t?(t.a+t.m+t.d)/3:0}
function qShuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function qConfedOf(id){return (typeof teamConfed==='function'?teamConfed(id):null)||(T[id]&&T[id].c)||(ALL_NATIONS[id]&&ALL_NATIONS[id][2])||'OTHER'}

// Teams of a confederation (excluding hosts), strongest first with jitter
function confPool(conf,hosts){
  return Object.keys(ALL_NATIONS)
    .filter(c=>qConfedOf(c)===conf&&!hosts.includes(c))
    .map(c=>({c,r:((T[c]?(T[c].a+T[c].m+T[c].d)/3:ALL_NATIONS[c][3])||0)+Math.random()*5}))
    .sort((a,b)=>b.r-a.r).map(x=>x.c);
}

// Single round-robin schedule (circle method) → array of matchdays of [i,j] pairs
function roundRobin(n){
  const idx=Array.from({length:n},(_,i)=>i);
  if(idx.length%2)idx.push(-1);
  const m=idx.length,rounds=[];
  for(let r=0;r<m-1;r++){
    const md=[];
    for(let i=0;i<m/2;i++){const a=idx[i],b=idx[m-1-i];if(a!==-1&&b!==-1)md.push(r%2?[b,a]:[a,b])}
    rounds.push(md);
    idx.splice(1,0,idx.pop());
  }
  return rounds;
}

// Distribute sorted teams into N groups, pot by pot (one pot per group slot)
function potDraw(teams,numGroups){
  const groups=Array.from({length:numGroups},()=>[]);
  for(let p=0;p*numGroups<teams.length;p++){
    const pot=qShuffle(teams.slice(p*numGroups,(p+1)*numGroups));
    pot.forEach((t,g)=>groups[g].push(t));
  }
  return groups;
}

// Seed a sorted list into ties: strongest vs weakest
function seedPairs(list){const p=[];for(let i=0;i<Math.floor(list.length/2);i++)p.push([list[i],list[list.length-1-i]]);return p}
function qualRankScore(s){return[s.pts/(s.mp||1),s.gd/(s.mp||1),s.gf/(s.mp||1),qOvr(s.id)]}
function sortCrossGroup(a,b){const x=qualRankScore(a),y=qualRankScore(b);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return y[i]-x[i];return 0}

// ═══ Round / match factories ═══
function newMatch(a,b,md,ko){return{a,b,md:md||1,ko:!!ko,homeAdvantage:true,played:false,r:null,mid:null}}

function groupRound(id,name,groupArrays,adv,note,dbl){
  const groups=groupArrays.filter(g=>g.length).map((teams,i)=>{
    const mds=roundRobin(teams.length);
    const matches=[];
    mds.forEach((md,mi)=>md.forEach(([i2,j2])=>matches.push(newMatch(teams[i2],teams[j2],mi+1,false))));
    // Double round-robin (home & away) — reverse fixtures in a second half of matchdays
    if(dbl)mds.forEach((md,mi)=>md.forEach(([i2,j2])=>matches.push(newMatch(teams[j2],teams[i2],mds.length+mi+1,false))));
    return{name:groupArrays.length>1?'Group '+String.fromCharCode(65+i):name,teams,matches};
  });
  return{id,name,kind:'groups',groups,ties:[],adv:adv||1,note:note||'',complete:false,advanced:false};
}

function markRound(rd,opts){
  return Object.assign(rd,opts||{});
}

function tieRound(id,name,pairs,twoLeg,ko,homeAdvantage){
  const ties=pairs.map((p,i)=>({
    name:'Tie '+(i+1),a:p[0],b:p[1],
    legs:twoLeg?[newMatch(p[0],p[1],1,false),newMatch(p[1],p[0],2,false)]:[newMatch(p[0],p[1],1,!!ko)],
    aggA:0,aggB:0,winner:null,pen:null
  }));
  if(!twoLeg)ties.forEach(t=>{t.legs[0].homeAdvantage=homeAdvantage==null?!ko:!!homeAdvantage});
  return{id,name,kind:'ties',groups:[],ties,twoLeg:!!twoLeg,complete:false,advanced:false};
}

// ═══ Standings for a group ═══
function groupStandings(group){
  return group.teams.map(id=>{
    const s={id,mp:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0};
    group.matches.forEach(m=>{
      if(!m.played)return;const r=m.r;if(r.tA!==id&&r.tB!==id)return;
      const isA=r.tA===id;const gf=isA?r.gA:r.gB,ga=isA?r.gB:r.gA;
      s.mp++;s.gf+=gf;s.ga+=ga;s.gd+=gf-ga;
      if(gf>ga){s.w++;s.pts+=3}else if(gf===ga){s.d++;s.pts++}else s.l++;
    });
    return s;
  }).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf||qOvr(b.id)-qOvr(a.id));
}

// ═══ Tie resolution (aggregate, penalties if level) ═══
// Delegates to the shared shootout (stops as soon as it's mathematically decided)
function qualShootout(aId,bId){
  return penaltyShootout(T[aId],aId,T[bId],bId,null);
}
// Swap a penalty-shootout detail's A/B orientation (for attaching to a leg whose home side is tie.b)
function swapPenDetail(d){const sw=s=>({round:s.round,teamA:s.teamB,teamB:s.teamA});return{shooters:d.shooters.map(sw),sudden:d.sudden.map(sw)};}
function resolveTie(tie){
  let aggA=0,aggB=0;
  tie.legs.forEach(l=>{if(!l.played)return;const r=l.r;aggA+=r.tA===tie.a?r.gA:r.gB;aggB+=r.tA===tie.b?r.gA:r.gB});
  tie.aggA=aggA;tie.aggB=aggB;
  // Single-leg tie (e.g. intercontinental playoff): the match itself decides (incl. its own ET/pens)
  if(tie.legs.length===1){
    const r=tie.legs[0].r;
    tie.winner=r.winner||(aggA>=aggB?tie.a:tie.b);
    if(r.penA!=null)tie.pen={penA:r.tA===tie.a?r.penA:r.penB,penB:r.tA===tie.a?r.penB:r.penA};
    return;
  }
  if(aggA>aggB){tie.winner=tie.a;return}
  if(aggB>aggA){tie.winner=tie.b;return}
  // Level on aggregate after two legs → penalty shootout (same style as the World Cup)
  const last=tie.legs[tie.legs.length-1],r=last&&last.r;
  if(r&&r.penDetail&&r.penA!=null){
    // Shootout already played interactively in the live sim — read the winner from it
    const aSide=r.tA===tie.a;const pa=aSide?r.penA:r.penB,pb=aSide?r.penB:r.penA;
    tie.pen={penA:pa,penB:pb};tie.winner=pa>pb?tie.a:tie.b;
  }else{
    const sh=qualShootout(tie.a,tie.b);
    tie.pen={penA:sh.penA,penB:sh.penB};tie.winner=sh.winner;
    if(r){const aSide=r.tA===tie.a;r.penA=aSide?sh.penA:sh.penB;r.penB=aSide?sh.penB:sh.penA;r.penDetail=aSide?sh.detail:swapPenDetail(sh.detail)}
  }
}
// Find the tie object that a given leg-match belongs to (or null)
function findTieOf(m){
  let found=null;
  Object.values(state.qual.confeds).forEach(c=>c.rounds.forEach(rd=>{if(rd.kind==='ties')rd.ties.forEach(t=>{if(t.legs.includes(m))found=t})}));
  return found;
}

// ═══════════════════════════════════════════════════════════════
// CONFEDERATION PLANS (build first round + advance logic)
// ═══════════════════════════════════════════════════════════════
const QUAL_PLAN={
  UEFA:{
    build(hosts){
      // 2026-style field: UEFA nations, including Russia, split into 12 qualifying groups.
      const pool=confPool('UEFA',hosts).slice(0,55);
      return markRound(groupRound('uefa-groups','First Round — Group Stage',potDraw(pool,12),1,'12 home-and-away groups · seven groups of five and five of four · group winners qualify · runners-up enter playoffs',true),{playoffAdv:[1],wildAdv:[2],wildLabel:'WILD CARD'});
    },
    advance(q,c,rd){
      if(rd.id==='uefa-groups'){
        const runners=[],thirds=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'UEFA — won '+g.name);if(st[1])runners.push({...st[1],group:g.name});if(st[2])thirds.push({...st[2],group:g.name})});
        runners.sort(sortCrossGroup);thirds.sort(sortCrossGroup);
        const seeded=qShuffle(runners.slice(0,8).map(s=>s.id));
        const unseeded=qShuffle(runners.slice(8,12).map(s=>s.id).concat(thirds.slice(0,4).map(s=>s.id)));
        const pairs=seeded.map((id,i)=>[id,unseeded[i]]);
        const semis=tieRound('uefa-po-semis','Second Round — Play-off Semi-finals',pairs,false,true,true);
        semis.note='Four paths · seeded group runners-up host · 12 runners-up plus four best third-place wild cards';
        semis.ties.forEach((t,i)=>t.name='Path '+String.fromCharCode(65+Math.floor(i/2))+' — Semi-final '+(i%2+1));
        c.rounds.push(semis);c.activeRound++;
      }else if(rd.id==='uefa-po-semis'){
        const pairs=[];
        for(let i=0;i<rd.ties.length;i+=2){let p=[rd.ties[i].winner,rd.ties[i+1].winner];if(Math.random()<.5)p=p.reverse();pairs.push(p)}
        const finals=tieRound('uefa-po-finals','Second Round — Play-off Finals',pairs,false,true,true);
        finals.note='Single-match finals · home team drawn for each path · four winners qualify';
        finals.ties.forEach((t,i)=>t.name='Path '+String.fromCharCode(65+i)+' — Final');
        c.rounds.push(finals);c.activeRound++;
      }else{rd.ties.forEach((t,i)=>qualifyTeam(q,c,t.winner,'UEFA — Path '+String.fromCharCode(65+i)+' playoff winner'));c.done=true}
    }
  },
  CONMEBOL:{
    // Single league, all 10 teams, top 6 qualify, 7th to the intercontinental playoff
    build(hosts){const pool=confPool('CONMEBOL',hosts);return markRound(groupRound('conmebol-league','League (Round Robin)',[pool],6,'Single league · top 6 qualify · 7th to intercontinental playoff'),{icpAdv:[6]})},
    advance(q,c,rd){
      const st=groupStandings(rd.groups[0]);
      for(let i=0;i<6&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'CONMEBOL — finished '+ord1(i+1));
      if(st[6])addIcp(q,c,st[6].id,'CONMEBOL — league 7th place');
      c.done=true;
    }
  },
  CONCACAF:{
    // Exact 2026 format: R1 (4 lowest, 2 two-legged ties) → R2 (30 teams, 6 groups of 5)
    // → Final Round (12 teams, 3 groups of 4 home & away) → 3 winners qualify, 2 best runners-up to playoff
    build(hosts){const pool=confPool('CONCACAF',hosts);
      const r1=pool.slice(-4),seed=pool.slice(0,pool.length-4);
      const rd=tieRound('concacaf-r1','First Round',seedPairs(r1),true);rd._seed=seed;
      rd.note='Four lowest-ranked nations · two-legged ties · 2 advance';return rd;},
    advance(q,c,rd){
      if(rd.id==='concacaf-r1'){
        const r2teams=rd._seed.concat(rd.ties.map(t=>t.winner));
        c.rounds.push(groupRound('concacaf-r2','Second Round',potDraw(r2teams,6),2,'Six groups of five · winners and runners-up advance'));c.activeRound++;
      }else if(rd.id==='concacaf-r2'){
        const adv=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])adv.push(st[0].id);if(st[1])adv.push(st[1].id)});
        c.rounds.push(markRound(groupRound('concacaf-final','Final Round',potDraw(adv,3),1,'Three groups of four (home & away) · winners qualify · 2 best runners-up to playoff',true),{icpAdv:[1]}));c.activeRound++;
      }else{
        const runners=[],thirds=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'CONCACAF — won '+g.name);if(st[1])runners.push(st[1]);if(st[2])thirds.push(st[2])});
        const sortStd=(a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf;
        runners.sort(sortStd);thirds.sort(sortStd);
        // Reserved host places left unclaimed in editions with fewer than three CONCACAF hosts are
        // decided here by qualifying. Runners-up are promoted before any third-place team; after
        // direct promotions, the next best runners-up take the intercontinental playoff places.
        const directExtra=runners.concat(thirds);
        for(let i=0;i<(c._fill||0)&&i<directExtra.length;i++)qualifyTeam(q,c,directExtra[i].id,'CONCACAF — best-placed reserved qualifier');
        runners.filter(s=>!q.qualified.includes(s.id)).slice(0,2).forEach(s=>addIcp(q,c,s.id,'CONCACAF — best runner-up'));
        c.done=true;
      }
    }
  },
  AFC:{
    // First Round (lowest-ranked, two-legged ties) → Second Round (9 groups of 4)
    // → Third Round (3 groups of 6, top 2 qualify) → Fourth Round (2 groups of 3, winners qualify)
    build(hosts){const pool=confPool('AFC',hosts);
      const r1=pool.slice(-18),seeded=pool.slice(0,pool.length-18);
      const rd=tieRound('afc-r1','First Round',seedPairs(r1),true);rd._seed=seeded;
      rd.note='Lowest-ranked nations · two-legged ties · winners reach the group stage';return rd;},
    advance(q,c,rd){
      if(rd.id==='afc-r1'){
        const r2teams=rd._seed.concat(rd.ties.map(t=>t.winner));
        c.rounds.push(groupRound('afc-r2','Second Round',potDraw(r2teams,9),2,'Nine groups of four · top 2 advance'));c.activeRound++;
      }else if(rd.id==='afc-r2'){
        const adv=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])adv.push(st[0].id);if(st[1])adv.push(st[1].id)});
        c.rounds.push(markRound(groupRound('afc-r3','Third Round',potDraw(adv,3),2,'Three groups of six · top 2 qualify · 3rd & 4th to fourth round'),{playoffAdv:[2,3],playoffLabel:'ADV'}));c.activeRound++;
      }else if(rd.id==='afc-r3'){
        const next=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);for(let i=0;i<2&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'AFC — '+g.name+' '+ord1(i+1));if(st[2])next.push(st[2]);if(st[3])next.push(st[3])});
        next.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);
        c.rounds.push(markRound(groupRound('afc-r4','Fourth Round',potDraw(next.map(s=>s.id),2),1,'Two groups of three · winners qualify · best runner-up to playoff'),{icpAdv:[1]}));c.activeRound++;
      }else{
        const ru=[];rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'AFC — Fourth Round winner');if(st[1])ru.push(st[1])});
        ru.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);if(ru[0])addIcp(q,c,ru[0].id,'AFC — Fourth Round best runner-up');
        c.done=true;
      }
    }
  },
  CAF:{
    // 9 groups: winners qualify (9 spots). 4 best runners-up enter a playoff for the intercontinental berth.
    build(hosts){const pool=confPool('CAF',hosts);return markRound(groupRound('caf-groups','Group Stage',potDraw(pool,9),1,'Nine groups · group winners qualify · 4 best runners-up to a playoff'),{playoffAdv:[1],wildLabel:'RACE'})},
    advance(q,c,rd){
      if(rd.id==='caf-groups'){
        const runners=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'CAF — won '+g.name);if(st[1])runners.push(st[1])});
        runners.sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf);
        const four=runners.slice(0,4).map(s=>s.id);
        c.rounds.push(tieRound('caf-po-semi','Playoff Semi-finals',[[four[0],four[3]],[four[1],four[2]]],true));c.activeRound++;
      }else if(rd.id==='caf-po-semi'){
        const w=rd.ties.map(t=>t.winner);
        c.rounds.push(tieRound('caf-po-final','Playoff Final',[[w[0],w[1]]],true));c.activeRound++;
      }else{
        addIcp(q,c,rd.ties[0].winner,'CAF — playoff winner');
        c.done=true;
      }
    }
  },
  OFC:{
    // Group stage → cross semi-finals → final. Winner qualifies, runner-up to the intercontinental playoff.
    build(hosts){const pool=confPool('OFC',hosts);return groupRound('ofc-groups','Group Stage',potDraw(pool,2),2,'Two groups · top 2 reach the semi-finals')},
    advance(q,c,rd){
      if(rd.id==='ofc-groups'){
        const g0=groupStandings(rd.groups[0]),g1=groupStandings(rd.groups[1]);
        c.rounds.push(tieRound('ofc-semis','Semi-finals',[[g0[0].id,g1[1].id],[g1[0].id,g0[1].id]],false,true));c.activeRound++;
      }else if(rd.id==='ofc-semis'){
        const w=rd.ties.map(t=>t.winner);
        c.rounds.push(tieRound('ofc-final','Final',[[w[0],w[1]]],false,true));c.activeRound++;
      }else{
        const t=rd.ties[0];qualifyTeam(q,c,t.winner,'OFC — winner');
        addIcp(q,c,t.winner===t.a?t.b:t.a,'OFC — final runner-up');
        c.done=true;
      }
    }
  },
  ICP:{
    // 6 teams: 2 best qualifying records seeded to the finals; the other 4 play single-leg semis,
    // semi winners meet the seeds in single-leg finals. 2 winners qualify.
    advance(q,c,rd){
      if(rd.id==='icp-semis'){
        const w=rd.ties.map(t=>t.winner);
        c.rounds.push(tieRound('icp-finals','Finals',[[c._seeds[0],w[0]],[c._seeds[1],w[1]]],false,true));c.activeRound++;
      }else{
        rd.ties.forEach(t=>qualifyTeam(q,c,t.winner,'Intercontinental Playoff — winner'));
        c.done=true;
      }
    }
  }
};
function ord1(n){const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}

// ═══════════════════════════════════════════════════════════════
// 64-TEAM WORLD CUP QUALIFYING PLANS (full multi-round spec)
// Direct: UEFA 22 · CAF 12 · AFC 10 · CONCACAF 7 · CONMEBOL 7 · OFC 2
// plus 4 via an expanded 16-team intercontinental playoff.
// ICP entrants: UEFA 4 · AFC 3 · CAF 3 · CONCACAF 3 · CONMEBOL 2 · OFC 1.
// ═══════════════════════════════════════════════════════════════
function bestOf(list,extractSort){const a=list.slice();a.sort(extractSort);return a}
const QUAL_PLAN_64={
  UEFA:{
    // 55 teams into 12 groups. Winners qualify; all runners-up enter a playoff tournament
    // for the remaining 10 UEFA places. No Nations League backdoor spots.
    build(hosts){const pool=confPool('UEFA',hosts);
      const rd=markRound(groupRound('uefa64-groups','First Round — Group Stage',potDraw(pool,12),1,'12 home-and-away groups (seven of five, five of four) · winners qualify · runners-up enter the play-offs · best third-place teams enter the UEFA intercontinental play-in race',true),{playoffAdv:[1],icpPlayinAdv:[2]});
      return rd;},
    advance(q,c,rd){
      if(rd.id==='uefa64-groups'){
        const runners=[],thirds=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'UEFA — group winner');if(st[1])runners.push({...st[1],group:g.name});if(st[2])thirds.push({...st[2],group:g.name})});
        runners.sort(sortCrossGroup);thirds.sort(sortCrossGroup);
        c._uefa64GroupThirds=thirds.slice(0,4).map(s=>s.id);
        const po=markRound(groupRound('uefa64-runners','Runners-up Play-off Tournament',potDraw(runners.map(s=>s.id),4),2,'All 12 group runners-up enter four groups of three - top two qualify - third-place teams enter final UEFA play-off ties. Four best first-round third-place teams enter a separate UEFA intercontinental play-in'),{playoffAdv:[2]});
        c.rounds.push(po);c.activeRound++;
      }else if(rd.id==='uefa64-runners'){
        const thirds=[];
        rd.groups.forEach(g=>{
          const st=groupStandings(g);
          if(st[0])qualifyTeam(q,c,st[0].id,'UEFA — runners-up tournament '+g.name+' winner');
          if(st[1])qualifyTeam(q,c,st[1].id,'UEFA — runners-up tournament '+g.name+' runner-up');
          if(st[2])thirds.push(st[2]);
        });
        thirds.sort(sortCrossGroup);
        const ids=thirds.map(s=>s.id);
        const finals=tieRound('uefa64-runner-finalties','Runners-up Final Play-offs',[[ids[0],ids[3]],[ids[1],ids[2]]],false,true,true);
        finals.note='Final UEFA direct places for the four third-place teams from the runners-up tournament - winners qualify; losers enter the intercontinental playoff';
        finals.ties.forEach((t,i)=>{t.name='Runner-up play-off tie '+(i+1);t.icpLabel='Loser to intercontinental playoff'});
        c.rounds.push(finals);c.activeRound++;
      }else if(rd.id==='uefa64-runner-finalties'){
        rd.ties.forEach(t=>{qualifyTeam(q,c,t.winner,'UEFA — play-off winner');addIcp(q,c,t.winner===t.a?t.b:t.a,'UEFA — final direct play-off loser')});
        const ids=c._uefa64GroupThirds||[];
        const play=tieRound('uefa64-icp-playin','UEFA Intercontinental Play-in',[[ids[0],ids[3]],[ids[1],ids[2]]],false,true,true);
        play.note='Two winners enter the intercontinental playoff. UEFA gets four of the 16 playoff places total';
        play.ties.forEach((t,i)=>{t.name='UEFA ICP play-in '+(i+1);t.icpLabel='Winner to intercontinental playoff'});
        c.rounds.push(play);c.activeRound++;
      }else{
        rd.ties.forEach(t=>addIcp(q,c,t.winner,'UEFA — intercontinental play-in winner'));
        c.done=true
      }
    }
  },
  CAF:{
    // Prelim (8 lowest → 4 two-legged ties) → 10 groups of five (10 winners qualify)
    // → 12 (runners-up + 2 best thirds) into 3 groups of four → 3 winners + best runner-up
    // → African Final Four (2 semis): winners qualify (12 total), losers to the playoff.
    build(hosts){const pool=confPool('CAF',hosts);const pre=pool.slice(-8),seed=pool.slice(0,pool.length-8);
      const rd=tieRound('caf64-pre','Preliminary Round',seedPairs(pre),true);rd._seed=seed;
      rd.note='Eight lowest-ranked nations · two-legged ties · four advance';return rd;},
    advance(q,c,rd){
      if(rd.id==='caf64-pre'){
        const main=rd._seed.concat(rd.ties.map(t=>t.winner));
        c.rounds.push(markRound(groupRound('caf64-groups','Main Group Stage',potDraw(main,10),1,'Ten groups of five (home & away) · group winners qualify',true),{playoffAdv:[1],wildAdv:[2],wildLabel:'WILD CARD'}));c.activeRound++;
      }else if(rd.id==='caf64-groups'){
        const runners=[],thirds=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'CAF — group winner');if(st[1])runners.push(st[1]);if(st[2])thirds.push(st[2])});
        thirds.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);
        const twelve=runners.map(s=>s.id).concat(thirds.slice(0,2).map(s=>s.id));
        c.rounds.push(markRound(groupRound('caf64-po-groups','Playoff Group Stage',potDraw(twelve,3),1,'Three groups of four · winners and best runner-up reach the Final Four · next-best runner-up enters the intercontinental playoff'),{playoffAdv:[1],playoffLabel:'RACE'}));c.activeRound++;
      }else if(rd.id==='caf64-po-groups'){
        const winners=[],runners=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])winners.push(st[0]);if(st[1])runners.push(st[1])});
        runners.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);
        c._caf64ExtraIcp=runners.slice(1,2).map(s=>s.id);
        const four=winners.concat(runners.slice(0,1));
        four.sort((a,b)=>b.pts-a.pts||b.gd-a.gd||qOvr(b.id)-qOvr(a.id));
        const ids=four.map(s=>s.id);
        const semis=tieRound('caf64-ff','African Final Four — Semi-finals',[[ids[0],ids[3]],[ids[1],ids[2]]],false,true,true);
        semis.note='Semi-final winners qualify · semi-final losers enter the intercontinental playoff with the next-best playoff-group runner-up';
        semis.ties.forEach(t=>t.icpLabel='Loser to intercontinental playoff');
        c.rounds.push(semis);c.activeRound++;
      }else{
        rd.ties.forEach(t=>{qualifyTeam(q,c,t.winner,'CAF — Final Four winner');addIcp(q,c,t.winner===t.a?t.b:t.a,'CAF — African Final Four semi-final loser')});
        (c._caf64ExtraIcp||[]).forEach(id=>addIcp(q,c,id,'CAF — next-best playoff-group runner-up'));
        c.done=true;
      }
    }
  },
  AFC:{
    // R1 (20 lowest → 10 two-legged ties) → R2 (9 groups of four, top 2) → R3 (3 groups of six,
    // top 3 qualify = 9) → R4 (2 groups of three): group winners play off (winner = 10th direct,
    // loser to ICP); runners-up play off (winner to ICP).
    build(hosts){const pool=confPool('AFC',hosts);const pre=pool.slice(-20),seed=pool.slice(0,pool.length-20);
      const rd=tieRound('afc64-r1','First Round',seedPairs(pre),true);rd._seed=seed;
      rd.note='Twenty lowest-ranked nations · two-legged ties · ten advance';return rd;},
    advance(q,c,rd){
      if(rd.id==='afc64-r1'){
        const r2=rd._seed.concat(rd.ties.map(t=>t.winner));
        c.rounds.push(groupRound('afc64-r2','Second Round',potDraw(r2,9),2,'Nine groups of four · top two advance'));c.activeRound++;
      }else if(rd.id==='afc64-r2'){
        const adv=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])adv.push(st[0].id);if(st[1])adv.push(st[1].id)});
        c.rounds.push(markRound(groupRound('afc64-r3','Third Round',potDraw(adv,3),3,'Three groups of six (home & away) · top three qualify',true),{playoffAdv:[3,4],playoffLabel:'ADV'}));c.activeRound++;
      }else if(rd.id==='afc64-r3'){
        const fourth=[],fifth=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);for(let i=0;i<3&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'AFC — '+g.name+' '+ord1(i+1));if(st[3])fourth.push(st[3]);if(st[4])fifth.push(st[4])});
        c.rounds.push(markRound(groupRound('afc64-r4','Fourth Round',potDraw(fourth.concat(fifth).map(s=>s.id),2),1,'Two groups of three · winners and runners-up enter placement matches'),{playoffAdv:[1],playoffLabel:'ADV'}));c.activeRound++;
      }else if(rd.id==='afc64-r4'){
        const w=[],ru=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])w.push(st[0].id);if(st[1])ru.push(st[1].id)});
        const place=tieRound('afc64-place','Placement Matches',[[w[0],w[1]],[ru[0],ru[1]]],false,true,true);
        place.ties[0].name='Winners Play-off (qualification)';place.ties[1].name='Runners-up Play-off (intercontinental)';
        place.ties[0].icpLabel='Loser to intercontinental playoff';
        place.ties[1].icpLabel='Both teams to intercontinental playoff';
        place.note='Group winners play for the 10th direct berth · that loser plus both runners-up play-off teams enter the intercontinental playoff';
        c.rounds.push(place);c.activeRound++;
      }else{
        const t0=rd.ties[0],t1=rd.ties[1];
        qualifyTeam(q,c,t0.winner,'AFC — placement play-off winner');
        addIcp(q,c,t0.winner===t0.a?t0.b:t0.a,'AFC — winners play-off loser');
        if(t1){addIcp(q,c,t1.winner,'AFC — runners-up play-off winner');addIcp(q,c,t1.winner===t1.a?t1.b:t1.a,'AFC — runners-up play-off loser')}
        c.done=true;
      }
    }
  },
  CONCACAF:{
    // R1 (10 lowest → 5 two-legged ties) → R2 (6 groups of five, top 2) → Final (3 groups of four,
    // home & away, top 2 qualify = 6) → Playoff group (3 thirds + best fourth): 1st qualifies (7),
    // 2nd & 3rd to the intercontinental playoff.
    build(hosts){const pool=confPool('CONCACAF',hosts);const pre=pool.slice(-10),seed=pool.slice(0,pool.length-10);
      const rd=tieRound('cnc64-r1','First Round',seedPairs(pre),true);rd._seed=seed;
      rd.note='Ten lowest-ranked nations · two-legged ties · five advance';return rd;},
    advance(q,c,rd){
      if(rd.id==='cnc64-r1'){
        const r2=rd._seed.concat(rd.ties.map(t=>t.winner));
        c.rounds.push(groupRound('cnc64-r2','Second Round',potDraw(r2,6),2,'Six groups of five · top two advance'));c.activeRound++;
      }else if(rd.id==='cnc64-r2'){
        const adv=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])adv.push(st[0].id);if(st[1])adv.push(st[1].id)});
        c.rounds.push(markRound(groupRound('cnc64-final','Final Round',potDraw(adv,3),2,'Three groups of four (home & away) · top two qualify',true),{playoffAdv:[2],wildAdv:[3],wildLabel:'RACE'}));c.activeRound++;
      }else if(rd.id==='cnc64-final'){
        const thirds=[],fourths=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'CONCACAF — Final Round '+g.name+' winner');if(st[1])qualifyTeam(q,c,st[1].id,'CONCACAF — Final Round '+g.name+' runner-up');if(st[2])thirds.push(st[2]);if(st[3])fourths.push(st[3])});
        fourths.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);
        const four=thirds.map(s=>s.id).concat(fourths.slice(0,1).map(s=>s.id));
        const po=groupRound('cnc64-po','Play-off Group',[four],1,'Three third-placed teams + best fourth · centralized single round robin · winner qualifies · 2nd, 3rd and 4th enter the intercontinental playoff');
        po.icpAdv=[1,2,3];
        c.rounds.push(po);c.activeRound++;
      }else{
        const st=groupStandings(rd.groups[0]);
        if(st[0])qualifyTeam(q,c,st[0].id,'CONCACAF — play-off group winner');
        if(st[1])addIcp(q,c,st[1].id,'CONCACAF — play-off group runner-up');
        if(st[2])addIcp(q,c,st[2].id,'CONCACAF — play-off group third place');
        if(st[3])addIcp(q,c,st[3].id,'CONCACAF — play-off group fourth place');
        c.done=true;
      }
    }
  },
  CONMEBOL:{
    // Ten-team league. Top 7 qualify, 8th and 9th to the intercontinental playoff.
    build(hosts){const pool=confPool('CONMEBOL',hosts);const rd=groupRound('conmebol64-league','League (Round Robin)',[pool],7,'Single home-and-away league · top 7 qualify · 8th and 9th to the intercontinental playoff',true);rd.icpAdv=[7,8];return rd;},
    advance(q,c,rd){
      const st=groupStandings(rd.groups[0]);
      for(let i=0;i<7&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'CONMEBOL — finished '+ord1(i+1));
      if(st[7])addIcp(q,c,st[7].id,'CONMEBOL — league 8th place');
      if(st[8])addIcp(q,c,st[8].id,'CONMEBOL — league 9th place');
      c.done=true;
    }
  },
  OFC:{
    // Prelim (4 lowest → knockout: 2 semis + final, 1 advances) → 2 groups of four → Final Four
    // (2 semis): winners qualify (2) · both third-place play-off teams reach the ICP.
    build(hosts){const pool=confPool('OFC',hosts);const pre=pool.slice(-4),seed=pool.slice(0,pool.length-4);
      const rd=tieRound('ofc64-pre-semi','Preliminary Semi-finals',seedPairs(pre),false,true);rd._seed=seed;
      rd.note='Four lowest-ranked nations · centralized knockout · one advances to the group stage';return rd;},
    advance(q,c,rd){
      if(rd.id==='ofc64-pre-semi'){
        const w=rd.ties.map(t=>t.winner);
        const fin=tieRound('ofc64-pre-final','Preliminary Final',[[w[0],w[1]]],false,true);fin._seed=rd._seed;
        c.rounds.push(fin);c.activeRound++;
      }else if(rd.id==='ofc64-pre-final'){
        const eight=rd._seed.concat([rd.ties[0].winner]);
        c.rounds.push(groupRound('ofc64-groups','Group Stage',potDraw(eight,2),2,'Two groups of four · top two reach the Final Four'));c.activeRound++;
      }else if(rd.id==='ofc64-groups'){
        const g0=groupStandings(rd.groups[0]),g1=groupStandings(rd.groups[1]);
        c.rounds.push(tieRound('ofc64-semis','Final Four — Semi-finals',[[g0[0].id,g1[1].id],[g1[0].id,g0[1].id]],false,true));c.activeRound++;
      }else if(rd.id==='ofc64-semis'){
        const losers=[];
        rd.ties.forEach(t=>{qualifyTeam(q,c,t.winner,'OFC — Final Four winner');losers.push(t.winner===t.a?t.b:t.a)});
        const third=tieRound('ofc64-third','Third-place Play-off',[[losers[0],losers[1]]],false,true);
        third.note='Winner enters the intercontinental playoff';
        third.ties[0].icpLabel='Winner to intercontinental playoff';
        c.rounds.push(third);c.activeRound++;
      }else{
        const t=rd.ties[0];
        addIcp(q,c,t.winner,'OFC — third-place play-off winner');
        c.done=true;
      }
    }
  },
  ICP:{
    // Expanded playoff: 16 teams, eight semi-finals, four finals. Final winners qualify.
    advance(q,c,rd){
      if(rd.id==='icp64-semis'){
        const w=rd.ties.map(t=>t.winner);
        const pairs=[];for(let i=0;i<w.length;i+=2)pairs.push([w[i],w[i+1]]);
        const finals=tieRound('icp64-finals','Play-off Finals',pairs,false,true,true);
        finals.note='Four single-leg finals - winners qualify for the World Cup';
        finals.ties.forEach((t,i)=>t.name='Final '+(i+1));
        c.rounds.push(finals);c.activeRound++;
      }else{
        rd.ties.forEach(t=>qualifyTeam(q,c,t.winner,'Intercontinental Playoff — final winner'));
        c.done=true;
      }
    }
  }
};

// ═══════════════════════════════════════════════════════════════
// 32-TEAM WORLD CUP QUALIFYING PLANS (classic 2018/2022 allocation)
// Direct: UEFA 13 · CAF 5 · CONMEBOL 4 · AFC 4 · CONCACAF 3 · OFC 0
// plus 1 host place (reserved in the host confederation) and 2 via a
// 4-team intercontinental play-off (CONMEBOL, CONCACAF, AFC, OFC feed one each).
// ═══════════════════════════════════════════════════════════════
const QUAL_PLAN_32={
  UEFA:{
    // Nine groups: winners qualify (9). The eight best runners-up play two-legged ties for four places.
    build(hosts){const pool=confPool('UEFA',hosts).slice(0,52);
      return markRound(groupRound('uefa32-groups','First Round — Group Stage',potDraw(pool,9),1,'Nine home-and-away groups · winners qualify · eight best runners-up enter two-legged play-offs for four places',true),{playoffAdv:[1],wildLabel:'RACE'});},
    advance(q,c,rd){
      if(rd.id==='uefa32-groups'){
        const runners=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'UEFA — won '+g.name);if(st[1])runners.push({...st[1],group:g.name})});
        runners.sort(sortCrossGroup);
        const eight=runners.slice(0,8).map(s=>s.id);
        const po=tieRound('uefa32-po','Play-off Ties',seedPairs(eight),true);
        po.note='Eight best runners-up · two-legged ties · four winners qualify';
        po.ties.forEach((t,i)=>t.name='Play-off '+(i+1));
        c.rounds.push(po);c.activeRound++;
      }else{rd.ties.forEach(t=>qualifyTeam(q,c,t.winner,'UEFA — play-off winner'));c.done=true}
    }
  },
  CONMEBOL:{
    // Single league, top 4 qualify, 5th to the intercontinental play-off.
    build(hosts){const pool=confPool('CONMEBOL',hosts);return markRound(groupRound('conmebol32-league','League (Round Robin)',[pool],4,'Single league · top 4 qualify · 5th to intercontinental play-off'),{icpAdv:[4]})},
    advance(q,c,rd){
      const st=groupStandings(rd.groups[0]);
      for(let i=0;i<4&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'CONMEBOL — finished '+ord1(i+1));
      if(st[4])addIcp(q,c,st[4].id,'CONMEBOL — 5th place');
      c.done=true;
    }
  },
  CONCACAF:{
    // Second Round (three groups of six) → Final Round Hexagonal (home & away): top 3 qualify, 4th to playoff.
    build(hosts){const pool=confPool('CONCACAF',hosts);
      return groupRound('concacaf32-r2','Second Round',potDraw(pool.slice(0,18),3),2,'Three groups of six · top 2 reach the Final Round');},
    advance(q,c,rd){
      if(rd.id==='concacaf32-r2'){
        const adv=[];rd.groups.forEach(g=>{const st=groupStandings(g);if(st[0])adv.push(st[0].id);if(st[1])adv.push(st[1].id)});
        c.rounds.push(markRound(groupRound('concacaf32-hex','Final Round (Hexagonal)',[adv],3,'Final group of six (home & away) · top 3 qualify · 4th to intercontinental play-off',true),{icpAdv:[3]}));c.activeRound++;
      }else{
        const st=groupStandings(rd.groups[0]);
        for(let i=0;i<3&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'CONCACAF — finished '+ord1(i+1));
        if(st[3])addIcp(q,c,st[3].id,'CONCACAF — 4th place');
        c.done=true;
      }
    }
  },
  AFC:{
    // Third Round (two groups of six): top 2 qualify; the two third-placed sides meet for an ICP spot.
    build(hosts){const pool=confPool('AFC',hosts);
      return markRound(groupRound('afc32-r3','Third Round',potDraw(pool.slice(0,12),2),2,'Two groups of six (home & away) · top 2 qualify · 3rd-placed teams meet for an intercontinental play-off place',true),{playoffAdv:[2]});},
    advance(q,c,rd){
      if(rd.id==='afc32-r3'){
        const thirds=[];
        rd.groups.forEach(g=>{const st=groupStandings(g);for(let i=0;i<2&&i<st.length;i++)qualifyTeam(q,c,st[i].id,'AFC — '+g.name+' '+ord1(i+1));if(st[2])thirds.push(st[2].id)});
        if(thirds.length>=2){const po=tieRound('afc32-po','Fourth Round Play-off',[[thirds[0],thirds[1]]],true);po.note='Two-legged tie · winner to the intercontinental play-off';c.rounds.push(po);c.activeRound++;}
        else c.done=true;
      }else{addIcp(q,c,rd.ties[0].winner,'AFC — Fourth Round play-off winner');c.done=true;}
    }
  },
  CAF:{
    // Five groups: group winners qualify (5 places).
    build(hosts){const pool=confPool('CAF',hosts);return groupRound('caf32-groups','Group Stage',potDraw(pool.slice(0,20),5),1,'Five home-and-away groups · group winners qualify',true)},
    advance(q,c,rd){rd.groups.forEach(g=>{const st=groupStandings(g);qualifyTeam(q,c,st[0].id,'CAF — won '+g.name)});c.done=true}
  },
  OFC:{
    // Two groups → final. The winner enters the intercontinental play-off (no direct place).
    build(hosts){const pool=confPool('OFC',hosts);return groupRound('ofc32-groups','Group Stage',potDraw(pool,2),1,'Two groups · winners meet in the final')},
    advance(q,c,rd){
      if(rd.id==='ofc32-groups'){
        const g0=groupStandings(rd.groups[0]),g1=groupStandings(rd.groups[1]);
        c.rounds.push(tieRound('ofc32-final','Final',[[g0[0].id,(g1[0]||g0[1]).id]],false,true));c.activeRound++;
      }else{addIcp(q,c,rd.ties[0].winner,'OFC — winner');c.done=true}
    }
  },
  ICP:{
    // Four confederation entrants play two single-leg ties; both winners qualify.
    advance(q,c,rd){rd.ties.forEach(t=>qualifyTeam(q,c,t.winner,'Intercontinental Play-off — winner'));c.done=true;}
  }
};

// ═══════════════════════════════════════════════════════════════
// BUILD + PROCESS
// ═══════════════════════════════════════════════════════════════
function buildQualification(year){
  Object.keys(ALL_NATIONS).forEach(c=>{if(!T[c])T[c]=nationToTeam(c)});
  if(typeof syncConfOverrides==='function')syncConfOverrides();
  const fmt=state.wcFormat===64?64:(state.wcFormat===32?32:48);
  const hosts=(WC_HOSTS[year]||[]).filter(h=>ALL_NATIONS[h]||T[h]);
  const q={year,format:fmt,hosts:hosts.slice(),confeds:{},scorers:{},path:{},icpPath:{},qualified:[],finished:false,draw:null,_reg:{}};
  const plan=qPlanFor(q),spots=qSpotsFor(q);
  const hostConf=cc=>qConfedOf(cc);
  hosts.forEach(h=>{q.qualified.push(h);q.path[h]='Host nation'});
  // Reserved World Cup places: the 48-team CONCACAF plan intentionally produces three fewer teams
  // than its six-team share — those three places are reserved for hosts (2026: USA/CAN/MEX). This
  // keeps hosts *within* their confederation's allocation (as the 64-team format already does), so
  // the field always totals exactly the target regardless of how many hosts there are or which
  // confederation they come from — no globally-best-available team is ever pulled in.
  // 48-team: three CONCACAF slots are reserved for the 2026 hosts. 32-team: reserve one slot in
  // each host's own confederation so the host stays within its allocation and the field totals 32.
  const RESERVED=fmt===64?{}:(fmt===32?{}:{CONCACAF:3});
  if(fmt===32)hosts.forEach(h=>{const cf=hostConf(h);if(cf)RESERVED[cf]=(RESERVED[cf]||0)+1;});
  CONF_ORDER.forEach(conf=>{
    const first=plan[conf].build(hosts);
    const hostIds=hosts.filter(h=>hostConf(h)===conf);
    const reserved=RESERVED[conf]||0;
    // A host first consumes its confederation's reserved places; any host beyond those displaces the
    // weakest through-qualifier (cut). Reserved places no host claims are decided by that
    // confederation's own qualifying (fill) instead of vanishing or being globally back-filled.
    const cut=Math.max(hostIds.length-reserved,0);
    const fill=Math.max(reserved-hostIds.length,0);
    q.confeds[conf]={key:conf,name:conf+' Qualifying',spots:spots[conf]+reserved,rounds:[first],activeRound:0,qualified:[],icFeed:[],done:false,
      _hostCut:cut,_fill:fill,_reserved:reserved,hostIds,hostSpots:hostIds.length,directSpots:spots[conf]+reserved-hostIds.length,displaced:[]};
  });
  q.confeds.ICP={key:'ICP',name:'Intercontinental Playoffs',spots:spots.ICP,rounds:[],activeRound:0,qualified:[],icFeed:[],done:false,built:false};
  reindexQual(q);
  return q;
}

function qualifyTeam(q,c,id,path){
  if(!id||q.qualified.includes(id))return;
  c.qualified.push(id);q.qualified.push(id);q.path[id]=path;
}
function addIcp(q,c,id,path){
  if(!id||q.qualified.includes(id)||c.icFeed.includes(id))return;
  c.icFeed.push(id);
  q.icpPath=q.icpPath||{};
  q.icpPath[id]=path||((c.key||'')+' intercontinental playoff place');
}

function qualTeamRecord(c,id){
  const rec={mp:0,pts:0,gf:0,ga:0,gd:0,w:0,d:0,l:0};
  (c.rounds||[]).forEach(rd=>roundMatches(rd).forEach(m=>{
    if(!m.played||!m.r||(m.r.tA!==id&&m.r.tB!==id))return;
    const isA=m.r.tA===id,gf=isA?m.r.gA:m.r.gB,ga=isA?m.r.gB:m.r.gA;
    rec.mp++;rec.gf+=gf;rec.ga+=ga;rec.gd+=gf-ga;
    if(gf>ga){rec.w++;rec.pts+=3}else if(gf===ga){rec.d++;rec.pts++}else rec.l++;
  }));
  return rec;
}
function qualRouteScore(path){
  path=String(path||'').toLowerCase();
  if(/play[\s-]?off|path |final four|placement/.test(path))return 1;
  const m=path.match(/finished\s+(\d+)(st|nd|rd|th)/);
  if(m)return Math.max(1.1,3.2-(+m[1]-1)*.35);
  if(/winner|won|1st/.test(path))return 3.2;
  if(/reserved|runner-up/.test(path))return 1.6;
  return 2;
}
function qualMeritScore(q,c,id){
  const r=qualTeamRecord(c,id),mp=r.mp||1,path=(q.path&&q.path[id])||(q.icpPath&&q.icpPath[id])||'';
  return{
    route:qualRouteScore(path),
    ppg:r.pts/mp,
    gdpg:r.gd/mp,
    gfpg:r.gf/mp,
    ovr:qOvr(id),
    text:`${r.pts} pts, ${r.gd>=0?'+':''}${r.gd} GD in ${r.mp} match${r.mp===1?'':'es'}`
  };
}
function compareQualMeritDesc(q,c,a,b){
  const x=qualMeritScore(q,c,a),y=qualMeritScore(q,c,b);
  for(const k of ['route','ppg','gdpg','gfpg','ovr'])if(x[k]!==y[k])return y[k]-x[k];
  return String(a).localeCompare(String(b));
}
function confPlayedTeams(c){
  const set=new Set();
  (c.rounds||[]).forEach(rd=>roundMatches(rd).forEach(m=>{if(m.a)set.add(m.a);if(m.b)set.add(m.b)}));
  return [...set];
}
function expectedIcpSlots(q){
  if(q.format===64)return{UEFA:4,AFC:3,CAF:3,CONCACAF:3,CONMEBOL:2,OFC:1};
  if(q.format===32)return{CONMEBOL:1,CONCACAF:1,AFC:1,OFC:1};
  return{CONMEBOL:1,CONCACAF:2,AFC:1,CAF:1,OFC:1};
}
function fillMissingIcpSlots(q){
  const quotas=expectedIcpSlots(q);
  Object.entries(quotas).forEach(([ck,n])=>{
    const c=q.confeds[ck];if(!c)return;
    while((c.icFeed||[]).filter(id=>!q.qualified.includes(id)).length<n){
      const taken=new Set([...(q.qualified||[]),...(c.icFeed||[])]);
      const next=confPlayedTeams(c).filter(id=>!taken.has(id)).sort((a,b)=>compareQualMeritDesc(q,c,a,b))[0];
      if(!next)break;
      addIcp(q,c,next,ck+' - next-best qualifying finisher');
    }
  });
}
function compareIcpMeritDesc(q,a,b){
  const confOf=id=>CONF_ORDER.find(ck=>(q.confeds[ck].icFeed||[]).includes(id));
  const ca=q.confeds[confOf(a)]||null,cb=q.confeds[confOf(b)]||null;
  const x=ca?qualMeritScore(q,ca,a):{route:0,ppg:0,gdpg:0,gfpg:0,ovr:qOvr(a)};
  const y=cb?qualMeritScore(q,cb,b):{route:0,ppg:0,gdpg:0,gfpg:0,ovr:qOvr(b)};
  for(const k of ['route','ppg','gdpg','gfpg','ovr'])if(x[k]!==y[k])return y[k]-x[k];
  return String(a).localeCompare(String(b));
}

function roundMatches(rd){
  if(rd.kind==='ties'){const a=[];rd.ties.forEach(t=>t.legs.forEach(l=>a.push(l)));return a}
  const a=[];rd.groups.forEach(g=>g.matches.forEach(m=>a.push(m)));return a;
}
function roundComplete(rd){return roundMatches(rd).every(m=>m.played)}

function reindexQual(q){
  q._reg={};let n=0;
  Object.values(q.confeds).forEach(c=>c.rounds.forEach(rd=>roundMatches(rd).forEach(m=>{m.mid='m'+(n++);q._reg[m.mid]=m})));
}
function findQualMatch(q,mid){return q._reg[mid]}
function qualMatchContext(q,mOrMid){
  const m=typeof mOrMid==='string'?findQualMatch(q,mOrMid):mOrMid;
  if(!q||!m)return null;
  for(const [ck,c] of Object.entries(q.confeds||{})){
    for(let ri=0;ri<(c.rounds||[]).length;ri++){
      const rd=c.rounds[ri];
      if(rd.kind==='groups'){
        for(let gi=0;gi<(rd.groups||[]).length;gi++){
          const g=rd.groups[gi];
          if((g.matches||[]).includes(m))return{confKey:ck,conf:c,round:rd,roundIndex:ri,group:g,groupIndex:gi,match:m};
        }
      }else{
        for(let ti=0;ti<(rd.ties||[]).length;ti++){
          const t=rd.ties[ti];
          if((t.legs||[]).includes(m))return{confKey:ck,conf:c,round:rd,roundIndex:ri,tie:t,tieIndex:ti,match:m};
        }
      }
    }
  }
  return null;
}
function qualConfLabel(ck){return ck==='ICP'?'Intercontinental Playoffs':ck}
function qualRoundShortName(rd,kind){
  let n=String((rd&&rd.name)||'Qualifying').replace(/—/g,'-').replace(/\s+/g,' ').trim();
  n=n.replace(/\bThird-place Play-off\b/gi,'Third-place Match').replace(/\bPlay-off\b/gi,'Playoff').replace(/\bSemi-finals\b/gi,'Semis').replace(/\bSemi-final\b/gi,'Semi');
  if(kind==='groups'){
    if(/^Group [A-Z]$/i.test(n))n='Group Stage';
    else if(!/(group|league)/i.test(n))n+=' Group Stage';
  }
  return n;
}
function qualMatchComp(m){
  const q=state.qual,ctx=qualMatchContext(q,m),yr=(q&&q.year)||state.wcYear||2026;
  if(!ctx)return'World Cup '+yr+' Qualifiers';
  const conf=qualConfLabel(ctx.confKey);
  let stage=qualRoundShortName(ctx.round,ctx.round.kind);
  if(ctx.confKey==='ICP')stage=stage.replace(/^Playoff\s+/i,'');
  let label=conf+' '+stage;
  if(ctx.round.kind==='groups'&&ctx.group&&ctx.group.name&&!/^Group [A-Z]$/i.test(stage)&&/^Group [A-Z]$/i.test(ctx.group.name))label+=' - '+ctx.group.name;
  if(ctx.tie&&ctx.tie.legs&&ctx.tie.legs.length>1)label+=' - Leg '+(m.md||ctx.tie.legs.indexOf(m)+1);
  return label;
}
function stampQualResult(m,r){if(r)r.comp=qualMatchComp(m);return r}

function processConf(q,confKey){
  const c=q.confeds[confKey];if(!c||c.done)return;
  const rd=c.rounds[c.activeRound];if(!rd||!roundComplete(rd))return;
  if(rd.kind==='ties')rd.ties.forEach(t=>{if(!t.winner)resolveTie(t)});
  rd.complete=true;
  if(rd.advanced)return;
  rd.advanced=true;
  qPlanFor(q)[confKey].advance(q,c,rd);
  if(c.done&&c._hostCut>0)trimHostCut(q,c);
}
// 64-team host rule: auto-qualified hosts occupy direct places, so the confederation's weakest
// through-qualifier by qualifying performance makes way - one per host. This is recorded
// (q.hostDisplaced / c.displaced) so the UI can show exactly who was edged out and why.
function trimHostCut(q,c){
  let cut=c._hostCut;c._hostCut=0;
  const hostNames=(c.hostIds||[]).map(h=>(T[h]||{}).n||h);
  const removable=c.qualified.filter(id=>q.path[id]!=='Host nation').sort((a,b)=>{
    const x=qualMeritScore(q,c,a),y=qualMeritScore(q,c,b);
    for(const k of ['route','ppg','gdpg','gfpg','ovr'])if(x[k]!==y[k])return x[k]-y[k];
    return String(a).localeCompare(String(b));
  });
  while(cut-->0&&removable.length){
    const id=removable.shift();
    const perf=qualMeritScore(q,c,id);
    c.qualified=c.qualified.filter(x=>x!==id);
    q.qualified=q.qualified.filter(x=>x!==id);
    const rec={teamId:id,team:(T[id]||{}).n||id,f:(T[id]||{}).f,conf:c.key,wasPath:q.path[id]||'',host:hostNames.join(' & '),performance:perf.text};
    delete q.path[id];
    (c.displaced=c.displaced||[]).push(rec);
    (q.hostDisplaced=q.hostDisplaced||[]).push(rec);
  }
}

function buildICPIfReady(q){
  const icp=q.confeds.ICP;if(icp.built)return;
  if(!CONF_ORDER.every(ck=>q.confeds[ck].done))return;
  fillMissingIcpSlots(q);
  let feed=[];CONF_ORDER.forEach(ck=>feed.push(...q.confeds[ck].icFeed));
  feed=feed.filter(id=>!q.qualified.includes(id));
  const size=q.format===64?16:(q.format===32?4:6);
  // The 64-team format has explicit confederation-fed places, so it normally never pulls spare teams.
  // But when hosts shrink a confederation's pool (e.g. two CONMEBOL hosts leave its league able to
  // feed only one intercontinental team instead of two), the bracket can come up short — pad it so it
  // stays whole rather than pairing a team against nobody.
  if(feed.length<size){
    const extra=CONF_ORDER.flatMap(ck=>confPlayedTeams(q.confeds[ck]).filter(c=>!q.qualified.includes(c)&&!feed.includes(c)).map(id=>({id,ck})))
      .sort((a,b)=>{
        const x=qualMeritScore(q,q.confeds[a.ck],a.id),y=qualMeritScore(q,q.confeds[b.ck],b.id);
        for(const k of ['route','ppg','gdpg','gfpg','ovr'])if(x[k]!==y[k])return y[k]-x[k];
        return a.ck.localeCompare(b.ck)||a.id.localeCompare(b.id);
      });
    while(feed.length<size&&extra.length){
      const e=extra.shift();
      addIcp(q,q.confeds[e.ck],e.id,e.ck+' - next-best qualifying finisher');
      feed.push(e.id);
    }
  }
  feed=feed.slice(0,size).sort((a,b)=>compareIcpMeritDesc(q,a,b));
  if(q.format===32){
    // Four entrants, two single-leg ties (seeded 1v4, 2v3); both winners qualify.
    const ties=tieRound('icp32-ties','Intercontinental Play-offs',[[feed[0],feed[3]],[feed[1],feed[2]]],false,true);
    ties.note='Two single-match intercontinental play-offs · both winners qualify';
    ties.ties.forEach((t,i)=>t.name='Play-off '+(i+1));
    icp.rounds=[ties];
  }else if(q.format===64){
    // Pot 1 (eight best qualifying records) vs Pot 2, then four finals.
    const pot1=feed.slice(0,8),pot2=qShuffle(feed.slice(8,16));
    const semis=tieRound('icp64-semis','Play-off Semi-finals',pot1.map((id,i)=>[id,pot2[i]]),false,true);
    semis.note='Expanded intercontinental playoff - eight semi-finals feed four finals';
    semis.ties.forEach((t,i)=>t.name='Semi-final '+(i+1));
    icp.rounds=[semis];
  }else{
    icp._seeds=[feed[0],feed[1]]; // two best qualifying records get byes to the finals
    const others=feed.slice(2);   // the other four play single-leg semis (seeded 3v6, 4v5)
    const semis=tieRound('icp-semis','Play-off Semi-finals',[[others[0],others[3]],[others[1],others[2]]],false,true);
    semis.note='Four unseeded teams play semi-finals; the winners face the two seeded teams in the finals';
    icp.rounds=[semis];
  }
  icp.activeRound=0;icp.built=true;
  reindexQual(q);
}
function processQual(q){
  // Resolve any tie as soon as both its legs are played, so the aggregate
  // and winner show immediately (don't wait for the whole round to finish).
  Object.values(q.confeds).forEach(c=>c.rounds.forEach(rd=>{
    if(rd.kind==='ties')rd.ties.forEach(t=>{if(!t.winner&&t.legs.every(l=>l.played))resolveTie(t)});
  }));
  CONF_ORDER.forEach(ck=>processConf(q,ck));
  buildICPIfReady(q);
  if(q.confeds.ICP.built)processConf(q,'ICP');
  // Safety fill to the target field size if everything resolved but short
  const target=qTarget(q);
  if(CONF_ORDER.every(ck=>q.confeds[ck].done)&&q.confeds.ICP.done&&q.qualified.length<target){
    const extra=Object.keys(ALL_NATIONS).filter(c=>!q.qualified.includes(c)).sort((a,b)=>qOvr(b)-qOvr(a));
    while(q.qualified.length<target&&extra.length){const id=extra.shift();q.qualified.push(id);q.path[id]='Best available'}
  }
  if(q.qualified.length>=target){q.qualified=q.qualified.slice(0,target);q.finished=true}
  // Record the completed qualifying campaign into persistent lifetime stats (once)
  if(q.finished&&!q._ltRecorded&&typeof recordTournamentLifetime==='function'){
    q._ltRecorded=true;
    recordTournamentLifetime(qualAllResults(q),null);
  }
  reindexQual(q);
}

// ═══════════════════════════════════════════════════════════════
// MATCH SIMULATION (quick / live) + scorers
// ═══════════════════════════════════════════════════════════════
// Top scorers/assists computed from all played results (re-sim safe)
function computeQualScorers(q){
  const sc={};
  const add=(team,name,k)=>{const key=team+'|'+name;(sc[key]=sc[key]||{team,player:name,g:0,a:0})[k]++};
  qualAllResults(q).forEach(r=>r.events.forEach(e=>{
    if(e.type!=='goal'||e.varDisallowed||e.og)return;// own goals don't credit a scorer
    add(e.team,e.player,'g');
    if(e.assist)add(e.team,e.assist,'a');
  }));
  return sc;
}

function qualComp(){return 'World Cup '+((state.qual&&state.qual.year)||state.wcYear||2026)+' Qualifiers';}
function saveQualMatchResult(m,r){
  stampQualResult(m,r);
  m.r=r;m.played=true;
  if(typeof eloCommit==='function')eloCommit([r],0.55);
  processQual(state.qual);
}

// Group hosts, two-leg hosts, and designated UEFA play-off hosts receive home advantage.
function qualHome(m){return m.homeAdvantage!==false}
function quickSimQual(mid){
  const m=findQualMatch(state.qual,mid);if(!m||m.played)return;
  const r=simMatch(m.a,m.b,m.ko===true,qualHome(m));
  saveQualMatchResult(m,r);
  render();
}
function liveSimQual(mid){
  const m=findQualMatch(state.qual,mid);if(!m||m.played)return;
  const r=simMatch(m.a,m.b,m.ko===true,qualHome(m));
  // If this is the deciding (last unplayed) leg of a two-legged tie that ends level on
  // aggregate, attach a shootout so the live sim goes to penalties — exactly like the WC.
  const tie=findTieOf(m);
  if(tie&&tie.legs.length===2){
    const other=tie.legs.find(l=>l!==m);
    if(other&&other.played){
      let aggA=0,aggB=0;
      [other.r,r].forEach(rr=>{aggA+=rr.tA===tie.a?rr.gA:rr.gB;aggB+=rr.tA===tie.b?rr.gA:rr.gB});
      if(aggA===aggB){const sh=qualShootout(r.tA,r.tB);r.penDetail=sh.detail;r.penA=sh.penA;r.penB=sh.penB}
    }
  }
  advSim={r,min:0,paused:false,speed:1,done:false,revealed:[],gId:null,ko:false,koRound:null,koIdx:null,qualRef:m};
  renderAdvSimShell();advTimer=setTimeout(advSimTick,400);
}
function showQualMatch(mid){const m=findQualMatch(state.qual,mid);if(m&&m.played)showMatchModal(m.r)}

// Re-simulate an already-played qualifying match (same as the WC ↻ button)
function resimQual(mid){
  const m=findQualMatch(state.qual,mid);if(!m||!m.played)return;
  m.r=stampQualResult(m,simMatch(m.a,m.b,m.ko===true,qualHome(m)));
  // If this match is a leg of a not-yet-advanced tie, clear the result so it re-resolves
  Object.values(state.qual.confeds).forEach(c=>c.rounds.forEach(rd=>{
    if(rd.kind==='ties'&&!rd.advanced)rd.ties.forEach(t=>{if(t.legs.includes(m)){t.winner=null;t.pen=null}});
  }));
  processQual(state.qual);render();
}

// Pre-match analysis with win probability — identical design to the World Cup's
function showPreMatchQual(mid){
  const m=findQualMatch(state.qual,mid);if(!m||m.played)return;
  const aId=m.a,bId=m.b,tA=T[aId],tB=T[bId];
  const ovrA=Math.round((tA.a+tA.m+tA.d)/3),ovrB=Math.round((tB.a+tB.m+tB.d)/3);
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()" style="max-width:480px">
      <div class="modal-header">
        <div style="font-size:10px;color:#8880a0;letter-spacing:2px;font-family:Bebas Neue">WORLD CUP QUALIFYING</div>
        <div class="modal-teams" style="margin:12px 0">
          <div class="modal-team"><img src="${flagUrl(tA.f)}"><div class="name">${tA.n}</div><div style="font-size:11px;color:#888">${ovrA} OVR</div></div>
          <div style="font-family:Bebas Neue;font-size:18px;color:#888">VS</div>
          <div class="modal-team"><img src="${flagUrl(tB.f)}"><div class="name">${tB.n}</div><div style="font-size:11px;color:#888">${ovrB} OVR</div></div>
        </div>
        <div id="probBar" style="padding:0 20px;margin-top:8px"><div style="text-align:center;color:#888;font-size:11px">Calculating probabilities...</div></div>
      </div>
      <div style="padding:16px;display:flex;gap:8px;justify-content:center">
        <button class="sim-btn" style="padding:10px 24px;font-size:13px;background:#1a1a3a;color:#d4a843" onclick="closeModal();quickSimQual('${mid}')">⚡ QUICK SIM</button>
        <button class="sim-btn" style="padding:10px 24px;font-size:13px;background:#8b4513;color:#ffd" onclick="closeModal();liveSimQual('${mid}')">🎬 LIVE SIM</button>
      </div>
    </div></div>`;
  setTimeout(()=>{
    const p=winProb(aId,bId);const el=document.getElementById('probBar');
    const pf=x=>(+x).toFixed(1);
    if(el)el.innerHTML=`<div style="font-family:Bebas Neue;font-size:12px;color:#fff;letter-spacing:2px;text-align:center;margin-bottom:6px">WIN PROBABILITY</div>
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px">
        <span style="color:#4ecdc4;font-weight:700">${tA.n} ${pf(p.a)}%</span>
        <span style="color:#888">Draw ${pf(p.d)}%</span>
        <span style="color:#ff8888;font-weight:700">${pf(p.b)}% ${tB.n}</span>
      </div>
      <div style="display:flex;height:10px;border-radius:5px;overflow:hidden">
        <div style="width:${p.a}%;background:#4ecdc4"></div>
        <div style="width:${p.d}%;background:#888"></div>
        <div style="width:${p.b}%;background:#ff8888"></div>
      </div>`;
  },50);
}

// Sim all unplayed matches of one matchday in one group
function simQualMatchday(confKey,roundIdx,gi,md){
  const rd=state.qual.confeds[confKey].rounds[roundIdx];const g=rd.groups[gi];const batch=[];
  g.matches.forEach(m=>{if(!m.played&&m.md===md){m.r=stampQualResult(m,simMatch(m.a,m.b,false,true));m.played=true;batch.push(m.r)}});
  if(typeof eloCommit==='function')eloCommit(batch,0.55);
  processQual(state.qual);render();
}
// Sim every unplayed match in the active round of a confederation
function simQualRound(confKey){
  const c=state.qual.confeds[confKey];const rd=c.rounds[c.activeRound];if(!rd)return;const batch=[];
  roundMatches(rd).forEach(m=>{if(!m.played){m.r=stampQualResult(m,simMatch(m.a,m.b,m.ko===true,qualHome(m)));m.played=true;batch.push(m.r)}});
  if(typeof eloCommit==='function')eloCommit(batch,0.55);
  processQual(state.qual);render();
}
function qualActiveUnplayed(q){
  const matches=[];
  Object.keys(q.confeds).forEach(ck=>{
    const c=q.confeds[ck];const rd=c.rounds[c.activeRound];
    if(!rd)return;
    roundMatches(rd).forEach(m=>{if(!m.played)matches.push(m)});
  });
  return matches;
}
function qualFinishBatchSim(q,newResults,prevConquestBatch){
  if(typeof eloCommit==='function'&&newResults.length)eloCommit(newResults,0.55);
  q.simRunning=false;q.simProgress=null;
  state._conquestBatch=prevConquestBatch;
  processQual(q);
  render();
  if(typeof conquestBatchToast==='function')conquestBatchToast();
}
// Sim the ENTIRE qualification across all confederations
function simEntireQual(){
  const q=state.qual;if(!q||q.simRunning)return;
  q.simRunning=true;
  q.simProgress={played:qualPlayedCount(q),added:0,status:'Preparing qualifying campaign...'};
  const newResults=[];let guard=0,queue=[],ticks=0;
  const prevConquestBatch=state._conquestBatch;
  state._conquestBatch=true;
  render();
  function step(){
    try{
      let budget=28,worked=false;
      while(budget-->0&&!q.finished){
        if(!queue.length){
          processQual(q);
          if(++guard>120)break;
          queue=qualActiveUnplayed(q);
          if(!queue.length&&!q.finished)break;
        }
        const m=queue.shift();
        if(!m||m.played)continue;
        m.r=stampQualResult(m,simMatch(m.a,m.b,m.ko===true,qualHome(m)));
        m.played=true;newResults.push(m.r);worked=true;
        q.simProgress.played++;q.simProgress.added++;
        q.simProgress.status='Simulated '+q.simProgress.added+' new qualifying match'+(q.simProgress.added===1?'':'es')+'...';
      }
      processQual(q);
      if(q.finished||guard>120||(!worked&&!qualActiveUnplayed(q).length)){qualFinishBatchSim(q,newResults,prevConquestBatch);return}
      if(++ticks%3===0)render();
      setTimeout(step,0);
    }catch(e){
      console.error('Full qualifying simulation failed',e);
      q.simRunning=false;q.simProgress=null;state._conquestBatch=prevConquestBatch;render();
      alert('Qualifying simulation stopped: '+((e&&e.message)||e));
    }
  }
  setTimeout(step,0);
}

// ═══════════════════════════════════════════════════════════════
// DRAMA + STATS
// ═══════════════════════════════════════════════════════════════
function qualAllResults(q){
  const a=[];Object.values(q.confeds).forEach(c=>c.rounds.forEach(rd=>roundMatches(rd).forEach(m=>{if(m.played)a.push(m.r)})));return a;
}
function qualPlayedCount(q){let n=0;Object.values(q.confeds||{}).forEach(c=>c.rounds.forEach(rd=>roundMatches(rd).forEach(m=>{if(m.played)n++})));return n}
function computeQualDrama(q){
  const played=qualAllResults(q);
  const upsets=played.map(r=>{
    const w=r.gA>r.gB?r.tA:r.gB>r.gA?r.tB:null;if(!w)return null;
    const l=w===r.tA?r.tB:r.tA;const gap=Math.round(qOvr(l)-qOvr(w));
    return gap>=8?{r,w,l,gap}:null;
  }).filter(Boolean).sort((a,b)=>b.gap-a.gap).slice(0,6);
  const missed=Object.keys(ALL_NATIONS).filter(c=>!q.qualified.includes(c)).sort((a,b)=>qOvr(b)-qOvr(a)).slice(0,8);
  const dramatic=q.qualified.filter(id=>/playoff|Intercontinental|runner-up/i.test(q.path[id]||''));
  return{upsets,missed,dramatic};
}

// ═══════════════════════════════════════════════════════════════
// UI
// ═══════════════════════════════════════════════════════════════
function runAndShowQual(){
  state.qual=buildQualification(state.wcYear||2026);
  state.qualTab='UEFA';
  if(typeof markScope==='function'){markScope('tournament');markScope('round')}
  render();
}

function renderQualifying(){
  if((state.wcFormat||48)===256&&typeof sc256KnockoutOnlyNotice==='function')return sc256KnockoutOnlyNotice('QUALIFYING');
  const q=state.qual;
  let html=`<div style="text-align:center;margin-bottom:18px">
    <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px">🌍 ROAD TO WORLD CUP ${state.wcYear||2026}</h2>
    <div style="color:#888;font-family:'Bebas Neue';letter-spacing:2px;font-size:12px">HOSTS AUTO-QUALIFY: ${(WC_HOSTS[state.wcYear||2026]||[]).map(h=>(T[h]||{n:h}).n).join(' · ')}</div>
  </div>`;

  if(!q){
    html+=`<div style="text-align:center;padding:50px 20px">
      <p style="color:#888;margin-bottom:8px;max-width:520px;margin-left:auto;margin-right:auto">Run a full, realistic qualifying campaign across all six confederations — UEFA, CONMEBOL, CONCACAF, AFC, CAF and OFC — plus intercontinental playoffs, to decide the ${(state.wcFormat||48)===64?64:48} teams that reach the finals.</p>
      <button class="sim-all-btn" onclick="runAndShowQual()" style="font-size:16px;padding:14px 36px;margin-top:14px">🏟️ START QUALIFICATION</button>
    </div>`;
    return html;
  }

  reindexQual(q);
  if(!state.qualTab)state.qualTab='UEFA';

  // Top controls
  html+=`<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px">
    <button class="sim-all-btn" ${q.simRunning?'disabled':''} onclick="simEntireQual()">${q.simRunning?'SIMULATING...':'⚡ SIMULATE ALL QUALIFYING'}</button>
    <button class="sim-all-btn" ${q.simRunning?'disabled':''} style="background:linear-gradient(135deg,#666,#444)" onclick="if(confirm('Start a brand new qualification draw?')){runAndShowQual()}">↻ NEW DRAW</button>
    ${q.finished?`<button class="sim-all-btn" style="animation:pulse 1.4s infinite" onclick="state.qualTab='DRAW';render()">🎉 DRAW CEREMONY →</button>`:''}
  </div>`;
  if(q.simRunning){
    const sp=q.simProgress||{},played=sp.played||qualPlayedCount(q),added=sp.added||0;
    html+=`<div style="max-width:720px;margin:0 auto 14px;padding:12px 14px;border:1px solid #d4a843;border-radius:9px;background:linear-gradient(180deg,#fff8dc,#f4e7b5);box-shadow:0 4px 14px rgba(120,90,20,.12)">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:7px">
        <b style="font-family:'Bebas Neue';letter-spacing:1.8px;color:#8a6512">SIMULATING QUALIFYING</b>
        <span style="font-family:'Bebas Neue';color:#1a1a3a">${added} new matches</span>
      </div>
      <div style="height:8px;border-radius:8px;background:#e3d5a8;overflow:hidden"><div style="width:${Math.min(100,(added%29)/28*100)}%;height:100%;background:#d4a843;transition:width .2s"></div></div>
      <div style="font-size:11px;color:#6d613e;margin-top:7px">${sp.status||'Working through active qualifying rounds...'} Total played: ${played}</div>
    </div>`;
  }

  // Confederation tabs
  const tabs=[...CONF_ORDER,'ICP'];
  html+=`<div class="qtabs">`;
  tabs.forEach(c=>{
    const cf=q.confeds[c];const done=cf.done;
    html+=`<button class="qtab ${state.qualTab===c?'active':''}" onclick="state.qualTab='${c}';render()">${c==='ICP'?'PLAYOFFS':c} <span class="qtab-spots">${cf.spots}</span>${done?' ✓':''}</button>`;
  });
  const _tgt=qTarget(q);
  [['QUALIFIED','QUALIFIED '+q.qualified.length+'/'+_tgt],['SCORERS','⚽ SCORERS'],['DRAMA','🔥 DRAMA']].forEach(([k,lbl])=>{
    html+=`<button class="qtab ${state.qualTab===k?'active':''}" onclick="state.qualTab='${k}';render()">${lbl}</button>`;
  });
  html+=`</div>`;

  // Progress bar
  const pct=Math.round(q.qualified.length/_tgt*100);
  html+=`<div class="qual-progress"><div class="qual-progress-fill" style="width:${pct}%"></div><span>${q.qualified.length} / ${_tgt} QUALIFIED</span></div>`;

  if(state.qualTab==='QUALIFIED')return html+renderQualifiedList(q);
  if(state.qualTab==='SCORERS')return html+renderQualScorers(q);
  if(state.qualTab==='DRAMA')return html+renderQualDrama(q);
  if(state.qualTab==='DRAW')return html+renderDrawCeremony(q);

  // Confederation view
  return html+renderConfed(q,state.qualTab);
}

function renderConfed(q,confKey){
  const c=q.confeds[confKey];
  if(confKey==='ICP'&&!c.built){
    return `<div class="group-card" style="padding:30px;text-align:center;color:#888">
      <div style="font-size:40px;margin-bottom:8px">🌐</div>
      <div style="font-family:'Bebas Neue';font-size:18px;letter-spacing:2px;color:#1a1a3a">INTERCONTINENTAL PLAYOFFS</div>
      <p style="margin-top:8px">${q.format===64?'Unlocks once all six confederations finish. Sixteen explicitly earned playoff teams compete in semi-finals and finals for the last 4 World Cup spots.':(q.format===32?'Unlocks once all six confederations finish. Four confederation entrants meet in two single-match play-offs for the final 2 World Cup spots.':'Unlocks once all six confederations finish. Six teams battle through semi-finals and finals for the final 2 World Cup spots.')}</p>
    </div>`;
  }
  let html='';
  html+=renderHostImpact(q,c);
  html+=renderIcpFeedBox(q,c);
  // Round sub-tabs
  if(!state.qualRoundSel)state.qualRoundSel={};
  const sel=state.qualRoundSel[confKey]||c.rounds[c.activeRound]?.id||c.rounds[0].id;
  html+=`<div class="qsubs">`;
  c.rounds.forEach((rd,i)=>{
    const reachable=i<=c.activeRound;
    html+=`<button class="qsub ${sel===rd.id?'active':''}" onclick="(state.qualRoundSel=state.qualRoundSel||{});state.qualRoundSel['${confKey}']='${rd.id}';render()">${rd.name}${rd.complete?' ✓':''}</button>`;
  });
  html+=`</div>`;

  const rd=c.rounds.find(r=>r.id===sel)||c.rounds[c.activeRound];
  const ri=c.rounds.indexOf(rd);
  if(rd.note)html+=`<div class="qual-note">${rd.note}</div>`;

  // Sim entire round button (only for active, unfinished round)
  if(ri===c.activeRound&&!roundComplete(rd)){
    html+=`<div style="text-align:center;margin-bottom:12px"><button class="sim-group-btn" style="padding:8px 20px" onclick="simQualRound('${confKey}')">⚡ SIM ENTIRE ${rd.name.toUpperCase()}</button></div>`;
  }

  if(rd.kind==='ties')html+=rd.ties.map(t=>renderTie(t)).join('');
  else{
    if(!state.qualGroupSel)state.qualGroupSel={};
    const gkey=confKey+':'+rd.id,gsel=state.qualGroupSel[gkey]||'ALL';
    html+=`<div class="qsubs" style="margin-bottom:12px;flex-wrap:wrap"><button class="qsub ${gsel==='ALL'?'active':''}" onclick="(state.qualGroupSel=state.qualGroupSel||{});state.qualGroupSel['${gkey}']='ALL';render()">ALL GROUPS</button>`;
    rd.groups.forEach((g,gi)=>{const letter=String.fromCharCode(65+gi);html+=`<button class="qsub ${gsel===letter?'active':''}" onclick="(state.qualGroupSel=state.qualGroupSel||{});state.qualGroupSel['${gkey}']='${letter}';render()">${letter}</button>`});
    html+='</div>';
    html+=rd.groups.map((g,gi)=>({g,gi,letter:String.fromCharCode(65+gi)})).filter(x=>gsel==='ALL'||x.letter===gsel).map(x=>renderQualGroup(c,ri,x.g,x.gi,rd.adv,rd)).join('');
  }
  return html;
}

// Explicit, up-front explanation of how host auto-qualification affects a confederation's places
// (instead of a qualifier silently disappearing).
function renderHostImpact(q,c){
  if(!c||c.key==='ICP')return '';
  const hostIds=(c.hostIds||[]).filter(id=>(q.hosts||[]).includes(id));
  if(!hostIds.length)return '';
  const hostChips=hostIds.map(id=>{const t=T[id]||{n:id,f:'xx'};return `<span class="qhost-chip"><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}</span>`}).join('');
  const plural=hostIds.length>1;
  const direct=c.spots-hostIds.length;
  const msg=`auto-qualified as host${plural?'s':''}, taking <b>${hostIds.length}</b> of ${c.key}'s <b>${c.spots}</b> places — so <b>${direct}</b> ${direct===1?'place is':'places are'} decided by qualifying.`;
  let tail='';
  const disp=c.displaced||[];
  if(disp.length)tail=`<div class="qhost-out">Edged out as a result: ${disp.map(d=>`<b>${d.team}</b>${d.performance?` <span>(${d.performance})</span>`:''}`).join(', ')} - weakest qualifying performance among the sides that otherwise made it.</div>`;
  else if(c._hostCut>0&&!c.done)tail=`<div class="qhost-out">The weakest qualifying performance will take the hit - you'll see exactly who once qualifying finishes.</div>`;
  return `<div class="qual-host-impact"><div class="qhost-head">🏠 HOST PLACES</div><div class="qhost-body">${hostChips} ${msg}</div>${tail}</div>`;
}

function renderIcpFeedBox(q,c){
  if(!c||c.key==='ICP'||!c.icFeed||!c.icFeed.length)return '';
  const rows=c.icFeed.map(id=>{const t=T[id]||{n:id,f:'xx'};const src=(q.icpPath&&q.icpPath[id])||'Intercontinental playoff place';
    return `<div class="qual-icp-row"><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'"><b>${t.n}</b><span>${src}</span></div>`;
  }).join('');
  return `<div class="qual-icp-box"><div class="qual-icp-title">INTERCONTINENTAL PLAYOFF PLACES EARNED HERE</div>${rows}</div>`;
}

function renderQualGroup(c,ri,g,gi,adv,rd){
  const st=groupStandings(g);
  const q=state.qual;
  const icpAdv=(rd&&rd.icpAdv)||[];
  const icpPlayinAdv=(rd&&rd.icpPlayinAdv)||[];
  const playoffAdv=(rd&&rd.playoffAdv)||[];
  const wildAdv=(rd&&rd.wildAdv)||[];
  const posInfo=(i,isQ)=>{
    if(i<adv)return{badge:'pos-1',tag:isQ?'QUAL':'ADV'};
    if(icpAdv.includes(i))return{badge:'pos-icp',tag:'ICP'};
    if(icpPlayinAdv.includes(i))return{badge:'pos-icp-playin',tag:'ICP PLAY-IN'};
    if(playoffAdv.includes(i))return{badge:'pos-3',tag:(rd&&rd.playoffLabel)||'PLAY-OFF'};
    if(wildAdv.includes(i))return{badge:'pos-3',tag:(rd&&rd.wildLabel)||'RACE'};
    return{badge:'pos-4',tag:''};
  };
  let html=`<div class="group-card" style="margin-bottom:14px">
    <div class="group-header"><h2><div class="group-letter">${String.fromCharCode(65+gi)}</div> ${g.name}</h2></div>
    <table class="standings"><thead><tr><th>#</th><th>TEAM</th><th>MP</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>PTS</th></tr></thead><tbody>`;
  st.forEach((s,i)=>{
    const t=T[s.id]||{n:s.id,f:'xx'};const isQ=q.qualified.includes(s.id);
    const info=posInfo(i,isQ);
    html+=`<tr style="background:${isQ?'rgba(45,133,67,.10)':'transparent'}">
      <td><div class="pos-badge ${info.badge}">${i+1}</div></td>
      <td><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}${info.tag?` <span class="qual-route-tag ${info.badge}">${info.tag}</span>`:''}${isQ?' <span style="color:#2d8543;font-size:10px;font-weight:700">✓</span>':''}</td>
      <td>${s.mp}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gf}</td><td>${s.ga}</td>
      <td style="color:${s.gd>0?'#2d8543':s.gd<0?'#cc3333':'#888'}">${s.gd>0?'+':''}${s.gd}</td>
      <td><span class="pts-val">${s.pts}</span></td></tr>`;
  });
  html+=`</tbody></table>`;
  // Fixtures by matchday
  const mds=[...new Set(g.matches.map(m=>m.md))].sort((a,b)=>a-b);
  html+=`<div style="padding:10px 12px">`;
  mds.forEach(md=>{
    const ms=g.matches.filter(m=>m.md===md);const allPlayed=ms.every(m=>m.played);
    html+=`<div class="qual-md-head"><span>Matchday ${md}</span>${allPlayed||q.simRunning?'':`<button class="sim-btn" onclick="simQualMatchday('${c.key}',${ri},${gi},${md})">SIM MD ${md}</button>`}</div>`;
    ms.forEach(m=>html+=renderQualFixture(m));
  });
  html+=`</div></div>`;
  return html;
}

function renderQualFixture(m){
  const a=m.a,b=m.b;const ta=T[a]||{n:a,f:'xx'},tb=T[b]||{n:b,f:'xx'};
  const r=m.r;
  // Consolidated scorers ("Wood 43', 74'") + red cards — identical to the World Cup fixtures
  const consolidate=evts=>{const mm={};evts.forEach(e=>{const ln=e.player.split(' ').pop()+(e.og?' (OG)':'');(mm[ln]=mm[ln]||[]).push(fmtMin(e)+"'")});return Object.entries(mm).map(([n,ms])=>n+' '+ms.join(', ')).join('; ')};
  const scorersA=r?consolidate(r.events.filter(e=>e.type==='goal'&&e.team===a)):'';
  const scorersB=r?consolidate(r.events.filter(e=>e.type==='goal'&&e.team===b)):'';
  const redsA=r?r.events.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===a).map(e=>e.player.split(' ').pop()+' '+fmtMin(e)+"'").join(', '):'';
  const redsB=r?r.events.filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===b).map(e=>e.player.split(' ').pop()+' '+fmtMin(e)+"'").join(', '):'';
  let html=`<div class="fixture" onclick="${r?`showQualMatch('${m.mid}')`:''}">
    <img class="flag-img" src="${flagUrl(ta.f)}" onerror="this.style.display='none'">
    <div style="flex:1"><span class="team-name">${ta.n}</span>${scorersA?`<div style="font-size:10px;color:#888;margin-top:2px">${scorersA}</div>`:''}${redsA?`<div style="font-size:9px;color:#cc3333;margin-top:1px">${redsA}</div>`:''}</div>`;
  html+=r?`<span class="score">${r.gA} — ${r.gB}</span>`:`<span class="vs">VS</span>`;
  html+=`<div style="flex:1;text-align:right"><span class="team-name right">${tb.n}</span>${scorersB?`<div style="font-size:10px;color:#888;margin-top:2px">${scorersB}</div>`:''}${redsB?`<div style="font-size:9px;color:#cc3333;margin-top:1px">${redsB}</div>`:''}</div>
    <img class="flag-img" src="${flagUrl(tb.f)}" onerror="this.style.display='none'">${typeof conquestDuelBadge==='function'?conquestDuelBadge(a,b):''}`;
  if(!r&&!state.qual.simRunning){
    html+=`<button class="sim-btn" onclick="event.stopPropagation();quickSimQual('${m.mid}')">⚡</button>`;
    html+=`<button class="sim-btn" style="background:#8b4513;color:#ffd" onclick="event.stopPropagation();liveSimQual('${m.mid}')">🎬</button>`;
    html+=`<button class="sim-btn" style="background:#333;color:#aaa;font-size:9px" onclick="event.stopPropagation();showPreMatchQual('${m.mid}')">📊</button>`;
  }else if(r&&!state.qual.simRunning){
    html+=`<button class="sim-btn" style="font-size:9px;padding:3px 8px;background:#555" onclick="event.stopPropagation();resimQual('${m.mid}')">↻</button>`;
  }
  html+=`</div>`;
  return html;
}

function renderTie(t){
  const ta=T[t.a]||{n:t.a,f:'xx'},tb=T[t.b]||{n:t.b,f:'xx'};
  const done=t.legs.every(l=>l.played);
  // Aggregate computed live from played legs (robust, never stale)
  let aggA=0,aggB=0;
  t.legs.forEach(l=>{if(!l.played)return;const r=l.r;aggA+=r.tA===t.a?r.gA:r.gB;aggB+=r.tA===t.b?r.gA:r.gB});
  // Winner: resolved value, else derive from aggregate
  let wid=t.winner;
  if(done&&!wid)wid=aggA>aggB?t.a:aggB>aggA?t.b:(t.pen?t.pen.winner:null);
  let html=`<div class="group-card" style="margin-bottom:12px;padding:12px 14px">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <div style="font-family:'Bebas Neue';letter-spacing:1px;color:#888;font-size:13px">${t.name}${t.legs.length>1?' · Two legs':' · Single leg · '+ta.n+' hosts'}${t.icpLabel?` <span class="qual-icp-tag">${t.icpLabel}</span>`:''}</div>
      ${done?`<div style="font-family:'Bebas Neue';font-size:14px;color:#1a1a3a">AGG ${aggA} - ${aggB}${t.pen?` · pens ${t.pen.penA}-${t.pen.penB}`:''}</div>`:''}
    </div>`;
  t.legs.forEach((l,i)=>{
    html+=`<div style="margin-bottom:4px"><span style="font-size:10px;color:#aaa;font-family:'Bebas Neue';letter-spacing:1px">${t.legs.length>1?'LEG '+(i+1):'MATCH'}</span></div>`;
    html+=renderQualFixture(l);
  });
  if(done&&wid){
    const wt=T[wid]||{n:wid,f:'xx'};
    html+=`<div style="margin-top:8px;text-align:center;font-family:'Bebas Neue';letter-spacing:2px;color:#2d8543;font-size:14px">
      <img class="flag-img" src="${flagUrl(wt.f)}" onerror="this.style.display='none'" style="vertical-align:middle"> ${wt.n} ADVANCE</div>`;
  }
  html+=`</div>`;
  return html;
}

function renderQualifiedList(q){
  const byConf={};
  q.qualified.forEach(id=>{const conf=(T[id]||{}).c||'—';(byConf[conf]=byConf[conf]||[]).push(id)});
  let html=`<div class="group-card" style="padding:16px">
    <div class="abbr-grid">`;
  const wcField=new Set(Object.values(G).flat()); // the 48 teams actually in this edition's World Cup
  q.qualified.forEach((id,i)=>{
    const t=T[id]||{n:id,f:'xx'};const isHost=(q.hosts||[]).includes(id);const path=q.path[id]||'';
    // DEBUT only if this nation is NOT in the current World Cup field AND has never appeared
    // in a fully-simulated World Cup (lifetime apps>0).
    const debut=typeof loadLifetime==='function'&&!wcField.has(id)&&!((loadLifetime().teams[id]||{}).apps>0);
    html+=`<div class="abbr-card" style="${debut?'background:linear-gradient(90deg,rgba(78,205,196,.16),#fff);':''}border-color:${isHost?'#d4a843':debut?'#4ecdc4':'#e0d8c8'}">
      <span class="abbr-rank">${i+1}</span>
      <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <div class="abbr-id"><div class="abbr-code">${id}${debut?' <span class="debut-badge">DEBUT</span>':''}</div><div class="abbr-name">${t.n} · ${path}</div></div>
      ${isHost?'<span class="abbr-tag" style="color:#d4a843">HOST</span>':''}
    </div>`;
  });
  html+=`</div></div>`;
  const disp=q.hostDisplaced||[];
  if(disp.length){
    html+=`<div class="qual-host-impact" style="margin-top:14px"><div class="qhost-head">🏠 HOST PLACES — WHO MADE WAY</div><div class="qhost-out" style="border:0;padding:0;margin:0">`+
      disp.map(d=>`<div style="padding:3px 0"><b>${d.team}</b> (${d.conf}) was edged out — its place went to host <b>${d.host}</b>.</div>`).join('')+
      `</div></div>`;
  }
  if(q.finished){
    html+=`<div style="text-align:center;margin-top:18px">
      <button class="sim-all-btn" onclick="state.qualTab='DRAW';render()" style="font-size:16px;padding:13px 34px;animation:pulse 1.5s infinite">🎉 PROCEED TO DRAW CEREMONY →</button>
    </div>`;
  }else{
    html+=`<div style="text-align:center;margin-top:14px;color:#888;font-size:13px">${qTarget(q)-q.qualified.length} spots still to be decided — keep simulating.</div>`;
  }
  return html;
}

function renderQualScorers(q){
  const arr=Object.values(computeQualScorers(q)).sort((a,b)=>b.g-a.g||b.a-a.a).slice(0,30);
  if(!arr.length)return `<div class="group-card" style="padding:30px;text-align:center;color:#888">No goals yet — simulate some matches.</div>`;
  let html=`<div class="group-card" style="padding:14px">
    <div style="font-family:'Bebas Neue';letter-spacing:2px;color:#888;margin-bottom:8px">⚽ QUALIFYING TOP SCORERS</div>`;
  arr.forEach((s,i)=>{
    const t=T[s.team]||{n:s.team,f:'xx'};
    html+=`<div class="gb-entry${i<3?' top':''}" style="margin-bottom:2px">
      <span class="gb-rank">${i+1}</span>
      <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <span style="flex:1;font-weight:${i<3?700:500};font-size:13px">${s.player}</span>
      <span style="font-size:11px;color:#888">${t.n}</span>
      <span style="font-size:11px;color:#888;min-width:34px;text-align:right">${s.a} A</span>
      <span class="gb-goals" style="min-width:34px;text-align:right">${s.g}</span>
    </div>`;
  });
  html+=`</div>`;
  return html;
}

function renderQualDrama(q){
  const d=computeQualDrama(q);
  let html=`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px">`;
  // Biggest upsets
  html+=`<div class="group-card" style="padding:14px"><div style="font-family:'Bebas Neue';letter-spacing:2px;color:#cc3333;margin-bottom:8px">⚔️ BIGGEST UPSETS</div>`;
  if(!d.upsets.length)html+=`<div style="color:#888;font-size:12px">No major upsets yet.</div>`;
  d.upsets.forEach(u=>{
    const w=T[u.w],l=T[u.l];const r=u.r;
    html+=`<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid #ece4d4;font-size:12px">
      <img class="flag-img" src="${flagUrl(w.f)}" onerror="this.style.display='none'" style="width:20px;height:14px">
      <span style="font-weight:700">${w.n}</span><span style="color:#888">beat</span><span>${l.n}</span>
      <span style="margin-left:auto;font-family:'Bebas Neue';color:#1a1a3a">${r.tA===u.w?r.gA+'-'+r.gB:r.gB+'-'+r.gA}</span>
      <span style="color:#cc3333;font-weight:700;font-size:10px">+${u.gap} OVR</span></div>`;
  });
  html+=`</div>`;
  // Dramatic qualifiers
  html+=`<div class="group-card" style="padding:14px"><div style="font-family:'Bebas Neue';letter-spacing:2px;color:#d4a843;margin-bottom:8px">⏱️ LATE DRAMA — QUALIFIED THE HARD WAY</div>`;
  if(!d.dramatic.length)html+=`<div style="color:#888;font-size:12px">No playoff/intercontinental qualifiers yet.</div>`;
  d.dramatic.forEach(id=>{const t=T[id];html+=`<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid #ece4d4;font-size:12px">
    <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'" style="width:20px;height:14px">
    <span style="font-weight:600">${t.n}</span><span style="margin-left:auto;color:#888;font-size:10px">${q.path[id]}</span></div>`});
  html+=`</div>`;
  // Missed out
  html+=`<div class="group-card" style="padding:14px"><div style="font-family:'Bebas Neue';letter-spacing:2px;color:#888;margin-bottom:8px">💔 BIGGEST TEAMS TO MISS OUT</div>`;
  d.missed.forEach(id=>{const t=T[id]||{n:id,f:'xx'};html+=`<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid #ece4d4;font-size:12px">
    <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'" style="width:20px;height:14px">
    <span>${t.n}</span><span style="margin-left:auto;font-family:'Bebas Neue';color:#aaa">OVR ${Math.round(qOvr(id))}</span></div>`});
  html+=`</div>`;
  html+=`</div>`;
  return html;
}

// ═══════════════════════════════════════════════════════════════
// DRAW CEREMONY
// ═══════════════════════════════════════════════════════════════
function buildDrawPots(q){
  const target=qTarget(q),perPot=target/4;
  const ids=q.qualified.slice(0,target);
  const hosts=q.hosts.filter(h=>ids.includes(h));
  const rest=ids.filter(id=>!hosts.includes(id)).sort((a,b)=>qOvr(b)-qOvr(a));
  const ordered=hosts.concat(rest);
  const pots=[[],[],[],[]];
  ordered.forEach((id,i)=>pots[Math.min(3,Math.floor(i/perPot))].push(id));
  return pots;
}
// Real FIFA draw constraints: at most one team per confederation in a group,
// except UEFA which may have up to two (it has far more qualified teams).
function confOfTeam(id){return qConfedOf(id)||'?'}
function canPlaceInGroup(id,group){
  const c=confOfTeam(id);const same=group.filter(x=>confOfTeam(x)===c).length;
  return same<(c==='UEFA'?2:1);
}
// Number of finals groups implied by the pots (12 for the 48-team WC, 16 for the 64-team WC)
function drawNG(pots){return (pots&&pots[0]?pots[0].length:12)}
function constrainedDrawGroups(pots,hosts){
  const NG=drawNG(pots);
  let best=null,bestScore=Infinity;
  for(let attempt=0;attempt<300;attempt++){
    const groups=Array.from({length:NG},()=>[]);
    // Pot 1: hosts pinned to separate groups, the rest fill the remaining groups
    const p0=pots[0].slice();let hi=0,fail=false;
    hosts.forEach(h=>{const idx=p0.indexOf(h);if(idx>=0){groups[hi].push(h);p0.splice(idx,1);hi++}});
    const remGroups=qShuffle(Array.from({length:NG-hi},(_,i)=>hi+i));
    qShuffle(p0).forEach((t,i)=>{groups[remGroups[i]].push(t)});
    // Pots 2-4: assign one per group, respecting the confederation limit
    for(let pot=1;pot<4&&!fail;pot++){
      const teams=qShuffle(pots[pot].slice());const slots=qShuffle(Array.from({length:NG},(_,i)=>i));const used=new Set();
      for(const t of teams){
        let placed=false;
        for(const g of slots){if(used.has(g))continue;if(canPlaceInGroup(t,groups[g])){groups[g].push(t);used.add(g);placed=true;break}}
        if(!placed){fail=true;break}
      }
    }
    if(!fail&&groups.every(g=>g.length===4)){
      const score=(typeof wcGroupBalanceScore==='function')?wcGroupBalanceScore(groups):groups.map(g=>g.reduce((s,c)=>s+qOvr(c),0)).reduce((s,v,_,a)=>s+(Math.max(...a)-Math.min(...a)),0);
      if(score<bestScore){bestScore=score;best=groups.map(g=>g.slice())}
    }
  }
  if(best)return best;
  // Fallback (rare): unconstrained even split
  const groups=Array.from({length:NG},()=>[]);
  pots.forEach((pot,pi)=>{const a=qShuffle(pot.slice());a.forEach((t,g)=>groups[g%NG].push(t))});
  return groups;
}
// Produce the ball-by-ball reveal order (pot by pot) from constrained final groups
function buildDrawOrder(pots,hosts){
  const NG=drawNG(pots);
  const groups=constrainedDrawGroups(pots,hosts);
  const order=[];
  for(let pot=0;pot<4;pot++)for(let g=0;g<NG;g++){if(groups[g][pot])order.push({team:groups[g][pot],group:g})}
  return order;
}

function renderDrawCeremony(q){
  const pots=buildDrawPots(q);const NG=drawNG(pots);
  state.qual.draw=state.qual.draw||{groups:Array.from({length:NG},()=>[]),done:false};
  const draw=state.qual.draw;
  let html=`<div style="text-align:center;margin-bottom:14px">
    <h2 style="font-family:'Bebas Neue';font-size:28px;letter-spacing:3px;color:#1a1a3a">🎉 FINAL DRAW — WORLD CUP ${q.year}</h2>
    <p style="color:#888;font-size:13px">${qTarget(q)} qualified teams · seeded into 4 pots · drawn into ${NG} groups</p>
    <div style="margin-top:10px">
      <button id="drawStartBtn" class="sim-all-btn" style="font-size:15px;padding:12px 30px" onclick="runDrawCeremony()">${draw.done?'↻ REDRAW':'🎲 START THE DRAW'}</button>
      <button class="sim-all-btn" style="background:linear-gradient(135deg,#666,#444)" onclick="skipDrawCeremony()">⏭ INSTANT DRAW</button>
      <button id="enterWcBtn" class="sim-all-btn" style="display:${draw.done?'inline-block':'none'};animation:glowPulse 1.6s infinite" onclick="enterWorldCup()">🏆 ENTER THE WORLD CUP →</button>
    </div>
  </div>`;

  // Pots
  html+=`<div class="draw-pots">`;
  pots.forEach((pot,pi)=>{
    html+=`<div class="draw-pot"><div class="draw-pot-head">POT ${pi+1}</div><div class="draw-pot-body" id="drawPot${pi}">`;
    pot.forEach(id=>{const t=T[id]||{n:id,f:'xx'};html+=`<div class="draw-chip" id="chip_${id}"><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}</div>`});
    html+=`</div></div>`;
  });
  html+=`</div>`;

  // Group slots
  html+=`<div class="draw-groups">`;
  for(let g=0;g<NG;g++){
    html+=`<div class="draw-group"><div class="draw-group-head">GROUP ${String.fromCharCode(65+g)}</div><div class="draw-group-body" id="drawGrp${g}">`;
    (draw.groups[g]||[]).forEach(id=>{const t=T[id]||{n:id,f:'xx'};html+=`<div class="draw-slot filled"><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}</div>`});
    for(let k=(draw.groups[g]||[]).length;k<4;k++)html+=`<div class="draw-slot"></div>`;
    html+=`</div></div>`;
  }
  html+=`</div>`;
  return html;
}

let drawTimer=null;
function runDrawCeremony(){
  const q=state.qual;const pots=buildDrawPots(q);const NG=drawNG(pots);
  const order=buildDrawOrder(pots,q.hosts.filter(h=>q.qualified.includes(h)));
  q.draw={groups:Array.from({length:NG},()=>[]),done:false,order};
  // Reset group slot DOM
  for(let g=0;g<NG;g++){const box=document.getElementById('drawGrp'+g);if(box){box.innerHTML='';for(let k=0;k<4;k++)box.appendChild(emptySlot())}}
  document.getElementById('drawStartBtn').disabled=true;
  const enterBtn=document.getElementById('enterWcBtn');if(enterBtn)enterBtn.style.display='none';
  let step=0;
  function next(){
    if(step>=order.length){finishDraw();return}
    const{team,group}=order[step];
    const box=document.getElementById('drawGrp'+group);
    const slotIdx=q.draw.groups[group].length;
    q.draw.groups[group].push(team);
    const t=T[team]||{n:team,f:'xx'};
    // fill the slot
    if(box){
      const slot=box.children[slotIdx];
      if(slot){slot.className='draw-slot filled ball-in';slot.innerHTML=`<img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}`}
    }
    // pop chip from pot
    const chip=document.getElementById('chip_'+team);if(chip){chip.classList.add('chip-drawn');setTimeout(()=>chip.remove(),350)}
    // highlight active group
    document.querySelectorAll('.draw-group').forEach(el=>el.classList.remove('drawing'));
    if(box)box.parentElement.classList.add('drawing');
    step++;
    drawTimer=setTimeout(next,260);
  }
  next();
}
function emptySlot(){const d=document.createElement('div');d.className='draw-slot';return d}
function skipDrawCeremony(){
  const q=state.qual;const pots=buildDrawPots(q);const NG=drawNG(pots);
  const order=buildDrawOrder(pots,q.hosts.filter(h=>q.qualified.includes(h)));
  q.draw={groups:Array.from({length:NG},()=>[]),done:false,order};
  order.forEach(({team,group})=>q.draw.groups[group].push(team));
  finishDraw();
  render();
}
function finishDraw(){
  if(drawTimer)clearTimeout(drawTimer);
  // Reconcile from the authoritative draw order so an interrupted/throttled
  // animation can never leave groups incomplete.
  const dr=state.qual.draw;
  if(dr.order){
    const NG=(dr.groups&&dr.groups.length)||qTarget(state.qual)/4;
    const groups=Array.from({length:NG},()=>[]);
    dr.order.forEach(({team,group})=>groups[group].push(team));
    dr.groups=groups;
  }
  dr.done=true;
  document.querySelectorAll('.draw-group').forEach(el=>el.classList.remove('drawing'));
  const startBtn=document.getElementById('drawStartBtn');if(startBtn){startBtn.disabled=false;startBtn.textContent='↻ REDRAW'}
  const enterBtn=document.getElementById('enterWcBtn');if(enterBtn)enterBtn.style.display='inline-block';
  if(typeof triggerConfetti==='function')triggerConfetti();
}

function enterWorldCup(){
  const q=state.qual;
  if(!q.draw||!q.draw.done)return;
  const NG=qTarget(q)/4; // 12 groups (48-team) or 16 groups (64-team)
  // Safety: ensure NG groups of exactly 4 using any unplaced qualified teams
  const groups=q.draw.groups.map(g=>g.slice(0,4));
  while(groups.length<NG)groups.push([]);
  const placed=new Set(groups.flat());
  const spare=q.qualified.filter(id=>!placed.has(id));
  groups.forEach(g=>{while(g.length<4&&spare.length)g.push(spare.shift())});
  groups.forEach(g=>g.forEach(id=>{if(!T[id])T[id]=nationToTeam(id)}));
  // Rebuild the finals groups from the actual qualifiers (keeps the app in the right format).
  state.wcFormat=q.format;
  Object.keys(G).forEach(k=>delete G[k]);
  for(let i=0;i<NG;i++)G[String.fromCharCode(65+i)]=groups[i]||[];
  state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;
  state.suspensions={};state.injuries={};state.teamFatigue={};state._ltRecorded=false;
  state.groupTab='A';
  if(typeof markScope==='function'){markScope('tournament');markScope('round')}
  state.tab='groups';
  switchTab('groups');
}

// Back-compat: older entry point now leads into the ceremony
function startWCFromQual(){
  if(state.qual&&state.qual.finished){state.qualTab='DRAW';render()}
}
