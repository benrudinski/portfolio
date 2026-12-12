/* ═══════════════════════════════════════════════════════════════════════
   SCOREBOARD STUDIO  (js/scoreboard.js)
   ───────────────────────────────────────────────────────────────────────
   Design your own broadcast scoreboards (colors, fonts, shapes, badges,
   logos, patterns…), save them as reusable templates, and ASSIGN a board
   to each tournament (World Cup editions, Super Cup, historic editions…).
   Every match full-time board across the app (showMatchModal) is rendered
   through sbRenderBoard(), so the assigned/active design is used everywhere.

   Storage:
     wcsim_scoreboards_v1   → array of board configs (templates)
     wcsim_sb_assign_v1     → { tournamentKey : boardId }   (assignments)
     wcsim_sb_active_v1     → boardId | ''   (session/global override "chosen
                              before you start" — wins over assignments)
   Loads after ui.js.  Only globals + one function are exported to ui.js:
     sbRenderBoard, sbResolveConfig, renderScoreboards, and the sb* editor
     actions used by inline onclick handlers.
   ═══════════════════════════════════════════════════════════════════════ */
(function(){
'use strict';

const LS_BOARDS='wcsim_scoreboards_v1', LS_ASSIGN='wcsim_sb_assign_v1', LS_ACTIVE='wcsim_sb_active_v1';

/* ── Font library (all already loaded via index.html <head> + css/fonts.css,
      plus web-safe families) ──────────────────────────────────────────── */
const SB_FONTS=[
  {v:"'Bebas Neue',sans-serif",       l:'Bebas Neue'},
  {v:"'IBM Plex Sans',sans-serif",    l:'IBM Plex Sans'},
  {v:"'Eurostile Ext','Bebas Neue',sans-serif", l:'Eurostile Extended'},
  {v:"'Microgramma Ext','Bebas Neue',sans-serif",l:'Microgramma'},
  {v:"'Osiris','Bebas Neue',sans-serif",l:'Osiris'},
  {v:"Impact,'Arial Black',sans-serif",l:'Impact'},
  {v:"'Arial Black',Arial,sans-serif", l:'Arial Black'},
  {v:"Arial,Helvetica,sans-serif",     l:'Arial'},
  {v:"'Trebuchet MS',sans-serif",      l:'Trebuchet MS'},
  {v:"Tahoma,Geneva,sans-serif",       l:'Tahoma'},
  {v:"Verdana,Geneva,sans-serif",      l:'Verdana'},
  {v:"Georgia,serif",                  l:'Georgia'},
  {v:"'Times New Roman',Times,serif",  l:'Times New Roman'},
  {v:"'Palatino Linotype','Book Antiqua',serif",l:'Palatino'},
  {v:"Garamond,'Times New Roman',serif",l:'Garamond'},
  {v:"'Courier New',Courier,monospace",l:'Courier'},
  {v:"'Lucida Console',Monaco,monospace",l:'Lucida Console'},
  {v:"'Comic Sans MS',cursive",        l:'Comic Sans'},
  {v:"system-ui,-apple-system,sans-serif",l:'System UI'}
];

const SB_PATTERNS=['none','stripes','dots','grid','chevron','vignette','noise'];
const SB_BADGE_SHAPES=['rounded','square','circle','pill','shield','hexagon','diamond'];
const SB_EMBLEMS=['wc','trophy','custom','none'];

/* ── The full config schema + built-in "Classic" default (mirrors the
      current .match-broadcast-board look so nothing regresses) ────────── */
function sbDefault(){return{
  id:'classic', name:'Classic Broadcast', builtin:true,
  // BOARD
  bgType:'gradient', bgColor1:'#201d34', bgColor2:'#09090d', bgAngle:160,
  pattern:'none', patternColor:'#ffffff', patternOpacity:12,
  radius:0, borderWidth:0, borderColor:'#d4a843', glowColor:'#000000', glowSize:0,
  // STATUS PILL
  showStatus:true, statusText:'FULL TIME', statusBg:'#d4a843', statusColor:'#111111',
  statusFont:"'Bebas Neue',sans-serif",
  // TEAM NAMES
  nameFont:"'Bebas Neue',sans-serif", nameSize:22, nameColor:'#ffffff',
  nameSpacing:1, nameTransform:'none', nameWeight:'400',
  // SCORE BOX
  scoreBg:'#000000', scoreColor:'#ffffff', scoreFont:"'Bebas Neue',sans-serif",
  scoreSize:44, scoreRadius:5, scoreBorderWidth:0, scoreBorderColor:'#d4a843',
  // BADGES
  badgePos:'outer', badgeShape:'rounded', badgeSize:48,
  badgeBorderWidth:2, badgeBorderColor:'#ffffff',
  // CENTER EMBLEM
  emblem:'wc', emblemCustom:'⚽', emblemSize:32,
  // SUMMARY BAR
  showSummary:true, summaryLabel:'SUMMARY', summaryBg:'#e6e6e6',
  summaryHeadColor:'#8b6c25', summaryTextColor:'#181818',
  accent:'#d4a843'
};}

/* ── Preset gallery — each is a full config the user can start from ──── */
function sbPresets(){
  const P=(o)=>Object.assign(sbDefault(),o);
  return [
    P({id:'classic',name:'Classic Broadcast',builtin:true}),
    P({id:'neon',name:'Neon Night',builtin:true,bgType:'gradient',bgColor1:'#0a0020',bgColor2:'#12002e',bgAngle:150,
       pattern:'grid',patternColor:'#ff2bd6',patternOpacity:16,borderWidth:2,borderColor:'#00e5ff',glowColor:'#ff2bd6',glowSize:22,
       statusBg:'#00e5ff',statusColor:'#04121a',nameColor:'#ffffff',nameFont:"'Eurostile Ext','Bebas Neue',sans-serif",
       scoreBg:'#12002e',scoreColor:'#00e5ff',scoreBorderWidth:2,scoreBorderColor:'#ff2bd6',scoreRadius:10,
       badgeShape:'hexagon',badgeBorderColor:'#00e5ff',emblem:'custom',emblemCustom:'✦',
       summaryBg:'#160033',summaryHeadColor:'#00e5ff',summaryTextColor:'#e7d9ff',accent:'#00e5ff'}),
    P({id:'goldcup',name:'Golden Trophy',builtin:true,bgType:'gradient',bgColor1:'#2a1e05',bgColor2:'#0d0a02',bgAngle:165,
       pattern:'vignette',patternColor:'#ffcf5c',patternOpacity:18,borderWidth:2,borderColor:'#f6dd88',glowColor:'#c69224',glowSize:14,
       statusBg:'#f6dd88',statusColor:'#3a2a05',statusFont:"'Microgramma Ext','Bebas Neue',sans-serif",
       nameFont:"'Microgramma Ext','Bebas Neue',sans-serif",nameColor:'#ffe9a8',
       scoreBg:'#120d02',scoreColor:'#f6dd88',scoreBorderWidth:2,scoreBorderColor:'#c69224',scoreRadius:6,
       badgeShape:'shield',badgeBorderColor:'#f6dd88',emblem:'trophy',
       summaryBg:'#efe4c4',summaryHeadColor:'#8b6c25',summaryTextColor:'#2c2410',accent:'#f6dd88'}),
    P({id:'terrace',name:'Terrace Green',builtin:true,bgType:'gradient',bgColor1:'#04140a',bgColor2:'#02160c',bgAngle:180,
       pattern:'stripes',patternColor:'#3ddc84',patternOpacity:10,borderWidth:0,glowColor:'#000000',glowSize:0,
       statusBg:'#3ddc84',statusColor:'#04140a',nameFont:"'Arial Black',Arial,sans-serif",nameColor:'#ffffff',nameSize:20,
       scoreBg:'#02110a',scoreColor:'#3ddc84',scoreRadius:4,badgeShape:'circle',badgeBorderColor:'#3ddc84',
       emblem:'none',summaryBg:'#e2efe6',summaryHeadColor:'#1f6b3d',summaryTextColor:'#12281c',accent:'#3ddc84'}),
    P({id:'minimal',name:'Minimal White',builtin:true,bgType:'solid',bgColor1:'#f4f4f6',bgColor2:'#f4f4f6',
       pattern:'none',borderWidth:1,borderColor:'#dcdce2',glowColor:'#000000',glowSize:0,
       showStatus:true,statusBg:'#111111',statusColor:'#ffffff',statusFont:"'IBM Plex Sans',sans-serif",
       nameFont:"'IBM Plex Sans',sans-serif",nameColor:'#111111',nameSize:19,nameWeight:'700',
       scoreBg:'#111111',scoreColor:'#ffffff',scoreFont:"'IBM Plex Sans',sans-serif",scoreSize:38,scoreRadius:8,
       badgeShape:'square',badgeBorderColor:'#dcdce2',badgeBorderWidth:1,emblem:'none',
       summaryBg:'#ffffff',summaryHeadColor:'#888888',summaryTextColor:'#333333',accent:'#111111'}),
    P({id:'retro',name:'Retro Teletext',builtin:true,bgType:'solid',bgColor1:'#04124a',bgColor2:'#04124a',
       pattern:'grid',patternColor:'#2b64ff',patternOpacity:22,borderWidth:3,borderColor:'#ffd000',glowColor:'#000000',glowSize:0,radius:2,
       statusBg:'#ffd000',statusColor:'#04124a',statusFont:"'Courier New',monospace",
       nameFont:"'Courier New',Courier,monospace",nameColor:'#ffd000',nameSize:20,nameWeight:'700',nameTransform:'uppercase',
       scoreBg:'#020a2e',scoreColor:'#00ff66',scoreFont:"'Courier New',monospace",scoreSize:40,scoreRadius:0,scoreBorderWidth:2,scoreBorderColor:'#00ff66',
       badgeShape:'square',badgeBorderColor:'#ffd000',emblem:'custom',emblemCustom:'▮',
       summaryBg:'#020a2e',summaryHeadColor:'#ffd000',summaryTextColor:'#8fd0ff',accent:'#ffd000'}),
    P({id:'crimson',name:'Crimson TV',builtin:true,bgType:'gradient',bgColor1:'#2b0410',bgColor2:'#0c0206',bgAngle:150,
       pattern:'chevron',patternColor:'#ff3b5c',patternOpacity:12,borderWidth:0,glowColor:'#ff2b4d',glowSize:16,
       statusBg:'#ff3b5c',statusColor:'#ffffff',nameFont:"'Trebuchet MS',sans-serif",nameColor:'#ffffff',
       scoreBg:'#12060a',scoreColor:'#ff3b5c',scoreRadius:12,badgeShape:'diamond',badgeBorderColor:'#ff3b5c',
       emblem:'custom',emblemCustom:'★',summaryBg:'#efdadd',summaryHeadColor:'#a01730',summaryTextColor:'#2a0d12',accent:'#ff3b5c'})
  ];
}

/* ── Persistence ─────────────────────────────────────────────────────── */
function sbRead(k,fb){try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb;}catch(e){return fb;}}
function sbWrite(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){console.warn('scoreboard save failed',e);return false;}}

