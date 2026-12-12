// ═══════════════════════════════════════════════════════════════
// LIVE 2D PITCH — visual replay of a pre-computed simMatch() result.
// Driven by the existing advSim clock (advSimTick feeds events here).
// Deterministic: it only VISUALISES r.events; it never changes the result.
// ═══════════════════════════════════════════════════════════════
let P2D=null;
const P2D_W=1080,P2D_H=700;
const P2D_NS='http://www.w3.org/2000/svg';

// Distinct national-style palettes. Pattern + trim makes teams readable beyond colour alone.
const P2D_KITS=[
  {p:'#b91c1c',s:'#166534',text:'#fff',kind:'sash'},{p:'#facc15',s:'#15803d',text:'#111827',kind:'hoops'},
  {p:'#1d4ed8',s:'#ef4444',text:'#fff',kind:'stripe'},{p:'#f8fafc',s:'#dc2626',text:'#111827',kind:'sash'},
  {p:'#dc2626',s:'#f8fafc',text:'#fff',kind:'halves'},{p:'#0f766e',s:'#facc15',text:'#fff',kind:'hoops'},
  {p:'#7c3aed',s:'#f8fafc',text:'#fff',kind:'stripe'},{p:'#ea580c',s:'#111827',text:'#fff',kind:'halves'},
  {p:'#0891b2',s:'#f8fafc',text:'#fff',kind:'sash'},{p:'#db2777',s:'#facc15',text:'#fff',kind:'stripe'},
  {p:'#334155',s:'#38bdf8',text:'#fff',kind:'hoops'},{p:'#4d7c0f',s:'#facc15',text:'#fff',kind:'sash'},
  {p:'#f8fafc',s:'#2563eb',text:'#111827',kind:'stripe'},{p:'#111827',s:'#ef4444',text:'#fff',kind:'sash'},
  {p:'#16a34a',s:'#f8fafc',text:'#fff',kind:'halves'},{p:'#eab308',s:'#2563eb',text:'#111827',kind:'hoops'}
];
const P2D_KIT_OVERRIDES={
  MEX:{p:'#146b3a',s:'#b91c1c',text:'#fff',kind:'sash'},RSA:{p:'#f4c430',s:'#16723b',text:'#111',kind:'hoops'},
  USA:{p:'#f8fafc',s:'#1d4ed8',text:'#111',kind:'stripe'},CAN:{p:'#dc2626',s:'#f8fafc',text:'#fff',kind:'halves'},
  BRA:{p:'#facc15',s:'#15803d',text:'#111',kind:'hoops'},ARG:{p:'#e0f2fe',s:'#38bdf8',text:'#111',kind:'stripe'},
  FRA:{p:'#1e3a8a',s:'#ef4444',text:'#fff',kind:'sash'},ENG:{p:'#f8fafc',s:'#dc2626',text:'#111',kind:'sash'},
  ESP:{p:'#b91c1c',s:'#facc15',text:'#fff',kind:'hoops'},GER:{p:'#f8fafc',s:'#111827',text:'#111',kind:'halves'},
  NED:{p:'#ea580c',s:'#111827',text:'#fff',kind:'halves'},KOR:{p:'#dc2626',s:'#111827',text:'#fff',kind:'stripe'},
  JPN:{p:'#1d4ed8',s:'#f8fafc',text:'#fff',kind:'sash'},CRO:{p:'#f8fafc',s:'#dc2626',text:'#111',kind:'checks'}
};
// ── Per-team UNIQUE colours ───────────────────────────────────────────────
// Every nation gets its own deterministic HOME kit (spread across the hue wheel from a
// hash of its code) and a contrasting AWAY kit. In a match each side wears its HOME kit;
// if the two home kits clash, the SECOND team switches to its away kit.
function p2dHashStr(s){let h=2166136261>>>0;for(const ch of String(s||'xx')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}return h>>>0;}
function p2dHsl(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;const a=s*Math.min(l,1-l);const f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1));};const to=v=>Math.round(v*255).toString(16).padStart(2,'0');return '#'+to(f(0))+to(f(8))+to(f(4));}
function p2dHexRgb(hex){const m=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex||'');return m?[parseInt(m[1],16),parseInt(m[2],16),parseInt(m[3],16)]:[128,128,128];}
function p2dLum(hex){const[r,g,b]=p2dHexRgb(hex);return 0.299*r+0.587*g+0.114*b;}
function p2dColorClash(c1,c2){const[r1,g1,b1]=p2dHexRgb(c1),[r2,g2,b2]=p2dHexRgb(c2);return Math.hypot(r1-r2,g1-g2,b1-b2)<72;}
const P2D_PATTERNS=['sash','stripe','hoops','halves','checks','plain'];
const _p2dKitCache={};
function teamColors(code){
  if(_p2dKitCache[code])return _p2dKitCache[code];
  const ov=P2D_KIT_OVERRIDES[code];
  const h=p2dHashStr(code);
  let home;
  if(ov){home={...ov};}
  else{
    const hue=h%360,sat=60+((h>>3)%22),lig=36+((h>>6)%16);
    const p=p2dHsl(hue,sat,lig);
    const s=p2dHsl((hue+150+((h>>9)%60))%360,Math.min(86,sat+8),Math.min(66,lig+18));
    home={p,s,text:lig<48?'#fff':'#111827',kind:P2D_PATTERNS[h%P2D_PATTERNS.length]};
  }
  // Away: flip light<->dark vs the home primary, keeping the (unique) home colour as the
  // accent — so the home/away PAIR is unique to this team and reads clearly different.
  const away=p2dLum(home.p)<135
    ? {p:'#f2f3f7',s:home.p,text:'#161a2e',kind:home.kind}
    : {p:'#181b2e',s:home.p,text:'#ffffff',kind:home.kind};
  return _p2dKitCache[code]={home,away};
}
// Selector: 0 = home, 1 = away. Pass the other team's chosen primary as `avoidColor`
// to auto-switch to away on a clash.
function p2dKit(code,avoidColor){const tc=teamColors(code);return (avoidColor&&p2dColorClash(tc.home.p,avoidColor))?1:0;}
function p2dKitStyle(tid,sel){const tc=teamColors(tid);return sel===1?tc.away:tc.home;}

function p2dEl(tag,attrs){const e=document.createElementNS(P2D_NS,tag);if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);return e;}
function p2dAlive(){return !!document.getElementById('p2dSvg')&&advSim&&advSim.view==='pitch';}

// Easing
const p2dLin=t=>t;
const p2dInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const p2dOutQ=t=>1-(1-t)*(1-t);
const p2dOutB=t=>1-Math.pow(1-t,3);

// ── Formation template (4-3-3) as fractions of pitch; team defends own goal side ──
// Lines from own goal outward. Returns array of {fx,fy,role,line}.
function p2dTemplate(){
  const t=[];
  t.push({fx:.05,fy:.5,role:'GK'});
  [.16,.38,.62,.84].forEach(fy=>t.push({fx:.21,fy,role:'DEF'}));
  [.27,.5,.73].forEach(fy=>t.push({fx:.42,fy,role:'MID'}));
  [.25,.5,.75].forEach(fy=>t.push({fx:.62,fy,role:'FWD'}));
  return t;
}

function p2dXI(tid){
  const s=(T[tid]&&T[tid].s)||{};
  const g=(s.GK||['Keeper'])[0];
  const d=(s.DEF||[]).slice(0,4);const m=(s.MID||[]).slice(0,3);const f=(s.FWD||[]).slice(0,3);
  const names=[g,...d,...m,...f];
  while(names.length<11)names.push('Player '+(names.length+1));
  return names.slice(0,11);
}

// ═══ INIT ═══
function pitch2dInit(){
  const wrap=document.getElementById('advPitchWrap');
  if(!wrap||!advSim)return;
  const r=advSim.r;
  const kitA=p2dKit(r.tA);
  const kitB=p2dKit(r.tB,p2dKitStyle(r.tA,kitA).p);
  // initial score from already-revealed goals (when toggled mid-match)
  const ga=(advSim.revealed||[]).filter(e=>e.type==='goal'&&e.team===r.tA).length;
  const gb=(advSim.revealed||[]).filter(e=>e.type==='goal'&&e.team===r.tB).length;

  const targetPossA=(r.stats&&r.stats.possA)||50;
  P2D={r,kitA,kitB,players:[],ball:{x:P2D_W/2,y:P2D_H/2,holder:null},
    dir:{A:1,B:-1},poss:Math.random()<((r.stats&&r.stats.possA)||50)/100?'A':'B',mode:'play',
    t:0,last:performance.now(),raf:null,tweens:[],queue:[],
    score:{A:ga,B:gb},minute:advSim.lastMin||0,nextAt:.6,
    shots:{A:0,B:0},fouls:{A:0,B:0},phase:{A:.08,B:.08},passCount:0,half:1,template:p2dTemplate(),
    targetPoss:{A:targetPossA,B:100-targetPossA},possClock:{A:targetPossA*.08,B:(100-targetPossA)*.08},
    shootPass:{A:Number.isFinite(r.shootPassA)?r.shootPassA:teamPassTendency(r.tA),B:Number.isFinite(r.shootPassB)?r.shootPassB:teamPassTendency(r.tB)},kickoffFirst:null};
  P2D.kickoffFirst=P2D.poss;

  wrap.innerHTML='';
  const svg=p2dEl('svg',{id:'p2dSvg',viewBox:`0 0 ${P2D_W} ${P2D_H}`,class:'p2d-svg'});
  wrap.appendChild(svg);
  p2dBuildField(svg);
  p2dBuildPlayers(svg);
  p2dRestoreRevealedState();
  svg.appendChild(p2dEl('circle',{id:'p2dBall',r:8,fill:'#fff',stroke:'#111','stroke-width':1.5,cx:P2D.ball.x,cy:P2D.ball.y}));
  // overlays
  const ov=document.createElement('div');ov.id='p2dOverlay';ov.className='p2d-overlay';wrap.appendChild(ov);
  const tick=document.createElement('div');tick.id='p2dTicker';tick.className='p2d-ticker';wrap.appendChild(tick);
  const notice=document.createElement('div');notice.id='p2dNotice';notice.className='p2d-notice';wrap.appendChild(notice);
  p2dBuildHud(wrap);

  // kickoff
  p2dKickoff(P2D.poss,true);
  // If we toggled to the pitch while the match is paused on a half-time/ET gate,
  // start frozen and tell the user to use the resume button.
  if(advSim&&advSim.waitingResume){p2dOverlay('PAUSED','Use the button on the pitch to resume','#d4a843',6,true);
    if(advSim._resumeHTML)p2dShowResumeField(advSim._resumeHTML);}
  P2D.last=performance.now();
  P2D.raf=requestAnimationFrame(p2dLoop);
}

function p2dBuildField(svg){
  const g=p2dEl('g',{});svg.appendChild(g);
  g.appendChild(p2dEl('rect',{x:0,y:0,width:P2D_W,height:P2D_H,fill:'#1f7a32'}));
  // mowing stripes
  const strip=12,sw=P2D_W/strip;
  for(let i=0;i<strip;i++)g.appendChild(p2dEl('rect',{x:i*sw,y:0,width:sw,height:P2D_H,fill:i%2?'#23873a':'#1f7a32'}));
  const ln={fill:'none',stroke:'rgba(255,255,255,.75)','stroke-width':3};
  const m=26;
  g.appendChild(p2dEl('rect',{x:m,y:m,width:P2D_W-2*m,height:P2D_H-2*m,...ln}));
  g.appendChild(p2dEl('line',{x1:P2D_W/2,y1:m,x2:P2D_W/2,y2:P2D_H-m,...ln}));
  g.appendChild(p2dEl('circle',{cx:P2D_W/2,cy:P2D_H/2,r:84,...ln}));
  g.appendChild(p2dEl('circle',{cx:P2D_W/2,cy:P2D_H/2,r:5,fill:'#fff'}));
  // boxes + goals (left & right)
  const boxH=300,boxW=150,sixH=160,sixW=56,gy=P2D_H/2;
  [0,1].forEach(side=>{
    const x0=side?P2D_W-m:m;const sgn=side?-1:1;
    g.appendChild(p2dEl('rect',{x:side?x0-boxW:x0,y:gy-boxH/2,width:boxW,height:boxH,...ln}));
    g.appendChild(p2dEl('rect',{x:side?x0-sixW:x0,y:gy-sixH/2,width:sixW,height:sixH,...ln}));
    g.appendChild(p2dEl('circle',{cx:x0+sgn*100,cy:gy,r:4,fill:'#fff'}));
    // Proper goal frame and net, drawn with depth behind the goal line.
    const goal=p2dEl('g',{id:'p2dGoal'+(side?'R':'L'),class:'p2d-goal'});g.appendChild(goal);
    const lineX=side?P2D_W-m:m,backX=side?P2D_W-3:3,top=gy-52,bot=gy+52;
    goal.appendChild(p2dEl('polygon',{points:`${lineX},${top} ${backX},${top+8} ${backX},${bot-8} ${lineX},${bot}`,fill:'rgba(235,245,255,.12)',stroke:'rgba(255,255,255,.8)','stroke-width':2}));
    for(let j=1;j<5;j++)goal.appendChild(p2dEl('line',{x1:lineX,y1:top+j*20.8,x2:backX,y2:top+8+j*17.6,stroke:'rgba(255,255,255,.42)','stroke-width':1}));
    for(let j=1;j<4;j++){const x=lineX+(backX-lineX)*j/4;goal.appendChild(p2dEl('line',{x1:x,y1:top+2,x2:x,y2:bot-2,stroke:'rgba(255,255,255,.38)','stroke-width':1}));}
    goal.appendChild(p2dEl('line',{x1:lineX,y1:top,x2:lineX,y2:bot,stroke:'#fff','stroke-width':5,'stroke-linecap':'round'}));
    goal.appendChild(p2dEl('line',{x1:lineX,y1:top,x2:backX,y2:top+8,stroke:'#fff','stroke-width':4,'stroke-linecap':'round'}));
  });
}