function sbAll(){
  let list=sbRead(LS_BOARDS,null);
  if(!Array.isArray(list)||!list.length){ list=sbPresets(); sbWrite(LS_BOARDS,list); }
  return list;
}
function sbSaveAll(list){ sbWrite(LS_BOARDS,list); }
function sbGet(id){ return sbAll().find(b=>b.id===id)||null; }
function sbAssignMap(){ return sbRead(LS_ASSIGN,{})||{}; }
function sbActiveId(){ return sbRead(LS_ACTIVE,'')||''; }

/* ── Tournament registry (for the assignment table + pre-start picker) ── */
function sbTournaments(){
  const list=[];
  const eds=(typeof WC_EDITIONS!=='undefined'&&WC_EDITIONS)||{};
  Object.keys(eds).map(Number).filter(y=>!isNaN(y)).sort((a,b)=>a-b).forEach(y=>{
    const ed=eds[y]||{}; const nm=(ed.name||('FIFA World Cup '+y)).replace(/™/g,'');
    const hist=typeof WC_HISTORIC_GROUPS!=='undefined'&&WC_HISTORIC_GROUPS[y];
    list.push({key:'wc-'+y, label:nm, sub:hist?'32-team historic edition':'World Cup finals', year:y});
  });
  list.push({key:'supercup', label:'World Cup Super Cup', sub:'256-team knockout'});
  return list;
}
/* Derive the tournament key for the CURRENT context (or a given result). */
function sbCurrentKey(r){
  if(r&&r.sc256)return 'supercup';
  if(typeof state!=='undefined'&&state){
    if((state.wcFormat||48)===256)return 'supercup';
    if(state.wcYear)return 'wc-'+state.wcYear;
  }
  return 'wc-2026';
}
/* Resolve which board config to render, in priority order:
     1. active/global override (chosen "before you start")
     2. the assignment for this tournament
     3. the Classic default                                               */
function sbResolveConfig(r){
  const active=sbActiveId();
  if(active){const c=sbGet(active); if(c)return c;}
  const key=sbCurrentKey(r);
  const asn=sbAssignMap();
  if(asn[key]){const c=sbGet(asn[key]); if(c)return c;}
  return sbGet('classic')||sbDefault();
}

/* ── Utilities ───────────────────────────────────────────────────────── */
function sbEsc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function sbUid(){return 'sb'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function sbIsCrest(url){return /premierleague\.com|wikimedia\.org|wikipedia\.org|football-logos|\.svg(\?|$)|club/i.test(url||'');}

/* ── BOARD RENDER — the heart of the feature ─────────────────────────── */
/* Builds the CSS custom-property style string that css/scoreboard.css reads. */
function sbStyleVars(cfg){
  const c=Object.assign(sbDefault(),cfg||{});
  const bg=c.bgType==='solid'?c.bgColor1:`linear-gradient(${c.bgAngle}deg,${c.bgColor1},${c.bgColor2})`;
  const glow=c.glowSize>0?`0 0 ${c.glowSize}px ${c.glowColor}`:'none';
  const patOp=Math.max(0,Math.min(100,c.patternOpacity))/100;
  const v={
    '--sb-bg':bg,'--sb-radius':c.radius+'px','--sb-border':`${c.borderWidth}px solid ${c.borderColor}`,
    '--sb-glow':glow,'--sb-pat-color':c.patternColor,'--sb-pat-op':patOp,
    '--sb-status-bg':c.statusBg,'--sb-status-color':c.statusColor,'--sb-status-font':c.statusFont,
    '--sb-name-font':c.nameFont,'--sb-name-size':c.nameSize+'px','--sb-name-color':c.nameColor,
    '--sb-name-spacing':c.nameSpacing+'px','--sb-name-transform':c.nameTransform,'--sb-name-weight':c.nameWeight,
    '--sb-score-bg':c.scoreBg,'--sb-score-color':c.scoreColor,'--sb-score-font':c.scoreFont,
    '--sb-score-size':c.scoreSize+'px','--sb-score-radius':c.scoreRadius+'px',
    '--sb-score-border':`${c.scoreBorderWidth}px solid ${c.scoreBorderColor}`,
    '--sb-badge-size':c.badgeSize+'px','--sb-badge-border':`${c.badgeBorderWidth}px solid ${c.badgeBorderColor}`,
    '--sb-emblem-size':c.emblemSize+'px',
    '--sb-summary-bg':c.summaryBg,'--sb-summary-head':c.summaryHeadColor,'--sb-summary-text':c.summaryTextColor,
    '--sb-accent':c.accent
  };
  return Object.entries(v).map(([k,val])=>`${k}:${val}`).join(';');
}

function sbBadgeHTML(flagVal){
  const url=(typeof flagUrl==='function')?flagUrl(flagVal):flagVal;
  const fit=sbIsCrest(url)?'contain':'cover';
  return `<span class="sb-badge" style="background-image:url('${sbEsc(url)}');background-size:${fit}"></span>`;
}
function sbEmblemHTML(cfg,r){
  const c=Object.assign(sbDefault(),cfg||{});
  if(c.emblem==='none')return '<span class="sb-emblem sb-emblem-gap"></span>';
  if(c.emblem==='trophy')return `<span class="sb-emblem">${typeof ASB_TROPHY!=='undefined'?ASB_TROPHY:'🏆'}</span>`;
  if(c.emblem==='custom')return `<span class="sb-emblem sb-emblem-txt">${sbEsc(c.emblemCustom||'⚽')}</span>`;
  // 'wc' → active edition logo
  const yr=(r&&r._yr)||(typeof state!=='undefined'&&state.wcYear)||2026;
  return `<span class="sb-emblem">${typeof wcEditionMark==='function'?wcEditionMark(yr,'sb-emblem-logo'):'🏆'}</span>`;
}

/* Main entry — returns the full board markup for a result `r`.
   cfg optional; if omitted it is resolved from assignments/active. */
function sbRenderBoard(r,cfg){
  cfg=cfg||sbResolveConfig(r);
  const c=Object.assign(sbDefault(),cfg||{});
  const teamsrc=(typeof T!=='undefined'&&T)||{};
  const tA=teamsrc[r.tA]||{n:r.tA,f:'xx'}, tB=teamsrc[r.tB]||{n:r.tB,f:'xx'};
  const status=(r._status)||c.statusText||'FULL TIME';
  const sub=r.comp||r.stadium||'FINAL SCORE';
  const badgeA=c.badgePos!=='none'?sbBadgeHTML(tA.f):'';
  const badgeB=c.badgePos!=='none'?sbBadgeHTML(tB.f):'';
  const nameA=`<strong class="sb-name">${sbEsc(tA.n)}</strong>`;
  const nameB=`<strong class="sb-name">${sbEsc(tB.n)}</strong>`;
  // outer: badge on the far side of the name; inner: badge next to the score
  const sideA = c.badgePos==='inner' ? nameA+badgeA : badgeA+nameA;
  const sideB = c.badgePos==='inner' ? badgeB+nameB : nameB+badgeB;
  let summA='',summB='';
  if(c.showSummary&&typeof matchSideSummaryHTML==='function'){
    summA=matchSideSummaryHTML(r,r.tA,'left',true)||'<span>NO GOALS</span>';
    summB=matchSideSummaryHTML(r,r.tB,'right',true)||'<span>NO GOALS</span>';
  }
  const pens=(r.penA!=null)?`<div class="sb-pens">PENALTIES · ${r.penA} — ${r.penB}</div>`:'';
  const patClass=c.pattern&&c.pattern!=='none'?' sb-pat':'';
  return `<div class="sb-board${patClass}" data-pattern="${c.pattern}" data-badge-shape="${c.badgeShape}" data-emblem="${c.emblem}" style="${sbStyleVars(c)}">
    ${c.showStatus?`<div class="sb-status"><span>${sbEsc(status)}</span><b>${sbEsc(sub)}</b></div>`:''}
    <div class="sb-scoreline">
      <div class="sb-team">${sideA}</div>
      <div class="sb-score"><b>${r.gA}</b>${sbEmblemHTML(c,r)}<b>${r.gB}</b></div>
      <div class="sb-team right">${sideB}</div>
    </div>
    ${pens}
    ${c.showSummary?`<div class="sb-goals"><div>${summA}</div><strong>${sbEsc(c.summaryLabel||'SUMMARY')}</strong><div>${summB}</div></div>`:''}
  </div>`;
}

/* ── Sample result for previews in the designer ──────────────────────── */
function sbSampleResult(){
  const teamsrc=(typeof T!=='undefined'&&T)||{};
  const pick=(pref)=>pref.find(k=>teamsrc[k])||Object.keys(teamsrc)[0];
  const a=pick(['BRA','ARG','FRA','ESP','GER']), b=pick(['ENG','NED','POR','ITA','MEX']);
  const na=(teamsrc[a]&&teamsrc[a].s&&teamsrc[a].s.FWD&&teamsrc[a].s.FWD[0])||'Striker';
  const nb=(teamsrc[b]&&teamsrc[b].s&&teamsrc[b].s.FWD&&teamsrc[b].s.FWD[0])||'Forward';
  return {tA:a,tB:b,gA:2,gB:1,penA:null,penB:null,comp:'FIFA WORLD CUP FINAL',_status:'FULL TIME',
    events:[{type:'goal',team:a,player:na,min:24},{type:'goal',team:b,player:nb,min:58},{type:'goal',team:a,player:na,min:81}]};
}

/* ═══════════════════════════════════════════════════════════════════════
   DESIGNER UI
   ═══════════════════════════════════════════════════════════════════════ */
function sbWorking(){ // the config currently open in the editor
  if(!state.sbEditId)return null;
  return sbGet(state.sbEditId);
}
function sbRerender(){ if(typeof render==='function')render(); }
function sbRefreshPreview(){
  const box=document.getElementById('sbPreviewBox');
  const cfg=sbWorking(); if(!box||!cfg)return;
  box.innerHTML=sbRenderBoard(sbSampleResult(),cfg);
  if(typeof loadWikiPhotos==='function'){} // no-op; badges are divs
}

/* Mutate a field of the working template, persist, and update the preview. */
function sbField(key,val,structural){
  const list=sbAll(); const cfg=list.find(b=>b.id===state.sbEditId); if(!cfg)return;
  cfg[key]=val; sbSaveAll(list);
  if(structural)sbRerender(); else sbRefreshPreview();
}
function sbFieldNum(key,val,structural){ sbField(key,parseFloat(val),structural); }
function sbFieldBool(key,checked){ sbField(key,!!checked,true); }

/* Template list actions */
function sbNew(){
  const list=sbAll();
  const cfg=Object.assign(sbDefault(),{id:sbUid(),name:'My Scoreboard '+(list.filter(b=>!b.builtin).length+1),builtin:false});
  list.push(cfg); sbSaveAll(list); state.sbEditId=cfg.id; sbRerender();
}
function sbDuplicate(id){
  const list=sbAll(); const src=list.find(b=>b.id===id); if(!src)return;
  const cfg=Object.assign({},src,{id:sbUid(),name:src.name+' Copy',builtin:false});
  list.push(cfg); sbSaveAll(list); state.sbEditId=cfg.id; sbRerender();
}
function sbDelete(id){
  const src=sbGet(id);
  if(src&&src.builtin){ alert('Built-in presets can’t be deleted. Duplicate it to make an editable copy.'); return; }
  if(!confirm('Delete this scoreboard design?'))return;
  let list=sbAll().filter(b=>b.id!==id); sbSaveAll(list);
  // clean assignments/active pointing at it
  const asn=sbAssignMap(); let ch=false; Object.keys(asn).forEach(k=>{if(asn[k]===id){delete asn[k];ch=true;}}); if(ch)sbWrite(LS_ASSIGN,asn);
  if(sbActiveId()===id)sbWrite(LS_ACTIVE,'');
  if(state.sbEditId===id)state.sbEditId=null;
  sbRerender();
}
function sbRename(id,name){ const list=sbAll();const c=list.find(b=>b.id===id);if(c){c.name=name;sbSaveAll(list);} }
function sbEdit(id){ state.sbEditId=id; sbRerender(); }
function sbCloseEditor(){ state.sbEditId=null; sbRerender(); }
function sbApplyPreset(presetId){
  const list=sbAll(); const cfg=list.find(b=>b.id===state.sbEditId); const preset=sbPresets().find(p=>p.id===presetId);
  if(!cfg||!preset)return;
  const keep={id:cfg.id,name:cfg.name,builtin:cfg.builtin};
  Object.assign(cfg,preset,keep); sbSaveAll(list); sbRerender();
}
/* Assignment + active-board actions */
function sbAssign(key,id){ const asn=sbAssignMap(); if(id)asn[key]=id; else delete asn[key]; sbWrite(LS_ASSIGN,asn); sbRerender(); }
function sbSetActive(id){ sbWrite(LS_ACTIVE,id||''); sbRerender(); }

/* ── Control factory ─────────────────────────────────────────────────── */
function sbColor(label,key,val){
  return `<label class="sb-ctl sb-ctl-color"><span>${label}</span>
    <input type="color" value="${sbEsc(val)}" oninput="sbField('${key}',this.value)"></label>`;
}
function sbRange(label,key,val,min,max,step,unit){
  return `<label class="sb-ctl sb-ctl-range"><span>${label} <b id="sbv_${key}">${val}${unit||''}</b></span>
    <input type="range" min="${min}" max="${max}" step="${step||1}" value="${val}"
      oninput="document.getElementById('sbv_${key}').textContent=this.value+'${unit||''}';sbFieldNum('${key}',this.value)"></label>`;
}
function sbSelect(label,key,val,opts,structural){
  return `<label class="sb-ctl sb-ctl-select"><span>${label}</span>
    <select onchange="sbField('${key}',this.value${structural?',true':''})">${opts.map(o=>`<option value="${sbEsc(o.v)}" ${o.v===val?'selected':''}>${sbEsc(o.l)}</option>`).join('')}</select></label>`;
}
function sbText(label,key,val){
  return `<label class="sb-ctl sb-ctl-text"><span>${label}</span>
    <input type="text" value="${sbEsc(val)}" oninput="sbField('${key}',this.value)"></label>`;
}
function sbToggle(label,key,val){
  return `<label class="sb-ctl sb-ctl-toggle"><input type="checkbox" ${val?'checked':''} onchange="sbFieldBool('${key}',this.checked)"><span>${label}</span></label>`;
}
const sbFontOpts=()=>SB_FONTS.map(f=>({v:f.v,l:f.l}));
const sbCap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ── The editor page ─────────────────────────────────────────────────── */
function sbEditorHTML(cfg){
  const fonts=sbFontOpts();
  const section=(title,body)=>`<div class="sb-sec"><h4>${title}</h4><div class="sb-sec-body">${body}</div></div>`;
  return `<div class="sb-editor">
    <div class="sb-editor-head">
      <button class="sb-back" onclick="sbCloseEditor()">← ALL BOARDS</button>
      <input class="sb-name-input" type="text" value="${sbEsc(cfg.name)}" ${cfg.builtin?'readonly title="Built-in preset — duplicate to rename"':''}
        oninput="sbRename('${cfg.id}',this.value)">
      <div class="sb-editor-actions">
        <button onclick="sbDuplicate('${cfg.id}')">⧉ DUPLICATE</button>
        ${cfg.builtin?'':`<button class="sb-del" onclick="sbDelete('${cfg.id}')">🗑 DELETE</button>`}
      </div>
    </div>
    ${cfg.builtin?`<div class="sb-builtin-note">This is a built-in preset. Edits are saved, but <b>Duplicate</b> it if you want a clean personal copy.</div>`:''}
    <div class="sb-editor-grid">
      <div class="sb-controls">
        <div class="sb-preset-row"><span>Start from a preset:</span>${sbPresets().map(p=>`<button class="sb-preset-chip" onclick="sbApplyPreset('${p.id}')">${sbEsc(p.name)}</button>`).join('')}</div>
        ${section('🎨 Board',
          sbSelect('Background','bgType',cfg.bgType,[{v:'gradient',l:'Gradient'},{v:'solid',l:'Solid'}])+
          sbColor('Color 1','bgColor1',cfg.bgColor1)+
          sbColor('Color 2','bgColor2',cfg.bgColor2)+
          sbRange('Gradient angle','bgAngle',cfg.bgAngle,0,360,5,'°')+
          sbSelect('Pattern','pattern',cfg.pattern,SB_PATTERNS.map(p=>({v:p,l:sbCap(p)})))+
          sbColor('Pattern color','patternColor',cfg.patternColor)+
          sbRange('Pattern strength','patternOpacity',cfg.patternOpacity,0,60,2,'%')+
          sbRange('Corner radius','radius',cfg.radius,0,40,1,'px')+
          sbRange('Border width','borderWidth',cfg.borderWidth,0,8,1,'px')+
          sbColor('Border color','borderColor',cfg.borderColor)+
          sbColor('Glow color','glowColor',cfg.glowColor)+
          sbRange('Glow size','glowSize',cfg.glowSize,0,40,1,'px'))}
        ${section('🏷 Status pill',
          sbToggle('Show status pill','showStatus',cfg.showStatus)+
          sbText('Status text','statusText',cfg.statusText)+
          sbSelect('Status font','statusFont',cfg.statusFont,fonts)+
          sbColor('Pill color','statusBg',cfg.statusBg)+
          sbColor('Pill text','statusColor',cfg.statusColor))}
        ${section('🔤 Team names',
          sbSelect('Font','nameFont',cfg.nameFont,fonts)+
          sbRange('Size','nameSize',cfg.nameSize,12,40,1,'px')+
          sbColor('Color','nameColor',cfg.nameColor)+
          sbRange('Letter spacing','nameSpacing',cfg.nameSpacing,-2,8,.5,'px')+
          sbSelect('Weight','nameWeight',cfg.nameWeight,[{v:'300',l:'Light'},{v:'400',l:'Regular'},{v:'600',l:'Semibold'},{v:'700',l:'Bold'},{v:'900',l:'Black'}])+
          sbSelect('Case','nameTransform',cfg.nameTransform,[{v:'none',l:'Normal'},{v:'uppercase',l:'UPPERCASE'},{v:'lowercase',l:'lowercase'},{v:'capitalize',l:'Capitalize'}]))}
        ${section('🔢 Score box',
          sbColor('Box color','scoreBg',cfg.scoreBg)+
          sbColor('Number color','scoreColor',cfg.scoreColor)+
          sbSelect('Font','scoreFont',cfg.scoreFont,fonts)+
          sbRange('Number size','scoreSize',cfg.scoreSize,24,64,1,'px')+
          sbRange('Corner radius','scoreRadius',cfg.scoreRadius,0,30,1,'px')+
          sbRange('Border width','scoreBorderWidth',cfg.scoreBorderWidth,0,6,1,'px')+
          sbColor('Border color','scoreBorderColor',cfg.scoreBorderColor))}
        ${section('🛡 Team badges',
          sbSelect('Position','badgePos',cfg.badgePos,[{v:'outer',l:'Outside the name'},{v:'inner',l:'Beside the score'},{v:'none',l:'Hidden'}])+
          sbSelect('Shape','badgeShape',cfg.badgeShape,SB_BADGE_SHAPES.map(s=>({v:s,l:sbCap(s)})))+
          sbRange('Size','badgeSize',cfg.badgeSize,24,80,2,'px')+
          sbRange('Border width','badgeBorderWidth',cfg.badgeBorderWidth,0,6,1,'px')+
          sbColor('Border color','badgeBorderColor',cfg.badgeBorderColor))}
        ${section('🏆 Center emblem',
          sbSelect('Emblem','emblem',cfg.emblem,[{v:'wc',l:'World Cup logo (active edition)'},{v:'trophy',l:'Golden trophy'},{v:'custom',l:'Custom text / emoji'},{v:'none',l:'None'}])+
          sbText('Custom text / emoji','emblemCustom',cfg.emblemCustom)+
          sbRange('Size','emblemSize',cfg.emblemSize,16,64,2,'px'))}
        ${section('📋 Summary strip',
          sbToggle('Show goal summary strip','showSummary',cfg.showSummary)+
          sbText('Strip title','summaryLabel',cfg.summaryLabel)+
          sbColor('Strip background','summaryBg',cfg.summaryBg)+
          sbColor('Title color','summaryHeadColor',cfg.summaryHeadColor)+
          sbColor('Text color','summaryTextColor',cfg.summaryTextColor))}
      </div>
      <div class="sb-preview-col">
        <div class="sb-preview-sticky">
          <div class="sb-preview-label">LIVE PREVIEW</div>
          <div id="sbPreviewBox" class="sb-preview-box">${sbRenderBoard(sbSampleResult(),cfg)}</div>
          <div class="sb-preview-hint">This is exactly how full-time boards will look for any tournament this design is assigned to.</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ── Gallery + assignment page ───────────────────────────────────────── */
function sbGalleryHTML(){
  const list=sbAll(); const activeId=sbActiveId(); const asn=sbAssignMap();
  const card=(b)=>`<div class="sb-card ${activeId===b.id?'active':''}">
      <div class="sb-card-preview">${sbRenderBoard(sbSampleResult(),b)}</div>
      <div class="sb-card-foot">
        <div class="sb-card-name">${sbEsc(b.name)} ${b.builtin?'<em>preset</em>':''}</div>
        <div class="sb-card-btns">
          <button onclick="sbEdit('${b.id}')">✎ EDIT</button>
          <button onclick="sbDuplicate('${b.id}')">⧉</button>
          <button onclick="sbSetActive('${activeId===b.id?'':b.id}')" class="${activeId===b.id?'on':''}" title="Use this board everywhere right now">${activeId===b.id?'★ ACTIVE':'☆ USE NOW'}</button>
          ${b.builtin?'':`<button class="sb-del" onclick="sbDelete('${b.id}')">🗑</button>`}
        </div>
      </div>
    </div>`;
  const opts=(sel)=>`<option value="">— Default (Classic) —</option>`+list.map(b=>`<option value="${b.id}" ${sel===b.id?'selected':''}>${sbEsc(b.name)}</option>`).join('');
  const tours=sbTournaments();
  const assignRows=tours.map(t=>`<tr><td class="sb-assign-name"><b>${sbEsc(t.label)}</b><small>${sbEsc(t.sub||'')}</small></td>
      <td><select onchange="sbAssign('${t.key}',this.value)">${opts(asn[t.key]||'')}</select></td></tr>`).join('');
  return `<div class="sb-studio">
    <div class="sb-hero">
      <div><h2>SCOREBOARD STUDIO</h2><p>Design broadcast scoreboards — colors, fonts, shapes, badges &amp; logos — then assign one to each tournament, or flip on an <b>active</b> board to use everywhere right now.</p></div>
      <button class="sb-new" onclick="sbNew()">＋ NEW SCOREBOARD</button>
    </div>
    ${activeId?`<div class="sb-active-banner">★ Active override: <b>${sbEsc((sbGet(activeId)||{}).name||'—')}</b> is being used for <b>every</b> match right now. <button onclick="sbSetActive('')">Turn off</button></div>`:''}
    <div class="sb-gallery">${list.map(card).join('')}</div>
    <div class="sb-assign">
      <h3>ASSIGN BOARDS TO TOURNAMENTS</h3>
      <p class="sb-assign-sub">Pick the scoreboard each tournament uses. This is what “choose before you start” reads from — set it here (or on the SETTINGS pre-match card) and every match in that tournament uses your design.</p>
      <table class="sb-assign-table"><tbody>${assignRows}</tbody></table>
    </div>
  </div>`;
}

function renderScoreboards(){
  if(typeof state.sbEditId==='undefined')state.sbEditId=null;
  const cfg=state.sbEditId?sbGet(state.sbEditId):null;
  if(state.sbEditId&&!cfg)state.sbEditId=null;
  return cfg?sbEditorHTML(cfg):sbGalleryHTML();
}

/* ── Compact pre-start picker (used on the SETTINGS page) ─────────────── */
function sbPreStartPickerHTML(){
  const list=sbAll(); const key=sbCurrentKey(); const asn=sbAssignMap();
  const activeId=sbActiveId();
  const tour=sbTournaments().find(t=>t.key===key)||{label:key};
  const cur=activeId||asn[key]||'';
  const opts=`<option value="">— Default (Classic) —</option>`+list.map(b=>`<option value="${b.id}" ${cur===b.id?'selected':''}>${sbEsc(b.name)}</option>`).join('');
  const preview=sbRenderBoard(sbSampleResult(),sbResolveConfig());
  const selStyle="width:100%;padding:9px 10px;border:1px solid #d8d0c2;border-radius:8px;background:#fff;font-size:13px;cursor:pointer";
  return `<div class="group-card" style="padding:20px;margin-bottom:12px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px">
      <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px">🎬 MATCH SCOREBOARD</div>
      <button onclick="switchTab('scoreboards')" style="background:#2a2050;color:#d4a843;border:1px solid #d4a843;border-radius:8px;padding:7px 12px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px">OPEN STUDIO →</button>
    </div>
    <p style="font-size:12px;color:#8a8398;margin:0 0 12px">Choose the scoreboard for <b>${sbEsc(tour.label)}</b> before you start — it’s used for every full-time board in this tournament.</p>
    <select onchange="sbAssign('${key}',this.value)" style="${selStyle};margin-bottom:12px">${opts}</select>
    <div style="border-radius:10px;overflow:hidden;border:1px solid #e0d8c8">${preview}</div>
    ${activeId?`<p style="font-size:11px;color:#b8862a;margin:10px 0 0">★ An <b>active override</b> (${sbEsc((sbGet(activeId)||{}).name)}) is forcing this board everywhere. <a href="#" onclick="sbSetActive('');return false" style="color:#b8862a">clear it</a></p>`:''}
  </div>`;
}

/* ── Exports (ui.js + inline onclick handlers) ───────────────────────── */
window.sbRenderBoard=sbRenderBoard;
window.sbResolveConfig=sbResolveConfig;
window.renderScoreboards=renderScoreboards;
window.sbPreStartPickerHTML=sbPreStartPickerHTML;
window.sbField=sbField; window.sbFieldNum=sbFieldNum; window.sbFieldBool=sbFieldBool;
window.sbNew=sbNew; window.sbDuplicate=sbDuplicate; window.sbDelete=sbDelete;
window.sbRename=sbRename; window.sbEdit=sbEdit; window.sbCloseEditor=sbCloseEditor;
window.sbApplyPreset=sbApplyPreset; window.sbAssign=sbAssign; window.sbSetActive=sbSetActive;
})();