function p2dBuildPlayers(svg){
  const layer=p2dEl('g',{id:'p2dPlayers'});svg.appendChild(layer);
  const mk=(tid,team,kitIdx)=>{
    const names=p2dXI(tid);const kit=p2dKitStyle(tid,kitIdx);
    names.forEach((nm,i)=>{
      const tpl=P2D.template[i];
      const isGK=tpl.role==='GK';
      const shirt=isGK?'#111827':kit.p;const txt=isGK?'#ffd54a':kit.text;
      const grp=p2dEl('g',{class:'p2d-player'});
      const c=p2dEl('circle',{r:15,fill:shirt,stroke:kit.p,'stroke-width':4});
      const clipId='p2dFlag_'+team+'_'+i;
      const clip=p2dEl('clipPath',{id:clipId});clip.appendChild(p2dEl('circle',{r:12}));grp.appendChild(clip);
      const flag=p2dEl('image',{x:-18,y:-12,width:36,height:24,href:flagUrl(T[tid].f),'preserveAspectRatio':'xMidYMid slice','clip-path':`url(#${clipId})`});
      const accent=p2dEl(kit.kind==='sash'?'line':'path',kit.kind==='sash'?{x1:-9,y1:-11,x2:9,y2:11,stroke:isGK?'#475569':kit.s,'stroke-width':5,'stroke-linecap':'round'}:
        {d:kit.kind==='halves'?'M0,-13 A13,13 0 0 0 0,13 L0,-13':kit.kind==='stripe'?'M-5,-13 L1,-13 L1,13 L-5,13 Z':kit.kind==='hoops'?'M-11,-5 L11,-5 L13,1 L-13,1 Z':kit.kind==='checks'?'M-12,-8 L0,-8 L0,3 L12,3 L10,10 L0,10 L0,3 L-12,3 Z':'',fill:isGK?'#475569':kit.s,opacity:.95});
      const num=p2dEl('text',{'text-anchor':'middle',dy:4.5,'font-size':13,'font-weight':700,fill:txt,'pointer-events':'none'});
      num.textContent=(i+1);
      const title=p2dEl('title');title.textContent=nm+' — '+T[tid].n;
      grp.appendChild(c);grp.appendChild(flag);grp.appendChild(num);grp.appendChild(title);
      const badges=p2dEl('g',{class:'p2d-player-badges'});grp.appendChild(badges);
      // name label (hidden by default, shown on hover via CSS)
      const lbl=p2dEl('text',{class:'p2d-name','text-anchor':'middle',dy:-20,'font-size':11,fill:'#fff'});
      lbl.textContent=nm.split(' ').slice(-1)[0];grp.appendChild(lbl);
      layer.appendChild(grp);
      const p={team,tid,role:tpl.role,name:nm,num:i+1,idx:i,roamX:0,roamY:0,nextRoam:0,dribbles:0,
        x:0,y:0,hx:0,hy:0,locked:false,sentOff:false,cards:0,goals:0,grp,circle:c,numEl:num,titleEl:title,lblEl:lbl,badgesEl:badges};
      p2dHome(p);p.x=p.hx;p.y=p.hy;
      P2D.players.push(p);
    });
  };
  mk(P2D.r.tA,'A',P2D.kitA);mk(P2D.r.tB,'B',P2D.kitB);
}

function p2dUpdateBadges(pl){
  if(!pl||!pl.badgesEl)return;
  pl.badgesEl.innerHTML='';let x=10;
  if(pl.cards){
    pl.badgesEl.appendChild(p2dEl('rect',{x,y:-19,width:8,height:11,rx:1,fill:'#facc15',stroke:'#111827','stroke-width':1}));x+=9;
  }
  if(pl.goals){
    const g=p2dEl('g',{});g.appendChild(p2dEl('circle',{cx:x+2,cy:-14,r:6,fill:'#fff',stroke:'#111827','stroke-width':1}));
    const t=p2dEl('text',{x:x+2,y:-11,'text-anchor':'middle','font-size':8,'font-weight':900,fill:'#111827'});t.textContent=pl.goals>1?pl.goals:'G';g.appendChild(t);pl.badgesEl.appendChild(g);
  }
  const bits=[];if(pl.cards)bits.push('yellow card');if(pl.goals)bits.push(pl.goals+' goal'+(pl.goals>1?'s':''));
  pl.titleEl.textContent=pl.name+' — '+T[pl.tid].n+(bits.length?' • '+bits.join(', '):'');
}
function p2dReflowTeam(team){
  const active=p2dTeammates(team),dir=P2D.dir[team],m=40;
  const lines={GK:.05,DEF:.21,MID:.42,FWD:.62};
  ['GK','DEF','MID','FWD'].forEach(role=>{
    const arr=active.filter(p=>p.role===role);
    arr.forEach((p,i)=>{
      const base=lines[role],fx=dir>0?base:1-base,fy=role==='GK'?.5:(i+1)/(arr.length+1);
      p.hx=m+fx*(P2D_W-2*m);p.hy=m+(dir>0?fy:1-fy)*(P2D_H-2*m);
    });
  });
  p2dUpdatePlayerCounts();
}
function p2dSendOff(pl){
  if(!pl||pl.sentOff)return;
  pl.sentOff=true;pl.locked=false;pl.grp.style.display='none';
  if(P2D.ball.holder===pl)P2D.ball.holder=null;
  // Down to 10: this side now sits deeper and shoots less (the scoreline already
  // reflects the disadvantage; this makes the on-pitch behaviour match).
  if(P2D){P2D.redDown=P2D.redDown||{};P2D.redDown[pl.team]=(P2D.redDown[pl.team]||0)+1;}
  p2dReflowTeam(pl.team);
}
function p2dRestoreRevealedState(){
  (advSim.revealed||[]).forEach(e=>{
    const team=e.team===P2D.r.tA?'A':'B';
    if(e.type==='red'||e.type==='second_yellow'){
      let pl=p2dFind(team,e.player)||p2dTeammates(team).find(p=>p.role!=='GK');p2dSendOff(pl);
    }else if(e.type==='yellow'){
      const pl=p2dFind(team,e.player);if(pl){pl.cards=1;p2dUpdateBadges(pl);}
    }else if(e.type==='goal'){
      const scoringTeam=e.og?(e.ogTeam===P2D.r.tA?'A':'B'):team;
      const pl=p2dFind(scoringTeam,e.player);if(pl){pl.goals++;p2dUpdateBadges(pl);}
    }
  });
}

// home position from template, mirrored by attacking direction
function p2dHome(p){
  const tpl=P2D.template[p.idx];
  const dir=P2D.dir[p.team];
  // dir>0 → own goal LEFT (defend x small). dir<0 → mirror.
  const fx=dir>0?tpl.fx:(1-tpl.fx);
  const fy=dir>0?tpl.fy:(1-tpl.fy);
  const m=40;
  p.hx=m+fx*(P2D_W-2*m);
  p.hy=m+fy*(P2D_H-2*m);
}

function p2dBuildHud(wrap){
  const hud=document.createElement('div');hud.id='p2dHud';hud.className='p2d-hud';
  const tA=T[P2D.r.tA],tB=T[P2D.r.tB];
  const kA=p2dKitStyle(P2D.r.tA,P2D.kitA),kB=p2dKitStyle(P2D.r.tB,P2D.kitB);
  hud.style.setProperty('--team-a',kA.p);hud.style.setProperty('--team-b',kB.p);
  const sA=MATCH_PLAYSTYLES[P2D.r.styleA||'balanced'],sB=MATCH_PLAYSTYLES[P2D.r.styleB||'balanced'];
  const centreMark=(typeof tournamentMark==='function')?tournamentMark('p2d-wc-logo'):'<b class="p2d-cup-mark">CUP</b>';
  const isWC=!(advSim&&advSim.qualRef);
  const sbClass='p2d-sb-'+(!isWC?'basic':({2018:'2018',2022:'2022',2026:'2026',2034:'2034',2038:'2038',2042:'2042',2046:'2046',2050:'2050',2054:'2054',2058:'2058'}[state.wcYear]||'alt'));
  const stage=(typeof advStageLabel==='function')?advStageLabel():'';
  const compName=(advSim&&advSim.competitionName)||((typeof WC_EDITIONS!=='undefined'&&WC_EDITIONS[state.wcYear]&&WC_EDITIONS[state.wcYear].name)||'FIFA WORLD CUP');
  const comp=`${compName.replace(/™/g,'').toUpperCase()} · ${stage}`;
  const frame=typeof advScoreColors==='function'?advScoreColors(P2D.r.tA,P2D.r.tB):['#ff4f87','#ff6b35','#42e8d1','#7868ff'];
  const useAbbr=(state.settings&&state.settings.scoreboardNames)==='abbr';
  const labelA=useAbbr?P2D.r.tA:tA.n,labelB=useAbbr?P2D.r.tB:tB.n;
  hud.innerHTML=`
   <div class="p2d-scorebar ${sbClass}" style="--ka:${kA.p};--kb:${kB.p}">
     <div class="p2d-sb-comp">${comp}</div>
     <div class="p2d-sb-line">
       <div class="p2d-sb-frame" style="--f1:${frame[0]};--f2:${frame[1]};--f3:${frame[2]};--f4:${frame[3]}">
         <div class="p2d-sb-strip">
           <div class="p2d-sb-team"><i style="--kit:${kA.p}"></i><img src="${flagUrl(tA.f)}"><span>${labelA}</span><span id="p2dRedA" class="p2d-sb-red" hidden></span></div>
           <b id="p2dScoreA" class="p2d-sb-num">${P2D.score.A}</b>
           <div class="p2d-sb-mark">${centreMark}</div>
           <b id="p2dScoreB" class="p2d-sb-num">${P2D.score.B}</b>
           <div class="p2d-sb-team rev"><span id="p2dRedB" class="p2d-sb-red" hidden></span><span>${labelB}</span><img src="${flagUrl(tB.f)}"><i style="--kit:${kB.p}"></i></div>
         </div>
       </div>
       <div class="p2d-clockline"><div class="p2d-clock" id="p2dClock">${P2D.minute}:00</div><span id="p2dAddedTime" class="scoreboard-added-time" hidden>+0'</span></div>
     </div>
   </div>
   <div class="p2d-momentum"><div id="p2dMomA" class="p2d-mom-a"></div><div id="p2dMomB" class="p2d-mom-b"></div></div>
   <div class="p2d-stat-deck">
     <div id="p2dPossTile" class="p2d-stat-tile possession"><strong><b id="p2dPossA">50</b>%</strong><span>POSSESSION<small id="p2dPossNow"></small></span><strong><b id="p2dPossB">50</b>%</strong><i><em id="p2dPossFill" style="width:50%"></em></i></div>
     <div class="p2d-stat-tile"><strong id="p2dShA">0</strong><span>SHOTS</span><strong id="p2dShB">0</strong></div>
     <div class="p2d-stat-tile"><strong id="p2dXgA">0.0</strong><span>EXPECTED GOALS</span><strong id="p2dXgB">0.0</strong></div>
   </div>
   <div class="p2d-tactical-deck">
     <div class="p2d-tactic-card home" style="--tc:${sA.color}"><i>${sA.icon}</i><div><small>${tA.n.toUpperCase()}</small><strong>${sA.name}</strong><span>${sA.desc} · PASS ${P2D.shootPass.A}/10</span></div></div>
     <div class="p2d-tactic-card away" style="--tc:${sB.color}"><div><small>${tB.n.toUpperCase()}</small><strong>${sB.name}</strong><span>${sB.desc} · PASS ${P2D.shootPass.B}/10</span></div><i>${sB.icon}</i></div>
   </div>`;
  wrap.appendChild(hud);
  p2dUpdatePlayerCounts();
  if(typeof advUpdateRedCards==='function')advUpdateRedCards();
}
function p2dUpdatePlayerCounts(){
  if(!P2D)return;
  const a=document.getElementById('p2dCountA'),b=document.getElementById('p2dCountB');
  if(a)a.textContent=p2dTeammates('A').length;if(b)b.textContent=p2dTeammates('B').length;
}

// ═══ TWEEN ENGINE (advances in match-seconds, already scaled by speed & pause) ═══
function p2dTw(target,to,dur,ease,onDone){P2D.tweens.push({target,to,from:null,dur:Math.max(.001,dur),t:0,ease:ease||p2dInOut,onDone});}
function p2dDelay(d,fn){p2dTw({v:0},{v:1},d,p2dLin,fn);}
function p2dCancelTweens(...targets){if(P2D)P2D.tweens=P2D.tweens.filter(t=>!targets.includes(t.target));}
function p2dStepTweens(dt){
  const arr=P2D.tweens;const done=[];
  for(const tw of arr){
    if(!tw.from){tw.from={};for(const k in tw.to)tw.from[k]=tw.target[k];}
    tw.t+=dt;const p=Math.min(1,tw.t/tw.dur);const e=tw.ease(p);
    for(const k in tw.to)tw.target[k]=tw.from[k]+(tw.to[k]-tw.from[k])*e;
    if(p>=1)done.push(tw);
  }
  if(done.length){P2D.tweens=arr.filter(t=>!done.includes(t));done.forEach(t=>t.onDone&&t.onDone());}
}

// ═══ MAIN LOOP ═══
function p2dLoop(ts){
  if(!p2dAlive()){if(P2D)P2D.raf=null;return;}
  let dt=(ts-P2D.last)/1000;P2D.last=ts;dt=Math.min(.05,dt);
  // Goal sequences run in slight slow-motion (P2D.slowmo) so the build-up reads naturally
  // instead of players visibly sprinting straight at goal.
  const sp=(advSim&&advSim.speed?advSim.speed:1)*(P2D.slowmo||1);
  // Frozen while paused OR sitting on a half-time / ET gate (waitingResume) — matches the clock.
  if(!(advSim&&(advSim.paused||advSim.waitingResume))&&P2D.mode!=='banner'){
    const sdt=dt*sp;P2D.t+=sdt;
    if(P2D.mode==='play'||P2D.mode==='attack')P2D.possClock[P2D.poss]+=sdt;
    p2dStepTweens(sdt);
    p2dSteer(sdt);
    if(P2D.mode==='play')p2dAmbient();
    p2dProcessQueue();
  }
  p2dRender();
  p2dHud(dt);
  P2D.raf=requestAnimationFrame(p2dLoop);
}

function p2dSteer(dt){
  for(const p of P2D.players){
    if(p.sentOff||p.locked)continue;
    const own=p.team===P2D.poss,teamPhase=P2D.phase[p.team]||0,oppPhase=P2D.phase[p.team==='A'?'B':'A']||0;
    const dir=P2D.dir[p.team],styleKey=p.team==='A'?(P2D.r.styleA||'balanced'):(P2D.r.styleB||'balanced'),style=MATCH_PLAYSTYLES[styleKey]||MATCH_PLAYSTYLES.balanced;
    if(P2D.t>p.nextRoam){
      const rx=p.role==='FWD'?72:p.role==='MID'?82:p.role==='DEF'?48:10,ry=p.role==='GK'?16:54+(style.width||.5)*48;
      p.roamX=(Math.random()-.5)*rx*2;p.roamY=(Math.random()-.5)*ry*2;p.nextRoam=P2D.t+2+Math.random()*3.2;
    }
    let advance=own?dir*teamPhase*(p.role==='DEF'?205:325):-dir*oppPhase*(p.role==='FWD'?118:92);
    if(own&&teamPhase>.58&&p.role==='FWD')advance+=dir*(30+38*Math.sin(P2D.t*.72+p.idx));
    if(own&&teamPhase>.68&&p.role==='MID'&&p.idx%2)advance+=dir*52;
    if(own&&teamPhase>.74&&p.role==='DEF'&&(p.idx===1||p.idx===4))advance+=dir*92; // controlled fullback overlap
    let tx=p.hx+advance+p.roamX*(own?.78:.34),ty=p.hy+p.roamY*(own?.82:.48);
    // Nearest teammates offer short options; runners away from the ball stretch the shape.
    const d=Math.hypot(P2D.ball.x-p.x,P2D.ball.y-p.y);
    if(own&&d<220&&p.role!=='GK'){const support=(p===P2D.ball.holder)?.12:.22;tx=tx*(1-support)+P2D.ball.x*support;ty=ty*(1-support)+P2D.ball.y*support;}
    else if(!own&&d<175&&p.role!=='GK'){tx=tx*.78+P2D.ball.x*.22;ty=ty*.78+P2D.ball.y*.22;}
    // One primary defender presses while the rest keep the line compact.
    if(!own&&p.role!=='GK'){
      const pressers=p2dTeammates(p.team).filter(x=>x.role!=='GK').sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y)).slice(0,2);
      if(pressers[0]===p){tx=tx*.56+P2D.ball.x*.44;ty=ty*.56+P2D.ball.y*.44;}
      else if(pressers[1]===p){tx=tx*.86+P2D.ball.x*.14;ty=ty*.86+P2D.ball.y*.14;}
    }
    if(p.role==='GK'){tx=p.hx;ty=Math.max(P2D_H/2-70,Math.min(P2D_H/2+70,p.hy*.4+P2D.ball.y*.6));}
    for(const o of P2D.players){if(o===p||o.sentOff)continue;const dx=p.x-o.x,dy=p.y-o.y,d2=dx*dx+dy*dy;if(d2>1&&d2<1156){const d=Math.sqrt(d2),push=Math.min(12,(34-d)*.28);tx+=dx/d*push;ty+=dy/d*push;}}
    tx+=Math.sin(P2D.t*1.3+p.idx)*4;ty+=Math.cos(P2D.t*1.1+p.idx*2)*4;
    tx=Math.max(20,Math.min(P2D_W-20,tx));ty=Math.max(20,Math.min(P2D_H-20,ty));
    // Move toward target, but cap real speed so high sim-speed / jittery targets can't teleport players.
    const stepDt=Math.min(dt,.05);
    const alpha=Math.min(.9,(p.role==='GK'?2.2:p.role==='FWD'?4.55:4.15)*stepDt);
    let nx=p.x+(tx-p.x)*alpha,ny=p.y+(ty-p.y)*alpha;
    const mdx=nx-p.x,mdy=ny-p.y,md=Math.hypot(mdx,mdy),cap=(p.role==='FWD'?360:p.role==='GK'?180:330)*dt;
    if(md>cap){nx=p.x+mdx/md*cap;ny=p.y+mdy/md*cap;}
    p.x=nx;p.y=ny;
  }
  // ball follows holder
  if(P2D.ball.holder&&!P2D.ballFlying){
    const h=P2D.ball.holder;const dir=P2D.dir[h.team];
    P2D.ball.x+=((h.x+dir*16)-P2D.ball.x)*Math.min(1,12*dt);
    P2D.ball.y+=(h.y-P2D.ball.y)*Math.min(1,12*dt);
  }
}

function p2dRender(){
  for(const p of P2D.players){
    if(p.sentOff){p.grp.style.display='none';continue;}
    p.grp.setAttribute('transform',`translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);
  }
  const b=document.getElementById('p2dBall')||(()=>{const e=p2dEl('circle',{id:'p2dBall',r:8,fill:'#fff',stroke:'#111','stroke-width':1.5});document.getElementById('p2dSvg').appendChild(e);return e;})();
  b.setAttribute('cx',P2D.ball.x.toFixed(1));b.setAttribute('cy',P2D.ball.y.toFixed(1));
}

let p2dHudT=0;
function p2dHud(dt){
  p2dHudT+=dt;if(p2dHudT<0.15)return;p2dHudT=0;
  const r=P2D.r,st=r.stats||{};
  const prog=Math.min(1,P2D.minute/(r.events.some(e=>e.type==='et_start')?120:96));
  const possTotal=P2D.possClock.A+P2D.possClock.B;
  const possA=Math.max(1,Math.min(99,Math.round(P2D.possClock.A/possTotal*100)));
  const setT=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  setT('p2dPossA',possA);setT('p2dPossB',100-possA);
  const now=document.getElementById('p2dPossNow'),tile=document.getElementById('p2dPossTile');
  if(now)now.textContent='● '+T[P2D.poss==='A'?r.tA:r.tB].n.toUpperCase()+' ON BALL';
  if(tile)tile.className='p2d-stat-tile possession has-'+P2D.poss.toLowerCase();
  setT('p2dShA',P2D.shots.A);setT('p2dShB',P2D.shots.B);
  setT('p2dXgA',((st.xgA||0)*prog).toFixed(1));setT('p2dXgB',((st.xgB||0)*prog).toFixed(1));
  const pf=document.getElementById('p2dPossFill');if(pf)pf.style.width=possA+'%';
  // momentum: where the ball is + recent possession
  const mA=Math.max(8,Math.min(92,Math.round(100-(P2D.ball.x/P2D_W*100))));
  const ma=document.getElementById('p2dMomA'),mb=document.getElementById('p2dMomB');
  if(ma){const v=P2D.dir.A>0?100-mA:mA;ma.style.width=v+'%';mb.style.width=(100-v)+'%';}
}

// ═══ POSSESSION / AMBIENT PLAY ═══
function p2dTeammates(team){return P2D.players.filter(p=>p.team===team&&!p.sentOff);}
function p2dGK(team){return P2D.players.find(p=>p.team===team&&p.role==='GK'&&!p.sentOff);}
function p2dFind(team,name){return P2D.players.find(p=>p.team===team&&p.name===name&&!p.sentOff);}
function p2dFront(team){const dir=P2D.dir[team];return p2dTeammates(team).filter(p=>p.role!=='GK').sort((a,b)=>dir*(b.x-a.x))[0];}

function p2dKickoff(team,initial){
  P2D.slowmo=1; // restore normal pace after a goal/restart
  P2D.poss=team;P2D.mode='play';P2D.ballFlying=false;
  P2D.ball.x=P2D_W/2;P2D.ball.y=P2D_H/2;
  P2D.phase.A=.08;P2D.phase.B=.08;P2D.passCount=0;
  if(!initial){
    p2dReflowTeam('A');p2dReflowTeam('B');
    P2D.players.forEach(p=>{if(!p.sentOff){p.locked=false;p.x=p.hx;p.y=p.hy;}});
  }
  const mids=p2dTeammates(team).filter(p=>p.role==='MID');
  P2D.ball.holder=mids[0]||p2dTeammates(team)[5]||p2dTeammates(team)[0];
  if(P2D.ball.holder){P2D.ball.holder.x=P2D_W/2-P2D.dir[team]*14;P2D.ball.holder.y=P2D_H/2;}
  P2D.nextAt=P2D.t+(initial?.55:.32);
}

function p2dAmbient(){
  if(P2D.t<P2D.nextAt||P2D.ballFlying||!P2D.ball.holder)return;
  const h=P2D.ball.holder;const team=h.team;const dir=P2D.dir[team];
  const styleKey=team==='A'?(P2D.r.styleA||'balanced'):(P2D.r.styleB||'balanced');
  const style=MATCH_PLAYSTYLES[styleKey]||MATCH_PLAYSTYLES.balanced;
  const passBias=(P2D.shootPass[team]||5)/10;
  P2D.nextAt=P2D.t+(0.28+Math.random()*.34)/style.tempo;
  const downCount=(P2D.redDown&&P2D.redDown[team])||0; // red cards → deeper, slower, fewer shots
  const phase=P2D.phase[team]||0,needed=Math.max(1,Math.round(passBias*2.4+(style.patience-3)*.2))+downCount;
  if(Math.random()<.014){p2dAmbientFoul();return;}
  // Occasional whipped cross from a wide, advanced position — varied, non-scoring outcomes.
  if(phase>.5&&h.role!=='GK'&&Math.abs(h.y-P2D_H/2)>P2D_H*0.24&&Math.random()<.05){p2dAmbientCross(team,dir);return;}
  const shotChance=p2dShotChance(team,h,phase,style)*(1.9-passBias*.7)*Math.pow(0.55,downCount);
  if(P2D.passCount>=needed&&Math.random()<shotChance){p2dAmbientShot(team,dir,phase);return;}
  if(phase>.2&&Math.random()<.12+style.direct*.22+(1-passBias)*.09&&p2dCanCarry(team,h)){p2dCarryBall(team,h,style);return;}
  const tgt=p2dPassTarget(team,h,style,phase);
  if(!tgt)return;
  const canRun=tgt.role!=='GK'&&dir*(tgt.x-h.x)>-35&&phase>.25;
  const intoSpace=canRun&&Math.random()<(.16+style.direct*.34);
  const runX=Math.max(38,Math.min(P2D_W-38,tgt.x+(intoSpace?dir*(38+Math.random()*72):0)));
  const runY=Math.max(42,Math.min(P2D_H-42,tgt.y+(intoSpace?(Math.random()-.5)*(45+style.width*45):0)));
  if(intoSpace){
    tgt.locked=true;
    p2dTicker('A runner darts into space beyond the passing lane');
    p2dTw(tgt,{x:tgt.x+(runX-tgt.x)*.28,y:tgt.y+(runY-tgt.y)*.28},.13,p2dOutQ);
  }
  const release=()=>{
    // A misplaced pass occasionally runs out over the touchline → throw-in to the other side.
    if(Math.random()<.022){
      const other=team==='A'?'B':'A';
      const outY=P2D.ball.y<P2D_H/2?20:P2D_H-20,outX=Math.max(120,Math.min(P2D_W-120,runX));
      P2D.ball.holder=null;P2D.ballFlying=true;
      p2dTw(P2D.ball,{x:outX,y:outY},.22,p2dOutQ,()=>{P2D.ballFlying=false;p2dTicker('Pass runs out of play');p2dThrowIn(other);});
      return;
    }
    const offside=p2dOffsideInfo(team,tgt);
    P2D.ball.holder=null;P2D.ballFlying=true;
    if(intoSpace)p2dTw(tgt,{x:runX,y:runY},.3,p2dOutQ);
    const dist=Math.hypot(runX-P2D.ball.x,runY-P2D.ball.y);
    p2dTw(P2D.ball,{x:runX,y:runY},Math.max(.13,Math.min(.42,dist/1000)),p2dOutQ,()=>{
    P2D.ballFlying=false;
    if(intoSpace)tgt.locked=false;
    if(offside.offside){p2dAmbientOffside(team,tgt,offside.lineX,offside.attackerX);return;}
    const target=team==='A'?((P2D.r.stats&&P2D.r.stats.possA)||50):((P2D.r.stats&&P2D.r.stats.possB)||50);
    const other=team==='A'?'B':'A',oppKey=other==='A'?(P2D.r.styleA||'balanced'):(P2D.r.styleB||'balanced');
    const oppStyle=MATCH_PLAYSTYLES[oppKey]||MATCH_PLAYSTYLES.balanced;
    const liveTotal=P2D.possClock.A+P2D.possClock.B,liveShare=P2D.possClock[team]/liveTotal*100;
    const possessionCorrection=(liveShare-target)*.0055;
    const turnover=Math.max(.04,Math.min(.38,style.risk*1.4+oppStyle.press*.42-(target-50)*.0028+possessionCorrection));
    if(Math.random()<turnover){
      const opp=p2dTeammates(other).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y))[0];
      if(opp){p2dTurnover(team,other,opp,oppStyle);return;}
    }
    P2D.ball.holder=tgt;
    P2D.passCount++;
    const forward=dir*(tgt.x-h.x)/P2D_W;
    const gain=.018+Math.max(-.025,forward*.62)+style.direct*.025+(P2D.passCount>4?.012:0);
    P2D.phase[team]=Math.max(.04,Math.min(down?.72:.91,P2D.phase[team]+gain*(down?.7:1)));
    });
  };
  if(intoSpace)p2dDelay(.13,release);else release();
}

function p2dShotChance(team,h,phase,style){
  if(!h||h.role==='GK'||phase<.48)return 0;
  const dir=P2D.dir[team],goalX=dir>0?P2D_W-26:26,goalY=P2D_H/2;
  const dist=Math.hypot(goalX-h.x,goalY-h.y),central=1-Math.min(1,Math.abs(h.y-goalY)/300);
  if(dist>390||central<.14)return 0;
  const other=team==='A'?'B':'A';let blockers=0,nearest=999;
  for(const d of p2dTeammates(other)){
    if(d.role==='GK')continue;nearest=Math.min(nearest,Math.hypot(d.x-h.x,d.y-h.y));
    const ahead=dir*(d.x-h.x);if(ahead<=0||ahead>dist)continue;
    const laneY=h.y+(goalY-h.y)*(ahead/dist);if(Math.abs(d.y-laneY)<34)blockers++;
  }
  const open=nearest>70&&blockers===0;
  if(open&&dist<300)return .92;
  if(open)return .7;
  if(blockers===0&&dist<260)return .5;
  return Math.max(.16,Math.min(.36,.18+(phase-.5)*.4+style.shot*.02));
}

function p2dCanCarry(team,h){
  const other=team==='A'?'B':'A';
  return !p2dTeammates(other).some(p=>p.role!=='GK'&&Math.hypot(p.x-h.x,p.y-h.y)<25);
}
function p2dCarryBall(team,h,style){
  const dir=P2D.dir[team],other=team==='A'?'B':'A',gain=42+Math.random()*58,lateral=(Math.random()-.5)*(42+style.width*48);h.locked=true;
  const near=p2dTeammates(other).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-h.x,a.y-h.y)-Math.hypot(b.x-h.x,b.y-h.y))[0];
  const pressured=near&&Math.hypot(near.x-h.x,near.y-h.y)<100;
  p2dTicker(pressured?'One-on-one — trying to beat the defender':style.direct>.7?'Driving through the open channel':'Carries the ball beyond his usual position');
  const mid={x:Math.max(42,Math.min(P2D_W-42,h.x+dir*gain*.48)),y:Math.max(48,Math.min(P2D_H-48,h.y+lateral*.7))};
  p2dTw(h,mid,.28,p2dOutQ,()=>{
    const oppStyle=MATCH_PLAYSTYLES[P2D.r[other==='A'?'styleA':'styleB']]||MATCH_PLAYSTYLES.balanced;
    if(pressured&&Math.random()<.28+oppStyle.press*.18){h.locked=false;p2dFlash(near,'#f8fafc');p2dTicker('Timed tackle — possession won cleanly');p2dTurnover(team,other,near,oppStyle);return;}
    if(pressured){p2dFlash(h,'#4ecdc4');p2dTicker('Skips past the challenge!');}
    p2dTw(h,{x:Math.max(42,Math.min(P2D_W-42,h.x+dir*gain*.52)),y:Math.max(48,Math.min(P2D_H-48,h.y+lateral*.3))},.3,p2dOutQ,()=>{
      h.locked=false;h.dribbles=(h.dribbles||0)+1;P2D.ball.holder=h;P2D.phase[team]=Math.min(.94,P2D.phase[team]+gain/P2D_W*.85);P2D.nextAt=P2D.t+.1;
    });
  });
}

function p2dPassTarget(team,h,style,phase){
  const dir=P2D.dir[team],maxDist=190+style.direct*220;
  const mates=p2dTeammates(team).filter(p=>p!==h&&p.role!=='GK'&&Math.hypot(p.x-h.x,p.y-h.y)<maxDist);
  if(!mates.length)return p2dTeammates(team).find(p=>p!==h&&!p.sentOff)||null;
  const scored=mates.map(p=>{
    const forward=dir*(p.x-h.x),dist=Math.hypot(p.x-h.x,p.y-h.y),wide=Math.abs(p.y-P2D_H/2)/(P2D_H/2);
    const passBias=(P2D.shootPass[team]||5)/10;
    let score=Math.random()*70+forward*(.55+style.direct*.7+(1-passBias)*.35)-dist*(style.direct<.35?.10:.02)+wide*style.width*70;
    if(phase<.28)score+=(p.role==='DEF'?55:p.role==='MID'?38:-38);
    else if(phase<.62)score+=(p.role==='MID'?55:p.role==='FWD'?22:0);
    else score+=(p.role==='FWD'?70:p.role==='MID'?28:-12);
    if(forward<0)score-=phase>.38?(48-passBias*34):(12-passBias*18);
    if(forward>70&&phase>.35)score+=34+(1-passBias)*42;
    return{p,score};
  }).sort((a,b)=>b.score-a.score);
  return scored[Math.floor(Math.random()*Math.min(3,scored.length))].p;
}

function p2dTurnover(oldTeam,newTeam,pl,newStyle){
  P2D.poss=newTeam;P2D.ball.holder=pl;P2D.passCount=0;
  const dir=P2D.dir[newTeam],fieldPos=dir>0?P2D.ball.x/P2D_W:1-P2D.ball.x/P2D_W;
  P2D.phase[oldTeam]=.06;P2D.phase[newTeam]=Math.max(.08,Math.min(.52,fieldPos));
  P2D.nextAt=P2D.t+((newStyle===MATCH_PLAYSTYLES.counter||newStyle===MATCH_PLAYSTYLES.gegenpress) ? .12 : .24);
  if(Math.random()<.24)p2dTicker((newStyle.press>.25?'Counter-press wins it back':'Turnover — possession changes hands'));
  const oldKey=oldTeam==='A'?(P2D.r.styleA||'balanced'):(P2D.r.styleB||'balanced'),oldStyle=MATCH_PLAYSTYLES[oldKey]||MATCH_PLAYSTYLES.balanced;
  const breakChance=.07+oldStyle.press*.34+newStyle.direct*.1;
  if(Math.random()<breakChance)p2dDelay(.08,()=>p2dBreakaway(newTeam,pl,newStyle));
}

function p2dBreakaway(team,carrier,style){
  if(!P2D||P2D.mode!=='play'||P2D.ballFlying||P2D.ball.holder!==carrier)return;
  const dir=P2D.dir[team],opp=team==='A'?'B':'A';
  const runners=p2dTeammates(team).filter(p=>p!==carrier&&(p.role==='FWD'||p.role==='MID')).sort((a,b)=>dir*(b.x-a.x));
  const runner=runners[0];if(!runner)return;
  const defenders=p2dTeammates(opp).filter(p=>p.role==='DEF').sort((a,b)=>dir*(b.x-a.x));
  defenders.slice(0,2).forEach((d,i)=>{d.locked=true;p2dTw(d,{x:d.x-dir*(25+i*18),y:d.y+(Math.random()-.5)*35},.48,p2dOutQ,()=>d.locked=false);});
  const rx=Math.max(70,Math.min(P2D_W-70,runner.x+dir*(130+Math.random()*95))),ry=Math.max(85,Math.min(P2D_H-85,runner.y+(Math.random()-.5)*95));
  runner.locked=true;P2D.mode='attack';p2dTicker('The defensive line is caught high — runner breaking into space!');
  p2dTw(runner,{x:rx,y:ry},.42,p2dOutQ);
  p2dDelay(.1,()=>{P2D.ball.holder=null;P2D.ballFlying=true;p2dTw(P2D.ball,{x:rx+dir*18,y:ry},.38,p2dOutQ,()=>{
    runner.locked=false;P2D.ballFlying=false;P2D.ball.holder=runner;P2D.poss=team;P2D.phase[team]=.9;P2D.passCount+=2;P2D.mode='play';P2D.nextAt=P2D.t+.06;
  });});
}

// Realistic non-scoring attempts. Recorded goals are handled separately; these create
// saves, blocks, woodwork, misses, parries and corners without inventing extra score.
// Shots travel faster than passes (~.2-.28s vs up to .42s) so they read as strikes.
function p2dAmbientShot(team,dir,phase){
  P2D.shots[team]++;
  const defending=team==='A'?'B':'A',goalX=dir>0?P2D_W-26:26,gk=p2dGK(defending);
  const roll=Math.random(),onTarget=roll<.42,blocked=roll>=.42&&roll<.57,post=roll>=.57&&roll<.64,side=Math.random()<.5?-1:1;
  const ty=P2D_H/2+side*(onTarget?8+Math.random()*34:post?49+Math.random()*5:72+Math.random()*115);
  const shooter=P2D.ball.holder;if(shooter)shooter.locked=false;
  P2D.ball.holder=null;P2D.ballFlying=true;
  p2dTicker(phase>.82?'Worked into the box — shot!':'A shooting lane opens');
  if(blocked){
    const def=p2dTeammates(defending).filter(p=>p.role==='DEF').sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y))[0];
    const bx=def?def.x:(dir>0?P2D_W-145:145),by=def?def.y:P2D_H/2;
    p2dTw(P2D.ball,{x:bx,y:by},.16,p2dOutQ,()=>{P2D.ballFlying=false;if(def)p2dFlash(def,'#fff');p2dTicker('Blocked in a crowded box');if(def)p2dTurnover(team,defending,def,MATCH_PLAYSTYLES.balanced);else p2dKeeperRestart(defending);});return;
  }
  if(onTarget&&gk){
    // Keeper reacts FAST to the strike, then parries: out for a corner, or loose for a clearance.
    const contactX=dir>0?P2D_W-44:44,contactY=Math.max(P2D_H/2-44,Math.min(P2D_H/2+44,ty));
    gk.locked=true;p2dTw(gk,{x:contactX,y:contactY},.2,p2dOutB);
    p2dTw(P2D.ball,{x:contactX,y:contactY},.22,p2dOutQ,()=>{
      p2dFlash(gk,'#4ecdc4');
      const parry=Math.random();
      if(parry<.42){
        // tipped around the post → corner to the attacking side
        p2dTicker(T[gk.tid].n+' keeper tips it round the post! 🧤');
        p2dTw(P2D.ball,{x:goalX,y:contactY<P2D_H/2?P2D_H/2-150:P2D_H/2+150},.16,p2dOutQ,()=>{gk.locked=false;P2D.ballFlying=false;p2dCorner(team,dir);});
      }else{
        // parried back into play → nearest defender hacks it clear
        const bounceX=dir>0?P2D_W-130:130,bounceY=contactY+(Math.random()-.5)*120;
        p2dTicker(T[gk.tid].n+' parries it back into danger!');
        p2dTw(P2D.ball,{x:bounceX,y:bounceY},.2,p2dOutQ,()=>{
          gk.locked=false;P2D.ballFlying=false;
          const clr=p2dTeammates(defending).filter(p=>p.role==='DEF').sort((a,b)=>Math.hypot(a.x-bounceX,a.y-bounceY)-Math.hypot(b.x-bounceX,b.y-bounceY))[0];
          if(clr){clr.locked=true;p2dTw(clr,{x:bounceX,y:bounceY},.18,p2dOutQ,()=>{clr.locked=false;p2dFlash(clr,'#fff');p2dTicker('Scrambled clear by '+T[clr.tid].n+'!');p2dTurnover(team,defending,clr,MATCH_PLAYSTYLES[P2D.r[defending==='A'?'styleA':'styleB']]||MATCH_PLAYSTYLES.balanced);});}
          else p2dKeeperRestart(defending);
        });
      }
    });
    return;
  }
  p2dTw(P2D.ball,{x:goalX,y:ty},.26,p2dOutQ,()=>{
    P2D.ballFlying=false;
    if(post){p2dPostHit(dir);p2dDelay(.18,()=>p2dKeeperRestart(defending));}
    else{p2dTicker('Whistles past the post — goal kick');p2dKeeperRestart(defending);}
  });
}

// Ambient open-play cross into the box. Never scores (the result is fixed); it varies
// between a header saved/claimed, a header off target, a defensive clearance, or overhit.
function p2dAmbientCross(team,dir){
  P2D.mode='attack';
  const opp=team==='A'?'B':'A';
  const crosser=P2D.ball.holder;if(crosser)crosser.locked=false;
  const shape=p2dArrangeBox(team,dir,crosser,null),target=shape.spots[Math.floor(Math.random()*3)];
  P2D.ball.holder=null;P2D.ballFlying=true;
  p2dTicker('Whipped in from the flank…');
  p2dTw(P2D.ball,{x:target.x,y:target.y},.5,p2dInOut,()=>{
    P2D.ballFlying=false;const out=Math.random();
    if(out<.30){P2D.shots[team]++;const gk=p2dGK(opp);if(gk)p2dFlash(gk,'#4ecdc4');p2dTicker('Met by a header — but the keeper claims it!');p2dReleaseBox(shape);p2dKeeperRestart(opp);}
    else if(out<.55){P2D.shots[team]++;p2dTicker('Header from the cross — but it’s over the bar!');p2dReleaseBox(shape);p2dKeeperRestart(opp);}
    else if(out<.80){const clearer=shape.defenders[0]||p2dGK(opp);p2dTicker('Defender attacks it and heads the cross clear');p2dReleaseBox(shape);if(clearer){P2D.ball.x=clearer.x;P2D.ball.y=clearer.y;P2D.ball.holder=clearer;P2D.poss=opp;}P2D.mode='play';P2D.nextAt=P2D.t+.2;}
    else{p2dTicker('Cross is overhit — out for a goal kick');p2dReleaseBox(shape);p2dKeeperRestart(opp);}
  });
}
function p2dArrangeBox(team,dir,taker,preferred){
  const opp=team==='A'?'B':'A',goalX=dir>0?P2D_W-26:26,side=Math.random()<.5?-1:1;
  const spots=[
    {x:goalX-dir*72,y:P2D_H/2+side*38,label:'near post'},
    {x:goalX-dir*82,y:P2D_H/2-side*40,label:'far post'},
    {x:goalX-dir*112,y:P2D_H/2,label:'penalty spot'},
    {x:goalX-dir*126,y:P2D_H/2+side*88,label:'six-yard channel'},
    {x:goalX-dir*178,y:P2D_H/2-side*92,label:'edge of box'}
  ];
  const attackers=p2dTeammates(team).filter(p=>p!==taker&&p.role!=='GK').sort((a,b)=>(a===preferred?-1:b===preferred?1:(a.role==='FWD'?0:a.role==='MID'?1:2)-(b.role==='FWD'?0:b.role==='MID'?1:2))).slice(0,5);
  const defenders=p2dTeammates(opp).filter(p=>p.role!=='GK').sort((a,b)=>(a.role==='DEF'?0:1)-(b.role==='DEF'?0:1)).slice(0,5);
  const locked=[];
  attackers.forEach((p,i)=>{const s=spots[i];p.locked=true;locked.push(p);p2dTw(p,{x:s.x,y:s.y},.36+Math.random()*.12,p2dOutQ);});
  defenders.forEach((p,i)=>{const s=spots[i];p.locked=true;locked.push(p);p2dTw(p,{x:s.x+dir*(17+Math.random()*10),y:s.y+(Math.random()-.5)*24},.38+Math.random()*.14,p2dOutQ);});
  const gk=p2dGK(opp);if(gk){gk.locked=true;locked.push(gk);p2dTw(gk,{x:goalX-dir*22,y:P2D_H/2+side*12},.34,p2dOutQ);}
  return{spots,attackers,defenders,locked,opp};
}
function p2dReleaseBox(shape){if(shape)shape.locked.forEach(p=>{if(!p.sentOff)p.locked=false;});}
function p2dCorner(team,dir){
  P2D.mode='dead';P2D.ballFlying=false;P2D.ball.holder=null;
  const y=Math.random()<.5?28:P2D_H-28,x=dir>0?P2D_W-28:28,tid=team==='A'?P2D.r.tA:P2D.r.tB;
  const taker=p2dTeammates(team).filter(p=>p.role!=='GK').sort((a,b)=>Math.abs(b.y-P2D_H/2)-Math.abs(a.y-P2D_H/2))[0];
  P2D.ball.x=x;P2D.ball.y=y;
  if(taker){taker.locked=true;taker.x=x-dir*18;taker.y=y;}
  // ~1 in 6 corners are taken short to a team-mate rather than swung into the box.
  if(Math.random()<1/6){
    p2dNotice('SHORT CORNER',T[tid].n,'setpiece');p2dTicker('Short corner — rolled to a team-mate to work it back into play');
    const helper=p2dTeammates(team).filter(p=>p!==taker&&p.role!=='GK').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    if(helper){helper.locked=true;helper.x=x-dir*46;helper.y=y+(y<P2D_H/2?42:-42);}
    p2dDelay(.55,()=>{
      P2D.ballFlying=true;const hx=helper?helper.x:x-dir*46,hy=helper?helper.y:y+(y<P2D_H/2?42:-42);
      p2dTw(P2D.ball,{x:hx,y:hy},.3,p2dOutQ,()=>{
        P2D.ballFlying=false;if(taker)taker.locked=false;if(helper)helper.locked=false;
        if(helper){P2D.ball.holder=helper;P2D.poss=team;P2D.phase[team]=.78;}
        P2D.mode='play';P2D.nextAt=P2D.t+.18;
      });
    });
    return;
  }
  p2dNotice('CORNER',T[tid].n,'setpiece');p2dTicker('Corner — attackers load the near post, far post and penalty spot');
  const shape=p2dArrangeBox(team,dir,taker,null),target=shape.spots[Math.floor(Math.random()*4)];
  p2dDelay(.62,()=>{P2D.ballFlying=true;p2dTw(P2D.ball,{x:target.x,y:target.y},.56,p2dInOut,()=>{
    if(taker)taker.locked=false;P2D.ballFlying=false;
    const out=Math.random();
    if(out<.26){p2dTicker('Attacker rises highest — header flashes just over!');p2dReleaseBox(shape);p2dKeeperRestart(shape.opp);}
    else if(out<.46){p2dTicker('Header from the corner — but it’s dragged wide!');p2dReleaseBox(shape);p2dKeeperRestart(shape.opp);}
    else if(out<.64){const gk=p2dGK(shape.opp);if(gk)p2dFlash(gk,'#4ecdc4');p2dTicker('Keeper comes and claims the corner cleanly');p2dReleaseBox(shape);p2dKeeperRestart(shape.opp);}
    else{const clearer=shape.defenders[Math.floor(Math.random()*Math.max(1,shape.defenders.length))]||p2dGK(shape.opp);p2dTicker('Defender attacks the cross and heads the corner clear');p2dReleaseBox(shape);if(clearer){P2D.ball.x=clearer.x;P2D.ball.y=clearer.y;P2D.ball.holder=clearer;P2D.poss=shape.opp;}P2D.mode='play';P2D.nextAt=P2D.t+.22;}
  });});
}

function p2dOffsideInfo(team,runner){
  const dir=P2D.dir[team],opp=team==='A'?'B':'A';
  const defenders=p2dTeammates(opp).map(p=>p.x).sort((a,b)=>dir>0?b-a:a-b);
  if(!runner||defenders.length<2)return{offside:false,lineX:0,attackerX:runner?runner.x:0};
  const lineX=defenders[1],attackerX=runner.x,ballX=P2D.ball.x;
  const inOppHalf=dir>0?attackerX>P2D_W/2:attackerX<P2D_W/2;
  const beyondDefender=dir>0?attackerX>lineX+5:attackerX<lineX-5;
  const beyondBall=dir>0?attackerX>ballX+5:attackerX<ballX-5;
  return{offside:inOppHalf&&beyondDefender&&beyondBall,lineX,attackerX};
}
function p2dShowOffsideLines(lineX,attackerX){
  const svg=document.getElementById('p2dSvg');if(!svg)return;
  const g=p2dEl('g',{class:'p2d-offside-lines'});
  const mk=(x,color,label)=>{
    g.appendChild(p2dEl('line',{x1:x,y1:27,x2:x,y2:P2D_H-27,stroke:color,'stroke-width':5,'stroke-dasharray':'12 7',opacity:.95}));
    const t=p2dEl('text',{x:x+7,y:48,fill:color,'font-size':14,'font-weight':900,stroke:'#07111c','stroke-width':3,'paint-order':'stroke'});t.textContent=label;g.appendChild(t);
  };
  mk(lineX,'#22c55e','LAST DEFENDER');mk(attackerX,'#ef4444','ATTACKER');svg.appendChild(g);
  p2dDelay(.78,()=>g.remove());
}
function p2dAmbientOffside(team,runner,lineX,attackerX){
  P2D.mode='dead';const opp=team==='A'?'B':'A',tid=team==='A'?P2D.r.tA:P2D.r.tB;
  if(runner){runner.locked=true;p2dFlash(runner,'#ef4444');}
  p2dShowOffsideLines(lineX,attackerX);
  P2D.ball.holder=null;p2dNotice('OFFSIDE',T[tid].n,'setpiece');p2dTicker('Flag up — red attacker line is beyond the green defensive line');
  p2dDelay(.82,()=>{if(runner)runner.locked=false;p2dKeeperRestart(opp);});
}

function p2dKeeperRestart(team){
  const gk=p2dGK(team),other=team==='A'?'B':'A';P2D.poss=team;P2D.passCount=0;P2D.phase[team]=.04;P2D.phase[other]=.06;
  if(gk){P2D.ball.x=gk.x;P2D.ball.y=gk.y;P2D.ball.holder=gk;}else P2D.ball.holder=p2dTeammates(team)[0]||null;
  P2D.ballFlying=false;P2D.mode='play';P2D.nextAt=P2D.t+.34;
}

function p2dAmbientFoul(){
  P2D.mode='dead';
  const team=P2D.poss,opp=team==='A'?'B':'A',dir=P2D.dir[team];
  P2D.fouls[opp]++;
  const victim=P2D.ball.holder;
  const tackler=p2dTeammates(opp).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y))[0];
  const goalX=dir>0?P2D_W-26:26,dist=Math.hypot(goalX-P2D.ball.x,P2D_H/2-P2D.ball.y);
  const inRange=dist<360&&Math.abs(P2D.ball.y-P2D_H/2)<215; // dangerous free-kick area
  p2dNotice('FOUL — FREE KICK',T[team==='A'?P2D.r.tA:P2D.r.tB].n,'setpiece');
  p2dTicker('Free kick'+(inRange?' in a dangerous spot':'')+' — foul by '+T[opp==='A'?P2D.r.tA:P2D.r.tB].n);
  P2D.ball.holder=null;
  if(victim&&tackler){victim.locked=true;tackler.locked=true;p2dTw(tackler,{x:victim.x-8*dir,y:victim.y},.18,p2dOutQ,()=>{victim.grp.classList.add('p2d-fallen');p2dFlash(tackler,'#ef4444');});}
  const release=()=>{if(victim){victim.locked=false;victim.grp.classList.remove('p2d-fallen');}if(tackler)tackler.locked=false;};
  if(inRange&&Math.random()<.7){
    p2dDelay(.75,()=>{release();p2dFreeKickShot(team,dir,goalX);});
  }else{
    p2dDelay(.9,()=>{release();
      const taker=p2dTeammates(team).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y))[0];
      if(taker)P2D.ball.holder=taker;P2D.mode='play';P2D.nextAt=P2D.t+.3;
    });
  }
}
// Direct free kick: the defending side forms a wall, then the taker shoots (non-scoring outcome).
function p2dFreeKickShot(team,dir,goalX){
  P2D.mode='dead';P2D.shots[team]++;
  const opp=team==='A'?'B':'A',gk=p2dGK(opp),bx=P2D.ball.x,by=P2D.ball.y;
  const wallX=bx+dir*48,wall=p2dTeammates(opp).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-bx,a.y-by)-Math.hypot(b.x-bx,b.y-by)).slice(0,4);
  wall.forEach((p,i)=>{p.locked=true;p2dTw(p,{x:wallX,y:by-20+i*13},.42,p2dOutQ);});
  const taker=p2dTeammates(team).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-bx,a.y-by)-Math.hypot(b.x-bx,b.y-by))[0];
  if(taker){taker.locked=true;p2dTw(taker,{x:bx-dir*22,y:by},.34,p2dOutQ);}
  if(gk){gk.locked=true;p2dTw(gk,{x:goalX+(dir>0?-12:12),y:P2D_H/2},.34,p2dOutQ,()=>{gk.locked=false;});}
  p2dNotice('FREE KICK',(taker?T[taker.tid].n:'')+' to shoot','setpiece');
  p2dTicker('Wall lines up — '+(taker?T[taker.tid].n:'the taker')+' stands over a direct free kick');
  p2dDelay(.95,()=>{
    // Free kicks never score: they hit the wall (→ corner), are tipped over, or drift wide.
    const roll=Math.random(),hitWall=roll<.34,onTarget=!hitWall&&roll<.72;
    if(taker)taker.locked=false;P2D.ballFlying=true;
    if(hitWall){
      const blocker=wall[Math.floor(Math.random()*Math.max(1,wall.length))]||gk;
      const wx=blocker?blocker.x:wallX,wy=blocker?blocker.y:by;
      p2dTw(P2D.ball,{x:wx,y:wy},.22,p2dLin,()=>{
        if(blocker)p2dFlash(blocker,'#fff');
        p2dTicker('Free kick cannons off the wall — and out for a corner!');
        const outY=wy<P2D_H/2?P2D_H/2-150:P2D_H/2+150;
        p2dTw(P2D.ball,{x:goalX,y:outY},.2,p2dOutQ,()=>{
          P2D.ballFlying=false;wall.forEach(p=>{if(!p.sentOff)p.locked=false;});
          p2dCorner(team,dir);
        });
      });
      return;
    }
    const side=Math.random()<.5?-1:1;
    if(onTarget&&gk){
      // On target but SAVED: the keeper meets it on the line and tips it over — the ball
      // never crosses into the net (so it can't look like a goal that didn't count).
      const ty=P2D_H/2+side*(20+Math.random()*26),saveX=dir>0?P2D_W-36:36;
      const gy=Math.max(P2D_H/2-44,Math.min(P2D_H/2+44,ty));
      gk.locked=true;p2dTw(gk,{x:saveX,y:gy},.26,p2dOutB,()=>{gk.locked=false;});
      p2dTw(P2D.ball,{x:bx+(saveX-bx)*.5,y:by+(gy-by)*.35-34},.28,p2dLin,()=>{
        p2dTw(P2D.ball,{x:saveX,y:gy},.26,p2dOutQ,()=>{
          p2dFlash(gk,'#4ecdc4');p2dTicker('Brilliant free kick — '+T[gk.tid].n+' keeper tips it over the bar!');
          const overY=ty<P2D_H/2?20:P2D_H-20;P2D.ballFlying=true;
          p2dTw(P2D.ball,{x:dir>0?P2D_W-20:20,y:overY},.22,p2dOutQ,()=>{P2D.ballFlying=false;wall.forEach(p=>{if(!p.sentOff)p.locked=false;});p2dCorner(team,dir);});
        });
      });
      return;
    }
    // Off target: curls clearly WIDE of the post (outside the frame) — never enters the goal.
    const ty=P2D_H/2+side*(78+Math.random()*55);
    p2dTw(P2D.ball,{x:bx+(goalX-bx)*.5,y:by+(ty-by)*.35-34},.28,p2dLin,()=>{
      p2dTw(P2D.ball,{x:goalX,y:ty},.3,p2dOutQ,()=>{
        P2D.ballFlying=false;wall.forEach(p=>{if(!p.sentOff)p.locked=false;});
        p2dTicker('Free kick curls just wide of the post');p2dKeeperRestart(opp);
      });
    });
  });
}

// ═══ EVENT QUEUE (fed from advSimTick) ═══
function pitch2dEvents(evs,step){
  if(!P2D)return;
  if(step)P2D.minute=step.min;
  const clk=document.getElementById('p2dClock');if(clk&&step)clk.textContent=(step.min+(step.add||0))+':'+String(step.sec||0).padStart(2,'0');
  if(step&&typeof advSetAddedTimeBadge==='function')advSetAddedTimeBadge('p2dAddedTime',step);
  (evs||[]).forEach(e=>{
    // Corners are NOT queued from the timeline (that made them appear at random) — they now
    // only arise organically from a save/block deflected out of play during a shot sequence.
    if(['goal','yellow','red','second_yellow','sub','injury','var_disallowed'].includes(e.type))P2D.queue.push(e);
  });
}
function p2dProcessQueue(){
  if(P2D.mode!=='play'||!P2D.queue.length||P2D.ballFlying)return;
  const e=P2D.queue.shift();
  if(e.type==='goal')p2dGoalSeq(e);
  else if(e.type==='var_disallowed')p2dVarSeq(e);
  else if(e.type==='corner'){
    const team=e.team===P2D.r.tA?'A':'B';
    p2dCorner(team,P2D.dir[team]);
  }
  else if(e.type==='sub')p2dSubSeq(e);
  else if(e.type==='injury')p2dInjurySeq(e);
  else p2dCardSeq(e);
}

// ═══ GOAL CHOREOGRAPHY (many flavours) ═══
function p2dGoalSeq(e){
  P2D.mode='attack';
  p2dCancelTweens(P2D.ball); // drop any in-flight ambient ball tween so the goal move is clean
  P2D.slowmo=0.8; // mild slow-motion for the build-up; ball still moves at a lively pace
  const team=e.team===P2D.r.tA?'A':'B';
  const dir=P2D.dir[team];
  const goalX=dir>0?P2D_W-22:22;
  const corner=P2D_H/2+(Math.random()<.5?-1:1)*(8+Math.random()*36);
  const conceding=team==='A'?'B':'A';
  P2D.shots[team]++;

  if(e.og){return p2dOwnGoalSeq(e,team,dir,goalX,corner,conceding);}
  if(e.pen){return p2dPenaltyInPlay(e,team,dir,goalX,corner,conceding);}

  const sc=p2dFind(team,e.player)||p2dFront(team);
  const as=e.assist?p2dFind(team,e.assist):null;
  const method=e.goalType||'open_play';
  const finishNames={open_play:'a clinical finish',through_ball:'a cool finish after breaking the line',cross:'a back-post finish',cross_header:'a powerful header',corner_header:'a header from the corner',volley:'a first-time volley',tap_in:'a tap-in at the back post',rebound:'a sharp finish from the rebound',long_range:'a rare long-range screamer',free_kick:'a curling free kick'};
  const finish=finishNames[method]||'a clinical finish';
  if(method==='through_ball')return p2dThroughBallGoal(e,team,dir,goalX,corner,conceding,sc,as,finish);
  if(method==='corner_header'||method==='cross_header'||method==='cross')return p2dCrossGoal(e,team,dir,goalX,corner,conceding,sc,as,finish,method==='corner_header');
  if(method==='long_range'||method==='free_kick')return p2dLongGoal(e,team,dir,goalX,corner,conceding,sc,as,finish,method==='free_kick');
  if(method==='rebound'||method==='tap_in')return p2dReboundGoal(e,team,dir,goalX,corner,conceding,sc,as,finish);

  // Natural finish — varied each time so it reads as emergent play, not a fixed cutscene:
  // sometimes a first-time strike, sometimes a touch-and-shot or a quick dribble, and a
  // defender usually throws himself at the shot (and just misses) before it beats the keeper.
  const strike=()=>{
    if(!sc){p2dNet(team,dir,goalX,corner,e,as,finish,conceding);return;}
    sc.locked=true;
    const oneTouch=method!=='through_ball'&&Math.random()<.3;
    const carry=oneTouch?0:(method==='through_ball'?(40+Math.random()*70):(12+Math.random()*46));
    const touchX=Math.max(44,Math.min(P2D_W-44,sc.x+dir*carry));
    const touchY=sc.y+(corner-sc.y)*(.16+Math.random()*.18)+(Math.random()-.5)*30;
    const fire=()=>{
      P2D.ball.holder=null;P2D.ballFlying=true;P2D.ball.x=sc.x;P2D.ball.y=sc.y;
      const blk=p2dTeammates(conceding).filter(p=>p.role==='DEF').sort((a,b)=>Math.hypot(a.x-sc.x,a.y-sc.y)-Math.hypot(b.x-sc.x,b.y-sc.y))[0];
      if(blk&&Math.random()<.6){blk.locked=true;p2dTw(blk,{x:sc.x+dir*22,y:sc.y+(Math.random()-.5)*26},.2,p2dOutQ,()=>{blk.locked=false;});}
      p2dShotFlight(sc.x,sc.y,goalX,corner,conceding,.3+Math.random()*.1,()=>{
        sc.locked=false;p2dNet(team,dir,goalX,corner,e,as,finish,conceding);
      });
    };
    if(oneTouch)fire();else p2dTw(sc,{x:touchX,y:touchY},.24+Math.random()*.1,p2dOutQ,fire);
  };
  // Emergent build-up: a short, randomised chain of REAL passes among nearby team-mates
  // (ending with the assister), each with a chance a defender lunges in and is beaten —
  // off-ball players keep moving throughout, so nothing looks pre-placed.
  P2D.ball.holder=null;P2D.ballFlying=true;
  const mates=p2dTeammates(team).filter(p=>p!==sc&&p.role!=='GK');
  const near=mates.filter(p=>p!==as).sort((a,b)=>Math.hypot(a.x-P2D.ball.x,a.y-P2D.ball.y)-Math.hypot(b.x-P2D.ball.x,b.y-P2D.ball.y));
  const chain=[];const nExtra=Math.floor(Math.random()*3); // 0–2 worked passes
  for(let i=0;i<nExtra&&i<near.length;i++)chain.push(near[i]);
  if(as)chain.push(as); // assister always plays the final ball
  let step=0;
  const advanceChain=()=>{
    if(step>=chain.length){
      p2dTw(P2D.ball,{x:sc.x,y:sc.y},.22+Math.random()*.1,p2dOutQ,()=>{P2D.ballFlying=false;P2D.ball.holder=sc;p2dDelay(.06+Math.random()*.12,strike);});
      return;
    }
    const tgt=chain[step++];
    p2dTw(P2D.ball,{x:tgt.x,y:tgt.y},.2+Math.random()*.14,p2dOutQ,()=>{
      P2D.ballFlying=false;P2D.ball.holder=tgt;
      if(Math.random()<.4){const opp=p2dTeammates(conceding).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-tgt.x,a.y-tgt.y)-Math.hypot(b.x-tgt.x,b.y-tgt.y))[0];if(opp)p2dFlash(opp,'#cbd5e1');}
      p2dDelay(.07+Math.random()*.14,()=>{P2D.ball.holder=null;P2D.ballFlying=true;advanceChain();});
    });
  };
  advanceChain();
}

// Curved shot from a real position; keeper dives toward the ball but is beaten.
function p2dShotFlight(fx,fy,goalX,corner,conceding,dur,onDone){
  const gk=p2dGK(conceding);
  if(gk){gk.locked=true;const gy=Math.max(P2D_H/2-50,Math.min(P2D_H/2+50,corner));p2dTw(gk,{y:gy},dur*.95,p2dOutQ,()=>{gk.locked=false;});}
  // Single smooth path to the net — the mid-point never overshoots the corner, so the ball
  // can't appear to go in, come back, and go in again.
  const midX=fx+(goalX-fx)*.55,midY=fy+(corner-fy)*.5+(Math.random()-.5)*26;
  p2dTw(P2D.ball,{x:midX,y:midY},dur*.55,p2dLin,()=>{
    p2dTw(P2D.ball,{x:goalX,y:corner},dur*.45,p2dOutQ,onDone);
  });
}

function p2dThroughBallGoal(e,team,dir,goalX,corner,conceding,sc,as,finish){
  const feeder=as||p2dTeammates(team).filter(p=>p!==sc&&p.role==='MID')[0]||P2D.ball.holder;
  const highX=dir>0?P2D_W*.61:P2D_W*.39,finishX=goalX-dir*(135+Math.random()*45),finishY=P2D_H/2+(Math.random()-.5)*130;
  const defs=p2dTeammates(conceding).filter(p=>p.role==='DEF').slice(0,4);
  defs.forEach((d,i)=>{d.locked=true;p2dTw(d,{x:highX+dir*(i%2?12:-12),y:150+i*125},.3,p2dOutQ);});
  if(sc){sc.locked=true;p2dTw(sc,{x:highX-dir*18,y:finishY+(Math.random()-.5)*45},.3,p2dOutQ);}
  P2D.ball.holder=feeder||null;P2D.ballFlying=false;p2dTicker('The defense steps high — a forward bends the run into the channel');
  p2dDelay(.34,()=>{
    P2D.ball.holder=null;P2D.ballFlying=true;
    if(sc)p2dTw(sc,{x:finishX,y:finishY},.48,p2dOutQ);
    p2dTw(P2D.ball,{x:finishX+dir*12,y:finishY},.44,p2dOutQ,()=>{
      P2D.ballFlying=false;if(sc)P2D.ball.holder=sc;p2dTicker('Clean through on goal!');
      const gk=p2dGK(conceding);if(gk){gk.locked=true;p2dTw(gk,{x:goalX-dir*58,y:finishY},.28,p2dOutQ,()=>gk.locked=false);}
      p2dDelay(.08,()=>{P2D.ball.holder=null;P2D.ballFlying=true;p2dShotFlight(finishX,finishY,goalX,corner,conceding,.31,()=>{
        if(sc)sc.locked=false;defs.forEach(d=>d.locked=false);p2dNet(team,dir,goalX,corner,e,as,finish,conceding);
      });});
    });
  });
}

function p2dCrossGoal(e,team,dir,goalX,corner,conceding,sc,as,finish,isCorner){
  const wing=as||p2dTeammates(team).filter(p=>p!==sc&&p.role!=='GK')[0];
  const sourceX=isCorner?(dir>0?P2D_W-30:30):(dir>0?P2D_W-150:150),sourceY=isCorner?(Math.random()<.5?32:P2D_H-32):(Math.random()<.5?58:P2D_H-58);
  const deliver=()=>{
    const shape=p2dArrangeBox(team,dir,wing,sc),targetX=shape.spots[0].x,targetY=shape.spots[0].y;
    P2D.mode='attack';P2D.ball.holder=null;P2D.ballFlying=true;
    p2dTw(P2D.ball,{x:targetX,y:targetY},.6,p2dInOut,()=>{
      p2dTicker(isCorner?'Header from the corner — and it’s in!':'Cross met first time!');
      const marker=shape.defenders[0];if(marker)p2dTw(marker,{x:targetX+dir*8,y:targetY+(Math.random()-.5)*18},.2,p2dOutQ);
      p2dTw(P2D.ball,{x:goalX,y:corner},.3,p2dOutQ,()=>{if(wing)wing.locked=false;p2dReleaseBox(shape);p2dNet(team,dir,goalX,corner,e,as,finish,conceding);});
    });
  };
  if(isCorner){
    // Win an ACTUAL corner first — taker walks across and delivers (no magic teleport to the flag).
    P2D.mode='dead';P2D.ball.holder=null;P2D.ballFlying=false;
    P2D.ball.x=sourceX;P2D.ball.y=sourceY;
    p2dNotice('CORNER',T[team==='A'?P2D.r.tA:P2D.r.tB].n,'setpiece');
    p2dTicker('Corner to '+T[team==='A'?P2D.r.tA:P2D.r.tB].n+' — '+(wing?T[wing.tid].n:'the taker')+' jogs across to take it');
    if(wing){wing.locked=true;wing.x=sourceX-dir*20;wing.y=sourceY;p2dTw(wing,{x:sourceX-dir*8,y:sourceY},.5,p2dOutQ);}
    p2dDelay(.8,deliver);
  }else{
    if(wing){wing.locked=true;p2dTw(wing,{x:sourceX,y:sourceY},.45,p2dOutQ);}
    P2D.ball.holder=null;P2D.ballFlying=true;
    p2dTicker('The back line drops toward goal while runners attack the cross');
    p2dTw(P2D.ball,{x:sourceX,y:sourceY},.45,p2dOutQ,()=>p2dDelay(.14,deliver));
  }
}
// Throw-in: ball out on the touchline, retaken back into play.
function p2dThrowIn(team){
  P2D.mode='dead';P2D.ballFlying=false;P2D.ball.holder=null;
  const topSide=Math.random()<.5,y=topSide?22:P2D_H-22,x=Math.max(130,Math.min(P2D_W-130,P2D.ball.x));
  P2D.ball.x=x;P2D.ball.y=y;
  const thrower=p2dTeammates(team).filter(p=>p.role!=='GK').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
  if(thrower){thrower.locked=true;thrower.x=x;thrower.y=topSide?y-4:y+4;}
  p2dNotice('THROW-IN',T[team==='A'?P2D.r.tA:P2D.r.tB].n,'setpiece');
  p2dTicker('Throw-in to '+T[team==='A'?P2D.r.tA:P2D.r.tB].n);
  p2dDelay(.7,()=>{
    if(thrower)thrower.locked=false;
    const tgt=p2dTeammates(team).filter(p=>p!==thrower&&p.role!=='GK').sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];
    if(tgt){P2D.ballFlying=true;p2dTw(P2D.ball,{x:tgt.x,y:tgt.y},.34,p2dOutQ,()=>{P2D.ballFlying=false;P2D.ball.holder=tgt;P2D.poss=team;P2D.mode='play';P2D.nextAt=P2D.t+.3;});}
    else{P2D.mode='play';P2D.nextAt=P2D.t+.3;}
  });
}

function p2dLongGoal(e,team,dir,goalX,corner,conceding,sc,as,finish,isFreeKick){
  const strikeX=dir>0?P2D_W-330:330,strikeY=P2D_H/2+(Math.random()-.5)*170;
  const gk=p2dGK(conceding);if(sc){sc.locked=true;p2dTw(sc,{x:strikeX,y:strikeY},.45,p2dOutQ);}
  P2D.ball.holder=null;P2D.ballFlying=true;
  if(isFreeKick)p2dNotice('FREE KICK',T[e.team].n,'setpiece');
  p2dTw(P2D.ball,{x:strikeX,y:strikeY},.4,p2dOutQ,()=>{
    p2dTicker(isFreeKick?'Up and over the wall…':'They let fly from distance!');
    if(gk){gk.locked=true;p2dTw(gk,{y:corner<P2D_H/2?P2D_H/2-48:P2D_H/2+48},.58,p2dOutQ,()=>{gk.locked=false;});}
    p2dTw(P2D.ball,{x:goalX,y:corner},.78,p2dInOut,()=>{if(sc)sc.locked=false;p2dNet(team,dir,goalX,corner,e,as,finish,conceding);});
  });
}

function p2dReboundGoal(e,team,dir,goalX,corner,conceding,sc,as,finish){
  const gk=p2dGK(conceding),shotX=dir>0?P2D_W-155:155,targetY=P2D_H/2+(Math.random()-.5)*70;
  if(sc){sc.locked=true;p2dTw(sc,{x:shotX,y:targetY},.4,p2dOutQ);}
  P2D.ball.holder=null;P2D.ballFlying=true;
  p2dTw(P2D.ball,{x:shotX,y:targetY},.35,p2dOutQ,()=>{
    p2dTw(P2D.ball,{x:dir>0?P2D_W-48:48,y:targetY},.28,p2dOutQ,()=>{
      if(gk)p2dFlash(gk,'#4ecdc4');p2dTicker('Saved — but the rebound is loose!');
      const reboundX=dir>0?P2D_W-105:105,reboundY=P2D_H/2+(Math.random()-.5)*85;
      p2dTw(P2D.ball,{x:reboundX,y:reboundY},.24,p2dOutQ,()=>p2dTw(P2D.ball,{x:goalX,y:corner},.3,p2dOutQ,()=>{if(sc)sc.locked=false;p2dNet(team,dir,goalX,corner,e,as,finish,conceding);}));
    });
  });
}

function p2dNet(team,dir,goalX,corner,e,as,finish,conceding){
  p2dCancelTweens(P2D.ball); // nothing else may move the ball now
  P2D.ballFlying=false;P2D.ball.holder=null;
  P2D.ball.x=dir>0?P2D_W-14:14;P2D.ball.y=corner; // settle it INSIDE the net and pin it until kickoff
  p2dGoalFlash(dir);
  p2dBump(team);
  const scorer=p2dFind(team,e.player);if(scorer){scorer.goals++;p2dUpdateBadges(scorer);}
  const sub=(e.player||'Goal')+(as?'  ·  assist: '+as.name:'')+(e.et?'  (ET)':'');
  p2dGoalCelebration(e,team,sub);
  p2dTicker('⚽ GOAL! '+(e.player||'')+' — '+finish+(e.assist?', set up by '+e.assist:''));
  if(e.var){
    p2dDelay(.72,()=>{p2dOverlay('VAR REVIEW','Checking the goal…','#3b82f6',1.0,true);p2dTicker('📺 VAR checks the buildup and possible offside');
      p2dDelay(.92,()=>{p2dOverlay('GOAL CONFIRMED','✅ Check complete','#16a34a',1.0,true);p2dTicker('📺 VAR: goal stands');p2dDelay(.88,()=>p2dKickoff(conceding));});
    });
  }else p2dDelay(1.4,()=>p2dKickoff(conceding));
}

function p2dOwnGoalSeq(e,team,dir,goalX,corner,conceding){
  // an attack by `team` that a `conceding` defender turns into own net
  const def=p2dTeammates(conceding).filter(p=>p.role==='DEF')[0]||p2dGK(conceding);
  P2D.ball.holder=null;P2D.ballFlying=true;
  const dx=P2D.dir[conceding]>0?22:P2D_W-22; // exactly across the physical goal line
  p2dTw(P2D.ball,{x:def?def.x:dx,y:def?def.y:corner},.34,p2dOutQ,()=>{
    p2dTw(P2D.ball,{x:dx,y:corner},.42,p2dOutQ,()=>{
      P2D.ballFlying=false;p2dGoalFlash(P2D.dir[conceding]>0?-1:1);p2dBump(team);
      if(def){def.goals++;p2dUpdateBadges(def);}
      p2dGoalCelebration(e,team,'OWN GOAL · '+(e.player||'')+' turns it in');
      p2dTicker('🔴 OWN GOAL! '+(e.player||'')+' diverts into his own net');
      p2dDelay(1.4,()=>p2dKickoff(conceding));
    });
  });
}

function p2dPenaltyInPlay(e,team,dir,goalX,corner,conceding){
  P2D.mode='dead';P2D.ball.holder=null;P2D.ballFlying=false;
  const spotX=dir>0?P2D_W-130:130;
  const taker=p2dFind(team,e.player)||p2dFront(team);
  const gk=p2dGK(conceding);
  // Show the foul that wins the penalty: a defender brings the attacker down inside the box.
  const fouler=p2dTeammates(conceding).filter(p=>p.role==='DEF').sort((a,b)=>Math.hypot(a.x-spotX,a.y-P2D_H/2)-Math.hypot(b.x-spotX,b.y-P2D_H/2))[0];
  P2D.ball.x=dir>0?P2D_W-150:150;P2D.ball.y=P2D_H/2+22;
  if(taker){taker.locked=true;p2dTw(taker,{x:dir>0?P2D_W-160:160,y:P2D_H/2+30},.3,p2dOutQ,()=>{taker.grp.classList.add('p2d-fallen');});}
  if(fouler){fouler.locked=true;p2dTw(fouler,{x:dir>0?P2D_W-168:168,y:P2D_H/2+20},.3,p2dOutQ,()=>{p2dFlash(fouler,'#ef4444');});}
  p2dNotice('PENALTY!','Foul in the box','setpiece');
  p2dTicker('🎯 PENALTY! '+(fouler?T[fouler.tid].n+' brings down '+(e.player||'the attacker')+' in the box':'Foul in the box')+' — spot kick to '+T[e.team].n);
  p2dDelay(1.15,()=>{
  if(taker){taker.grp.classList.remove('p2d-fallen');}if(fouler)fouler.locked=false;
  P2D.ball.x=spotX;P2D.ball.y=P2D_H/2;
  p2dOverlay('PENALTY','🎯 spot kick to '+T[e.team].n,'#e0a93b',1.1,true);
  if(taker){taker.locked=true;taker.x=dir>0?spotX-46:spotX+46;taker.y=P2D_H/2;}
  if(gk){gk.locked=true;gk.x=goalX+(dir>0?-6:6);gk.y=P2D_H/2;}
  p2dDelay(1.1,()=>{
    if(taker)p2dTw(taker,{x:dir>0?spotX-14:spotX+14},.3,p2dOutQ);
    P2D.ballFlying=true;
    if(gk)p2dTw(gk,{y:corner<P2D_H/2?P2D_H/2-34:P2D_H/2+34},.42,p2dOutQ,()=>{gk.locked=false;});
    p2dTw(P2D.ball,{x:goalX,y:corner},.45,p2dOutQ,()=>{
      P2D.ballFlying=false;if(taker)taker.locked=false;
      p2dGoalFlash(dir);p2dBump(team);
      if(taker){taker.goals++;p2dUpdateBadges(taker);}
      p2dGoalCelebration(e,team,'PENALTY · '+(e.player||'')+' scores');
      p2dTicker('⚽ PENALTY GOAL! '+(e.player||'')+' sends the keeper the wrong way');
      p2dDelay(1.4,()=>p2dKickoff(conceding));
    });
  });
  });
}

// ═══ CARDS / FOULS / SUBS / INJURY / VAR ═══
function p2dCardSeq(e){
  P2D.mode='dead';
  const team=e.team===P2D.r.tA?'A':'B';
  const red=e.type==='red'||e.type==='second_yellow';
  // prefer the named player; if he's not on the visible XI, fall back to an on-field outfielder
  let pl=p2dFind(team,e.player);
  if(!pl){const outs=p2dTeammates(team).filter(p=>p.role!=='GK');pl=outs[Math.floor(Math.random()*outs.length)];}
  p2dCancelTweens(P2D.ball,pl);P2D.ballFlying=false;P2D.ball.holder=null;if(pl)pl.locked=true;
  P2D.fouls[team]++;
  p2dNotice((red?'🟥 ':'🟨 ')+(e.player||''),T[e.team].n,red?'red':'yellow');
  p2dTicker((red?'🟥 ':'🟨 ')+(e.type==='second_yellow'?'Second yellow — off! ':red?'Sent off! ':'Booking: ')+(e.player||'')+' ('+T[e.team].n+')');
  if(pl){if(!red){pl.cards=1;p2dUpdateBadges(pl);}p2dFlash(pl,red?'#cc2222':'#e8c233');}
  p2dDelay(.85,()=>{
    if(pl)pl.locked=false;if(red&&pl)p2dSendOff(pl);
    P2D.mode='play';
    // resume from a free kick for the other side
    const opp=team==='A'?'B':'A';const t=p2dTeammates(opp)[5]||p2dTeammates(opp)[0];
    if(t)P2D.ball.holder=t,P2D.poss=opp;P2D.nextAt=P2D.t+.5;
  });
}

function p2dSubSeq(e){
  const team=e.team===P2D.r.tA?'A':'B';
  const pl=p2dFind(team,e.off);
  p2dTicker('🔄 SUB ('+T[e.team].n+'): '+e.on+' ON, '+e.off+' OFF');
  if(pl){p2dFlash(pl,'#2d8543');pl.name=e.on;if(pl.titleEl)pl.titleEl.textContent=e.on+' — '+T[e.team].n;if(pl.lblEl)pl.lblEl.textContent=e.on.split(' ').slice(-1)[0];}
}

function p2dInjurySeq(e){
  P2D.mode='dead';
  const team=e.team===P2D.r.tA?'A':'B';const pl=p2dFind(team,e.player);
  p2dOverlay('INJURY','🚑 '+(e.player||'')+' down','#cc6600',1.2,true);
  p2dTicker('🚑 Injury: '+(e.player||'')+' ('+T[e.team].n+')');
  if(pl){pl.locked=true;pl.circle.setAttribute('opacity',.5);}
  p2dDelay(1.2,()=>{if(pl){pl.locked=false;pl.circle.setAttribute('opacity',1);}P2D.mode='play';P2D.nextAt=P2D.t+.4;});
}

function p2dVarSeq(e){
  P2D.mode='dead';
  const team=e.team===P2D.r.tA?'A':'B',dir=P2D.dir[team],goalX=dir>0?P2D_W-22:22,goalY=P2D_H/2+(Math.random()-.5)*60;
  const conceding=team==='A'?'B':'A';p2dCancelTweens(P2D.ball);
  P2D.ball.holder=null;P2D.ballFlying=true;
  p2dTw(P2D.ball,{x:goalX,y:goalY},.35,p2dOutQ,()=>{P2D.ballFlying=false;p2dGoalFlash(dir);p2dBump(team);});
  p2dOverlay('VAR REVIEW','Checking…','#3b82f6',1.0,true);
  p2dDelay(1.0,()=>{
    p2dBump(team,-1);
    p2dOverlay('NO GOAL','❌ disallowed — '+(e.player||''),'#cc2222',1.3,true);
    p2dTicker('📺 VAR: goal disallowed ('+(e.player||'')+')');
    p2dDelay(1.3,()=>{P2D.ball.x=dir>0?P2D_W-48:48;P2D.ball.y=P2D_H/2;p2dKeeperRestart(conceding);});
  });
}

// ═══ VISUAL HELPERS ═══
function p2dBump(team,amount){
  P2D.score[team]=Math.max(0,P2D.score[team]+(amount==null?1:amount));
  const sa=document.getElementById('p2dScoreA'),sb=document.getElementById('p2dScoreB');if(sa)sa.textContent=P2D.score.A;if(sb)sb.textContent=P2D.score.B;
}
function p2dGoalFlash(dir){
  const id=dir>0?'p2dGoalR':'p2dGoalL';const g=document.getElementById(id);if(!g)return;
  g.classList.remove('scored');void g.getBBox();g.classList.add('scored');setTimeout(()=>g&&g.classList.remove('scored'),1100);
  const svg=document.getElementById('p2dSvg');
  if(svg){svg.classList.add('p2d-shake');setTimeout(()=>svg.classList.remove('p2d-shake'),550);}
}
// Woodwork — deliberately DIFFERENT from a goal: a quick white "clang" rattle on the
// frame and a small notice, with NO net ripple, so a post is never confused with a goal.
function p2dPostHit(dir){
  const id=dir>0?'p2dGoalR':'p2dGoalL';const g=document.getElementById(id);
  if(g){g.classList.remove('postclang');void g.getBBox();g.classList.add('postclang');setTimeout(()=>g&&g.classList.remove('postclang'),520);}
  p2dTicker('🪵 OFF THE WOODWORK!');
  p2dNotice('OFF THE POST','No goal — it rattles the frame','setpiece');
}
function p2dFlash(pl,color){
  if(!pl||!pl.circle)return;const o=pl.circle.getAttribute('fill');
  let n=0;const iv=setInterval(()=>{pl.circle.setAttribute('fill',n%2?color:o);if(++n>5){clearInterval(iv);pl.circle.setAttribute('fill',o);}},120);
}
function p2dOverlay(title,sub,color,dur,big){
  const ov=document.getElementById('p2dOverlay');if(!ov)return;
  ov.innerHTML=`<div class="p2d-ov-card ${big?'big':''}" style="--c:${color}"><div class="p2d-ov-title">${title}</div>${sub?`<div class="p2d-ov-sub">${sub}</div>`:''}</div>`;
  ov.classList.add('show');
  clearTimeout(P2D._ovT);P2D._ovT=setTimeout(()=>{const o=document.getElementById('p2dOverlay');if(o)o.classList.remove('show');},(dur||1.2)*1000/(advSim&&advSim.speed?advSim.speed:1));
}
function p2dGoalCelebration(e,team,sub){
  // The goal pops on the broadcast scoreboard AND throws up an unmistakable on-pitch
  // banner, so a real goal is clearly distinct from a post/woodwork rattle.
  if(typeof advScoreboardGoal==='function')advScoreboardGoal(team);
  const title=e&&e.og?'🔴 OWN GOAL':e&&e.pen?'🎯 GOAL!':'⚽ GOAL!';
  const colour=e&&e.og?'#cc2222':'#16a34a';
  p2dOverlay(title,sub||'',colour,1.5,true);
}
function p2dTicker(txt){const t=document.getElementById('p2dTicker');if(t){t.textContent=txt;t.classList.remove('p2d-tk-anim');void t.offsetWidth;t.classList.add('p2d-tk-anim');}}
function p2dNotice(title,sub,type){
  const n=document.getElementById('p2dNotice');if(!n)return;
  n.className='p2d-notice '+(type||'');n.innerHTML=`<strong>${title}</strong><span>${sub||''}</span>`;n.classList.add('show');
  clearTimeout(P2D._noticeT);P2D._noticeT=setTimeout(()=>{const el=document.getElementById('p2dNotice');if(el)el.classList.remove('show');},1800);
}

// ═══ MARKERS (half/full/ET) — called from advMarker ═══
function pitch2dMarker(marker){
  if(!P2D)return;
  const labels={halftime:'HALF TIME',fulltime:'FULL TIME',et_halftime:'HALF TIME (ET)',fulltime_et:'FULL TIME (AET)'};
  p2dOverlay(labels[marker]||marker,'',' #d4a843',1.6,true);
  p2dTicker('⏸ '+(labels[marker]||marker));
  P2D.mode='banner';P2D.slowmo=1;P2D.ball.holder=null;P2D.ballFlying=false;P2D.tweens=[];P2D.queue=[];
  P2D.players.forEach(p=>p.locked=false);
  const shown=(advSim&&advSim.revealed)||[];
  P2D.score.A=shown.filter(e=>e.type==='goal'&&e.team===P2D.r.tA).length;
  P2D.score.B=shown.filter(e=>e.type==='goal'&&e.team===P2D.r.tB).length;
  const sa=document.getElementById('p2dScoreA'),sb=document.getElementById('p2dScoreB');if(sa)sa.textContent=P2D.score.A;if(sb)sb.textContent=P2D.score.B;
  if(marker==='halftime'||marker==='et_halftime'){
    // swap ends
    P2D.dir.A*=-1;P2D.dir.B*=-1;P2D.half++;
    P2D.players.forEach(p=>{p2dHome(p);});p2dReflowTeam('A');p2dReflowTeam('B');
    P2D.players.forEach(p=>{if(!p.sentOff){p.x=p.hx;p.y=p.hy;}});
    P2D.ball.x=P2D_W/2;P2D.ball.y=P2D_H/2;
  }
}
// Floating resume/continue popup placed directly on the pitch during a break (HT/ET/FT),
// so the user can unpause without reaching up to the control bar. Mirrors advResumeControls.
function p2dShowResumeField(html){
  const wrap=document.getElementById('advPitchWrap');if(!wrap||!html)return;
  let f=document.getElementById('p2dResumeField');if(f)f.remove();
  f=document.createElement('div');f.id='p2dResumeField';f.className='p2d-resume-field';
  f.innerHTML=html;wrap.appendChild(f);
}
// resume after a marker (advSimTick continues)
function pitch2dResume(){if(P2D){const t=P2D.half%2===0?(P2D.kickoffFirst==='A'?'B':'A'):P2D.kickoffFirst;p2dKickoff(t);p2dTicker((P2D.half===2?'Second half':'Play')+' begins with a proper kickoff');}}

// ═══ FINISH ═══
function pitch2dFinish(){
  if(!P2D)return;
  P2D.mode='banner';
  const r=P2D.r;const win=r.winner?T[r.winner].n:'DRAW';
  const possTotal=P2D.possClock.A+P2D.possClock.B;
  if(r.stats&&possTotal){r.stats.possA=Math.round(P2D.possClock.A/possTotal*100);r.stats.possB=100-r.stats.possA;}
  let sub=`${T[r.tA].n} ${r.gA} - ${r.gB} ${T[r.tB].n}`;
  if(r.penA!=null)sub+=`  (pens ${r.penA}-${r.penB})`;
  p2dOverlay('FULL TIME',sub,'#4ecdc4',3.5,true);
  p2dStatsPanel();
}
function p2dStatsPanel(){
  const wrap=document.getElementById('advPitchWrap');if(!wrap)return;
  const r=P2D.r,s=r.stats||{};
  let panel=document.getElementById('p2dEndStats');
  if(panel)panel.remove();
  panel=document.createElement('div');panel.id='p2dEndStats';panel.className='p2d-endstats';
  const row=(lbl,a,b,fmt)=>{a=a||0;b=b||0;const tot=(a+b)||1;const pa=Math.round(a/tot*100);
    return `<div class="p2d-es-row"><span class="p2d-es-v">${fmt?fmt(a):a}</span>
      <div class="p2d-es-bar"><div class="p2d-es-fill-a" style="width:${pa}%"></div><div class="p2d-es-fill-b" style="width:${100-pa}%"></div></div>
      <span class="p2d-es-v">${fmt?fmt(b):b}</span><span class="p2d-es-lbl">${lbl}</span></div>`;};
  panel.innerHTML=`<div class="p2d-es-head">${T[r.tA].n} <span>MATCH STATS</span> ${T[r.tB].n}</div>
    ${row('Possession',s.possA,s.possB,v=>v+'%')}
    ${row('Shots',s.shotsA,s.shotsB)}
    ${row('On target',s.sotA,s.sotB)}
    ${row('xG',s.xgA,s.xgB,v=>(+v).toFixed(1))}
    ${row('Corners',s.cornA,s.cornB)}
    ${row('Fouls',s.foulsA,s.foulsB)}
    ${row('Pass %',s.passA,s.passB,v=>v+'%')}`;
  wrap.appendChild(panel);
}

// ═══ 2D PENALTY SHOOTOUT ═══
function p2dPenaltyPace(){
  const sp=advSim&&advSim.speed?parseInt(advSim.speed,10)||1:1;
  if(sp>=5)return 1.9;
  if(sp>=2)return 1.3;
  return 1;
}
function pitch2dPenalties(){
  if(!P2D)return;
  const r=P2D.r,pd=r.penDetail;if(!pd)return;
  P2D.mode='banner';
  const _ov=document.getElementById('p2dOverlay');if(_ov)_ov.classList.remove('show');
  const resumeControls=document.getElementById('advResumeControls')||document.getElementById('advControls');if(resumeControls)resumeControls.innerHTML='';
  const _rf=document.getElementById('p2dResumeField');if(_rf)_rf.remove();
  const wrap=document.getElementById('advPitchWrap');
  const svg=document.getElementById('p2dSvg');
  // hide outfield, switch to goal-mouth view
  if(svg)svg.style.display='none';
  const ball=document.getElementById('p2dBall');if(ball)ball.style.display='none';
  const hud=document.getElementById('p2dHud');
  if(hud)hud.style.display='none';
  // build flattened kick list
  const kicks=[];pd.shooters.concat(pd.sudden).forEach(rd=>{
    kicks.push({side:'A',...rd.teamA,outcome:rd.teamA.outcome||(rd.teamA.scored?'goal':'saved')});
    if(rd.teamB)kicks.push({side:'B',...rd.teamB,outcome:rd.teamB.outcome||(rd.teamB.scored?'goal':'saved')});
  });
  // goal-mouth overlay
  let pen=document.getElementById('p2dPen');if(pen)pen.remove();
  pen=document.createElement('div');pen.id='p2dPen';pen.className='p2d-pen';
  const gkName=tid=>{const s=(T[tid]&&T[tid].s&&T[tid].s.GK)||[];return s[0]||'Goalkeeper';};
  const kitA=p2dKitStyle(r.tA,P2D.kitA),kitB=p2dKitStyle(r.tB,P2D.kitB);
  // Penalty SCOREBOARD in this edition's broadcast style (same template as the live scorebar).
  const isWC=!(advSim&&advSim.qualRef);
  const sbClass='p2d-sb-'+(!isWC?'basic':({'2018':'2018','2022':'2022','2026':'2026','2034':'2034','2038':'2038','2042':'2042','2046':'2046','2050':'2050','2054':'2054','2058':'2058'}[state.wcYear]||'alt'));
  const fr=typeof advScoreColors==='function'?advScoreColors(r.tA,r.tB):['#ff4f87','#ff6b35','#42e8d1','#7868ff'];
  const useAbbr=(state.settings&&state.settings.scoreboardNames)==='abbr';
  const labelA=useAbbr?r.tA:T[r.tA].n,labelB=useAbbr?r.tB:T[r.tB].n;
  pen.innerHTML=`<div class="p2d-scorebar p2d-pen-board ${sbClass}" style="--ka:${kitA.p};--kb:${kitB.p}">
      <div class="p2d-sb-comp">PENALTY SHOOTOUT</div>
      <div class="p2d-sb-line"><div class="p2d-sb-frame" style="--f1:${fr[0]};--f2:${fr[1]};--f3:${fr[2]};--f4:${fr[3]}">
        <div class="p2d-sb-strip">
          <div class="p2d-sb-team"><i style="--kit:${kitA.p}"></i><img src="${flagUrl(T[r.tA].f)}"><span>${labelA}</span></div>
          <b id="p2dPenScoreA" class="p2d-sb-num">0</b>
          <div class="p2d-sb-mark">\u{1F3AF}</div>
          <b id="p2dPenScoreB" class="p2d-sb-num">0</b>
          <div class="p2d-sb-team rev"><span>${labelB}</span><img src="${flagUrl(T[r.tB].f)}"><i style="--kit:${kitB.p}"></i></div>
        </div>
      </div></div>
    </div>
    <svg id="p2dPenSvg" viewBox="0 0 600 320" class="p2d-pen-svg"></svg>
    <div id="p2dPenKeeper" class="p2d-pen-keeper"></div>
    <div class="p2d-pen-track">
      <div class="p2d-pen-row"><span class="p2d-pen-team"><img src="${flagUrl(T[r.tA].f)}"><b>${T[r.tA].n}</b></span><div class="p2d-pen-pills" id="p2dPenRowA"></div></div>
      <div class="p2d-pen-row"><span class="p2d-pen-team"><img src="${flagUrl(T[r.tB].f)}"><b>${T[r.tB].n}</b></span><div class="p2d-pen-pills" id="p2dPenRowB"></div></div>
    </div>`;
  wrap.appendChild(pen);
  const psvg=document.getElementById('p2dPenSvg');
  // ── Stadium backdrop + perspective pitch ──
  psvg.appendChild(p2dEl('rect',{x:0,y:0,width:600,height:320,fill:'#07111f'}));
  psvg.appendChild(p2dEl('path',{d:'M0 320 L150 132 L450 132 L600 320 Z',fill:'#1a7a37'}));
  for(let y=150;y<320;y+=30)psvg.appendChild(p2dEl('line',{x1:60-(y-150)*1.1,y1:y,x2:540+(y-150)*1.1,y2:y,stroke:'rgba(255,255,255,.08)','stroke-width':2}));
  // ── Goal: posts, crossbar, and a proper diamond net ──
  const GL=150,GR=450,GT=30,GB=158,GBACKT=44,GBACKB=120,GBL=176,GBR=424; // front + back (depth)
  // net side/top depth panels
  psvg.appendChild(p2dEl('polygon',{points:`${GL},${GT} ${GBL},${GBACKT} ${GBL},${GBACKB} ${GL},${GB}`,fill:'rgba(220,235,255,.05)'}));
  psvg.appendChild(p2dEl('polygon',{points:`${GR},${GT} ${GBR},${GBACKT} ${GBR},${GBACKB} ${GR},${GB}`,fill:'rgba(220,235,255,.05)'}));
  psvg.appendChild(p2dEl('polygon',{points:`${GL},${GT} ${GBL},${GBACKT} ${GBR},${GBACKT} ${GR},${GT}`,fill:'rgba(220,235,255,.07)'}));
  psvg.appendChild(p2dEl('rect',{x:GBL,y:GBACKT,width:GBR-GBL,height:GBACKB-GBACKT,fill:'rgba(215,235,255,.04)'}));
  // diamond mesh on the back of the net
  const mesh='rgba(255,255,255,.16)';
  for(let gx=GBL;gx<=GBR;gx+=14)psvg.appendChild(p2dEl('line',{x1:gx,y1:GBACKT,x2:gx,y2:GBACKB,stroke:mesh,'stroke-width':.7}));
  for(let gy=GBACKT;gy<=GBACKB;gy+=12)psvg.appendChild(p2dEl('line',{x1:GBL,y1:gy,x2:GBR,y2:gy,stroke:mesh,'stroke-width':.7}));
  // frame
  psvg.appendChild(p2dEl('line',{x1:GL,y1:GT,x2:GR,y2:GT,stroke:'#fff','stroke-width':6,'stroke-linecap':'round'}));
  psvg.appendChild(p2dEl('line',{x1:GL,y1:GT,x2:GL,y2:GB,stroke:'#fff','stroke-width':6,'stroke-linecap':'round'}));
  psvg.appendChild(p2dEl('line',{x1:GR,y1:GT,x2:GR,y2:GB,stroke:'#fff','stroke-width':6,'stroke-linecap':'round'}));
  psvg.appendChild(p2dEl('circle',{cx:300,cy:272,r:5,fill:'#fff'}));// spot
  // ── Keeper (built facing the shooter; animated via transform) ──
  const keeper=p2dEl('g',{id:'p2dPenGK'});
  keeper.appendChild(p2dEl('circle',{id:'p2dGKhead',cx:300,cy:84,r:12,fill:'#f1b98b'}));
  keeper.appendChild(p2dEl('rect',{id:'p2dGKbody',x:285,y:95,width:30,height:44,rx:10,fill:'#15803d',stroke:'#ffd54a','stroke-width':3}));
  const armL=p2dEl('line',{id:'p2dGKarmL',x1:288,y1:104,x2:262,y2:120,stroke:'#15803d','stroke-width':8,'stroke-linecap':'round'});
  const armR=p2dEl('line',{id:'p2dGKarmR',x1:312,y1:104,x2:338,y2:120,stroke:'#15803d','stroke-width':8,'stroke-linecap':'round'});
  keeper.appendChild(armL);keeper.appendChild(armR);
  keeper.appendChild(p2dEl('line',{x1:294,y1:138,x2:288,y2:160,stroke:'#111827','stroke-width':7,'stroke-linecap':'round'}));
  keeper.appendChild(p2dEl('line',{x1:306,y1:138,x2:312,y2:160,stroke:'#111827','stroke-width':7,'stroke-linecap':'round'}));
  psvg.appendChild(keeper);
  const kicker=p2dEl('g',{id:'p2dPenKicker'});kicker.appendChild(p2dEl('circle',{cx:255,cy:244,r:11,fill:'#e6b184'}));kicker.appendChild(p2dEl('rect',{id:'p2dKickBody',x:243,y:254,width:24,height:38,rx:7,fill:'#d4a843',stroke:'#fff','stroke-width':2}));kicker.appendChild(p2dEl('line',{id:'p2dKickLeg',x1:255,y1:290,x2:247,y2:314,stroke:'#111827','stroke-width':7,'stroke-linecap':'round'}));kicker.appendChild(p2dEl('line',{x1:261,y1:290,x2:275,y2:310,stroke:'#111827','stroke-width':7,'stroke-linecap':'round'}));psvg.appendChild(kicker);
  const pball=p2dEl('circle',{id:'p2dPenBall',cx:300,cy:272,r:9,fill:'#fff',stroke:'#111','stroke-width':2});psvg.appendChild(pball);

  // shot placement zones (x across the goal mouth, y high/low)
  const ZONE_X={'-1':192,'0':300,'1':408},ZONE_HI=62,ZONE_LO=132;
  // keeper reach pose per guessed zone (whole-body dive; transform-origin set via CSS)
  const gkPose=(zone,low)=>{
    if(zone===0)return low?`translateY(8px) scaleX(1.25)`:`translateY(-16px) scaleY(1.12)`;
    const s=zone,x=s*112,y=low?20:-26,rot=s*(low?54:32);
    return `translate(${x}px,${y}px) rotate(${rot}deg)`;
  };

  let i=0,sA=0,sB=0;
  const gkBody=document.getElementById('p2dGKbody'),gkArmL=document.getElementById('p2dGKarmL'),gkArmR=document.getElementById('p2dGKarmR'),kickBody=document.getElementById('p2dKickBody'),keeperPlate=document.getElementById('p2dPenKeeper');
  // GK shirt readably distinct from the kicker: use the team's secondary tone.
  const gkShirt=kit=>kit.s&&kit.s.toLowerCase()!=='#f8fafc'?kit.s:kit.p;
  const next=()=>{
    if(!p2dAlive()){return;}
    if(i>=kicks.length){
      const w=r.penA>r.penB?T[r.tA].n:T[r.tB].n;
      p2dOverlay('SHOOTOUT WINNER',w,'#4ecdc4',4,true);
      const rc=document.getElementById('advResumeControls')||document.getElementById('advControls');rc.innerHTML=`<button onclick="advFinishAndClose()" style="padding:10px 28px;border:none;border-radius:6px;background:#d4a843;color:#1a1a2e;cursor:pointer;font-family:Bebas Neue;font-size:14px;letter-spacing:1px">CLOSE & SAVE</button>`;
      return;
    }
    const k=kicks[i++];
    // Team-coloured kits: kicker wears the shooting side's shirt, keeper the defending side's.
    const shootTid=k.side==='A'?r.tA:r.tB,defTid=k.side==='A'?r.tB:r.tA;
    const shootKit=k.side==='A'?kitA:kitB,defKit=k.side==='A'?kitB:kitA;
    if(kickBody){kickBody.setAttribute('fill',shootKit.p);kickBody.setAttribute('stroke',shootKit.s);}
    const gkc=gkShirt(defKit);if(gkBody){gkBody.setAttribute('fill',gkc);gkBody.setAttribute('stroke',defKit.p);}
    if(gkArmL)gkArmL.setAttribute('stroke',gkc);if(gkArmR)gkArmR.setAttribute('stroke',gkc);
    const keeperNm=gkName(defTid);
    if(keeperPlate)keeperPlate.innerHTML=`<img src="${flagUrl(T[shootTid].f)}"> ⚽ <b>${k.player}</b> ${k.stutter?'uses a stutter run-up':'steps up to shoot'}`;
    keeper.style.transition='none';keeper.style.transformOrigin='300px 110px';keeper.style.transform='';
    kicker.style.transform='';pball.style.transition='none';pball.setAttribute('cx',300);pball.setAttribute('cy',272);pball.setAttribute('opacity',1);
    void psvg.getBBox();
    const outcome=k.outcome||(k.scored?'goal':'saved');
    const shotZone=Number.isFinite(k.shotZone)?k.shotZone:[-1,0,1][Math.floor(Math.random()*3)];
    const low=k.low!=null?!!k.low:Math.random()<.55;
    let gkZone=Number.isFinite(k.keeperZone)?k.keeperZone:null;
    if(gkZone==null){
      if(outcome==='saved')gkZone=shotZone;
      else{const others=[-1,0,1].filter(z=>z!==shotZone);gkZone=others[Math.floor(Math.random()*others.length)];}
    }
    const gkLow=k.keeperLow!=null?!!k.keeperLow:(outcome==='saved'?low:Math.random()<.5);
    const pace=p2dPenaltyPace();
    const dur=1250/pace;
    let tx=ZONE_X[shotZone+''],ty=low?ZONE_LO:ZONE_HI;
    if(outcome==='inside_post'){tx=shotZone<0?GL+8:GR-8;ty=low?ZONE_LO:76;}
    else if(outcome==='top_corner'||outcome==='roof_net'){ty=outcome==='roof_net'?GT+18:ZONE_HI;tx=shotZone===0?300:(shotZone<0?GL+34:GR-34);}
    else if(outcome==='bottom_corner'){ty=GB-16;tx=shotZone===0?300:(shotZone<0?GL+42:GR-42);}
    else if(outcome==='keeper_close_goal'){tx=ZONE_X[shotZone+''];ty=low?ZONE_LO:ZONE_HI;}
    else if(outcome==='panenka'){tx=300;ty=88;}
    else if(outcome==='crossbar'){ty=GT;tx=220+Math.random()*160;}
    else if(outcome==='post'){tx=shotZone<0?GL:GR;ty=75+Math.random()*72;}
    else if(outcome==='wide'||outcome==='dragged_wide'){tx=shotZone<0?GL-36:GR+36;ty=72+Math.random()*65;}
    else if(outcome==='over'||outcome==='skied'){tx=235+Math.random()*130;ty=outcome==='skied'?GT-48:GT-24;}
    // run-up + plant
    const runFrames=k.stutter?[{transform:'translate(0,0)'},{transform:'translate(16px,-3px)'},{transform:'translate(18px,-3px)'},{transform:'translate(31px,-6px)'},{transform:'translate(40px,-2px) rotate(-7deg)'}]:[{transform:'translate(0,0)'},{transform:'translate(30px,-6px)'},{transform:'translate(40px,-2px) rotate(-7deg)'}];
    kicker.animate(runFrames,{duration:dur*(k.stutter?0.68:.5),fill:'forwards',easing:k.stutter?'cubic-bezier(.2,.7,.2,1)':'ease-in'});
    // keeper dives (slightly after the strike, like a real reaction)
    setTimeout(()=>{
      if(!p2dAlive())return;
      keeper.style.transition=`transform ${dur*.55}ms cubic-bezier(.2,.85,.25,1)`;
      keeper.style.transform=gkPose(gkZone,gkLow);
    },dur*.32);
    // ball flight
    pball.style.transition='none';
    setTimeout(()=>{
      if(!p2dAlive())return;
      pball.style.transition=`cx ${dur*.6}ms cubic-bezier(.15,.7,.2,1), cy ${dur*.6}ms cubic-bezier(.15,.7,.2,1)`;
      if(k.scored||outcome!=='saved'){pball.setAttribute('cx',tx);pball.setAttribute('cy',ty);
        if(outcome==='crossbar'||outcome==='post')setTimeout(()=>{if(!p2dAlive())return;pball.style.transition=`cx ${dur*.28}ms ease-out, cy ${dur*.28}ms ease-out`;pball.setAttribute('cx',tx+(outcome==='post'?(shotZone<0?80:-80):(Math.random()-.5)*85));pball.setAttribute('cy',ty+105);},dur*.62);
        if(k.scored&&k.keeperAlmost)setTimeout(()=>{if(!p2dAlive())return;p2dFlash(keeper,'#fde68a');},dur*.56);
      }else{
        // saved: ball goes to the zone, keeper is there → parry away
        pball.setAttribute('cx',tx);pball.setAttribute('cy',ty+6);
        setTimeout(()=>{if(!p2dAlive())return;pball.style.transition=`cx ${dur*.3}ms ease-out, cy ${dur*.3}ms ease-out`;pball.setAttribute('cx',tx+shotZone*60-30);pball.setAttribute('cy',ty+70);},dur*.6);
      }
    },dur*.42);
    setTimeout(()=>{
      if(!p2dAlive())return;
      if(k.scored){if(k.side==='A')sA++;else sB++;p2dGoalFlash(1);if(k.keeperAlmost||outcome==='keeper_close_goal')p2dNotice('SCORED!','Keeper almost got there','green');}
      else if(outcome==='crossbar')p2dNotice('OFF THE BAR!','The penalty crashes off the crossbar','red');
      else if(outcome==='post')p2dNotice('OFF THE POST!','The penalty cannons back out','red');
      else if(outcome==='wide'||outcome==='dragged_wide')p2dNotice('WIDE!','The penalty misses the goal entirely','red');
      else if(outcome==='over'||outcome==='skied')p2dNotice(outcome==='skied'?'SKIED!':'OVER!','The penalty sails over the crossbar','red');
      else p2dNotice('SAVED!','🧤 '+keeperNm+' ('+T[defTid].n+')','red');
      const elA=document.getElementById('p2dPenScoreA'),elB=document.getElementById('p2dPenScoreB');if(elA)elA.textContent=sA;if(elB)elB.textContent=sB;
      const row=document.getElementById(k.side==='A'?'p2dPenRowA':'p2dPenRowB');
      if(row){const pill=document.createElement('span');pill.className='p2d-pen-pill '+(k.scored?'sc':'ms');pill.title=k.player+' — '+(k.scored?'scored':outcome);pill.textContent=k.scored?'✓':'✗';row.appendChild(pill);}
      setTimeout(next,850/p2dPenaltyPace());
    },dur*1.05);
  };
  setTimeout(next,900/p2dPenaltyPace());
}

// ═══ VIEW TOGGLE / TEARDOWN ═══
function pitch2dSetView(v){
  if(!advSim)return;
  advSim.view=v;
  if(state.settings)state.settings.liveView=v;
  const fw=document.getElementById('advFeedWrap'),pw=document.getElementById('advPitchWrap');
  const bf=document.getElementById('p2dTabFeed'),bp=document.getElementById('p2dTabPitch');
  const sb=document.querySelector('.asb');if(sb){sb.classList.toggle('asb-pitch',v==='pitch');sb.classList.toggle('asb-feed',v!=='pitch');}
  if(v==='pitch'){
    if(fw)fw.style.display='none';if(pw)pw.style.display='block';
    if(bp)bp.classList.add('active');if(bf)bf.classList.remove('active');
    if(!document.getElementById('p2dSvg'))pitch2dInit();
  }else{
    if(fw)fw.style.display='block';if(pw)pw.style.display='none';
    if(bf)bf.classList.add('active');if(bp)bp.classList.remove('active');
    pitch2dTeardown();
  }
  if(typeof advUpdateViewControls==='function')advUpdateViewControls();
  if(!advSim.paused&&!advSim.waitingResume&&!advSim.done){clearTimeout(advTimer);advTimer=setTimeout(advSimTick,advTickDelay());}
}
function pitch2dTeardown(){
  if(P2D&&P2D.raf)cancelAnimationFrame(P2D.raf);
  const pw=document.getElementById('advPitchWrap');
  if(pw)pw.querySelectorAll('#p2dSvg,#p2dOverlay,#p2dTicker,#p2dNotice,#p2dHud,.p2d-styles,#p2dPen,#p2dEndStats').forEach(n=>n.remove());
  P2D=null;
}
