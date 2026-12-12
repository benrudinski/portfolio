// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// UI RENDERING
// Tabs, edition/theme switching, all render*/show* views,
// modals, settings, history, confetti, awards & betting UI.
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// â•â•â• EDITION / THEME SWITCHING â•â•â•
// Load a historic edition's real 32-team group draw into G (fresh field).
function loadHistoricGroups(yr){
  const src=(typeof WC_HISTORIC_GROUPS!=='undefined')&&WC_HISTORIC_GROUPS[yr];if(!src)return;
  Object.keys(G).forEach(k=>delete G[k]);
  Object.keys(src).forEach(k=>{G[k]=src[k].slice();G[k].forEach(id=>{if(!T[id]&&typeof nationToTeam==='function')T[id]=nationToTeam(id)})});
}

function switchWCYear(yr){
  state.scActive=false;state.loadedWcSaveId=null;
  if(state.confDraw||state.confDrawLabel){state.confDraw=null;state.confDrawLabel='';state.confDrawConfs=[];clearConfFillers();}
  wcStates[state.wcYear]={groupResults:JSON.parse(JSON.stringify(state.groupResults)),groupFixtures:JSON.parse(JSON.stringify(state.groupFixtures||{})),knockout:JSON.parse(JSON.stringify(state.knockout)),champion:state.champion,groups:JSON.parse(JSON.stringify(G)),format:state.wcFormat};
  const wasHistoric=(typeof wcYearIsHistoric==='function')&&wcYearIsHistoric(state.wcYear);
  // Remember the format we had in the modern-era modes so we can restore it after a historic detour.
  if(!wasHistoric)state._preHistoricFormat=state.wcFormat||48;
  state.wcYear=yr;

  // â”€â”€ Historic 32-team editions (2018 Russia / 2022 Qatar) â”€â”€
  if((typeof wcYearIsHistoric==='function')&&wcYearIsHistoric(yr)){
    state.wcFormat=32;
    // Use the real squads of that tournament; fall back to the 2026 baseline if unavailable.
    if(typeof applyHistoricYear==='function'&&applyHistoricYear(yr)){}
    else if(typeof applyWorldYear==='function')applyWorldYear(2026);
    if(wcStates[yr]&&wcStates[yr].format===32){
      state.groupResults=wcStates[yr].groupResults;state.groupFixtures=wcStates[yr].groupFixtures||{};state.knockout=wcStates[yr].knockout;state.champion=wcStates[yr].champion;
      Object.keys(G).forEach(k=>delete G[k]);Object.keys(wcStates[yr].groups).forEach(k=>G[k]=wcStates[yr].groups[k]);
    }else{
      state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;
      state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};state._ltRecorded=false;
      loadHistoricGroups(yr);
    }
    if(state.groupTab!=='ALL'&&!G[state.groupTab])state.groupTab='A';
    const eh=WC_EDITIONS[yr];
    document.getElementById('wcTitle').textContent='WORLD CUP '+yr;
    document.getElementById('wcSub').textContent=eh.hosts+' â€” TOURNAMENT SIMULATOR';
    applyTheme(yr);render();return;
  }
  // Leaving a historic edition back to a modern one: restore the previous 48/64/256 format
  // and reset G to that format's group-key set (Aâ€“L for 48) so the restore/redraw below is clean.
  if(state.wcFormat===32){
    state.wcFormat=state._preHistoricFormat||48;
    if(state.wcFormat===48){Object.keys(G).forEach(k=>delete G[k]);Object.keys(DEFAULT_GROUPS).forEach(k=>G[k]=[...DEFAULT_GROUPS[k]]);}
    if(state.groupTab!=='ALL'&&!DEFAULT_GROUPS[state.groupTab]&&state.wcFormat===48)state.groupTab='A';
  }

  // Evolve the player world to this edition (ages players, brings through youth)
  if(typeof applyWorldYear==='function')applyWorldYear(yr);
  if((state.wcFormat||48)===256){
    // Super Cup: rebuild the 256-team field on the newly-evolved ratings.
    if(typeof sc256Build==='function')sc256Build();state.sc256Tab='A';state.tab='bracket';
    const e2=WC_EDITIONS[yr];document.getElementById('wcTitle').textContent='WORLD CUP '+yr;
    if(e2)document.getElementById('wcSub').textContent=e2.hosts+' â€” TOURNAMENT SIMULATOR';
    applyTheme(yr);render();return;
  }
  if((state.wcFormat||48)===64){
    // 64-team mode always draws a fresh 16-group field for the selected year.
    state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
    if(typeof buildGroups64==='function')buildGroups64();
  }else if(wcStates[yr]){
    state.groupResults=wcStates[yr].groupResults;
    state.groupFixtures=wcStates[yr].groupFixtures||{};
    state.knockout=wcStates[yr].knockout;
    state.champion=wcStates[yr].champion;
    Object.keys(G).forEach(k=>{if(wcStates[yr].groups[k])G[k]=wcStates[yr].groups[k]});
  }else{
    state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
    qualifyAndDraw(yr);
  }
  const e=WC_EDITIONS[yr];
  document.getElementById('wcTitle').textContent='WORLD CUP '+yr;
  document.getElementById('wcSub').textContent=e.hosts+' \u2014 TOURNAMENT SIMULATOR';
  applyTheme(yr);
  render();
}

function applyTheme(yr){
  const t=WC_EDITIONS[yr];if(!t)return;
  document.body.style.background=t.bg;
  const h=document.querySelector('.header');
  if(h)h.style.background=t.headerBg;
  const title=document.querySelector('.logo h1');
  if(title)title.style.color=t.headerTxt;
  const official=document.getElementById('wc26HeaderLogo');if(official){official.src=WC2026_LOGO_ASSET;official.style.display=+yr===2026?'block':'none';}
  // Update accent colors throughout
  document.querySelectorAll('.sim-all-btn').forEach(b=>{b.style.background=`linear-gradient(135deg,${t.accent},${t.accent}cc)`});
  document.querySelectorAll('.group-tabs button.active').forEach(b=>{b.style.background=t.headerBg.includes('gradient')?'#1a1a3a':t.headerBg;b.style.color=t.headerTxt});
  // Main content bg
  const main=document.querySelector('.main');
  if(main)main.style.background=t.bg;
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// RENDER FUNCTIONS
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

// Team confederation swaps are global settings. They persist locally and feed every
// draw/qualifying path through teamConfed(id).
var WC_CONFEDS_UI=['UEFA','CONMEBOL','CONCACAF','CAF','AFC','OFC'];
var CONF_OVERRIDE_KEY='wcsim_conf_overrides_v1';
function confOverrideStoreKey(){return typeof careerKey==='function'?careerKey(CONF_OVERRIDE_KEY):CONF_OVERRIDE_KEY}
function baseTeamConfed(id){return (typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[id]&&ALL_NATIONS[id][2])||(T[id]&&T[id].c)||'OTHER'}
function loadConfOverrides(){try{const v=JSON.parse(localStorage.getItem(confOverrideStoreKey()));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return{}}}
function saveConfOverrides(){try{localStorage.setItem(confOverrideStoreKey(),JSON.stringify((state&&state.confOverrides)||{}))}catch(e){}}
function syncConfOverrides(){
  if(typeof state==='undefined')return{};
  const storeKey=confOverrideStoreKey();
  if(!state._confOverridesLoaded||state._confOverrideStoreKey!==storeKey){
    const current=state.confOverrides&&typeof state.confOverrides==='object'&&!Array.isArray(state.confOverrides)?state.confOverrides:{};
    if(state._confOverrideStoreKey&&state._confOverrideStoreKey!==storeKey)Object.keys(current).forEach(id=>{if(T[id]&&typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[id])T[id].c=ALL_NATIONS[id][2]});
    state.confOverrides=state._confOverrideStoreKey===storeKey?Object.assign({},loadConfOverrides(),current):loadConfOverrides();
    state._confOverridesLoaded=true;
    state._confOverrideStoreKey=storeKey;
  }
  if(!state.confOverrides||typeof state.confOverrides!=='object'||Array.isArray(state.confOverrides))state.confOverrides={};
  Object.keys(state.confOverrides).forEach(id=>{
    const cf=state.confOverrides[id];
    if(!WC_CONFEDS_UI.includes(cf)){delete state.confOverrides[id];return;}
    if(!T[id]&&typeof nationToTeam==='function'&&typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[id])T[id]=nationToTeam(id);
    if(T[id])T[id].c=cf;
  });
  return state.confOverrides;
}
function teamConfed(id){
  if(typeof state!=='undefined')syncConfOverrides();
  return (state&&state.confOverrides&&state.confOverrides[id])||(T[id]&&T[id].c)||(typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[id]&&ALL_NATIONS[id][2])||'OTHER';
}
function setTeamConfed(id,conf,reopen){
  syncConfOverrides();
  const base=baseTeamConfed(id);
  if(conf&&WC_CONFEDS_UI.includes(conf)&&conf!==base)state.confOverrides[id]=conf;else delete state.confOverrides[id];
  if(!T[id]&&typeof nationToTeam==='function'&&typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[id])T[id]=nationToTeam(id);
  if(T[id])T[id].c=(state.confOverrides[id]||base);
  saveConfOverrides();
  state.loadedWcSaveId=null;
  if(reopen){render();showTeam(id);}else render();
}
function teamConfSelectHTML(id,cls){
  syncConfOverrides();
  if(typeof isClubTeam==='function'&&isClubTeam(id)){
    const league=(T[id]&&T[id].c)||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id]&&CLUB_TEAMS[id].c)||'CLUB';
    const logo=(typeof clubLeagueLogo==='function')?clubLeagueLogo(league):'';
    return `<span class="${cls||'team-conf-select'}" title="Club league" onclick="event.stopPropagation()" style="display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid #d8d0c0;border-radius:5px;padding:2px 6px;background:#fff;color:#8e5cc0;font:10px 'Bebas Neue';letter-spacing:1px">${logo?`<img class="league-logo-mini" src="${logo}" onerror="this.style.display='none'">`:''}${league}</span>`;
  }
  const base=baseTeamConfed(id),cur=state.confOverrides[id]||'',eff=teamConfed(id),reopen=cls==='team-modal-conf';
  const active=cur||eff;
  const label=cur?cur:base;
  const options=[['',`DEFAULT ${base}`]].concat(WC_CONFEDS_UI.map(cf=>[cf,cf]));
  return `<span class="team-conf-wrap ${cls||'team-conf-select'}" title="Swap confederation" onclick="event.stopPropagation()">
    <button type="button" class="team-conf-chip ${cur?'edited':''}" onclick="event.stopPropagation();this.parentElement.classList.toggle('open')">${label}</button>
    <span class="team-conf-menu">
      ${options.map(([v,l])=>`<button type="button" class="${(v||base)===active&&!cur?'active':''}${cur===v?' active':''}" onclick="event.stopPropagation();setTeamConfed('${id}','${v}',${reopen})">${l}</button>`).join('')}
    </span>
  </span>`;
}

function switchTab(tab){
  state.tab=tab;state.scActive=false;
  const tabNames=['qualifying','groups','bracket','goldenboot','rankings','teams','scoreboards','domestic','settings'];
  document.querySelectorAll('.nav button').forEach((b,i)=>{
    b.classList.toggle('active',tabNames[i]===tab);
  });
  render();
}

function render(){
  if(typeof syncConfOverrides==='function')syncConfOverrides();
  const c=document.getElementById('mainContent');
  switch(state.tab){
    case 'qualifying':c.innerHTML=renderQualifying();break;
    case 'groups':c.innerHTML=renderGroups();break;
    case 'bracket':c.innerHTML=renderBracket();break;
    case 'goldenboot':c.innerHTML=renderGoldenBoot();break;
    case 'rankings':c.innerHTML=renderRankings();break;
    case 'teams':c.innerHTML=renderAllTeams();break;
    case 'scoreboards':c.innerHTML=(typeof renderScoreboards==='function')?renderScoreboards():'';break;
    case 'domestic':c.innerHTML=(typeof renderDomestic==='function')?renderDomestic():'';break;
    case 'settings':c.innerHTML=renderSettings();break;
    default:c.innerHTML=renderGroups();
  }
  if(['groups','bracket','goldenboot'].includes(state.tab)){
    const ed=(typeof WC_EDITIONS!=='undefined'&&WC_EDITIONS[state.wcYear])||{};
    const nm=(ed.name||('FIFA WORLD CUP '+state.wcYear)).replace(/â„¢/g,'').toUpperCase();
    const logo=(typeof wcEditionMark==='function')?wcEditionMark(state.wcYear,'wc26-section-logo'):'';
    c.insertAdjacentHTML('afterbegin',`<div class="wc26-section-brand">${logo}<div><small>${nm}</small><b>${state.tab==='groups'?'GROUP STAGE':state.tab==='bracket'?'KNOCKOUT BRACKET':'GOLDEN BOOT'}</b></div></div>`);
  }
  const headerLogo=document.getElementById('wc26HeaderLogo');if(headerLogo&&typeof WC_LOGO_FILES!=='undefined'){const src=state.wcYear===2026?WC2026_LOGO_ASSET:(WC_LOGO_FILES[state.wcYear]||WC_LOGO_FALLBACK);headerLogo.src=src;headerLogo.style.display='block';}
  if(typeof loadWikiPhotos==='function')loadWikiPhotos();
  if(typeof applyFlagTreatments==='function')applyFlagTreatments(c);
  if(typeof rebuildYearSelector==='function')rebuildYearSelector();
  if(typeof updateFormatToggle==='function')updateFormatToggle();
  if(typeof wcCleanActionButtons==='function')wcCleanActionButtons(document);
  if(typeof wcInstallUiTextCleaner==='function')wcInstallUiTextCleaner();
}

function onYearSelect(v){
  switchWCYear(parseInt(v));
}

function rebuildYearSelector(){
  const sel=document.getElementById('wcYear');if(!sel)return;
  const years=(typeof WC_EDITIONS!=='undefined')?Object.keys(WC_EDITIONS).map(Number).filter(n=>!isNaN(n)).sort((a,b)=>a-b):[2026,2030,2034,2038,2042,2046,2050,2054,2058];
  sel.innerHTML=years.map(y=>`<option value="${y}" ${state.wcYear===y?'selected':''}>${y}</option>`).join('');
}

function wcCleanVisibleText(s){
  if(!s)return s;
  const decodeMojibake=x=>{
    if(!/[ÃÂâðÅ]/.test(x))return x;
    const inv={0x20AC:0x80,0x201A:0x82,0x0192:0x83,0x201E:0x84,0x2026:0x85,0x2020:0x86,0x2021:0x87,0x02C6:0x88,0x2030:0x89,0x0160:0x8A,0x2039:0x8B,0x0152:0x8C,0x017D:0x8E,0x2018:0x91,0x2019:0x92,0x201C:0x93,0x201D:0x94,0x2022:0x95,0x2013:0x96,0x2014:0x97,0x02DC:0x98,0x2122:0x99,0x0161:0x9A,0x203A:0x9B,0x0153:0x9C,0x017E:0x9E,0x0178:0x9F};
    const bytes=[];
    for(const ch of x){const cp=ch.codePointAt(0);bytes.push(inv[cp]||(cp<=255?cp:63));}
    try{return new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(bytes));}catch(e){return x;}
  };
  for(let i=0;i<3;i++){const d=decodeMojibake(s);if(d===s)break;s=d;}
  const pairs=[
    ['Ã¢Å¡Â¡','⚡'],['âš¡','⚡'],['Ã°Å¸Å½Â¬','🎬'],['ðŸŽ¬','🎬'],['Ã¢Å“Å½','✎'],['âœŽ','✎'],
    ['Ã°Å¸â€œÅ ','INFO'],['ðŸ“Š','INFO'],['Ã°Å¸â€â‚¬','↻'],['ðŸ”€','↻'],['Ã¢Å¾â€¢','+'],['âž•','+'],
    ['Ã¢â€ Â©','↩'],['â†©','↩'],['Ã¢â€ Â»','↻'],['â†»','↻'],['Ã¢Å“â€¦','✓'],['âœ…','✓'],
    ['Ã°Å¸â€œÂ¡',''],['ðŸ“¡',''],['Ã°Å¸Å’Â',''],['ðŸŒ',''],['Ã°Å¸Å½Â²',''],['ðŸŽ²',''],
    ['Ã°Å¸Ââ€ ',''],['ðŸ†',''],['Ã‚Â·','·'],['Â·','·'],['Ã¢â‚¬â€','-'],['â€”','-'],
    ['Ã¢â‚¬Â¦','...'],['â€¦','...'],['Ã¢â€”Â','*'],['â—','*']
  ];
  pairs.forEach(p=>{s=s.split(p[0]).join(p[1])});
  [
    ['â€¢','•'],['Ã¢â‚¬Â¢','•'],['â€”','—'],['Ã¢â‚¬â€','—'],['â€“','–'],['Ã¢â‚¬â€œ','–'],
    ['â†’','→'],['Ã¢â€ â€™','→'],['â†','←'],['Ã¢â€ Â','←'],['âŒ•','⌕'],['â„¢','™']
  ].forEach(p=>{s=s.split(p[0]).join(p[1])});
  return s.replace(/\s+/g,' ').trim();
}
function wcActionButtonLabel(btn){
  const oc=btn.getAttribute('onclick')||'';
  const raw=wcCleanVisibleText(btn.textContent||'');
  const compact=!!btn.closest('.fixture,.ko-btns,.bm-actions,.sc-btns,.sc-card,.bracket-match')||raw.length<=6;
  const cleanLabel=[
    [/smartRandomize/,'\u{1F500} REDRAW GROUPS'],[/showGuestTeams/,'\u2795 GUEST TEAMS'],[/drawChampionsLeagueWorldCup/,'\u26BD CHAMPIONS LEAGUE WC'],
    [/simAllGroups/,'\u26A1 SIM ALL GROUPS'],[/resetToDefaults/,'\u21A9 DEFAULT GROUPS'],[/loadLive2026/,'\u{1F4E1} LOAD 2026 RESULTS'],
    [/simulateAll\(\)/,'\u{1F3B2} SIMULATE ALL'],[/simGroup\('/,'\u26A1 SIM GROUP'],[/simAllKnockout/,'\u26A1 SIM ALL'],
    [/advanceKnockout/,'NEXT ROUND \u2192'],[/crownChampion/,'\u{1F451} CROWN CHAMPION'],[/sc256SimGlobal/,'\u26A1 SIM ROUND'],
    [/sc256SimRegion/,'\u26A1 SIM REGION'],[/sc256SimFinals/,'\u26A1 SIM FINAL FOUR'],[/sc256SimAll/,'\u{1F3B2} SIMULATE ALL'],
    [/saveCurrentWC/,'\u{1F4BE} SAVE CURRENT'],[/updateWC/,'\u21BB UPDATE'],[/deleteWC/,'\u2715']
  ].find(([re])=>re.test(oc));
  if(cleanLabel)return cleanLabel[1];
  if(/CLEAR ALL/.test(raw)||/Clear all results/.test(oc))return '\u21BB CLEAR ALL';
  if(/simGroupMatch|quickSimQual|sc256QuickSim|simKO\('/.test(oc))return compact?'\u26A1':'\u26A1 QUICK SIM';
  if(/showAdvancedSim|showAdvancedSimKO|liveSimQual|sc256Live|showPreMatchKO|sc256PreMatch/.test(oc))return compact?'\u{1F3AC}':'\u{1F3AC} LIVE SIM';
  if(/showPreMatch\('/.test(oc))return '\u{1F4CA}';
  if(/enterGroupScore|enterKOScore/.test(oc))return compact?'\u270E':'\u270E SCORE';
  if(/sc256Reset/.test(oc))return raw.includes('512')?'\u{1F500} REDRAW 512 CUP':'\u{1F500} REDRAW FIELD';
  if(/state\.(bracketView|sc256View)='list'/.test(oc))return '\u{1F4CB} LIST VIEW';
  if(/state\.(bracketView|sc256View)='bracket'/.test(oc))return '\u{1F3C6} BRACKET VIEW';
  if(/smartRandomize/.test(oc))return '🔀 REDRAW GROUPS';
  if(/showGuestTeams/.test(oc))return '➕ GUEST TEAMS';
  if(/drawChampionsLeagueWorldCup/.test(oc))return '⚽ CHAMPIONS LEAGUE WC';
  if(/simAllGroups/.test(oc))return '⚡ SIM ALL GROUPS';
  if(/resetToDefaults/.test(oc))return '↩ DEFAULT GROUPS';
  if(/loadLive2026/.test(oc))return '📡 LOAD 2026 RESULTS';
  if(/simulateAll\(\)/.test(oc))return '🎲 SIMULATE ALL';
  if(/CLEAR ALL/.test(raw)||/Clear all results/.test(oc))return '↻ CLEAR ALL';
  if(/simGroup\('/.test(oc))return '⚡ SIM GROUP';
  if(/simGroupMatch|quickSimQual|sc256QuickSim|simKO\('/.test(oc))return compact?'⚡':'⚡ QUICK SIM';
  if(/showAdvancedSim|showAdvancedSimKO|liveSimQual|sc256Live/.test(oc))return compact?'🎬':'🎬 LIVE SIM';
  if(/showPreMatchKO|sc256PreMatch/.test(oc))return compact?'🎬':'🎬 LIVE SIM';
  if(/showPreMatch\('/.test(oc))return '📊';
  if(/enterGroupScore|enterKOScore/.test(oc))return compact?'✎':'✎ SCORE';
  if(/simAllKnockout/.test(oc))return '⚡ SIM ALL';
  if(/advanceKnockout/.test(oc))return 'NEXT ROUND →';
  if(/crownChampion/.test(oc))return '👑 CROWN CHAMPION';
  if(/sc256SimGlobal/.test(oc))return '⚡ SIM ROUND';
  if(/sc256SimRegion/.test(oc))return '⚡ SIM REGION';
  if(/sc256SimFinals/.test(oc))return '⚡ SIM FINAL FOUR';
  if(/sc256SimAll/.test(oc))return '🎲 SIMULATE ALL';
  if(/sc256Reset/.test(oc))return raw.includes('512')?'🔀 REDRAW 512 CUP':'🔀 REDRAW FIELD';
  if(/state\.(bracketView|sc256View)='list'/.test(oc))return '📋 LIST VIEW';
  if(/state\.(bracketView|sc256View)='bracket'/.test(oc))return '🏆 BRACKET VIEW';
  if(/saveCurrentWC/.test(oc))return '💾 SAVE CURRENT';
  if(/updateWC/.test(oc))return '↻ UPDATE';
  if(/deleteWC/.test(oc))return '✕';
  if(raw!==btn.textContent.trim())return raw;
  return null;
}
function wcCleanTextTree(root){
  root=root||document;
  const skip={SCRIPT:1,STYLE:1,TEXTAREA:1};
  const walk=node=>{
    if(!node)return;
    if(node.nodeType===3){
      const clean=wcCleanVisibleText(node.nodeValue);
      if(clean!==node.nodeValue)node.nodeValue=clean;
      return;
    }
    if(node.nodeType!==1||skip[node.tagName])return;
    ['placeholder','title','aria-label'].forEach(attr=>{
      const v=node.getAttribute&&node.getAttribute(attr);
      if(v){const clean=wcCleanVisibleText(v);if(clean!==v)node.setAttribute(attr,clean);}
    });
    Array.from(node.childNodes||[]).forEach(walk);
  };
  walk(root.body||root);
}
function wcCleanActionButtons(root){
  root=root||document;
  wcCleanTextTree(root);
  root.querySelectorAll('button').forEach(btn=>{
    const label=wcActionButtonLabel(btn);
    if(label&&btn.textContent.trim()!==label)btn.textContent=label;
  });
}
function wcInstallUiTextCleaner(){
  if(window._wcTextCleanerInstalled)return;
  if(typeof MutationObserver==='undefined'||!document.body)return;
  window._wcTextCleanerInstalled=true;
  let pending=false;
  const run=()=>{pending=false;wcCleanActionButtons(document)};
  new MutationObserver(()=>{if(!pending){pending=true;setTimeout(run,0)}}).observe(document.body,{childList:true,characterData:true,subtree:true});
}
function renderGroups(){
  if((state.wcFormat||48)===256)return sc256KnockoutOnlyNotice('GROUP STAGE');
  let html='<div class="group-tabs">';
  Object.keys(G).forEach(g=>{
    html+=`<button class="${state.groupTab===g?'active':''}" onclick="state.groupTab='${g}';render()">${g}</button>`;
  });
  html+=`<button class="${state.groupTab==='ALL'?'active':''}" onclick="state.groupTab='ALL';render()">All</button></div>`;
  
  html+=`<div style="display:flex;gap:6px;margin-bottom:16px;flex-wrap:wrap">
    <button class="sim-btn" style="padding:6px 14px;background:#1a5c3a;color:#ffd" onclick="smartRandomize()">ðŸ”€ REDRAW GROUPS</button>
    <button class="sim-btn" style="padding:6px 14px" onclick="showGuestTeams()">âž• GUEST TEAMS</button>
    <button class="sim-btn" style="padding:6px 14px;background:#15213f;color:#d4a843" onclick="drawChampionsLeagueWorldCup()">âš½ CHAMPIONS LEAGUE WC</button>
    <button class="sim-btn" style="padding:6px 14px;background:#2a2a5a;color:#ddd" onclick="simAllGroups()">âš¡ SIM ALL GROUPS</button>
    <button class="sim-btn" style="padding:6px 14px;background:#555;color:#ccc" onclick="resetToDefaults()">â†© DEFAULT GROUPS</button>
    ${(state.wcYear||2026)===2026?`<button id="live2026Btn" class="sim-btn" style="padding:6px 14px;background:linear-gradient(135deg,#1b7a4b,#27a463);color:#fff" onclick="loadLive2026(this)">${state.live2026On?'âœ… 2026 RESULTS LOADED':'ðŸ“¡ LOAD 2026 RESULTS'}</button>`:''}
  </div>
  <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:-6px 0 16px">
    <span style="font-size:11px;color:#888;font-family:'Bebas Neue';letter-spacing:1.5px">ðŸŒ SINGLE-CONFEDERATION DRAW:</span>
    ${['UEFA','CONMEBOL','CONCACAF','CAF','AFC','OFC'].map(cf=>`<button class="sim-btn" style="padding:5px 11px;font-size:11px;background:${state.confDraw===cf?'#d4a843':'#2a2050'};color:${state.confDraw===cf?'#1a1a2e':'#d4a843'}" onclick="redrawConfederation('${cf}')">${cf}</button>`).join('')}
    ${state.confDraw?`<span style="font-size:10px;color:#8e5cc0;font-family:'Bebas Neue';letter-spacing:1px">â— ${state.confDraw}-ONLY FIELD</span>`:''}
  </div>`;
  const jointPick=new Set(Array.isArray(state.jointConfPick)?state.jointConfPick:[]);
  html+=`<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:-8px 0 16px">
    <span style="font-size:11px;color:#888;font-family:'Bebas Neue';letter-spacing:1.5px">JOINT CONFEDERATION WORLD CUP:</span>
    ${WC_CONFEDS_UI.map(cf=>`<button class="sim-btn" style="padding:5px 10px;font-size:11px;background:${jointPick.has(cf)?'#d4a843':'#eee7da'};color:${jointPick.has(cf)?'#1a1a2e':'#5b5570'}" onclick="toggleJointConf('${cf}')">${cf}</button>`).join('')}
    <button class="sim-btn" style="padding:5px 12px;font-size:11px;background:#1a5c3a;color:#ffd" onclick="redrawJointConfederations()">DRAW JOINT</button>
    ${state.confDrawLabel?`<span style="font-size:10px;color:#8e5cc0;font-family:'Bebas Neue';letter-spacing:1px">* ${state.confDrawLabel} FIELD</span>`:''}
  </div>`;
  
  const groups=state.groupTab==='ALL'?Object.keys(G):[state.groupTab];
  groups.forEach(gId=>{
    const standings=getStandings(gId);
    const fixtures=getFixtures(gId);
    const results=state.groupResults[gId]||[];
    const md=Math.floor(results.length/2);
    
    html+=`<div class="group-card">
      <div class="group-header">
        <h2><div class="group-letter">${gId}</div> Group ${gId} <span class="matchday">MATCHDAY ${md} OF 3</span></h2>
        <button class="sim-group-btn" onclick="simGroup('${gId}')">âš¡ SIM GROUP</button>
      </div>
      <table class="standings">
        <thead><tr><th>#</th><th>TEAM</th><th>MP</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>PTS</th></tr></thead>
        <tbody>`;
    standings.forEach((s,i)=>{
      const t=T[s.id];
      const fmt=state.wcFormat||48;
      const posClass=fmt===48?'pos-'+(i+1):(i<2?'pos-'+(i+1):'pos-out');
      html+=`<tr style="cursor:pointer" onclick="showTeam('${s.id}')">
        <td><div class="pos-badge ${posClass}">${i+1}</div></td>
        <td><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}</td>
        <td>${s.mp}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gf}</td><td>${s.ga}</td>
        <td style="color:${s.gd>0?'#2d8543':s.gd<0?'#cc3333':'#888'}">${s.gd>0?'+':''}${s.gd}</td>
        <td><span class="pts-val">${s.pts}</span></td>
      </tr>`;
    });
    html+=`</tbody></table>`;
    
    // Fixtures
    html+=`<div style="padding:12px 16px"><div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin-bottom:8px">FIXTURES</div>`;
    fixtures.forEach(([a,b])=>{
      const r=results.find(x=>typeof sameFixtureResult==='function'?sameFixtureResult(x,a,b):(x.tA===a&&x.tB===b));
      const summaryA=r?matchSideSummaryHTML(r,a):'',summaryB=r?matchSideSummaryHTML(r,b):'';
      html+=`<div class="fixture${conquestFocusClass(a,b)}" onclick="${r?`showMatchDetail('${a}','${b}','${gId}')`:''}">
        <img class="flag-img" src="${flagUrl(T[a].f)}" onerror="this.style.display='none'">
        <div style="flex:1"><span class="team-name">${T[a].n}</span>${summaryA}</div>`;
      if(r){
        html+=`<span class="score">${r.gA} â€” ${r.gB}</span>`;
      }else{
        html+=`<span class="vs">VS</span>`;
      }
      html+=`<div style="flex:1;text-align:right"><span class="team-name right">${T[b].n}</span>${summaryB}</div>
        <img class="flag-img" src="${flagUrl(T[b].f)}" onerror="this.style.display='none'">${conquestDuelBadge(a,b)}`;
      if(!r) html+=`<button class="sim-btn" onclick="event.stopPropagation();simGroupMatch('${gId}','${a}','${b}')">âš¡</button><button class="sim-btn" style="background:#8b4513;color:#ffd" onclick="event.stopPropagation();showAdvancedSim('${a}','${b}',false,'${gId}')">ðŸŽ¬</button><button class="sim-btn" title="Enter score" style="background:#2d6a4f;color:#fff;font-size:11px" onclick="event.stopPropagation();enterGroupScore('${gId}','${a}','${b}')">âœŽ</button><button class="sim-btn" style="background:#333;color:#aaa;font-size:9px" onclick="event.stopPropagation();showPreMatch('${a}','${b}','${gId}')">ðŸ“Š</button>`;
      if(r) html+=`<button class="sim-btn" style="font-size:9px;padding:3px 8px;background:#555" onclick="event.stopPropagation();simGroupMatch('${gId}','${a}','${b}')">â†»</button>`;
      html+=`</div>`;
    });
    html+=`</div></div>`;
  });
  
  // Best third-place table applies to the 48-team format only.
  if((state.wcFormat||48)===48){
    const thirds=getAllThirdPlaced();
    const done=allGroupsDone();
    if(done&&typeof ensureKnockoutStarted==='function')ensureKnockoutStarted();
    html+=`<div class="third-place-card">
      <div class="third-header">
        <h3><span class="third-badge">3rd</span> Best Third-Placed</h3>
        <span class="cutline">${done?'CUT LINE':'LIVE RACE'} <span>8 / 12</span></span>
      </div>
      <table class="third-table">
        <thead><tr><th>#</th><th>GRP</th><th>TEAM</th><th>MP</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>PTS</th></tr></thead>
        <tbody>`;
    thirds.forEach((s,i)=>{
      const t=T[s.id];
      const cls=done?(i<8?'qualified':'eliminated'):(i<8?'qualified live':'live');
      html+=`${i===8?'<tr><td colspan="11"><div class="cutline-label">â€” 8 OF 12 ADVANCE TO ROUND OF 32 â€”</div></td></tr>':''}
        <tr class="${cls}">
          <td><div class="pos-badge" style="background:${i<8?'#2d8543':'#666'}">${i+1}</div></td>
          <td style="font-family:'Bebas Neue';letter-spacing:1px">${s.group}</td>
          <td><img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">${t.n}</td>
          <td>${s.mp}</td><td>${s.w}</td><td>${s.d}</td><td>${s.l}</td><td>${s.gf}</td><td>${s.ga}</td>
          <td>${s.gd>0?'+':''}${s.gd}</td>
          <td><span class="pts-val">${s.pts}</span></td>
        </tr>`;
    });
    html+=`</tbody></table></div>`;
    
    if(done&&!state.knockout.round){
      html+=`<div style="text-align:center;padding:20px">
        <button class="sim-all-btn" style="font-size:18px;padding:14px 40px;animation:pulse 1.5s infinite" onclick="startKnockouts()">VIEW KNOCKOUT BRACKET -&gt;</button>
      </div>`;
    }
  }
  
  return html;
}

function conquestFocusedTeam(){
  const cq=state.conqueror;
  return cq&&cq.on&&cq.scope==='team'&&cq.teamId?cq.teamId:null;
}
function conquestFocusClass(a,b){
  const id=conquestFocusedTeam();
  return id&&(a===id||b===id)?' conq-focus-fixture':'';
}

function conquestDuelBadge(a,b,compact=false){
  if(typeof conquestDuelInfo!=='function')return '';
  const notes=conquestDuelInfo(a,b)||[];
  if(!notes.length)return '';
  return `<div class="conq-duel-badge ${compact?'compact':''}">${notes.slice(0,2).map(n=>`<span class="${n.type}">${n.type==='reclaim'?'RECLAIM':'3-LOSS DANGER'}: ${n.text}</span>`).join('')}</div>`;
}
function conquestResultPanel(r){
  const entries=(r&&r.conquest)||[];
  if(!entries.length)return '';
  const dTxt=e=>e.delta==null?'':(e.delta>0?' +'+e.delta:e.delta<0?' '+e.delta:' 0');
  return `<div class="conq-result-panel"><div class="conq-result-title">CONQUEST DUEL RESULT</div>${entries.map(e=>{
    if(e.skipped)return`<div class="conq-result-row muted"><b>${e.wName}</b> won, but no squad upgrade was available.</div>`;
    if(e.type==='return')return`<div class="conq-result-row return"><b>${e.wName}</b> reclaimed <b>${e.inName}</b> from ${e.lName}. ${e.outName} moved the other way.</div>`;
    if(e.type==='streak')return`<div class="conq-result-row streak"><b>${e.wName}</b> triggered the 3-loss punishment and stole <b>${e.inName}</b> from ${e.lName}.</div>`;
    return`<div class="conq-result-row"><b>${e.wName}</b> signed <b>${e.inName}</b> (${e.pos}${dTxt(e)}) from ${e.lName}.</div>`;
  }).join('')}</div>`;
}

function renderUnderdogBanner(){
  if(!state.knockout.round)return'';
  const stories=detectUnderdogStories();
  if(!stories.length)return'';
  let html=`<div style="margin-bottom:16px">`;
  stories.forEach(s=>{
    const t=T[s.winner]||{};
    html+=`<div class="group-card" style="padding:14px 16px;margin-bottom:8px;border-left:4px solid #ff69b4;background:linear-gradient(90deg,#ff69b410,transparent);display:flex;align-items:flex-start;gap:12px">
      <div style="font-size:28px;flex-shrink:0">âœ¨</div>
      <div>
        <div style="font-family:'Bebas Neue';font-size:11px;color:#ff69b4;letter-spacing:2px;margin-bottom:4px">CINDERELLA STORY Â· ${ROUND_LABEL[s.rd]||s.rd}</div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
          ${s.flag?`<img src="${s.flag}" style="width:20px;height:14px;object-fit:cover" onerror="this.style.display='none'">`:''}
          <span style="font-weight:700;font-size:14px">${t.n||s.winner}</span>
          <span style="font-size:11px;color:#888;background:#eee;padding:1px 6px;border-radius:8px">OVR ${t.ovr||'?'} vs ${s.gap>0?'+'+s.gap:s.gap}</span>
        </div>
        <div style="font-size:13px;color:#555;line-height:1.5">${s.narrative}</div>
      </div>
    </div>`;
  });
  html+=`</div>`;
  return html;
}

function renderBracket(){
  if((state.wcFormat||48)===256)return (typeof renderSuperCup256==='function')?renderSuperCup256():'<div>Super Cup unavailable.</div>';
  let html='';
  if(typeof ensureKnockoutStarted==='function')ensureKnockoutStarted();
  const _fr=(typeof firstKORound==='function')?firstKORound():'R32';
  const knockoutReady=!!(state.knockout.round||(state.knockout.matches&&state.knockout.matches[_fr]&&state.knockout.matches[_fr].length));
  if(knockoutReady)html+=renderUnderdogBanner();
  if(state.champion){
    const t=T[state.champion];
    html+=`<div class="champion-banner">
      <img src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <h2>ðŸ† ${t.n.toUpperCase()} ðŸ†</h2>
      <div class="sub">WORLD CHAMPIONS ${state.wcYear||2026}</div>
    </div>`;
  }
  if(!knockoutReady){
    // Pre-knockout: show the SAME styled visual bracket (empty TBD slots) so it's identical.
    if(!state.bracketView)state.bracketView='bracket';
    html+=`<div style="display:flex;gap:4px;margin-bottom:16px">
      <button class="sim-btn" style="padding:8px 18px;${state.bracketView==='list'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.bracketView='list';render()">ðŸ“‹ LIST VIEW</button>
      <button class="sim-btn" style="padding:8px 18px;${state.bracketView!=='list'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.bracketView='bracket';render()">ðŸ† BRACKET VIEW</button>
    </div>`;
    html+=state.bracketView==='list'?renderPreBracketList():renderVisualBracket();
    return html;
  }
  
  // View toggle
  if(!state.bracketView)state.bracketView='list';
  html+=`<div style="display:flex;gap:4px;margin-bottom:16px">
    <button class="sim-btn" style="padding:8px 18px;${state.bracketView==='list'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.bracketView='list';render()">ðŸ“‹ LIST VIEW</button>
    <button class="sim-btn" style="padding:8px 18px;${state.bracketView==='bracket'?'background:#1a1a3a;color:#d4a843':'background:#ddd;color:#666'}" onclick="state.bracketView='bracket';render()">ðŸ† BRACKET VIEW</button>
  </div>`;
  
  if(state.bracketView==='bracket') return html+renderVisualBracket();
  
  const rounds=['R32','R16','QF','SF','F','3RD'];
  const roundNames={R32:'ROUND OF 32',R16:'ROUND OF 16',QF:'QUARTER-FINALS',SF:'SEMI-FINALS',F:'FINAL','3RD':'THIRD PLACE MATCH'};
  
  // Only play the reveal animation when the ROUND changes (entering bracket / advancing a round),
  // never on a single-match re-sim â€” otherwise the whole list flashes every time you sim.
  const animate=state._brkRound!==state.knockout.round;state._brkRound=state.knockout.round;
  let _rev=0; // reveal order across rounds, for the cascading animation
  rounds.forEach(round=>{
    const matches=state.knockout.matches[round]||[];
    const results=state.knockout.results[round]||[];
    if(!matches.length)return;
    const isCurrent=state.knockout.round===round||(round==='3RD'&&(state.knockout.round==='F'||state.knockout.round==='DONE'));
    const isDone=results.length>=matches.length&&results.slice(0,matches.length).every(r=>r!==null&&r!==undefined);

    html+=`<div class="group-card${animate?' brk-round':''}" style="border-color:${isCurrent?'#d4a843':'#d8d0c0'};${animate?`animation-delay:${(_rev++*0.13).toFixed(2)}s`:''}">
      <div class="group-header ko-head">
        <h2>${roundNames[round]}</h2>
        <div>
          ${isCurrent&&!isDone?`<button class="sim-group-btn" onclick="simAllKnockout('${round}')">âš¡ SIM ALL</button>`:''}
          ${isCurrent&&isDone&&round!=='F'&&round!=='3RD'?`<button class="sim-group-btn" style="animation:pulse 1.5s infinite" onclick="advanceKnockout()">NEXT ROUND â†’</button>`:''}
          ${isCurrent&&isDone&&round==='F'?`<button class="sim-group-btn" style="animation:pulse 1.5s infinite" onclick="crownChampion()">ðŸ‘‘ CROWN CHAMPION</button>`:''}
        </div>
      </div>
      <div style="padding:12px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:6px">`;
    const _base=(_rev-1)*0.13;
    matches.forEach((pair,i)=>{
      const a=(pair&&pair[0])||null,b=(pair&&pair[1])||null;
      const r=results[i];
      const tA=T[a]||{n:'TBD',f:''},tB=T[b]||{n:'TBD',f:''};
      const winA=r&&r.winner===a,winB=r&&r.winner===b;
      const playable=!r&&!!a&&!!b;
      const col=w=>w?'#2d8543':r?'#9a937f':'#1a1a3a';
      html+=`<div class="fixture ko-fix${r?' done':''}${animate?' brk-fx':''}${conquestFocusClass(a,b)}"${animate?` style="animation-delay:${(_base+0.12+i*0.045).toFixed(2)}s"`:''} onclick="${r?`showKODetail('${round}',${i})`:''}">
        <div class="ko-team" title="${tA.n}">
          <img class="flag-img" src="${a?flagUrl(tA.f):''}" style="${r&&!winA?'opacity:.4':''}" onerror="this.style.display='none'">
          <div style="min-width:0"><b style="color:${col(winA)};font-weight:${winA?800:600}">${a||'TBD'}</b></div></div>`;
      if(r){
        html+=`<div class="ko-score"><span class="score">${r.gA} â€“ ${r.gB}</span>${r.penA!==null?`<div class="ko-pen">${r.penA}-${r.penB} pen</div>`:''}</div>`;
      }else{
        html+=`<span class="vs">VS</span>`;
      }
      html+=`<div class="ko-team right" title="${tB.n}"><div style="min-width:0;text-align:right"><b style="color:${col(winB)};font-weight:${winB?800:600}">${b||'TBD'}</b></div>
          <img class="flag-img" src="${b?flagUrl(tB.f):''}" style="${r&&!winB?'opacity:.4':''}" onerror="this.style.display='none'"></div>${a&&b?conquestDuelBadge(a,b,true):''}`;
      if(playable) html+=`<div class="ko-btns"><button class="sim-btn" onclick="event.stopPropagation();simKO('${round}',${i})">âš¡</button><button class="sim-btn" style="background:#8b4513;color:#ffd" onclick="event.stopPropagation();showPreMatchKO('${round}',${i})">ðŸŽ¬</button></div>`;
      html+=`</div>`;
    });
    html+=`</div></div>`;
  });
  
  return html;
}

function renderGoldenBootLegacy(){
  const all=getAllResults();
  const scorers={};
  all.forEach(r=>{
    r.events.filter(e=>e.type==='goal'&&!e.og).forEach(e=>{
      const k=e.player+'|'+e.team;
      if(!scorers[k])scorers[k]={name:e.player,team:e.team,goals:0};
      scorers[k].goals++;
    });
  });
  const sorted=Object.values(scorers).sort((a,b)=>b.goals-a.goals).slice(0,25);
  
  let html=`<div style="max-width:600px;margin:0 auto">
    <div style="text-align:center;margin-bottom:24px">
      <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px;color:#d4a843">âš½ GOLDEN BOOT</h2>
      <div style="color:#888;font-size:12px;font-family:'Bebas Neue';letter-spacing:2px">TOP SCORERS</div>
    </div>`;
  if(!sorted.length){
    html+=`<div style="text-align:center;padding:40px;color:#888">No matches simulated yet</div>`;
  }
  sorted.forEach((s,i)=>{
    const t=T[s.team];
    html+=`<div class="gb-entry ${i<3?'top':''}" style="cursor:pointer;animation-delay:${i*0.04}s;border-left:3px solid ${i===0?'#d4a843':i<3?'#c8c0b0':'transparent'};border-radius:0 10px 10px 0;background:${i===0?'linear-gradient(90deg,rgba(212,168,67,.12),transparent)':'rgba(255,255,255,.3)'}" onclick="showPlayer('${s.team}',${JSON.stringify(s.name)})">
      <span class="gb-rank">${i+1}</span>
      ${(typeof playerImg==='function')?playerImg(s.name,s.team,30):''}
      <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <span style="flex:1;font-weight:${i<3?700:500}">${s.name}</span>
      <span class="gb-goals">âš½ ${s.goals}</span>
    </div>`;
  });
  // Assists leaderboard
  const assisters={};
  all.forEach(r=>{r.events.filter(e=>e.type==='goal'&&e.assist&&!e.og).forEach(e=>{
    const k=e.assist+'|'+e.team;
    if(!assisters[k])assisters[k]={name:e.assist,team:e.team,assists:0};
    assisters[k].assists++;
  })});
  const sortedA=Object.values(assisters).sort((a,b)=>b.assists-a.assists).slice(0,15);
  if(sortedA.length){
    html+=`<h3 style="font-family:'Bebas Neue';font-size:20px;letter-spacing:2px;text-align:center;margin:24px 0 16px">ðŸ…°ï¸ ASSIST LEADERS</h3>`;
    sortedA.forEach((s,i)=>{
      const t=T[s.team]||{n:'?',f:'xx'};
      html+=`<div class="gb-entry ${i<3?'top':''}" style="animation-delay:${i*0.04}s;border-left:3px solid ${i===0?'#4ecdc4':i<3?'#c8c0b0':'transparent'};border-radius:0 10px 10px 0;background:${i===0?'linear-gradient(90deg,rgba(78,205,196,.12),transparent)':'rgba(255,255,255,.3)'}">
        <span class="gb-rank">${i+1}</span>
        ${(typeof playerImg==='function')?playerImg(s.name,s.team,30):''}
        <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
        <span style="flex:1;font-weight:${i<3?700:500}">${s.name}</span>
        <span class="gb-goals" style="color:#4ecdc4">ðŸ…°ï¸ ${s.assists}</span>
      </div>`;
    });
  }
  html+=`</div>`;
  return html;
}

function renderGoldenBoot(){
  const all=getAllResults();
  const players={};
  const pensure=(name,team)=>{
    const k=name+'|'+team;
    if(!players[k]){
      const pi=(typeof playerInfo==='function')?playerInfo(team,name):null;
      players[k]={name,team,goals:0,assists:0,apps:0,starts:0,age:pi&&pi.age?pi.age:null,ovr:pi&&pi.ovr?pi.ovr:0};
    }
    return players[k];
  };
  const keepers={};
  const kensure=(team)=>{
    const name=(T[team]&&T[team].s&&T[team].s.GK&&T[team].s.GK[0])||'Goalkeeper';
    const k=name+'|'+team;
    if(!keepers[k])keepers[k]={name,team,mp:0,cs:0,ga:0,saves:0,score:0};
    return keepers[k];
  };
  all.forEach(r=>{
    const la=(r.lineup&&r.lineup.A)||[],lb=(r.lineup&&r.lineup.B)||[];
    la.forEach(n=>{const p=pensure(n,r.tA);p.apps++;p.starts++;});
    lb.forEach(n=>{const p=pensure(n,r.tB);p.apps++;p.starts++;});
    (r.events||[]).filter(e=>e.type==='goal'&&!e.og).forEach(e=>{
      pensure(e.player,e.team).goals++;
      if(e.assist){
        pensure(e.assist,e.team).assists++;
      }
    });
    const ka=kensure(r.tA),kb=kensure(r.tB);
    ka.mp++;kb.mp++;ka.ga+=r.gB;kb.ga+=r.gA;
    if(r.gB===0)ka.cs++;if(r.gA===0)kb.cs++;
    if(r.stats){ka.saves+=Math.max(0,(r.stats.sotB||0)-r.gB);kb.saves+=Math.max(0,(r.stats.sotA||0)-r.gA);}
  });
  const sorted=Object.values(players).sort((a,b)=>b.goals-a.goals||b.assists-a.assists).slice(0,25);
  const sortedA=Object.values(players).filter(p=>p.assists).sort((a,b)=>b.assists-a.assists||b.goals-a.goals).slice(0,15);
  const gloveRank=Object.values(keepers).map(g=>({...g,score:g.cs*8+g.saves*1.15+g.mp*2-g.ga*1.4})).sort((a,b)=>b.score-a.score||b.cs-a.cs||a.ga-b.ga).slice(0,10);
  const youngRank=Object.values(players).filter(p=>(p.age||99)<=23&&(p.apps||p.goals||p.assists)).map(p=>({
    ...p,
    score:p.goals*7+p.assists*4+p.apps*1.3+p.starts*.8+(p.ovr||60)/10
  })).sort((a,b)=>b.score-a.score||b.goals-a.goals||b.assists-a.assists).slice(0,10);

  const teamOvr=id=>{const t=T[id]||{},rv=v=>Number.isFinite(Number(v))?Number(v):50;return Math.round((rv(t.a)+rv(t.m)+rv(t.d))/3)};
  const teamStats={};
  const ensureTeam=id=>teamStats[id]||(teamStats[id]={id,mp:0,w:0,d:0,l:0,gf:0,ga:0,gd:0,pts:0,cs:0,yc:0,rc:0,koWins:0,stage:'Group',stageRank:0,opp:[],form:[],biggest:null});
  Object.values(G).forEach(gr=>gr.forEach(ensureTeam));
  const stageOrder={Group:0,R256:1,R128:2,R64:3,R32:4,R16:5,QF:6,SF:7,'3RD':7,Final:8,Champion:9};
  const stageLabel={Group:'Group stage',R256:'Round of 256',R128:'Round of 128',R64:'Round of 64',R32:'Round of 32',R16:'Round of 16',QF:'Quarter-finals',SF:'Semi-finals','3RD':'Third-place Match',Final:'Finalist',Champion:'Champion'};
  const setStage=(id,stage)=>{const s=ensureTeam(id);if(stageOrder[stage]>s.stageRank){s.stage=stage;s.stageRank=stageOrder[stage]}};
  const addResult=(id,gf,ga,opp,koWin)=>{
    const s=ensureTeam(id);s.mp++;s.gf+=gf;s.ga+=ga;s.gd=s.gf-s.ga;s.opp.push(teamOvr(opp));
    if(gf>ga){s.w++;s.pts+=3;s.form.push('W')}else if(gf===ga){s.d++;s.pts++;s.form.push('D')}else{s.l++;s.form.push('L')}
    if(ga===0)s.cs++;
    if(!s.beaten)s.beaten=[];if(!s.lostTo)s.lostTo=[];
    if(gf>ga)s.beaten.push(teamOvr(opp));
    if(gf<ga)s.lostTo.push(teamOvr(opp));
    const margin=gf-ga;if(margin>0&&(!s.biggest||margin>s.biggest.margin))s.biggest={margin,score:gf+'-'+ga,opp};
    if(koWin)s.koWins++;
  };
  all.forEach(r=>{
    const ko=!!r.sc256||Object.values(state.knockout.results||{}).some(arr=>(arr||[]).includes(r));
    addResult(r.tA,r.gA,r.gB,r.tB,ko&&r.winner===r.tA);
    addResult(r.tB,r.gB,r.gA,r.tA,ko&&r.winner===r.tB);
    if(r.scStage){setStage(r.tA,r.scStage);setStage(r.tB,r.scStage);}
    (r.events||[]).forEach(e=>{if(!e.team)return;const s=ensureTeam(e.team);if(e.type==='yellow')s.yc++;if(e.type==='red'||e.type==='second_yellow')s.rc++;});
  });
  Object.entries(state.knockout.matches||{}).forEach(([rd,ms])=>{if(rd==='3RD')return;(ms||[]).forEach(m=>(m||[]).forEach(id=>id&&setStage(id,rd)))});
  const final=(state.knockout.results.F||[])[0];
  if(final){setStage(final.winner,'Champion');setStage(final.winner===final.tA?final.tB:final.tA,'Final')}
  if(state.sc256&&state.sc256.champion)setStage(state.sc256.champion,'Champion');
  const topScorerByTeam={};
  Object.values(players).forEach(p=>{const cur=topScorerByTeam[p.team];if(!cur||p.goals>cur.goals||(p.goals===cur.goals&&p.assists>cur.assists))topScorerByTeam[p.team]=p});
  Object.values(teamStats).forEach(s=>{
    const avgOpp=s.opp.length?s.opp.reduce((a,b)=>a+b,0)/s.opp.length:teamOvr(s.id);
    const own=teamOvr(s.id),beatOvr=s.beaten&&s.beaten.length?s.beaten.reduce((a,b)=>a+b,0)/s.beaten.length:0;
    const lostOvr=s.lostTo&&s.lostTo.length?s.lostTo.reduce((a,b)=>a+b,0)/s.lostTo.length:null;
    const stageBonus=({0:0,1:4,2:8,3:14,4:22,5:32,6:48,7:65,8:78,9:96})[s.stageRank]||0;
    const underdogBonus=Math.max(0,(avgOpp-own))*1.25+Math.max(0,(beatOvr-own))*1.8;
    const bigTeamExpectation=Math.max(0,own-74)*1.2;
    s.ownOvr=own;s.avgOpp=avgOpp;s.beatOvr=beatOvr;s.lostOvr=lostOvr;s.topScorer=topScorerByTeam[s.id]||null;
    s.score=s.pts*4+s.gd*2+s.gf*.9+s.cs*2+s.koWins*5+stageBonus+avgOpp/8+underdogBonus-s.yc*.15-s.rc*1.2;
    s.worstScore=(s.l*8+Math.max(0,-s.gd)*3+Math.max(0,s.ga-s.gf)*1.5+Math.max(0,own-avgOpp)*.9+bigTeamExpectation+(s.stageRank<=1&&own>=78?22:0)+(lostOvr!=null?Math.max(0,own-lostOvr)*1.7:0))-(s.w*4+s.pts*.8+s.stageRank*4);
  });
  const teamRank=Object.values(teamStats).filter(s=>s.mp>0).sort((a,b)=>b.score-a.score||b.stageRank-a.stageRank||b.gd-a.gd||b.gf-a.gf);
  const worstRank=Object.values(teamStats).filter(s=>s.mp>0).sort((a,b)=>b.worstScore-a.worstScore||a.gd-b.gd||b.ownOvr-a.ownOvr);
  const bestTeam=teamRank[0]||null,maxScore=bestTeam?bestTeam.score:1;
  const teamCard=(s,i)=>{
    const t=T[s.id]||{n:s.id,f:''},ts=s.topScorer,bar=Math.max(5,Math.min(100,s.score/maxScore*100));
    return`<div class="gb-team-card ${i===0?'best':''}" onclick="showTeam('${s.id}')">
      <div class="gb-team-rank">${i+1}</div>
      <img src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <div class="gb-team-main">
        <div class="gb-team-top"><b>${t.n}</b><span>${stageLabel[s.stage]||s.stage}</span></div>
        <div class="gb-meter"><i style="width:${bar}%"></i></div>
        <div class="gb-team-metrics"><span>${s.w}-${s.d}-${s.l}</span><span>${s.gf}:${s.ga}</span><span>${s.gd>0?'+':''}${s.gd} GD</span><span>${s.cs} CS</span><span>${Math.round(s.avgOpp)} opp</span><span>${Math.round(s.ownOvr)} OVR</span></div>
        <div class="gb-team-detail">${ts?`Top scorer: ${ts.name} (${ts.goals}G, ${ts.assists}A)`:s.biggest?`Best win: ${s.biggest.score} vs ${T[s.biggest.opp]?.n||s.biggest.opp}`:'No standout scorer yet'}</div>
      </div>
      <div class="gb-team-score"><b>${Math.round(s.score)}</b><small>form ${s.form.slice(-5).join('')}</small></div>
    </div>`;
  };
  const worstCard=(s,i)=>{
    const t=T[s.id]||{n:s.id,f:''},bar=Math.max(5,Math.min(100,s.worstScore/Math.max(1,worstRank[0]?.worstScore||1)*100));
    const reason=s.ownOvr>=78&&s.stageRank<=1?'Big team underperformed':s.gd<0?'Leaky tournament':s.lostOvr&&s.lostOvr<s.ownOvr?'Lost below rating':'Low points return';
    return`<div class="gb-team-card worst" onclick="showTeam('${s.id}')">
      <div class="gb-team-rank">${i+1}</div><img src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <div class="gb-team-main"><div class="gb-team-top"><b>${t.n}</b><span>${reason}</span></div><div class="gb-meter bad"><i style="width:${bar}%"></i></div>
      <div class="gb-team-metrics"><span>${s.w}-${s.d}-${s.l}</span><span>${s.gf}:${s.ga}</span><span>${s.gd>0?'+':''}${s.gd} GD</span><span>${Math.round(s.ownOvr)} OVR</span><span>${Math.round(s.avgOpp)} opp</span></div>
      <div class="gb-team-detail">${s.lostOvr?`Average OVR of teams they lost to: ${Math.round(s.lostOvr)}`:'No losses, but weak overall output'}</div></div>
      <div class="gb-team-score"><b>${Math.round(s.worstScore)}</b><small>risk</small></div>
    </div>`;
  };

  let html=`<div class="gb-page"><div class="gb-title"><h2>GOLDEN BOOT</h2><div>Top scorers, creators, and the tournament's best overall team</div></div>`;
  if(!sorted.length)html+=`<div class="gb-empty">No matches simulated yet</div>`;
  html+=`<div class="gb-lists"><section><h3>TOP SCORERS</h3>`;
  sorted.forEach((s,i)=>{
    const t=T[s.team]||{n:s.team,f:''};
    html+=`<div class="gb-entry ${i<3?'top':''}" style="cursor:pointer;animation-delay:${i*0.04}s;border-left:3px solid ${i===0?'#d4a843':i<3?'#c8c0b0':'transparent'};border-radius:0 10px 10px 0;background:${i===0?'linear-gradient(90deg,rgba(212,168,67,.12),transparent)':'rgba(255,255,255,.3)'}" onclick="showPlayer('${s.team}',${JSON.stringify(s.name)})"><span class="gb-rank">${i+1}</span>${(typeof playerImg==='function')?playerImg(s.name,s.team,30):''}<img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'"><span style="flex:1;font-weight:${i<3?700:500}">${s.name}</span><span class="gb-goals">${s.goals} G</span></div>`;
  });
  html+=`</section><section><h3>ASSIST LEADERS</h3>`;
  if(sortedA.length){
    sortedA.forEach((s,i)=>{
      const t=T[s.team]||{n:'?',f:'xx'};
      html+=`<div class="gb-entry ${i<3?'top':''}" style="animation-delay:${i*0.04}s;border-left:3px solid ${i===0?'#4ecdc4':i<3?'#c8c0b0':'transparent'};border-radius:0 10px 10px 0;background:${i===0?'linear-gradient(90deg,rgba(78,205,196,.12),transparent)':'rgba(255,255,255,.3)'}"><span class="gb-rank">${i+1}</span>${(typeof playerImg==='function')?playerImg(s.name,s.team,30):''}<img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'"><span style="flex:1;font-weight:${i<3?700:500}">${s.name}</span><span class="gb-goals" style="color:#4ecdc4">${s.assists} A</span></div>`;
    });
  }else if(sorted.length)html+=`<div class="gb-empty small">No assists recorded yet</div>`;
  html+=`</section></div>`;
  if(gloveRank.length||youngRank.length){
    const awardEntry=(p,i,accent,metric,extra,kind)=>{const t=T[p.team]||{n:p.team,f:''};return`<div class="gb-award-entry ${i===0?'winner':''}" onclick="${kind==='player'?`showPlayer('${p.team}',${JSON.stringify(p.name)})`:`showTeam('${p.team}')`}">
      <span class="gb-rank">${i+1}</span>${(kind==='player'&&typeof playerImg==='function')?playerImg(p.name,p.team,32):''}<img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <div class="gb-award-main"><b>${p.name}</b><span>${t.n} - ${extra}</span></div><strong style="color:${accent}">${metric}</strong>
    </div>`};
    html+=`<div class="gb-awards-grid">
      <section class="gb-award-panel glove"><h3>GOLDEN GLOVE</h3><p>Clean sheets, saves, games played, and goals conceded.</p>${gloveRank.map((g,i)=>awardEntry(g,i,'#45b7d1',`${g.cs} CS`,`${g.saves} saves - ${g.ga} GA`,'team')).join('')||'<div class="gb-empty small">No keeper data yet</div>'}</section>
      <section class="gb-award-panel young"><h3>YOUNG PLAYER</h3><p>U23 production weighted by goals, assists, starts, and player OVR.</p>${youngRank.map((p,i)=>awardEntry(p,i,'#2d8543',`${Math.round(p.score)}`,`${p.age||'?'}y - ${p.goals}G ${p.assists}A - ${p.apps} app`,'player')).join('')||'<div class="gb-empty small">No U23 players active yet</div>'}</section>
    </div>`;
  }
  if(bestTeam){
    const bt=T[bestTeam.id]||{n:bestTeam.id,f:''};
    html+=`<section class="gb-team-tracker">
      <div class="gb-tracker-hero">
        <div class="gb-tracker-kicker">Overall best team tracker</div>
        <div class="gb-tracker-club"><img src="${flagUrl(bt.f)}" onerror="this.style.display='none'"><div><h3>${bt.n}</h3><p>${stageLabel[bestTeam.stage]||bestTeam.stage} - ${bestTeam.w}-${bestTeam.d}-${bestTeam.l} - ${bestTeam.gf} scored, ${bestTeam.ga} conceded</p></div></div>
        <div class="gb-tracker-grid"><span><b>${Math.round(bestTeam.score)}</b><small>rating</small></span><span><b>${bestTeam.pts}</b><small>points</small></span><span><b>${bestTeam.gd>0?'+':''}${bestTeam.gd}</b><small>goal diff</small></span><span><b>${bestTeam.koWins}</b><small>KO wins</small></span><span><b>${bestTeam.cs}</b><small>clean sheets</small></span><span><b>${Math.round(bestTeam.beatOvr||0)}</b><small>beaten OVR</small></span></div>
      </div>
      <div class="gb-team-list">${teamRank.slice(0,8).map(teamCard).join('')}</div>
    </section>
    <section class="gb-worst-tracker"><h3>WORST TEAMS OF THE TOURNAMENT</h3><div class="gb-team-list">${worstRank.slice(0,8).map(worstCard).join('')}</div></section>`;
  }
  html+=`</div>`;
  return html;
}

function renderStats(){
  const all=getAllResults();
  if(!all.length)return`<div style="text-align:center;padding:60px;color:#888"><p style="font-family:'Bebas Neue';font-size:18px;letter-spacing:2px">No matches simulated yet</p></div>`;
  
  const totalGoals=all.reduce((s,r)=>s+r.gA+r.gB,0);
  const avgGoals=(totalGoals/all.length).toFixed(2);
  const highScoring=all.reduce((best,r)=>(r.gA+r.gB)>(best.gA+best.gB)?r:best,all[0]);
  const totalCards=all.reduce((s,r)=>s+r.events.filter(e=>e.type==='yellow').length,0);
  const totalReds=all.reduce((s,r)=>s+r.events.filter(e=>e.type==='red').length,0);
  const cleanSheets=all.reduce((s,r)=>s+(r.gA===0?1:0)+(r.gB===0?1:0),0);
  const ownGoals=all.reduce((s,r)=>s+r.events.filter(e=>e.type==='goal'&&e.og).length,0);
  const varDisallowed=all.reduce((s,r)=>s+r.events.filter(e=>e.type==='var_disallowed').length,0);
  const penalties=all.filter(r=>r.penA!==null).length;
  
  // Biggest upset: largest OVR diff where weaker team won
  let biggestUpset=null;
  all.forEach(r=>{
    if(!r.winner)return;
    const ovrA=(T[r.tA].a+T[r.tA].m+T[r.tA].d)/3;
    const ovrB=(T[r.tB].a+T[r.tB].m+T[r.tB].d)/3;
    const winOvr=r.winner===r.tA?ovrA:ovrB;
    const loseOvr=r.winner===r.tA?ovrB:ovrA;
    const diff=loseOvr-winOvr;
    if(diff>0&&(!biggestUpset||diff>biggestUpset.diff))biggestUpset={r,diff};
  });
  
  // Scoreline frequency
  const scorelines={};
  all.forEach(r=>{const k=`${Math.max(r.gA,r.gB)}-${Math.min(r.gA,r.gB)}`;scorelines[k]=(scorelines[k]||0)+1});
  const topScorelines=Object.entries(scorelines).sort((a,b)=>b[1]-a[1]).slice(0,5);
  
  // Group of death
  const groupPower={};
  Object.entries(G).forEach(([g,teams])=>{groupPower[g]=teams.reduce((s,id)=>s+(T[id].a+T[id].m+T[id].d)/3,0)/4});
  const deathGroup=Object.entries(groupPower).sort((a,b)=>b[1]-a[1])[0];
  
  const stat=(label,val,icon)=>`<div style="background:#fff;border-radius:10px;padding:16px;border:1px solid #e0d8c8;text-align:center">
    <div style="font-size:24px;margin-bottom:4px">${icon}</div>
    <div style="font-family:'Bebas Neue';font-size:28px;color:#1a1a3a">${val}</div>
    <div style="font-size:11px;color:#888;font-family:'Bebas Neue';letter-spacing:1px">${label}</div>
  </div>`;
  
  let html=`<div style="text-align:center;margin-bottom:24px">
    <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px">ðŸ“Š TOURNAMENT STATS</h2>
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-bottom:20px">
    ${stat('MATCHES PLAYED',all.length,'ðŸŸï¸')}
    ${stat('TOTAL GOALS',totalGoals,'âš½')}
    ${stat('AVG GOALS/MATCH',avgGoals,'ðŸ“ˆ')}
    ${stat('YELLOW CARDS',totalCards,'ðŸŸ¨')}
    ${stat('RED CARDS',totalReds,'ðŸŸ¥')}
    ${stat('CLEAN SHEETS',cleanSheets,'ðŸ§¤')}
    ${stat('OWN GOALS',ownGoals,'ðŸ”´')}
    ${stat('VAR DISALLOWED',varDisallowed,'ðŸ“º')}
    ${stat('PENALTY SHOOTOUTS',penalties,'ðŸŽ¯')}
    ${stat('GROUP OF DEATH','Group '+deathGroup[0]+' ('+deathGroup[1].toFixed(0)+')','ðŸ’€')}
  </div>`;
  
  if(highScoring)html+=`<div class="group-card" style="padding:16px;margin-bottom:12px"><div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:6px">HIGHEST SCORING MATCH</div>
    <div style="font-size:15px;font-weight:600">${T[highScoring.tA].flag||''} ${T[highScoring.tA].n} ${highScoring.gA} â€” ${highScoring.gB} ${T[highScoring.tB].n} (${highScoring.gA+highScoring.gB} goals)</div></div>`;
  
  if(biggestUpset)html+=`<div class="group-card" style="padding:16px;margin-bottom:12px"><div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:6px">ðŸš¨ BIGGEST UPSET</div>
    <div style="font-size:15px;font-weight:600">${T[biggestUpset.r.tA].n} ${biggestUpset.r.gA} â€” ${biggestUpset.r.gB} ${T[biggestUpset.r.tB].n} (${biggestUpset.diff.toFixed(0)} OVR gap)</div></div>`;
  
  html+=`<div class="group-card" style="padding:16px"><div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:8px">MOST COMMON SCORELINES</div>`;
  topScorelines.forEach(([k,v])=>{
    const pct=((v/all.length)*100).toFixed(0);
    html+=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
      <span style="font-family:'Bebas Neue';font-size:18px;min-width:40px">${k}</span>
      <div style="flex:1;height:10px;background:#e8e0d0;border-radius:5px;overflow:hidden"><div style="width:${pct}%;height:100%;background:#d4a843;border-radius:5px"></div></div>
      <span style="font-size:12px;color:#888;min-width:50px">${v} (${pct}%)</span>
    </div>`;
  });
  html+=`</div>`;
  return html;
}

function setAllTeamsFilter(mode,value,league){
  state.teamFilterMode=mode||'all';
  state.teamFilterValue=value||'';
  state.teamFilterLeague=league||'';
  state.teamSearch='';
  render();
}

function allTeamsFilterLabel(){
  const mode=state.teamFilterMode||'all',value=state.teamFilterValue||'',league=state.teamFilterLeague||'';
  if(mode==='confed')return value+' NATIONS';
  if(mode==='nations')return 'NATIONS';
  if(mode==='clubs')return 'CLUB TEAMS';
  if(mode==='clubCountry')return value.toUpperCase()+' CLUBS';
  if(mode==='clubLeague')return value.toUpperCase()+' - '+league;
  return 'ALL TEAMS';
}

function allTeamsFilterTabsHTML(allPool){
  const mode=state.teamFilterMode||'all',value=state.teamFilterValue||'',leagueValue=state.teamFilterLeague||'';
  const isClub=id=>typeof isClubTeam==='function'&&isClubTeam(id);
  const count=fn=>allPool.filter(fn).length;
  const esc=v=>String(v||'').replace(/'/g,"\\'");
  const active=(m,v,l)=>mode===m&&(v||'')===(value||'')&&(l==null||(l||'')===(leagueValue||''));
  const img=src=>src?`<img class="league-logo-mini" src="${src}" onerror="this.style.display='none'">`:'';
  const btn=(m,v,label,n,logo,l)=>`<button class="allteams-chip ${active(m,v,l)?'active':''}" onclick="setAllTeamsFilter('${m}','${esc(v)}','${esc(l||'')}')">${img(logo)}<span>${label}</span>${n!=null?`<b>${n}</b>`:''}</button>`;
  const confs=(typeof WC_CONFEDS_UI!=='undefined'?WC_CONFEDS_UI:['UEFA','CONMEBOL','CONCACAF','CAF','AFC','OFC']);
  const clubIds=allPool.filter(isClub);
  const preferred=['England','France','Italy','Spain','Germany','Portugal','Netherlands','Scotland','Turkey','Belgium','Ukraine','Brazil','Argentina','United States','Mexico','Saudi Arabia','Japan','Monaco','Wales'];
  const countries=[...new Set(clubIds.map(id=>typeof clubCountry==='function'?clubCountry(id):'Other'))].sort((a,b)=>{
    const ia=preferred.indexOf(a),ib=preferred.indexOf(b);
    return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b);
  });
  const activeCountry=(mode==='clubCountry'||mode==='clubLeague')?value:'';
  const countryClubIds=activeCountry?clubIds.filter(id=>(typeof clubCountry==='function'?clubCountry(id):'Other')===activeCountry):[];
  const leagues=[...new Set(countryClubIds.map(id=>(CLUB_TEAMS[id]||T[id]||{}).c).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  return `<div class="allteams-browser">
    <div class="allteams-row primary">${btn('all','','All',allPool.length)}${btn('nations','','Countries',count(id=>!isClub(id)))}${btn('clubs','','Clubs',clubIds.length)}</div>
    ${mode==='nations'||mode==='confed'||mode==='all'?`<div class="allteams-row">${confs.map(cf=>btn('confed',cf,cf,count(id=>!isClub(id)&&teamConfed(id)===cf))).join('')}</div>`:''}
    ${countries.length&&(mode==='clubs'||mode==='clubCountry'||mode==='clubLeague')?`<div class="allteams-row">${countries.map(ct=>btn('clubCountry',ct,ct,count(id=>isClub(id)&&(typeof clubCountry==='function'?clubCountry(id):'Other')===ct))).join('')}</div>`:''}
    ${leagues.length?`<div class="allteams-row leagues">${leagues.map(lg=>btn('clubLeague',activeCountry,lg,count(id=>isClub(id)&&(typeof clubCountry==='function'?clubCountry(id):'Other')===activeCountry&&((CLUB_TEAMS[id]||T[id]||{}).c)===lg),typeof clubLeagueLogo==='function'?clubLeagueLogo(lg):'',lg)).join('')}</div>`:''}
  </div>`;
}

function renderAllTeams(){
  syncConfOverrides();
  // Include every nation available to qualifying, not only the 48 tournament finalists.
  Object.keys(ALL_NATIONS).forEach(id=>{if(!T[id])T[id]=nationToTeam(id)});
  const activeTeams=Object.keys(G).reduce((a,g)=>a.concat(G[g]),[]);
  const allPool=[...new Set([...activeTeams,...Object.keys(ALL_NATIONS),...Object.keys(T),...Object.keys(GUEST_TEAMS),...Object.keys(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS:{})])].filter(id=>(T[id]&&T[id].n)||(GUEST_TEAMS[id]&&GUEST_TEAMS[id].n)||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id]&&CLUB_TEAMS[id].n));
  const sorted=allPool.sort((a,b)=>{
    const tA=T[a]||GUEST_TEAMS[a]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[a])||{a:30,m:30,d:30};const tB=T[b]||GUEST_TEAMS[b]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[b])||{a:30,m:30,d:30};
    const oA=(tA.a+tA.m+tA.d)/3;const oB=(tB.a+tB.m+tB.d)/3;return oB-oA;
  });
  const search=(state.teamSearch||'').replace(/"/g,'&quot;');
  if(typeof syncTeamRatingFromPlayers==='function')sorted.forEach(id=>{
    const ps=typeof teamPlayers==='function'?teamPlayers(id):[];
    if(ps&&ps.some(p=>p&&p.nat&&p.nat!==id))syncTeamRatingFromPlayers(id);
  });
  const mode=state.teamFilterMode||'all',value=state.teamFilterValue||'';
  const isClub=id=>typeof isClubTeam==='function'&&isClubTeam(id);
  const filtered=sorted.filter(id=>{
    const club=isClub(id);
    if(mode==='nations')return !club;
    if(mode==='clubs')return club;
    if(mode==='confed')return !club&&teamConfed(id)===value;
    if(mode==='clubCountry')return club&&(typeof clubCountry==='function'?clubCountry(id):'Other')===value;
    if(mode==='clubLeague')return club&&(typeof clubCountry==='function'?clubCountry(id):'Other')===value&&((T[id]||GUEST_TEAMS[id]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id])||{}).c)===(state.teamFilterLeague||'');
    return true;
  });
  let html=`<div style="text-align:center;margin-bottom:20px">
    <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px">ALL ${filtered.length} TEAMS</h2>
    <div style="color:#888;font-size:12px;font-family:'Bebas Neue';letter-spacing:2px"><span id="teamVisibleCount">${filtered.length}</span> SHOWN - ${allTeamsFilterLabel()} - RANKED BY OVERALL RATING</div>
    ${allTeamsFilterTabsHTML(sorted)}
    <div style="max-width:520px;margin:14px auto 0;position:relative"><span style="position:absolute;left:14px;top:9px;color:#888">⌕</span><input id="allTeamsSearch" value="${search}" oninput="filterAllTeams(this.value)" placeholder="Search country, code, or confederation…" style="width:100%;box-sizing:border-box;padding:10px 14px 10px 38px;border:1px solid #d8d0c2;border-radius:22px;background:#fff;font-size:13px;outline:none;box-shadow:0 3px 12px rgba(0,0,0,.06)"></div>
  </div>
  <div id="allTeamsGrid" class="abbr-grid">`;
  filtered.forEach((id,i)=>{
    const t=T[id]||GUEST_TEAMS[id]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id]);if(!t)return'';const club=isClub(id),ovr=Math.round((t.a+t.m+t.d)/3),conf=teamConfed(id),ct=club&&(typeof clubCountry==='function'?clubCountry(id):'');
    const key=(id+' '+t.n+' '+conf+' '+ct).toLowerCase().replace(/"/g,'&quot;');
    const oc=ovr>=85?'#d4a843':ovr>=75?'#2d8543':'#aaa';
    html+=`<div class="abbr-card click all-team-card" data-team-search="${key}" style="animation:fadeIn .3s ease ${i*0.012}s both" onclick="showTeam('${id}')">
      <img class="flag-img ${club?'club-logo-img':''}" src="${flagUrl(t.f)}" loading="lazy" decoding="async" onerror="this.style.display='none'">
      <div class="abbr-id"><div class="abbr-code">${typeof teamDisplayCode==='function'?teamDisplayCode(id):id}</div><div class="abbr-name">${t.n} - ${club&&typeof clubLeagueLogo==='function'&&clubLeagueLogo(t.c)?`<img class="league-logo-inline" src="${clubLeagueLogo(t.c)}" loading="lazy" decoding="async" onerror="this.style.display='none'">`:''}${t.c}</div></div>
      ${teamConfSelectHTML(id,'team-card-conf')}
      <div class="abbr-ovr" style="color:${oc}">${ovr}</div>
    </div>`;
  });
  html+=`</div><div id="allTeamsEmpty" style="display:none;text-align:center;padding:36px;color:#888">No teams match that search.</div>`;
  setTimeout(()=>{if(state.teamSearch)filterAllTeams(state.teamSearch)},0);
  return html;
}

function filterAllTeams(value){
  state.teamSearch=value||'';const q=state.teamSearch.trim().toLowerCase();let shown=0;
  document.querySelectorAll('.all-team-card').forEach(card=>{const hit=!q||(card.dataset.teamSearch||'').includes(q);card.style.display=hit?'':'none';if(hit)shown++});
  const count=document.getElementById('teamVisibleCount');if(count)count.textContent=shown;
  const empty=document.getElementById('allTeamsEmpty');if(empty)empty.style.display=shown?'none':'block';
}


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// MATCH DETAIL MODAL
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

function showMatchDetail(a,b,gId){
  const results=state.groupResults[gId]||[];
  const r=results.find(x=>x.tA===a&&x.tB===b);
  if(!r)return;
  showMatchModal(r);
}

function showKODetail(round,idx){
  const r=(state.knockout.results[round]||[])[idx];
  if(!r)return;
  showMatchModal(r);
}

function showMatchModal(r){
  const tA=T[r.tA],tB=T[r.tB];
  // Custom, per-tournament scoreboard (Scoreboard Studio). Falls back to the
  // classic broadcast board markup if the studio module isn't present.
  const boardHTML=(typeof sbRenderBoard==='function')
    ? sbRenderBoard(r)
    : `<div class="match-broadcast-board">
        <div class="mbb-status"><span>FULL TIME</span><b>${r.comp||r.stadium||'FINAL SCORE'}</b></div>
        <div class="mbb-scoreline">
          <div class="mbb-team"><img src="${flagUrl(tA.f)}"><strong>${tA.n}</strong></div>
          <div class="mbb-score"><b>${r.gA}</b>${typeof wcEditionMark==='function'?wcEditionMark(state.wcYear||2026,'mbb-logo'):ASB_TROPHY}<b>${r.gB}</b></div>
          <div class="mbb-team right"><strong>${tB.n}</strong><img src="${flagUrl(tB.f)}"></div>
        </div>
        ${r.penA!==null?`<div class="mbb-pens">PENALTIES · ${r.penA} — ${r.penB}</div>`:''}
        <div class="mbb-goals"><div>${matchSideSummaryHTML(r,r.tA,'left',true)||'<span>NO GOALS</span>'}</div><strong>SUMMARY</strong><div>${matchSideSummaryHTML(r,r.tB,'right',true)||'<span>NO GOALS</span>'}</div></div>
      </div>`;

  let html=`<div class="modal-overlay" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()">
      ${boardHTML}
      <div class="modal-body">
        ${conquestResultPanel(r)}
        ${r.venueHost?`<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:8px 10px;border:1px solid ${r.worldCupHostAdvantage?'#d4a843':'#e0d8c8'};border-radius:8px;background:${r.worldCupHostAdvantage?'#fff8dc':'#fbf8f1'};font-size:12px;color:#6f654f">
          <span style="font-family:'Bebas Neue';letter-spacing:1.5px;color:${r.worldCupHostAdvantage?'#8a6512':'#888'}">HOST VENUE</span>
          <span>${((T[r.venueHost]||{}).n)||r.venueHost}</span>
          ${r.worldCupHostAdvantage?`<b style="margin-left:auto;color:#2d8543">${r.homeSide==='A'?tA.n:tB.n} home-country boost</b>`:''}
        </div>`:''}
        <div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin-bottom:10px">ALL MATCH EVENTS</div>`;
  
  r.events.forEach(e=>{
    if(e.type==='stoppage'){html+=`<div class="event-item" style="background:#f0f0e8;border-left-color:#888"><span class="event-minute">${e.min}'</span><span class="event-icon">&#9201;</span><span class="event-text" style="color:#888">${e.min>=100?'Extra time':'Added time'}: +${e.added} minutes</span></div>`;return}
    if(e.type==='et_start'){html+=`<div class="event-item" style="background:#e8f0ff;border-left-color:#4488cc"><span class="event-minute"></span><span class="event-icon">&#128276;</span><span class="event-text" style="color:#4488cc;font-weight:700">EXTRA TIME BEGINS</span></div>`;return}
    if(e.type==='sub'){const imp=e.impact!=null?` <small style="color:${e.impact>=2?'#2d8543':e.impact<=-2?'#cc3333':'#888'}">(${e.impact>0?'+':''}${e.impact} impact)</small>`:'';html+=`<div class="event-item" style="background:#f0fff0;border-left-color:#2d8543"><span class="event-minute">${fmtMin(e)}'</span><span class="event-icon">&#128260;</span><span class="event-text">\u2193 ${e.off} \u2192 \u2191 ${e.on}${imp} <span class="event-team">${T[e.team].n}</span></span></div>`;return}
    if(e.type==='injury'){html+=`<div class="event-item" style="background:#fff5f5;border-left-color:#cc6600"><span class="event-minute">${fmtMin(e)}'</span><span class="event-icon">&#127973;</span><span class="event-text">${e.player} injured${e.injuryGames?` - out ${e.injuryGames} match${e.injuryGames>1?'es':''}`:''} <span class="event-team">${T[e.team].n}</span></span></div>`;return}
    if(e.type==='second_yellow'){html+=`<div class="event-item red"><span class="event-minute">${fmtMin(e)}'</span><span class="event-icon">\u{1F7E8}\u{1F7E8}\u27A1\uFE0F\u{1F7E5}</span><span class="event-text">${e.player} SECOND YELLOW - suspended 1 match (${T[e.team].n})</span></div>`;return}
    if(e.type==='halftime'||e.type==='fulltime'||e.type==='fulltime_et'||e.type==='et_halftime'){return}
    if(e.type==='var_disallowed'){html+=`<div class="event-item" style="background:#f8f0f0;border-left-color:#999;text-decoration:line-through"><span class="event-minute">${fmtMin(e)}'</span><span class="event-icon">&#128250;\u274C</span><span class="event-text">${e.player} \u2014 GOAL DISALLOWED (VAR) <span class="event-team">${T[e.team].n}</span></span></div>`;return}
    if(e.type==='corner'){html+=`<div class="event-item" style="background:#eefafa;border-left-color:#4ecdc4"><span class="event-minute">${fmtMin(e)}'</span><span class="event-icon">âš‘</span><span class="event-text">Corner <span class="event-team">${T[e.team].n}</span></span></div>`;return}
    if(!e.team)return;
    const icon=e.type==='goal'?(e.og?'\u{1F534}':e.pen?'\u{1F3AF}':'\u26BD'):e.type==='yellow'?'\u{1F7E8}':'\u{1F7E5}';
    const cls=e.type==='goal'?'goal':e.type==='yellow'?'yellow':'red';
    const side=e.team?T[e.team].n:'';
    let text=e.player||'';
    if(e.type==='goal'&&e.og)text+=' (OWN GOAL)';
    else if(e.type==='goal'&&e.assist)text+=` (assist: ${e.assist})`;
    if(e.subImpact)text+=' [SUB IMPACT]';
    if(e.pen)text+=' [PENALTY]';
    if(e.et)text+=' [ET]';
    if(e.var&&!e.varDisallowed)text+=' \u2705 VAR CONFIRMED';
    if(e.type==='red'&&e.suspensionGames)text+=` - suspended ${e.suspensionGames} match${e.suspensionGames>1?'es':''}`;
    html+=`<div class="event-item ${cls}">
      <span class="event-minute">${fmtMin(e)}'</span>
      <span class="event-icon">${icon}</span>
      <span class="event-text">${text} <span class="event-team">${side}</span></span>
    </div>`;
  });
  
  // Match stats
  if(r.stats){
    const s=r.stats;
    const statBar=(label,vA,vB,unit='')=>{const total=(+vA)+(+vB),pctA=total?Math.round((+vA)/total*100):50,pctB=100-pctA;return`<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:12px">
      <span style="width:54px;text-align:right;font-weight:600">${vA}${unit} <small style="color:#999">(${pctA}%)</small></span>
      <div style="flex:1;display:flex;height:8px;border-radius:4px;overflow:hidden;background:#e8e0d0">
        <div style="width:${pctA}%;background:#1a1a3a;border-radius:4px 0 0 4px"></div>
        <div style="width:${pctB}%;background:#888;border-radius:0 4px 4px 0"></div>
      </div>
      <span style="width:54px;font-weight:600">${vB}${unit} <small style="color:#999">(${pctB}%)</small></span>
    </div><div style="text-align:center;font-size:9px;color:#999;margin:-2px 0 4px">${label}</div>`};
    html+=`<div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin:16px 0 8px">MATCH STATISTICS</div>`;
    html+=statBar('Possession',s.possA,s.possB,'%');
    html+=statBar('Shots',s.shotsA,s.shotsB);
    html+=statBar('Shots on Target',s.sotA,s.sotB);
    if(s.xgA!=null)html+=statBar('Expected Goals (xG)',s.xgA,s.xgB);
    html+=statBar('Corners',s.cornA,s.cornB);
    html+=statBar('Fouls',s.foulsA,s.foulsB);
    html+=statBar('Pass Accuracy',s.passA,s.passB,'%');
  }
  
  // Penalty shootout detail
  if(r.penDetail){
    const outcomeLabel=k=>{
      if(!k)return'kick not required';
      const nice={goal:'goal',bottom_corner:'bottom corner',top_corner:'top corner',inside_post:'inside post',roof_net:'roof of net',keeper_wrong:'keeper wrong way',keeper_close_goal:'keeper almost saved it',panenka:'Panenka',saved:'saved',post:'post',crossbar:'crossbar',wide:'wide',over:'over',skied:'skied',dragged_wide:'dragged wide'};
      return`${k.scored?'\u2705':'\u274C'} ${k.player} <small style="color:#888">${nice[k.outcome]||k.outcome||''}${k.stutter?' - stutter':''}</small>`;
    };
    html+=`<div style="font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;margin:16px 0 8px">PENALTY SHOOTOUT</div>`;
    html+=`<table style="width:100%;border-collapse:collapse;font-size:12px">
      <tr style="color:#888;font-size:10px"><th style="text-align:left;padding:4px">${tA.n}</th><th style="width:30px">#</th><th style="text-align:right;padding:4px">${tB.n}</th></tr>`;
    r.penDetail.shooters.concat(r.penDetail.sudden).forEach(s=>{
      const b=outcomeLabel(s.teamB);
      html+=`<tr style="border-bottom:1px solid #eee">
        <td style="padding:4px;color:${s.teamA.scored?'#2d8543':'#cc3333'}">${outcomeLabel(s.teamA)}</td>
        <td style="text-align:center;font-family:'Bebas Neue';color:#888">${s.round}</td>
        <td style="padding:4px;text-align:right;color:${s.teamB?(s.teamB.scored?'#2d8543':'#cc3333'):'#999'}">${b}</td>
      </tr>`;
    });
    html+=`</table>`;
  }
  
  html+=`<div style="text-align:center;margin-top:16px">

        <button onclick="closeModal()" style="padding:8px 24px;border:1px solid #ddd;border-radius:6px;background:#fff;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px">CLOSE</button>
      </div></div></div></div>`;
  document.getElementById('modalContainer').innerHTML=html;
}

function teamTournamentFormHTML(id){
  const all=getAllResults().filter(r=>r.tA===id||r.tB===id);
  if(!all.length)return`<div class="team-info-panel"><div class="tip-title">CURRENT FORM</div><div class="team-info-empty">No matches played in this tournament yet.</div></div>`;
  const limit=state.teamRecentLimit===15?15:state.teamRecentLimit===10?10:5;
  const recent=all.slice(-limit).map(r=>{
    const forG=r.tA===id?r.gA:r.gB,against=r.tA===id?r.gB:r.gA,opp=r.tA===id?r.tB:r.tA;
    const code=forG>against?'W':forG===against?'D':'L';
    return{code,forG,against,opp,comp:r.comp||''};
  });
  const gf=all.reduce((s,r)=>s+(r.tA===id?r.gA:r.gB),0),ga=all.reduce((s,r)=>s+(r.tA===id?r.gB:r.gA),0);
  const pts=recent.reduce((s,x)=>s+(x.code==='W'?3:x.code==='D'?1:0),0);
  const pct=recent.length?pts/(recent.length*3):0;
  const mood=pct>=.72?'Excellent':pct>=.55?'Strong':pct>=.38?'Mixed':pct>=.22?'Shaky':'Cold';
  return`<div class="team-info-panel team-current-form"><div class="tip-title">CURRENT FORM <small>LAST ${recent.length} THIS TOURNAMENT</small></div>
    <div class="team-form-row">${recent.map(x=>`<span class="${x.code.toLowerCase()}" title="${x.forG}-${x.against} vs ${(T[x.opp]||{}).n||x.opp}${x.comp?' - '+x.comp:''}">${x.code}</span>`).join('')}</div>
    <div class="team-info-metrics"><span>${all.length} played</span><span>${gf}:${ga} goals</span><span>${gf-ga>0?'+':''}${gf-ga} GD</span><span>${mood} momentum</span></div>
  </div>`;
}
function teamAvailabilityHTML(id){
  const rows=(typeof availabilityRows==='function')?availabilityRows(id):[];
  const fatigue=state.teamFatigue&&state.teamFatigue[id]?state.teamFatigue[id]:0;
  const deb=(typeof teamAvailabilityDebuff==='function'?teamAvailabilityDebuff(id):0)+(typeof teamFatigueDebuff==='function'?teamFatigueDebuff(id):0);
  let html=`<div class="team-info-panel"><div class="tip-title">SQUAD AVAILABILITY</div>`;
  if(!rows.length&&fatigue<.6)html+=`<div class="team-info-empty">Full squad available. No meaningful fatigue build-up.</div>`;
  else{
    html+=`<div class="team-info-metrics"><span>${rows.length} unavailable</span><span>${fatigue.toFixed(1)} fatigue</span><span>-${deb.toFixed(1)} OVR pressure</span></div>`;
    rows.forEach(r=>{const role=(typeof playerRoleInfo==='function')?playerRoleInfo(id,r.name):{pos:'MID',idx:0};const ovr=(typeof playerOvrEstimate==='function')?playerOvrEstimate(id,r.name,role.pos,role.idx):'';html+=`<div class="team-availability-row ${r.kind}"><b>${r.name}</b><span>${r.kind} - ${r.games} match${r.games>1?'es':''}${r.reason?' - '+r.reason:''}</span><i>${role.pos} ${Math.round(ovr)}</i></div>`});
    if(fatigue>=.6)html+=`<div class="team-availability-row fatigue"><b>Squad fatigue</b><span>Fixture load is lowering intensity and late-match sharpness.</span><i>${fatigue.toFixed(1)}</i></div>`;
  }
  return html+`</div>`;
}
function teamRivalryHTML(id){
  const rows=typeof teamRivalryRows==='function'?teamRivalryRows(id,6):[];
  if(!rows.length)return`<div class="team-info-panel"><div class="tip-title">RIVALRY WATCH</div><div class="team-info-empty">No major recurring rivalries recorded yet.</div></div>`;
  return`<div class="team-info-panel"><div class="tip-title">RIVALRY WATCH</div>${rows.map(r=>{
    const t=T[r.opp]||{n:(typeof natName==='function'?natName(r.opp):r.opp),f:(typeof natFlag==='function'?natFlag(r.opp):((ALL_NATIONS[r.opp]&&ALL_NATIONS[r.opp][1])||'xx'))};
    const h=r.h2h,meetings=r.meetings||0,hist=r.historic;
    const w=h?(h.a===id?(h.aw||0):(h.bw||0)):0,l=h?(h.a===id?(h.bw||0):(h.aw||0)):0,d=h?(h.d||0):0;
    const tier=hist?hist.tier:(meetings>=10?'heated':meetings>=6?'recurring':'developing');
    const label=hist?hist.name:(meetings>=6?'Recurring head-to-head':'Developing matchup');
    return`<div class="team-rival-row"><img src="${flagUrl(t.f)}" onerror="this.style.display='none'"><b>${t.n}</b><span>${label} - ${meetings?meetings+' meeting'+(meetings>1?'s':''):'historic fixture'}</span><i title="${tier}">${h?`${w}-${d}-${l}`:tier.toUpperCase()}</i></div>`;
  }).join('')}</div>`;
}

function showTeam(id){
  if(!T[id]&&typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id])T[id]=clubResolve(id);
  const t=T[id];const ovr=Math.round((t.a+t.m+t.d)/3);
  const colors={GK:'#d4a843',DEF:'#45b7d1',MID:'#4ecdc4',FWD:'#cc3333'};
  const labels={GK:'Goalkeepers',DEF:'Defenders',MID:'Midfielders',FWD:'Forwards'};
  
  let html=`<div class="modal-overlay" onclick="closeModal()">
    <div class="team-modal" onclick="event.stopPropagation()">
      <div class="team-header">
        <img src="${flagUrl(t.f)}" onerror="this.style.display='none'">
        <div style="flex:1;min-width:0">
          <h2>${t.n}</h2>
          <div class="conf">${t.c} â€¢ OVERALL: ${ovr}</div>
          <div class="team-kpis"><span>ATT ${t.a}</span><span>MID ${t.m}</span><span>DEF ${t.d}</span></div>
        </div>
        <button onclick="closeModal()" style="margin-left:auto;background:none;border:none;color:#888;font-size:20px;cursor:pointer">âœ•</button>
      </div>
      <div class="team-body">
        <div class="team-rating-card">
          <div class="team-section-head"><span>RATINGS</span><small>${ovr} overall</small></div>
          <div class="rating-bar"><label style="color:#cc3333">ATT</label><div class="rating-track"><div class="rating-fill" style="width:${t.a}%;background:#cc3333"></div></div><span class="rating-val">${t.a}</span></div>
          <div class="rating-bar"><label style="color:#4ecdc4">MID</label><div class="rating-track"><div class="rating-fill" style="width:${t.m}%;background:#4ecdc4"></div></div><span class="rating-val">${t.m}</span></div>
          <div class="rating-bar"><label style="color:#45b7d1">DEF</label><div class="rating-track"><div class="rating-fill" style="width:${t.d}%;background:#45b7d1"></div></div><span class="rating-val">${t.d}</span></div>
        </div>
        <div class="team-overview-grid">${teamTournamentFormHTML(id)}${(typeof recentGamesHTML==='function')?recentGamesHTML(id):''}</div>
        <div class="team-info-grid">${teamAvailabilityHTML(id)}${teamRivalryHTML(id)}</div>
        <div class="squad-section">`;
  // â”€â”€ Starting XI & full squad, built from each player's individual rating â”€â”€
  const ovrCol=v=>v>=85?'#d4a843':v>=80?'#7be3dc':v>=73?'#bfe3a0':v>=65?'#e8d48a':'#e4d3a0';
  let players=(typeof teamPlayers==='function')?teamPlayers(id):[];
  if(!players.length){players=Object.entries(t.s).flatMap(([pos,arr])=>arr.map(nm=>{const pi=(typeof playerInfo==='function')?playerInfo(id,nm):null;return{name:nm,pos,ovr:pi?pi.ovr:60,age:pi?pi.age:25}}));}
  const playerNatData=p=>{
    const c=(p&&(p.nat||p.origin||p.nationality||p.country))||id;
    const base=T[c]||GUEST_TEAMS[c]||(ALL_NATIONS[c]?{n:ALL_NATIONS[c][0],f:ALL_NATIONS[c][1]}:null);
    return{code:c,n:(base&&base.n)||c,f:(base&&base.f)||'xx'};
  };
  const playerNatFlag=(p,extra='')=>{const nat=playerNatData(p);return`<img class="player-nat-flag ${extra}" title="${nat.n}" src="${flagUrl(nat.f)}" onerror="this.style.display='none'">`;};
  const best=(typeof pickBestXI==='function')?pickBestXI(players):null;
  html+=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:16px 0 10px">STARTING XI`;
  if(best){const xi=[].concat(best.rows.GK,best.rows.DEF,best.rows.MID,best.rows.FWD);const avg=Math.round(xi.reduce((s,p)=>s+p.ovr,0)/xi.length);
    html+=` <span style="color:#d4a843">Â· ${best.F.name} Â· OVR ${avg}</span>`;}
  html+=`</div>`;
  if(best){
    const pchip=(p,label)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:62px">
        <div class="player-photo-wrap">${(typeof playerImg==='function')?playerImg(p.name,id,38):''}${playerNatFlag(p,'xi-nat-flag')}</div>
        <div style="font-size:9px;color:#fff;font-weight:600;text-align:center;line-height:1.1;text-shadow:0 1px 2px #000;max-width:62px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${p.name.split(' ').pop()}</div>
        <div style="display:flex;gap:3px;align-items:center"><span style="font-size:8px;background:rgba(0,0,0,.45);color:#cfe;padding:0 3px;border-radius:3px">${label||''}</span><span style="font-size:9px;font-weight:800;color:#1a1a2e;background:${ovrCol(p.ovr)};padding:0 4px;border-radius:3px">${p.ovr}</span></div>
      </div>`;
    const row=arr=>`<div style="display:flex;justify-content:space-around;align-items:flex-start;width:100%;margin:8px 0">${arr.map(p=>pchip(p,best.labels[p.name])).join('')}</div>`;
    html+=`<div style="background:linear-gradient(180deg,#2d7a3a,#327f3c,#2d7a3a);border-radius:10px;padding:14px 6px;margin-bottom:16px;border:1px solid rgba(255,255,255,.15)">
      ${row(best.rows.FWD)}${row(best.rows.MID)}${row(best.rows.DEF)}${row(best.rows.GK)}</div>`;
  }
  html+=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:8px 0 10px">FULL SQUAD (${players.length} PLAYERS)</div>`;
  ['GK','DEF','MID','FWD'].forEach(g=>{
    const ps=players.filter(p=>p.pos===g).sort((a,b)=>b.ovr-a.ovr);if(!ps.length)return;
    html+=`<div class="squad-pos" style="color:${colors[g]};border-color:${colors[g]}">${labels[g]}</div>`;
    ps.forEach((p,i)=>{const dp=(typeof detailPos==='function')?detailPos(g,i):g;const esc=p.name.replace(/'/g,"\\'");
      html+=`<div style="display:flex;align-items:center;gap:8px;padding:5px 4px;border-bottom:1px solid #ece4d4">
        ${(typeof playerImg==='function')?playerImg(p.name,id,30):''}
        ${playerNatFlag(p)}
        <span style="font-size:8px;background:#eee;color:#666;padding:1px 4px;border-radius:3px;min-width:26px;text-align:center;font-weight:700">${dp}</span>
        <span style="flex:1;font-size:13px">${p.name}</span>
        <span style="color:#bbb;font-size:11px">${p.age}y</span>
        <span style="font-weight:800;color:#1a1a2e;background:${ovrCol(p.ovr)};padding:0 6px;border-radius:4px;font-size:12px">${p.ovr}</span>
        <span onclick="event.stopPropagation();showTransfer('${id}','${esc}')" style="cursor:pointer;color:#1a9c8a;font-weight:700" title="Transfer to another team">â‡„</span>
      </div>`;
    });
  });
  // Persistent all-time record / scorers
  html+=(typeof rankingGraphHTML==='function')?rankingGraphHTML(id):'';
  html+=(typeof teamPlayerStatsHTML==='function')?teamPlayerStatsHTML(id):'';
  html+=(typeof lifetimePanelHTML==='function')?lifetimePanelHTML(id):'';
  html+=`</div></div></div></div>`;
  document.getElementById('modalContainer').innerHTML=html;
  if(typeof applyFlagTreatments==='function')applyFlagTreatments(document.getElementById('modalContainer'));
  if(typeof loadWikiPhotos==='function')loadWikiPhotos();
}

// â”€â”€â”€ Player transfer (swap a player to another nation; recomputes overalls) â”€â”€â”€
function showTransfer(fromCode,name){
  const opt=c=>`<option value="${c}">${(T[c]||GUEST_TEAMS[c]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[c])).n}</option>`;
  const teams=Object.keys(T).filter(c=>c!==fromCode).sort((a,b)=>T[a].n.localeCompare(T[b].n));
  const guests=Object.keys(GUEST_TEAMS).filter(c=>!T[c]).sort((a,b)=>GUEST_TEAMS[a].n.localeCompare(GUEST_TEAMS[b].n));
  const clubs=Object.keys(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS:{}).filter(c=>c!==fromCode&&!T[c]).sort((a,b)=>CLUB_TEAMS[a].n.localeCompare(CLUB_TEAMS[b].n));
  const esc=name.replace(/'/g,"\\'");
  const html=`<div class="modal-overlay" onclick="closeModal()"><div class="team-modal" style="max-width:360px" onclick="event.stopPropagation()">
    <div class="team-header"><div><h2>â‡„ Transfer Player</h2><div class="conf">${name} â€” ${T[fromCode].n}</div></div>
      <button onclick="closeModal()" style="margin-left:auto;background:none;border:none;color:#888;font-size:20px;cursor:pointer">âœ•</button></div>
    <div class="team-body">
      <div style="font-size:12px;color:#888;margin-bottom:6px">Move player to:</div>
      <select id="transferTo" style="width:100%;padding:8px;border-radius:6px;border:1px solid #ccc;font-family:inherit;font-size:13px">
        ${teams.map(opt).join('')}${guests.length?`<optgroup label="Other Nations">${guests.map(opt).join('')}</optgroup>`:''}${clubs.length?`<optgroup label="Clubs">${clubs.map(opt).join('')}</optgroup>`:''}
      </select>
      <button class="sim-all-btn" style="width:100%;margin-top:14px" onclick="doTransfer('${fromCode}','${esc}')">âœ“ CONFIRM TRANSFER</button>
      <div style="font-size:10px;color:#999;margin-top:8px">Both teams' overalls are recalculated. Reset in Settings â†’ Reset All Squads.</div>
    </div></div></div>`;
  document.getElementById('modalContainer').innerHTML=html;
}
function doTransfer(fromCode,name){
  const to=document.getElementById('transferTo').value;
  if(typeof transferPlayer==='function'&&transferPlayer(fromCode,name,to)){closeModal();render();showTeam(fromCode);}
}

function closeModal(){document.getElementById('modalContainer').innerHTML=''}

function matchMinuteLabel(e){return (typeof fmtMin==='function'?fmtMin(e):(e&&e.add?e.min+'+'+e.add:e.min))+"'"}
function matchShortName(name){const p=String(name||'').trim().split(/\s+/);return p[p.length-1]||name||''}
function stackedGoalSummary(r,team,opts={}){
  if(!r||!team)return'';
  const full=!!opts.full,items={};
  (r.events||[]).filter(e=>e.type==='goal'&&e.team===team).forEach(e=>{
    const name=full?(e.player||'Unknown'):matchShortName(e.player);
    const tag=e.og?' OG':e.pen?' PEN':'';
    if(!items[name])items[name]=[];
    items[name].push(matchMinuteLabel(e)+tag);
  });
  return Object.entries(items).map(([n,mins])=>`${n} ${mins.join(', ')}`).join(full?'<br>':'; ');
}
function redCardSummary(r,team,opts={}){
  if(!r||!team)return'';
  const full=!!opts.full,items={};
  (r.events||[]).filter(e=>(e.type==='red'||e.type==='second_yellow')&&e.team===team).forEach(e=>{
    const name=full?(e.player||'Unknown'):matchShortName(e.player);
    if(!items[name])items[name]=[];
    items[name].push(matchMinuteLabel(e)+(e.type==='second_yellow'?' 2Y':''));
  });
  return Object.entries(items).map(([n,mins])=>`${n} ${mins.join(', ')}`).join(full?'<br>':'; ');
}
function missedPenSummary(r,team,opts={}){
  if(!r||!r.penDetail||!team)return'';
  const full=!!opts.full,out={};
  const add=k=>{if(k&&!k.scored){const n=full?(k.player||'Unknown'):matchShortName(k.player);out[n]=(out[n]||0)+1}};
  (r.penDetail.shooters||[]).forEach(s=>add(team===r.tA?s.teamA:s.teamB));
  (r.penDetail.sudden||[]).forEach(s=>add(team===r.tA?s.teamA:s.teamB));
  return Object.entries(out).map(([n,c])=>n+(c>1?` x${c}`:'')).join(full?'<br>':', ');
}
function matchSideSummaryHTML(r,team,align='left',full=false){
  const goals=stackedGoalSummary(r,team,{full});
  const reds=redCardSummary(r,team,{full});
  const misses=missedPenSummary(r,team,{full});
  let h='';
  if(goals)h+=`<div style="font-size:10px;color:#888;margin-top:2px">${goals}</div>`;
  if(reds)h+=`<div style="font-size:9px;color:#cc3333;margin-top:1px">ðŸŸ¥ ${reds}</div>`;
  if(misses)h+=`<div style="font-size:9px;color:#b5651d;margin-top:1px">Missed pens: ${misses}</div>`;
  return h;
}

function preMatchBestFinishHTML(aId,bId,key,label){
  if(typeof lifetimeBestFinishText!=='function')return '';
  const cell=(team,id)=>`<section><h3>${id}</h3><div class="sc-pre-stat"><b>${lifetimeBestFinishText(id,key)}</b><span>${team}</span></div></section>`;
  return `<div class="sc-pre-grid" style="padding:14px 16px 0">${cell(label,aId)}${cell(label,bId)}</div>`;
}

function showPreMatch(aId,bId,gId){
  const tA=T[aId],tB=T[bId];
  const ovrA=Math.round((tA.a+tA.m+tA.d)/3),ovrB=Math.round((tB.a+tB.m+tB.d)/3);
  const venueHost=typeof wcMatchVenueHost==='function'?wcMatchVenueHost(aId,bId,{gId}):null;
  const venueName=venueHost&&((T[venueHost]||{}).n||venueHost);
  const boosted=venueHost&&(venueHost===aId||venueHost===bId);
  const finishKey=(state.wcFormat||48)===64?'wc64':((state.wcFormat||48)===32?'wc32':'wc48');
  const finishLabel=(state.wcFormat||48)===64?'Best 64-team WC finish':((state.wcFormat||48)===32?'Best 32-team WC finish':'Best 48-team WC finish');
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()" style="max-width:480px">
      <div class="modal-header">
        <div style="font-size:10px;color:#8880a0;letter-spacing:2px;font-family:Bebas Neue">GROUP STAGE Â· GROUP ${gId}</div>
        <div class="modal-teams" style="margin:12px 0">
          <div class="modal-team"><img src="${flagUrl(tA.f)}"><div class="name">${tA.n}</div><div style="font-size:11px;color:#888">${ovrA} OVR</div></div>
          <div style="font-family:Bebas Neue;font-size:18px;color:#888">VS</div>
          <div class="modal-team"><img src="${flagUrl(tB.f)}"><div class="name">${tB.n}</div><div style="font-size:11px;color:#888">${ovrB} OVR</div></div>
        </div>
        <div id="probBar" style="padding:0 20px;margin-top:8px">
          <div style="text-align:center;color:#888;font-size:11px">Calculating probabilities...</div>
        </div>
        ${venueHost?`<div style="margin:10px 22px 0;padding:7px 9px;border:1px solid ${boosted?'#d4a843':'#e0d8c8'};border-radius:8px;background:${boosted?'#fff8dc':'#fbf8f1'};font-size:11px;color:#6f654f"><b style="font-family:Bebas Neue;letter-spacing:1px;color:${boosted?'#8a6512':'#888'}">HOST VENUE</b> ${venueName}${boosted?` - ${venueHost===aId?tA.n:tB.n} gets a slight home-country edge`:''}</div>`:''}
      </div>
      ${preMatchBestFinishHTML(aId,bId,finishKey,finishLabel)}
      <div style="padding:16px;display:flex;gap:8px;justify-content:center">
        <button class="sim-btn" style="padding:10px 24px;font-size:13px;background:#1a1a3a;color:#d4a843" onclick="closeModal();simGroupMatch('${gId}','${aId}','${bId}')">âš¡ QUICK SIM</button>
        <button class="sim-btn" style="padding:10px 24px;font-size:13px;background:#8b4513;color:#ffd" onclick="closeModal();showAdvancedSim('${aId}','${bId}',false,'${gId}')">ðŸŽ¬ LIVE SIM</button>
      </div>
    </div></div>`;
  // Calculate probabilities async
  setTimeout(()=>{
    const home=venueHost?{venueHost,worldCup:true}:false;
    const p=winProb(aId,bId,home);
    const pf=x=>(+x).toFixed(1);
    const el=document.getElementById('probBar');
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

function showPreMatchKO(round,idx){
  if(!state.knockout.matches[round]||!state.knockout.matches[round][idx])return;
  if((state.knockout.results[round]||[])[idx])return;
  const [aId,bId]=state.knockout.matches[round][idx];if(!aId||!bId)return;
  const tA=T[aId],tB=T[bId],label=typeof koRoundName==='function'?koRoundName(round):round;
  const ovrA=Math.round((tA.a+tA.m+tA.d)/3),ovrB=Math.round((tB.a+tB.m+tB.d)/3);
  const venueHost=typeof wcMatchVenueHost==='function'?wcMatchVenueHost(aId,bId,{round,idx}):null;
  const venueName=venueHost&&((T[venueHost]||{}).n||venueHost);
  const boosted=venueHost&&(venueHost===aId||venueHost===bId);
  const finishKey=(state.wcFormat||48)===64?'wc64':((state.wcFormat||48)===32?'wc32':'wc48');
  const finishLabel=(state.wcFormat||48)===64?'Best 64-team WC finish':((state.wcFormat||48)===32?'Best 32-team WC finish':'Best 48-team WC finish');
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()">
    <div class="modal" onclick="event.stopPropagation()" style="max-width:480px">
      <div class="modal-header">
        <div style="font-size:10px;color:#8880a0;letter-spacing:2px;font-family:Bebas Neue">KNOCKOUT Â· ${label.toUpperCase()}</div>
        <div class="modal-teams" style="margin:12px 0">
          <div class="modal-team"><img src="${flagUrl(tA.f)}"><div class="name">${tA.n}</div><div style="font-size:11px;color:#888">${ovrA} OVR</div></div>
          <div style="font-family:Bebas Neue;font-size:18px;color:#888">VS</div>
          <div class="modal-team"><img src="${flagUrl(tB.f)}"><div class="name">${tB.n}</div><div style="font-size:11px;color:#888">${ovrB} OVR</div></div>
        </div>
        <div id="probBar" style="padding:0 20px;margin-top:8px">
          <div style="text-align:center;color:#888;font-size:11px">Calculating probabilities...</div>
        </div>
        ${venueHost?`<div style="margin:10px 22px 0;padding:7px 9px;border:1px solid ${boosted?'#d4a843':'#e0d8c8'};border-radius:8px;background:${boosted?'#fff8dc':'#fbf8f1'};font-size:11px;color:#6f654f"><b style="font-family:Bebas Neue;letter-spacing:1px;color:${boosted?'#8a6512':'#888'}">HOST VENUE</b> ${venueName}${boosted?` - ${venueHost===aId?tA.n:tB.n} gets a slight home-country edge`:''}</div>`:''}
      </div>
      ${preMatchBestFinishHTML(aId,bId,finishKey,finishLabel)}
      <div style="padding:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button class="sim-btn" style="padding:10px 22px;font-size:13px;background:#1a1a3a;color:#d4a843" onclick="closeModal();simKO('${round}',${idx})">âš¡ QUICK SIM</button>
        <button class="sim-btn" style="padding:10px 22px;font-size:13px;background:#8b4513;color:#ffd" onclick="closeModal();showAdvancedSimKO('${round}',${idx})">ðŸŽ¬ LIVE SIM</button>
        <button class="sim-btn" style="padding:10px 18px;font-size:13px;background:#2d6a4f;color:#fff" onclick="closeModal();enterKOScore('${round}',${idx})">âœŽ SCORE</button>
      </div>
    </div></div>`;
  setTimeout(()=>{
    const home=venueHost?{venueHost,worldCup:true}:false;
    const p=winProb(aId,bId,home);
    const pf=x=>(+x).toFixed(1);
    const el=document.getElementById('probBar');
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

let _guestType='all';
function guestApplyFilters(){
  const inp=document.getElementById('guestSearch');
  const q=(inp?inp.value:'').trim().toLowerCase();
  document.querySelectorAll('#guestGrid > [data-search]').forEach(el=>{
    const okType=_guestType==='all'||el.dataset.type===_guestType;
    const okSearch=!q||el.dataset.search.includes(q);
    el.style.display=(okType&&okSearch)?'':'none';
  });
}
function guestSearchFilter(q){guestApplyFilters();}
function guestTypeFilter(type,btn){
  _guestType=type;
  document.querySelectorAll('.gtf-btn').forEach(b=>{const on=b.dataset.gtf===type;b.style.background=on?'#d4a843':'#ece7dd';b.style.color=on?'#1a1a2e':'#666';});
  guestApplyFilters();
}
function showGuestTeams(){
  _guestType='all';
  const currentTeams=Object.keys(G).reduce((a,g)=>a.concat(G[g]),[]);
  const groupOf=tid=>Object.keys(G).find(g=>G[g].includes(tid));
  // Every nation (not just the curated guest list): full ALL_NATIONS membership + guests,
  // resolved through nationToTeam so each has a name/flag/rating.
  const hasClubs=typeof CLUB_TEAMS!=='undefined';
  const codes=[...new Set([...Object.keys(typeof ALL_NATIONS!=='undefined'?ALL_NATIONS:{}),...Object.keys(GUEST_TEAMS),...(hasClubs?Object.keys(CLUB_TEAMS):[])])];
  const pool=codes.map(c=>({id:c,club:hasClubs&&!!CLUB_TEAMS[c],t:(hasClubs&&CLUB_TEAMS[c]?CLUB_TEAMS[c]:null)||T[c]||GUEST_TEAMS[c]||(typeof nationToTeam==='function'?nationToTeam(c):null)}))
    .filter(x=>x.t&&x.t.n).sort((a,b)=>a.t.n.localeCompare(b.t.n));
  // Build the "replace which team" options once and reuse for every card.
  const opts=`<option value="">Replace which team?</option>`+currentTeams.map(tid=>`<option value="${tid}">${T[tid].n} (Group ${groupOf(tid)})</option>`).join('');
  let html=`<div class="modal-overlay" onclick="closeModal()">
    <div class="team-modal" onclick="event.stopPropagation()" style="max-width:760px">
      <div class="team-header"><div><h2>GUEST TEAMS</h2><div class="conf">Swap in any nation or club \u2014 ${pool.length} available</div></div>
        <button onclick="closeModal()" style="margin-left:auto;background:none;border:none;color:#888;font-size:20px;cursor:pointer">\u2715</button>
      </div>
      <div class="team-body">
        <input id="guestSearch" oninput="guestSearchFilter(this.value)" placeholder="\u{1F50D} Search teams or clubs\u2026" autocomplete="off" style="width:100%;box-sizing:border-box;margin-bottom:8px;padding:10px 12px;border:1px solid #d3ccbe;border-radius:9px;font-size:14px;background:#fff;color:#25243a">
        <div style="display:flex;gap:6px;margin-bottom:12px">
          <button data-gtf="all" onclick="guestTypeFilter('all',this)" class="gtf-btn on" style="flex:1;padding:7px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:#d4a843;color:#1a1a2e">ALL</button>
          <button data-gtf="nation" onclick="guestTypeFilter('nation',this)" class="gtf-btn" style="flex:1;padding:7px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:#ece7dd;color:#666">\u{1F30D} NATIONS</button>
          <button data-gtf="club" onclick="guestTypeFilter('club',this)" class="gtf-btn" style="flex:1;padding:7px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:#ece7dd;color:#666">\u26bd CLUBS</button>
        </div>
        <div id="guestGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px">`;
  pool.forEach(({id:gid,t:gt,club})=>{
    const alreadyIn=currentTeams.includes(gid);
    const ovr=Math.round((gt.a+gt.m+gt.d)/3);
    html+=`<div data-type="${club?'club':'nation'}" data-search="${(gt.n+' '+gid+' '+(gt.c||'')+(club?' club football':'')).toLowerCase()}" style="background:#fff;border-radius:8px;padding:10px;border:1px solid ${alreadyIn?'#4ecdc4':club?'#c9a1e8':'#e0d8c8'}">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
        <img src="${flagUrl(gt.f)}" onerror="this.style.display='none'" style="width:28px;height:20px;object-fit:${club?'contain':'cover'};border-radius:3px;${club?'':'border:1px solid #ddd'}">
        <span style="font-weight:700;flex:1">${gt.n}${club?` <em style="font-style:normal;font-size:9px;color:#8e5cc0;font-weight:700;letter-spacing:.5px">${gt.c}</em>`:''}</span>
        <span style="font-family:'Bebas Neue';color:${ovr>=80?'#d4a843':'#888'}">${ovr}</span>
      </div>
      ${alreadyIn?`<div style="font-size:11px;color:#4ecdc4;font-weight:600">Already in tournament</div>`
      :`<select id="swap_${gid}" style="width:100%;padding:4px;border:1px solid #ddd;border-radius:4px;font-size:11px;margin-bottom:4px">${opts}</select>
      <button onclick="const s=document.getElementById('swap_${gid}');if(s.value){swapTeam(s.value,'${gid}');closeModal()}" class="sim-btn" style="width:100%;padding:4px;text-align:center">SWAP IN</button>`}
    </div>`;
  });
  html+=`</div></div></div></div>`;
  document.getElementById('modalContainer').innerHTML=html;
}

// Resolve a label like "A1" or "ABCDF 3rd" to a team name if that group is done
function resolveLabel(label){
  if(!label)return null;
  const m=label.match(/^([A-L])([12])$/);
  if(m){
    const gId=m[1],pos=parseInt(m[2])-1;
    const res=state.groupResults[gId]||[];
    if(res.length===6){const s=getStandings(gId);return s[pos]?s[pos].id:null}
    return null;
  }
  return null; // 3rd place labels can't be resolved until all groups done
}

function renderPreBracket(){
  let html=`<div style="overflow-x:auto;padding:10px 0">
    <div style="font-family:'Bebas Neue';display:flex;justify-content:space-between;padding:0 10px;margin-bottom:8px;font-size:12px;color:#888;letter-spacing:2px;min-width:1100px">
      <span style="width:150px;text-align:center">R32</span><span style="width:150px;text-align:center">R16</span>
      <span style="width:150px;text-align:center">QF</span><span style="width:150px;text-align:center">SF</span>
      <span style="width:150px;text-align:center;color:#d4a843;font-size:14px">FINAL</span>
      <span style="width:150px;text-align:center">SF</span><span style="width:150px;text-align:center">QF</span>
      <span style="width:150px;text-align:center">R16</span><span style="width:150px;text-align:center">R32</span>
    </div>
    <div style="display:flex;gap:6px;align-items:stretch;min-width:1100px">`;
  
  function preMatchBox(idx){
    const lb=R32_LABELS[idx];if(!lb)return'<div style="min-height:44px"></div>';
    const tAid=resolveLabel(lb.lA),tBid=resolveLabel(lb.lB);
    const tA=tAid?T[tAid]:null,tB=tBid?T[tBid]:null;
    return`<div style="background:#fff;border:1px solid #ddd;border-radius:6px;min-width:140px;font-size:11px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.06)">
      <div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid #eee">
        ${tA?`<img src="${flagUrl(tA.f)}" style="width:18px;height:13px;object-fit:cover;border-radius:2px">
          <span style="flex:1;font-weight:600">${tA.n}</span>`:`<span style="flex:1;color:#999;font-style:italic;font-size:10px">${lb.lA}</span>`}
      </div>
      <div style="display:flex;align-items:center;gap:4px;padding:4px 8px">
        ${tB?`<img src="${flagUrl(tB.f)}" style="width:18px;height:13px;object-fit:cover;border-radius:2px">
          <span style="flex:1;font-weight:600">${tB.n}</span>`:`<span style="flex:1;color:#999;font-style:italic;font-size:10px">${lb.lB}</span>`}
      </div>
      <div style="text-align:center;font-size:8px;color:#aaa;padding:2px;background:#f8f8f4">${lb.city}</div>
    </div>`;
  }
  function emptyBox(label){
    return`<div style="background:#f8f8f4;border:1px dashed #ddd;border-radius:6px;min-width:140px;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:10px;color:#bbb;font-style:italic">${label||'TBD'}</div>`;
  }
  
  // Left R32
  html+=`<div style="display:flex;flex-direction:column;gap:6px;justify-content:space-around;width:150px">`;
  for(let i=0;i<8;i++)html+=preMatchBox(i);
  html+=`</div>`;
  // Left R16 placeholders
  html+=`<div style="display:flex;flex-direction:column;gap:30px;justify-content:space-around;width:150px">`;
  for(let i=0;i<4;i++)html+=emptyBox('R16');
  html+=`</div>`;
  // Left QF
  html+=`<div style="display:flex;flex-direction:column;gap:80px;justify-content:center;width:150px">`;
  for(let i=0;i<2;i++)html+=emptyBox('QF');
  html+=`</div>`;
  // Left SF
  html+=`<div style="display:flex;flex-direction:column;justify-content:center;width:150px">${emptyBox('SF')}</div>`;
  // Final
  html+=`<div style="display:flex;flex-direction:column;justify-content:center;width:150px"><div class="bracket-emblem" style="text-align:center;margin-bottom:8px">${typeof wcEditionMark==='function'?wcEditionMark(state.wcYear||2026,'bracket-wc-logo'):'ðŸ†'}</div>${emptyBox('FINAL')}</div>`;
  // Right SF
  html+=`<div style="display:flex;flex-direction:column;justify-content:center;width:150px">${emptyBox('SF')}</div>`;
  // Right QF
  html+=`<div style="display:flex;flex-direction:column;gap:80px;justify-content:center;width:150px">`;
  for(let i=0;i<2;i++)html+=emptyBox('QF');
  html+=`</div>`;
  // Right R16
  html+=`<div style="display:flex;flex-direction:column;gap:30px;justify-content:space-around;width:150px">`;
  for(let i=0;i<4;i++)html+=emptyBox('R16');
  html+=`</div>`;
  // Right R32
  html+=`<div style="display:flex;flex-direction:column;gap:6px;justify-content:space-around;width:150px">`;
  for(let i=8;i<16;i++)html+=preMatchBox(i);
  html+=`</div>`;
  
  html+=`</div></div>`;
  return html;
}


function drawChampionsLeagueWorldCup(){
  if(typeof CLUB_TEAMS==='undefined'){
    alert('Club teams are not loaded.');
    return;
  }
  const fmt=(state.wcFormat===64)?64:48;
  if(state.wcFormat===32)state.wcFormat=48;
  const nGroups=fmt===64?16:12,slots=nGroups*4;
  const field=Object.keys(CLUB_TEAMS)
    .map(id=>{if(!T[id])T[id]=clubResolve(id);return id})
    .filter(id=>T[id]&&(typeof isClubTeam!=='function'||isClubTeam(id)))
    .sort((a,b)=>wcTeamStr(b)-wcTeamStr(a)||T[a].n.localeCompare(T[b].n))
    .slice(0,slots);
  if(field.length<slots){
    alert('Need '+slots+' clubs for this format; only '+field.length+' are loaded.');
    return;
  }
  drawFieldIntoGroups(field,nGroups);
  state.confDraw=null;
  state.confDrawConfs=[];
  state.confDrawLabel='Champions League clubs';
  state.loadedWcSaveId=null;
  state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;
  state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};state._ltRecorded=false;
  state.groupTab='A';
  state.tab='groups';
  if(typeof updateFormatToggle==='function')updateFormatToggle();
  render();
}


function randomizeGroups(){
  state.confDraw=null;state.confDrawLabel='';state.confDrawConfs=[];
  const allTeams=Object.keys(G).reduce((a,g)=>a.concat(G[g]),[]);
  const letters=Object.keys(G);
  const sorted=[...allTeams].sort((a,b)=>wcTeamStr(b)-wcTeamStr(a));
  const groups=(typeof wcBalancedPotDraw==='function')?wcBalancedPotDraw(sorted,letters.length,{randomize:true,attempts:700}):null;
  if(groups)letters.forEach((g,i)=>G[g]=groups[i]||[]);
  else{
    for(let i=allTeams.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[allTeams[i],allTeams[j]]=[allTeams[j],allTeams[i]]}
    let idx=0;letters.forEach(g=>{G[g]=[allTeams[idx++],allTeams[idx++],allTeams[idx++],allTeams[idx++]]});
  }
  resetTournamentAfterDraw();
  render();
}

function currentGuestSwapRate(){
  const v=state.settings&&state.settings.guestSwapChance!=null?Number(state.settings.guestSwapChance):5;
  return Math.max(0,Math.min(10,isFinite(v)?v:5));
}

function resetTournamentAfterDraw(){
  state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;
  state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
  state._ltRecorded=false;
}

function swapTeam(origId,guestId){
  // Find which group origId is in
  for(const g of Object.keys(G)){
    const idx=G[g].indexOf(origId);
    if(idx!==-1){
      // Add guest to main pool â€” resolve any nation (not just the curated guest list).
      const src=GUEST_TEAMS[guestId]||(typeof clubResolve==='function'?clubResolve(guestId):null)||(typeof nationToTeam==='function'?nationToTeam(guestId):null);
      if(!src){return;}
      T[guestId]={...src};
      G[g][idx]=guestId;
      // Reset that group's results
      delete state.groupResults[g];
      if(state.groupFixtures)delete state.groupFixtures[g];
      state.knockout={round:null,matches:{},results:{}};state.champion=null;state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
      render();
      return;
    }
  }
}

function simAllGroups(){
  state._conquestBatch=true;
  const fresh=[];
  try{
    const hasPlayed=Object.values(state.groupResults||{}).some(arr=>(arr||[]).length);
    if(!hasPlayed){
      state.suspensions={};state.injuries={};state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
    }
    Object.keys(G).forEach(g=>{
      if(typeof simulateMissingGroupFixtures==='function')fresh.push(...simulateMissingGroupFixtures(g));
      else{
        const fixtures=getFixtures(g),existing=state.groupResults[g]||[];
        fixtures.forEach(([a,b])=>{if(existing.some(r=>r.tA===a&&r.tB===b))return;const r=typeof wcSimMatch==='function'?wcSimMatch(a,b,false,{gId:g}):simMatch(a,b,false);existing.push(r);fresh.push(r);checkAchievements(r);resolveBets(r);});
        state.groupResults[g]=existing;
      }
    });
    if(fresh.length&&typeof eloCommit==='function')eloCommit(fresh,1);
  }finally{
    state._conquestBatch=false;
  }
  render();if(typeof conquestBatchToast==='function')conquestBatchToast();
}

function smartRandomize(){
  const guestRate=currentGuestSwapRate();
  state.loadedWcSaveId=null;
  if(guestRate<=0){randomizeGroups();return;}
  clearConfFillers();state.confDraw=null;state.confDrawLabel='';state.confDrawConfs=[];
  if((state.wcFormat||48)===64&&typeof buildGroups64==='function'){buildGroups64(true,guestRate);}
  else{qualifyAndDraw(state.wcYear||2026,guestRate);}
  resetTournamentAfterDraw();
  render();
}

// â”€â”€ Single-confederation draw â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Rebuild the group stage using ONLY teams from one confederation (e.g. an all-UEFA or all-CAF
// World Cup). The bracket needs a full field (48 or 64), so confederations that don't have enough
// nations are topped up with regional "B/C" sides of their own strongest members â€” every slot
// still belongs to that confederation.
function clearConfFillers(){Object.keys(T).forEach(c=>{if(T[c]&&T[c]._filler)delete T[c]});}
function confFillerRating(v,parentAvg,round){
  // B teams are reserves, not clones: elite B sides stay decent, minnows become catastrophically bad.
  const penalty=22+Math.max(0,55-parentAvg)*0.9+round*12;
  return Math.round(v-penalty);
}
const CONF_MICRO_TEAMS={
  OFC:[
    ['Chatham Islands','nz',-10],['Rotuma','fj',-18],['Lau Islands','fj',-20],['Kermadec Islands','nz',-35],['Tuamotu Islands','pf',-22],['Marquesas Islands','pf',-18],['Austral Islands','pf',-21],['Gambier Islands','pf',-28],
    ['Henderson Island','pn',-42],['Ducie Island','pn',-46],['Oeno Island','pn',-44],['Lord Howe Island','au',-12],['Torres Strait Islands','au',-7],['Norfolk Outer Islands','nf',-30],['Loyalty Islands','nc',-6],['Wallis District','wf',-26],
    ['Futuna District','wf',-28],['Alofi Island','wf',-40],['Niue Villages','nu',-9],['Northern Cook Islands','ck',-14],['Southern Cook Islands','ck',-16],['Tuvalu Outer Islands','tv',-20],['Kiribati Line Islands','ki',-22],['Kiribati Phoenix Islands','ki',-30],
    ['Marshall Atolls','mh',-18],['Yap Islands','fm',-12],['Chuuk Islands','fm',-14],['Pohnpei Islands','fm',-13],['Kosrae Island','fm',-16],['Solomon Western Isles','sb',-10],['Solomon Temotu','sb',-18],['Vanuatu Tafea','vu',-12],
    ['Vanuatu Torba','vu',-18],['New Caledonia North','nc',-8],['Fiji Vanua Levu','fj',-8],['Tonga Haapai','to',-12],['Tonga Vavau','to',-14],['Samoa Savaii','ws',-10],['American Samoa Manua','as',-22],['Bougainville','pg',-8],
    ['New Ireland','pg',-12],['Milne Bay','pg',-16],['Nauru Districts','nr',-20],['Palau States','pw',-18],['Tokelau Villages','tk',-24],['Rapa Nui','cl',-8],['Bismarck Islands','pg',-14],['Phoenix Atolls','ki',-34]
  ],
  AFC:[
    ['Andaman Islands','in',-10],['Nicobar Islands','in',-18],['Lakshadweep','in',-20],['Socotra','ye',-12],['Kuril Islands','jp',-15],['Ryukyu Islands','jp',2],['Hainan Island','cn',5],['Kinmen','tw',-8],
    ['Penghu','tw',-12],['Spratly Islands','ph',-32],['Paracel Islands','cn',-35],['Natuna Islands','id',-8],['Riau Islands','id',1],['Sulu Archipelago','ph',-4],['Chagos Islanders','io',-28],['North Borneo Islands','bn',8]
  ],
  CONCACAF:[
    ['Saba','bq',-12],['Sint Eustatius','bq',-12],['Corn Islands','ni',-18],['Swan Islands','hn',-30],['Bay Islands','hn',-8],['San Andres','co',2],['Providencia','co',-8],['Pearl Islands','pa',-12],
    ['Tobago Cays','vc',-24],['Grenadines','vc',-15],['Barbuda','ag',-14],['Redonda','ag',-36],['Anegada','vg',-22],['Jost Van Dyke','vg',-18],['Vieques','pr',-10],['Culebra','pr',-16],
    ['Cozumel','mx',3],['Socorro Island','mx',-28],['Clipperton Island','fr',-45],['San Blas Islands','pa',-18],['Bocas Islands','pa',-12],['Utila','hn',-14],['Cayman Brac','ky',-16],['Little Cayman','ky',-24]
  ],
  CONMEBOL:[
    ['Galapagos Islands','ec',-8],['Tierra del Fuego','ar',-4],['Chiloe Island','cl',2],['Juan Fernandez','cl',-18],['Desventuradas','cl',-30],['Fernando de Noronha','br',-10],['Marajo Island','br',5],['Ilha Grande','br',-4],
    ['Los Roques','ve',-12],['Margarita Island','ve',6],['Aves Island','ve',-36],['Falkland Camp','fk',-28],['West Falkland','fk',-22],['South Georgia Settlements','gs',-44],['South Sandwich Islands','gs',-50],['Iles du Salut','gf',-28],
    ['Isla de la Plata','ec',-24],['Gorgona Island','co',-24],['Rosario Islands','co',-18],['Marajo Delta','br',-12],['Patagonian Islands','ar',-16],['Cape Horn','cl',-26],['Beagle Islands','cl',-22],['Rocas Atoll','br',-34],
    ['Isla Mocha','cl',-18],['Isla Navarino','cl',-14],['Wellington Island','cl',-20],['Hoste Island','cl',-28],['Dawson Island','cl',-24],['Magdalena Island','cl',-22],['Lobos Island','uy',-30],['Martin Garcia','ar',-16],
    ['Parana Delta','ar',-8],['Ibera Islands','ar',-18],['Titicaca Islands','bo',-12],['Uros Islands','pe',-16],['Ballestas Islands','pe',-22],['Chincha Islands','pe',-26],['PunÃ¡ Island','ec',-10],['Muisne Island','ec',-18],
    ['Mompox Island','co',-12],['Tierra Bomba','co',-14],['Maraca Island','br',-20],['Bananal Island','br',-2],['Ilhabela','br',-4],['Anavilhanas','br',-18],['Caviana Island','br',-16],['Valdes Peninsula','ar',-10],
    ['Los Testigos','ve',-18],['La Tortuga','ve',-20],['Patos Island','tt',-30]
  ]
};
CONF_MICRO_TEAMS.OFC=[
  ['Niue','nu',-8],['Tokelau','tk',-18],['Norfolk Island','nf',-12],['Pitcairn Islands','pn',-34],['Wallis and Futuna','wf',-16],
  ['Christmas Island','cx',-22],['Cocos Islands','cc',-24],['New Caledonia','nc',4],['French Polynesia','pf',2],['Guam','gu',-4]
];
CONF_MICRO_TEAMS.AFC=[
  ['British Indian Ocean Territory','io',-28],['Christmas Island','cx',-22],['Cocos Islands','cc',-24],['Macau','mo',8],['Hong Kong','hk',12],
  ['Taiwan','tw',18],['Northern Mariana Islands','mp',-10],['Guam','gu',-4]
];
CONF_MICRO_TEAMS.CONCACAF=[
  ['Saint Barthelemy','bl',-10],['Saint Martin','mf',-8],['Bonaire','bq',-6],['Sint Eustatius','bq',-14],['Saba','bq',-16],
  ['Anguilla','ai',-8],['Montserrat','ms',-12],['Turks and Caicos Islands','tc',-4],['British Virgin Islands','vg',-6],['US Virgin Islands','vi',0]
];
CONF_MICRO_TEAMS.CONMEBOL=[
  ['Falkland Islands','fk',-18],['French Guiana','gf',8],['South Georgia and South Sandwich Islands','gs',-36],['Bouvet Island','bv',-40],
  ['Aruba','aw',6],['Curacao','cw',14],['Bonaire','bq',-6]
];
function microSquad(seed){
  const p=(role,n)=>Array.from({length:n},(_,i)=>seed+' '+role+' '+(i+1));
  return{GK:p('GK',3),DEF:p('DEF',8),MID:p('MID',7),FWD:p('FWD',5)};
}
function makeConfMicroTeams(conf,count){
  const specs=(CONF_MICRO_TEAMS[conf]||[]).slice(0,count),prefix={OFC:'WCO',AFC:'WCA',CONCACAF:'WCN',CONMEBOL:'WCS'}[conf]||'WCM';
  return specs.map((x,i)=>{
    const code=prefix+String(i+1).padStart(2,'0'),ovr=x[2];
    T[code]={n:x[0],f:x[1],c:conf,a:ovr+1,m:ovr,d:ovr-1,s:microSquad(code),_filler:true,_micro:true};
    return code;
  });
}
function makeConfFiller(conf,pool,count){
  const out=[],sfx=['B','C','D','E','F','G'];
  for(let k=0;k<count;k++){
    const base=pool[k%pool.length]||pool[0];
    const round=Math.floor(k/pool.length);
    const bt=T[base]||(typeof nationToTeam==='function'?nationToTeam(base):null)||{n:base,f:'xx',a:40,m:40,d:40,s:{}};
    const code=base+'~'+(sfx[round]||('X'+round));
    const parentAvg=((bt.a||0)+(bt.m||0)+(bt.d||0))/3;
    T[code]={n:bt.n+' '+(sfx[round]||('X'+round)),f:bt.f,c:teamConfed(base)||conf,
      a:confFillerRating(bt.a||parentAvg,parentAvg,round),
      m:confFillerRating(bt.m||parentAvg,parentAvg,round),
      d:confFillerRating(bt.d||parentAvg,parentAvg,round),
      s:bt.s,_filler:true,_parent:base,_fillerTier:sfx[round]||('X'+round)};
    out.push(code);
  }
  return out;
}
function drawFieldIntoGroups(field,nGroups){
  const letters=[];for(let i=0;i<nGroups;i++)letters.push(String.fromCharCode(65+i));
  Object.keys(G).forEach(g=>delete G[g]);letters.forEach(g=>G[g]=[]);
  const sorted=[...field].sort((a,b)=>wcTeamStr(b)-wcTeamStr(a));
  const groups=(typeof wcBalancedPotDraw==='function')?wcBalancedPotDraw(sorted,nGroups,{randomize:true,attempts:nGroups>=16?900:700}):null;
  if(groups)letters.forEach((g,i)=>G[g]=groups[i]||[]);
  else for(let pot=0;pot<4;pot++){
    let potTeams=sorted.slice(pot*nGroups,pot*nGroups+nGroups).slice().sort(()=>Math.random()-0.5);
    const order=pot%2===0?letters:[...letters].reverse();
    potTeams.forEach((c,i)=>{if(order[i])G[order[i]].push(c)});
  }
}
function confTeamPool(conf){
  syncConfOverrides();
  if(typeof ALL_NATIONS!=='undefined')Object.keys(ALL_NATIONS).forEach(c=>{if(teamConfed(c)===conf&&!T[c]&&typeof nationToTeam==='function')T[c]=nationToTeam(c)});
  return Object.keys(typeof ALL_NATIONS!=='undefined'?ALL_NATIONS:{}).filter(c=>teamConfed(c)===conf).sort((a,b)=>wcTeamStr(b)-wcTeamStr(a));
}
function appendConfMicros(confs,count){
  const out=[];
  for(const cf of confs){if(out.length>=count)break;out.push(...makeConfMicroTeams(cf,count-out.length));}
  return out.slice(0,count);
}
function redrawConfederations(confs){
  confs=[...new Set((confs||[]).filter(cf=>WC_CONFEDS_UI.includes(cf)))];
  if(!confs.length){alert('Pick at least one confederation.');return;}
  clearConfFillers();state.loadedWcSaveId=null;
  const nGroups=(state.wcFormat||48)===64?16:12,slots=nGroups*4;
  const pool=[...new Set(confs.flatMap(confTeamPool))].sort((a,b)=>wcTeamStr(b)-wcTeamStr(a));
  if(!pool.length){alert('No teams found for '+confs.join(' + '));return;}
  let field=pool.slice(0,slots);
  if(field.length<slots)field=field.concat(appendConfMicros(confs,slots-field.length));
  if(field.length<slots)field=field.concat(makeConfFiller(confs[0],pool,slots-field.length));
  drawFieldIntoGroups(field,nGroups);
  state.confDraw=confs.length===1?confs[0]:null;
  state.confDrawConfs=confs;
  state.confDrawLabel=confs.length>1?confs.join(' + '):'';
  state.groupResults={};state.groupFixtures={};state.knockout={round:null,matches:{},results:{}};state.champion=null;state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
  state.groupTab='A';
  render();
}
function redrawConfederation(conf){redrawConfederations([conf])}
function toggleJointConf(conf){
  const set=new Set(Array.isArray(state.jointConfPick)?state.jointConfPick:[]);
  set.has(conf)?set.delete(conf):set.add(conf);
  state.jointConfPick=[...set].filter(cf=>WC_CONFEDS_UI.includes(cf));
  render();
}
function redrawJointConfederations(){
  const confs=(Array.isArray(state.jointConfPick)?state.jointConfPick:[]).filter(cf=>WC_CONFEDS_UI.includes(cf));
  if(confs.length<2){alert('Pick at least two confederations for a joint World Cup.');return;}
  redrawConfederations(confs);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// WORLD CUP SAVES â€” snapshot the current tournament (groups, results, bracket, champion and the
// exact teams in it, including swapped-in guest/PL clubs) to a named slot and reopen it later.
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const WC_SAVES_KEY='wcsim_wcsaves_v1';
function wcClone(v){return v==null?null:JSON.parse(JSON.stringify(v))}
function wcSavesRead(){try{const v=JSON.parse(localStorage.getItem(WC_SAVES_KEY));return Array.isArray(v)?v:[]}catch(e){return[]}}
const WC_SAVE_VERSION=2;
function wcPackEvent(e){
  if(!e)return null;
  const o={m:e.min,t:e.team,y:e.type,p:e.player};
  if(e.add)o.a=e.add;if(e.assist)o.as=e.assist;if(e.pen)o.pe=1;if(e.og)o.og=1;if(e.ogTeam)o.ot=e.ogTeam;if(e.goalType)o.gt=e.goalType;
  if(e.var)o.v=1;if(e.varDisallowed)o.vd=1;if(e.et)o.et=1;if(e.added)o.ad=e.added;if(e.reason)o.rs=e.reason;if(e.suspensionGames)o.sg=e.suspensionGames;
  if(e.ovrDrop!=null)o.od=e.ovrDrop;if(e.cumulativeOvrDrop!=null)o.cd=e.cumulativeOvrDrop;if(e.redIndex!=null)o.ri=e.redIndex;if(e.ovrBefore!=null)o.ob=e.ovrBefore;if(e.ovrAfter!=null)o.oa=e.ovrAfter;
  return o;
}
function wcUnpackEvent(o){
  if(!o||o.type)return o;
  const e={min:o.m,team:o.t,type:o.y,player:o.p};
  if(o.a)e.add=o.a;if(o.as)e.assist=o.as;if(o.pe)e.pen=true;if(o.og)e.og=true;if(o.ot)e.ogTeam=o.ot;if(o.gt)e.goalType=o.gt;
  if(o.v)e.var=true;if(o.vd)e.varDisallowed=true;if(o.et)e.et=true;if(o.ad)e.added=o.ad;if(o.rs)e.reason=o.rs;if(o.sg)e.suspensionGames=o.sg;
  if(o.od!=null)e.ovrDrop=o.od;if(o.cd!=null)e.cumulativeOvrDrop=o.cd;if(o.ri!=null)e.redIndex=o.ri;if(o.ob!=null)e.ovrBefore=o.ob;if(o.oa!=null)e.ovrAfter=o.oa;
  return e;
}
function wcPackStats(s){if(!s)return null;return{s:[s.possA,s.possB,s.shotsA,s.shotsB,s.sotA,s.sotB,s.xgA,s.xgB,s.cornA,s.cornB,s.foulsA,s.foulsB,s.passA,s.passB]}}
function wcUnpackStats(o){if(!o||!o.s)return o;const a=o.s;return{possA:a[0],possB:a[1],shotsA:a[2],shotsB:a[3],sotA:a[4],sotB:a[5],xgA:a[6],xgB:a[7],cornA:a[8],cornB:a[9],foulsA:a[10],foulsB:a[11],passA:a[12],passB:a[13]}}
function wcPackResult(r){
  if(!r)return r;
  return{A:r.tA,B:r.tB,a:r.gA,b:r.gB,w:r.winner,pA:r.penA,pB:r.penB,pd:r.penDetail,h:r.htStop,f:r.ftStop,e1:r.etStop1,e2:r.etStop2,
    ev:(r.events||[]).map(wcPackEvent),st:wcPackStats(r.stats),ln:r.lineup,sa:r.styleA,sb:r.styleB,spA:r.shootPassA,spB:r.shootPassB,rv:r.rivalry,ko:r.isKO,
    oA:r.baseOvrA,oB:r.baseOvrB,sd:r.stadium,cp:r.comp,cq:r.conquest,vh:r.venueHost,hs:r.homeSide,wh:r.worldCupHostAdvantage?1:0};
}
function wcUnpackResult(r){
  if(!r||r.tA)return r;
  return{tA:r.A,tB:r.B,gA:r.a,gB:r.b,winner:r.w,penA:r.pA,penB:r.pB,penDetail:r.pd,htStop:r.h,ftStop:r.f,etStop1:r.e1,etStop2:r.e2,
    events:(r.ev||[]).map(wcUnpackEvent),stats:wcUnpackStats(r.st),lineup:r.ln,styleA:r.sa,styleB:r.sb,shootPassA:r.spA,shootPassB:r.spB,rivalry:r.rv,isKO:!!r.ko,
    baseOvrA:r.oA,baseOvrB:r.oB,stadium:r.sd,comp:r.cp,conquest:r.cq||[],venueHost:r.vh||null,homeSide:r.hs||null,worldCupHostAdvantage:!!r.wh};
}
function wcPackGroupResults(gr){const out={};Object.entries(gr||{}).forEach(([g,arr])=>out[g]=(arr||[]).map(wcPackResult));return out}
function wcUnpackGroupResults(gr){const out={};Object.entries(gr||{}).forEach(([g,arr])=>out[g]=(arr||[]).map(wcUnpackResult));return out}
function wcPackKnockout(ko){const k=wcClone(ko)||{round:null,matches:{},results:{}};const res={};Object.entries(k.results||{}).forEach(([r,arr])=>res[r]=(arr||[]).map(wcPackResult));k.results=res;return k}
function wcUnpackKnockout(ko){const k=wcClone(ko)||{round:null,matches:{},results:{}};const res={};Object.entries(k.results||{}).forEach(([r,arr])=>res[r]=(arr||[]).map(wcUnpackResult));k.results=res;return k}
function wcPackSave(s){return{...s,v:WC_SAVE_VERSION,groupResults:wcPackGroupResults(s.groupResults),knockout:wcPackKnockout(s.knockout)}}
function wcUnpackSave(s){return(!s||s.v!==WC_SAVE_VERSION)?s:{...s,groupResults:wcUnpackGroupResults(s.groupResults),knockout:wcUnpackKnockout(s.knockout)}}
function wcSavesWrite(arr){
  const compact=(arr||[]).map(s=>s&&s.v===WC_SAVE_VERSION?s:wcPackSave(s));
  try{localStorage.setItem(WC_SAVES_KEY,JSON.stringify(compact));return true}
  catch(e){ // storage full: drop the oldest saves and retry so a save never silently fails
    const a=[...compact].sort((x,y)=>y.ts-x.ts);
    while(a.length>1){a.pop();try{localStorage.setItem(WC_SAVES_KEY,JSON.stringify(a));return true}catch(_){}}
    return false;
  }
}
function wcTournamentTeams(){
  // Every team code in a group, stored SLIM â€” just identity + ratings, NOT the full squad arrays.
  // The squad is re-resolved from base data on load (nation / PL club), which keeps saves tiny so
  // they fit in localStorage even when the lifetime/world stores are large.
  const teams={};Object.keys(G).forEach(g=>G[g].forEach(c=>{const t=T[c];if(t)teams[c]={n:t.n,f:t.f,c:t.c,a:t.a,m:t.m,d:t.d}}));return teams;
}
function saveCurrentWC(){
  const inp=document.getElementById('wcSaveName');
  let name=(inp&&inp.value||'').trim();
  if(!name)name=`${state.wcYear||2026} World Cup`;
  const snap=wcPackSave({
    id:'wc_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
    name,ts:Date.now(),
    year:state.wcYear||2026,format:state.wcFormat||48,
    G:wcClone(G),groupResults:wcClone(state.groupResults),groupFixtures:wcClone(state.groupFixtures||{}),knockout:wcClone(state.knockout),
    champion:state.champion,customRatings:wcClone(state.customRatings),
    suspensions:wcClone(state.suspensions),injuries:wcClone(state.injuries),
    conquest:wcClone(state.conquest),teams:wcTournamentTeams()
  });
  const arr=wcSavesRead();arr.push(snap);
  if(!wcSavesWrite(arr)){alert('Could not save â€” browser storage is full. Delete an old save and try again.');return;}
  state.loadedWcSaveId=snap.id; // the new save becomes the "current" one you can update
  render();
}
function loadWC(id){
  const s=wcUnpackSave(wcSavesRead().find(x=>x.id===id));if(!s)return;
  state.confDraw=null;state.confDrawLabel='';state.confDrawConfs=[];if(typeof clearConfFillers==='function')clearConfFillers();
  state.wcFormat=s.format||48;state.wcYear=s.year||2026;
  // Evolve the player world to the save's edition FIRST (so non-participating teams show the right
  // year's squads), then restore the exact tournament teams on top.
  if(typeof applyWorldYear==='function'){try{applyWorldYear(state.wcYear)}catch(e){console.warn('applyWorldYear on load failed',e)}}
  Object.keys(G).forEach(k=>delete G[k]);
  Object.keys(s.G||{}).forEach(k=>{G[k]=[...s.G[k]]});
  // Re-attach a real squad to every restored team (from PL club / nation base data), then apply
  // the saved identity + ratings so swapped-in clubs and exact ratings come back correctly.
  const codes=new Set();Object.values(G).forEach(arr=>arr.forEach(c=>codes.add(c)));
  codes.forEach(c=>{
    const base=T[c]||(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c])||(typeof clubResolve==='function'?clubResolve(c):null)||(typeof nationToTeam==='function'?nationToTeam(c):null);
    const sv=s.teams&&s.teams[c];
    if(base){T[c]={...base};if(sv){if(sv.n)T[c].n=sv.n;if(sv.f)T[c].f=sv.f;if(sv.c)T[c].c=sv.c;if(sv.a!=null)T[c].a=sv.a;if(sv.m!=null)T[c].m=sv.m;if(sv.d!=null)T[c].d=sv.d;}}
    else if(sv){T[c]={...sv};}
  });
  state.groupResults=wcClone(s.groupResults)||{};
  state.groupFixtures=wcClone(s.groupFixtures)||{};
  state.knockout=wcClone(s.knockout)||{round:null,matches:{},results:{}};
  state.champion=s.champion||null;
  state.customRatings=wcClone(s.customRatings)||{};
  state.suspensions=wcClone(s.suspensions)||{};state.injuries=wcClone(s.injuries)||{};
  state.conquest=wcClone(s.conquest)||state.conquest||{log:[],steals:[],streaks:{}};
  state.playerSuspensions={};state.playerInjuries={};state.teamFatigue={};
  state.tab='groups';state.groupTab=Object.keys(G)[0]||'A';
  state.loadedWcSaveId=id;
  // Open the save's YEAR panel: sync the dropdown, header title/subtitle and edition theme.
  const yr=document.getElementById('wcYear');if(yr)yr.value=state.wcYear;
  const ed=(typeof WC_EDITIONS!=='undefined')?WC_EDITIONS[state.wcYear]:null;
  const tEl=document.getElementById('wcTitle');if(tEl)tEl.textContent='WORLD CUP '+state.wcYear;
  const subEl=document.getElementById('wcSub');if(subEl&&ed)subEl.textContent=ed.hosts+' â€” TOURNAMENT SIMULATOR';
  if(typeof applyTheme==='function')applyTheme(state.wcYear);
  if(typeof updateFormatToggle==='function')updateFormatToggle();
  render();
}
// Overwrite the currently-loaded save in place with the live tournament (keeps its id + name).
function updateWC(id){
  const arr=wcSavesRead();const i=arr.findIndex(x=>x.id===id);
  if(i<0){alert('That save no longer exists â€” use Save Current instead.');state.loadedWcSaveId=null;render();return;}
  arr[i]=wcPackSave({...arr[i],ts:Date.now(),year:state.wcYear||2026,format:state.wcFormat||48,
    G:wcClone(G),groupResults:wcClone(state.groupResults),groupFixtures:wcClone(state.groupFixtures||{}),knockout:wcClone(state.knockout),
    champion:state.champion,customRatings:wcClone(state.customRatings),
    suspensions:wcClone(state.suspensions),injuries:wcClone(state.injuries),conquest:wcClone(state.conquest),teams:wcTournamentTeams()});
  if(!wcSavesWrite(arr)){alert('Could not update â€” browser storage is full.');return;}
  state.loadedWcSaveId=id;render();
}
function deleteWC(id){if(!confirm('Delete this saved World Cup?'))return;if(state.loadedWcSaveId===id)state.loadedWcSaveId=null;wcSavesWrite(wcSavesRead().filter(x=>x.id!==id));render();}
function renderWCSaves(){
  const saves=wcSavesRead().sort((a,b)=>b.ts-a.ts);
  let h=`<div class="group-card" style="padding:20px;margin-bottom:12px">
    <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">SAVED WORLD CUPS</div>
    <div style="display:flex;gap:6px;margin-bottom:${saves.length?'14px':'0'}">
      <input id="wcSaveName" placeholder="Name this save (e.g. Chaos 2026)â€¦" autocomplete="off" style="flex:1;box-sizing:border-box;padding:9px 12px;border:1px solid #d3ccbe;border-radius:8px;font-size:13px;background:#fff;color:#25243a">
      <button class="sim-btn" style="padding:9px 16px;text-align:center;background:#1a1a3a;color:#d4a843;white-space:nowrap" onclick="saveCurrentWC()">ðŸ’¾ SAVE CURRENT</button>
    </div>`;
  if(saves.length){
    h+=`<div style="display:flex;flex-direction:column;gap:6px">`;
    saves.forEach(s=>{
      const champ=s.champion&&s.teams&&s.teams[s.champion]?s.teams[s.champion]:null;
      const date=new Date(s.ts).toLocaleDateString();
      const ng=s.G?Object.keys(s.G).length:0;
      const loaded=state.loadedWcSaveId===s.id;
      h+=`<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid ${loaded?'#d4a843':'#e0d8c8'};border-radius:9px;background:${loaded?'linear-gradient(90deg,#fffaea,#fff)':'#fff'}">
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s.name}${loaded?' <span style="font-size:9px;color:#8a6512;background:#f7e6a8;border-radius:8px;padding:1px 6px;vertical-align:middle;letter-spacing:.5px">â— OPEN NOW</span>':''}</div>
          <div style="font-size:11px;color:#888">${s.year} Â· ${s.format}-team Â· ${ng} groups Â· ${date}${s.champion?` Â· ðŸ† ${champ?champ.n:s.champion}`:''}</div>
        </div>
        ${loaded?`<button class="sim-btn" style="padding:7px 12px;text-align:center;background:#d4a843;color:#1a1a2e;white-space:nowrap" onclick="updateWC('${s.id}')" title="Overwrite this save with the current tournament">âŸ³ UPDATE</button>`:''}
        <button class="sim-btn" style="padding:7px 12px;text-align:center;background:#2d8543;color:#fff" onclick="loadWC('${s.id}')">OPEN</button>
        <button class="sim-btn" style="padding:7px 10px;text-align:center;background:#f3dede;color:#a32f2f" onclick="deleteWC('${s.id}')">âœ•</button>
      </div>`;
    });
    h+=`</div>`;
  }else{
    h+=`<div style="color:#999;font-size:12px;text-align:center;padding:8px 0">No saves yet. Name the current tournament and hit Save.</div>`;
  }
  return h+`</div>`;
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// CONQUEROR MODE â€” win â†’ sign the beaten team's best upgrade, send them your worst player.
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
const CONQ_POS_COLOR={GK:'#e08a3c',DEF:'#3f9d6b',MID:'#4a7fd0',FWD:'#c9506b'};
function conquestTeamOptions(sel){
  const codes=[...new Set([
    ...Object.values(G).flat(),
    ...Object.keys(typeof T!=='undefined'?T:{}),
    ...Object.keys(typeof ALL_NATIONS!=='undefined'?ALL_NATIONS:{}),
    ...Object.keys(typeof GUEST_TEAMS!=='undefined'?GUEST_TEAMS:{}),
    ...Object.keys(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS:{})
  ])].filter(c=>{
    if(!c)return false;
    if(T[c])return true;
    const src=(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[c])||(typeof clubResolve==='function'?clubResolve(c):null)||(typeof nationToTeam==='function'?nationToTeam(c):null);
    if(src){T[c]={...src};return true;}
    return false;
  }).sort((a,b)=>(T[a].n||a).localeCompare(T[b].n||b));
  return `<option value="">â€” pick your team â€”</option>`+codes.map(c=>`<option value="${c}" ${sel===c?'selected':''}>${T[c].n}</option>`).join('');
}
function conquestState(){const cq=state.conqueror||(state.conqueror={on:false,scope:'all',teamId:'',difficulty:'easy'});if(!['easy','medium','hard'].includes(cq.difficulty))cq.difficulty='easy';return cq;}
function conquestToggle(){const cq=conquestState();cq.on=!cq.on;render();}
function conquestSetScope(sc){conquestState().scope=sc;render();}
function conquestSetTeam(id){conquestState().teamId=id;render();}
function conquestSetDifficulty(d){conquestState().difficulty=d;render();}
function clearConquestLog(){if(confirm('Clear the trophy cabinet log? (does not undo transfers already made)')){state.conquest={log:[]};render();}}
function renderConqueror(){
  const cq=conquestState();
  const log=(state.conquest&&state.conquest.log)||[];
  const signings=log.filter(e=>!e.skipped).length;
  let h=`<div class="group-card conq-card" style="padding:0;overflow:hidden;margin-bottom:12px;border:1px solid ${cq.on?'#d4a843':'#e0d8c8'}">
    <div style="display:flex;align-items:center;gap:12px;padding:15px 18px;background:linear-gradient(120deg,#2a2050,#160f2e)">
      <div style="font-size:24px">âš”ï¸</div>
      <div style="flex:1;min-width:0">
        <div style="font-family:'Bebas Neue';font-size:20px;letter-spacing:2px;color:#e8c76c">CONQUEROR MODE</div>
        <div style="font-size:11px;color:#c3bad9;line-height:1.4">Win â†’ sign the beaten team's best upgrade, and send them your worst player. Nobody good enough? No deal.</div>
      </div>
      <button onclick="conquestToggle()" style="min-width:66px;padding:9px 12px;border:0;border-radius:8px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.on?'linear-gradient(135deg,#d4a843,#e8c76c)':'#3a3450'};color:${cq.on?'#1a1330':'#c3bad9'}">${cq.on?'â— ON':'OFF'}</button>
    </div>`;
  if(cq.on){
    h+=`<div style="padding:14px 18px 6px">
      <div style="font-size:11px;color:#8a8296;font-family:'Bebas Neue';letter-spacing:1.5px;margin-bottom:7px">WHO CONQUERS ON A WIN?</div>
      <div style="display:flex;gap:6px">
        <button onclick="conquestSetScope('all')" style="flex:1;padding:9px;border:0;border-radius:7px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.scope==='all'?'#d4a843':'#ece7dd'};color:${cq.scope==='all'?'#1a1a2e':'#666'}">ðŸŒ EVERY TEAM</button>
        <button onclick="conquestSetScope('team')" style="flex:1;padding:9px;border:0;border-radius:7px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.scope==='team'?'#d4a843':'#ece7dd'};color:${cq.scope==='team'?'#1a1a2e':'#666'}">ðŸŽ¯ ONE TEAM</button>
      </div>`;
    if(cq.scope==='team'){
      const selectedTeam=cq.teamId&&T[cq.teamId]?T[cq.teamId].n:'your team';
      h+=`<select onchange="conquestSetTeam(this.value)" style="width:100%;box-sizing:border-box;margin-top:10px;padding:9px;border:1px solid #d3ccbe;border-radius:7px;background:#fff;font-size:13px">${conquestTeamOptions(cq.teamId)}</select>
        <div style="font-size:10px;color:#999;margin:6px 0 4px">Only ${cq.teamId?'<b>'+selectedTeam+'</b>':selectedTeam} plunders players â€” the "take a minnow, conquer the world" run.</div>`;
    }else{
      h+=`<div style="font-size:10px;color:#999;margin:6px 0 4px">Every winner raids the loser, so the whole bracket reshapes as favourites get picked apart.</div>`;
    }
    h+=`<div style="font-size:11px;color:#8a8296;font-family:'Bebas Neue';letter-spacing:1.5px;margin:12px 0 7px">DIFFICULTY</div>
      <div style="display:flex;gap:6px">
        <button onclick="conquestSetDifficulty('easy')" style="flex:1;padding:9px;border:0;border-radius:7px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.difficulty==='easy'?'#d4a843':'#ece7dd'};color:${cq.difficulty==='easy'?'#1a1a2e':'#666'}">EASY</button>
        <button onclick="conquestSetDifficulty('medium')" style="flex:1;padding:9px;border:0;border-radius:7px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.difficulty==='medium'?'#d4a843':'#ece7dd'};color:${cq.difficulty==='medium'?'#1a1a2e':'#666'}">MEDIUM</button>
        <button onclick="conquestSetDifficulty('hard')" style="flex:1;padding:9px;border:0;border-radius:7px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${cq.difficulty==='hard'?'#cc3333':'#ece7dd'};color:${cq.difficulty==='hard'?'#fff':'#666'}">HARD DUELS</button>
      </div>
      <div style="font-size:10px;color:#999;margin:6px 0 4px">${cq.difficulty==='hard'?'Rematches can return stolen players. Three straight head-to-head losses trigger an extra steal.':cq.difficulty==='medium'?'Classic conquest: winners sign upgrades with no revenge penalties. Penalty shootouts do not count.':'Forgiving conquest: regular wins and penalty-shootout wins both earn upgrade steals.'}</div>`;
    h+=`</div>`;
  }
  h+=`<div style="border-top:1px solid #ece3d2;padding:13px 18px;background:#fbf8f1">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:${log.length?'10px':'0'}">
      <div style="font-family:'Bebas Neue';font-size:13px;letter-spacing:2px;color:#8a6512">ðŸ† TROPHY CABINET${signings?' Â· '+signings+' SIGNINGS':''}</div>
      ${log.length?`<button onclick="clearConquestLog()" style="border:0;background:#f3dede;color:#a32f2f;border-radius:6px;padding:5px 10px;font-size:10px;font-family:'Bebas Neue';letter-spacing:1px;cursor:pointer">CLEAR</button>`:''}
    </div>`;
  if(!log.length){
    h+=`<div style="color:#aaa;font-size:12px;text-align:center;padding:10px 0">No conquests yet â€” turn it on, then go win a match.</div>`;
  }else{
    h+=`<div style="display:flex;flex-direction:column;gap:6px;max-height:360px;overflow-y:auto">`;
    log.slice(0,80).forEach(e=>{
      const pc=CONQ_POS_COLOR[e.pos]||'#888';
      if(e.skipped){
        h+=`<div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px dashed #ded3bf;border-radius:8px;background:#fff;font-size:11px;color:#999">
          <img class="flag-img" src="${flagUrl(e.wf)}" style="width:20px!important;height:20px!important;margin:0" onerror="this.style.display='none'">
          <b style="color:#666">${e.wName}</b> beat ${e.lName} <span style="margin-left:auto;color:#b08">no upgrade â€” squad held</span></div>`;
      }else if(e.type==='return'||e.type==='streak'){
        const tag=e.type==='return'?'RECLAIMED PLAYER':'3-LOSS STEAL';
        const detail=e.type==='return'?`${e.wName} got ${e.inName} back from ${e.lName}`:`${e.wName} punished a three-match losing streak by ${e.lName}`;
        h+=`<div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${e.type==='return'?'#c9b7ef':'#efb7b7'};border-radius:8px;background:${e.type==='return'?'#fbf8ff':'#fff7f7'}">
          <img class="flag-img" src="${flagUrl(e.wf)}" style="width:24px!important;height:24px!important;margin:0" onerror="this.style.display='none'">
          <div style="flex:1;min-width:0;font-size:12px;line-height:1.4">
            <div><b>${tag}</b> - <b style="color:#1a7a44">${e.inName}</b> <span style="font-size:9px;background:${pc};color:#fff;border-radius:5px;padding:1px 5px;letter-spacing:.5px;vertical-align:middle">${e.pos}</span></div>
            <div style="font-size:10px;color:#999">${detail} (won ${e.score}) - ${e.outName} goes the other way</div>
          </div>
          <div style="font-family:'Bebas Neue';font-size:17px;color:#d4a843">${e.inOvr}</div>
        </div>`;
      }else{
        h+=`<div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid #e6dcc6;border-radius:8px;background:#fff">
          <img class="flag-img" src="${flagUrl(e.wf)}" style="width:24px!important;height:24px!important;margin:0" onerror="this.style.display='none'">
          <div style="flex:1;min-width:0;font-size:12px;line-height:1.4">
            <div><b>${e.wName}</b> signed <b style="color:#1a7a44">${e.inName}</b> <span style="font-size:9px;background:${pc};color:#fff;border-radius:5px;padding:1px 5px;letter-spacing:.5px;vertical-align:middle">${e.pos}</span> <span style="color:${e.delta>=0?'#1a7a44':'#9b6a16'};font-weight:700">${e.delta>0?'â–²'+e.delta:e.delta<0?'â–¼'+Math.abs(e.delta):'0'}</span></div>
            <div style="font-size:10px;color:#999">from ${e.lName} (won ${e.score}) Â· ${e.outName} joins them</div>
          </div>
          <div style="font-family:'Bebas Neue';font-size:17px;color:#d4a843">${e.inOvr}</div>
        </div>`;
      }
    });
    h+=`</div>`;
  }
  return h+`</div></div>`;
}
function showConquestReveal(e){
  if(!e||typeof document==='undefined')return;
  const pc=CONQ_POS_COLOR[e.pos]||'#888';
  let body;
  if(e.skipped){
    body=`<div class="conq-rev-skip"><div class="conq-rev-x">âœ•</div><div class="conq-rev-t">NO SIGNING</div><p>Nobody in <b>${e.lName}</b>'s squad beats your XI â€” your side holds.</p></div>`;
  }else{
    body=`<div class="conq-rev-deal"><small>NEW SIGNING</small><div class="conq-rev-name">${e.inName}</div>
      <div class="conq-rev-meta"><span class="conq-rev-pos" style="background:${pc}">${e.pos}</span><span class="conq-rev-ovr">${e.inOvr} OVR</span><span class="conq-rev-up">${e.delta>0?'â–² '+e.delta:e.delta<0?'â–¼ '+Math.abs(e.delta):'0'}</span></div>
      <div class="conq-rev-swap">from <b>${e.lName}</b> â€” <b>${e.outName}</b> (${e.outOvr}) heads the other way</div></div>`;
  }
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()"><div class="conq-reveal" onclick="event.stopPropagation()">
    <div class="conq-rev-head"><span class="conq-rev-team"><img class="flag-img" src="${flagUrl(e.wf)}" onerror="this.style.display='none'"><b>${e.wName}</b></span><span class="conq-rev-score">${e.score}</span><span class="conq-rev-team rev"><b>${e.lName}</b><img class="flag-img" src="${flagUrl(e.lf)}" onerror="this.style.display='none'"></span></div>
    <div class="conq-rev-tag">âš”ï¸ CONQUEST</div>${body}
    <button class="conq-rev-close" onclick="closeModal()">CONTINUE â†’</button></div></div>`;
}
function conquestToast(msg){
  const t=document.createElement('div');t.className='conq-toast';t.innerHTML=msg;document.body.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('show'));
  setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.remove(),450)},3800);
}
function conquestBatchToast(){
  if(!state.conqueror||!state.conqueror.on)return;
  const log=(state.conquest&&state.conquest.log)||[],cut=Date.now()-8000;
  const recent=log.filter(e=>e.ts>=cut&&!e.skipped);
  if(!recent.length)return;
  const top=recent.slice().sort((a,b)=>(b.delta||0)-(a.delta||0))[0];
  const word=recent.length>1?'moves':'move';
  const label=top.type==='return'?'reclaimed':top.type==='streak'?'duel steal':'top';
  const delta=top.delta!=null?` ${top.delta>0?'â–²':''}${top.delta}`:'';
  conquestToast(`âš”ï¸ <b>${recent.length}</b> conquest ${word} â€” ${label}: <b>${top.inName}</b>${delta} â†’ ${top.wName}`);
}

function renderSettings(){
  const s=state.settings;
  const fmt=(state.wcFormat||48);
  const fmtBtn=(v,label,sub)=>`<button onclick="applyWCFormat(${v})" style="flex:1;min-width:130px;padding:10px;border:1px solid ${fmt===v?'#1a1a3a':'#d8d0c2'};border-radius:8px;background:${fmt===v?'#1a1a3a':'#f2eadc'};color:${fmt===v?'#d4a843':'#5b5570'};cursor:pointer;text-align:left;font-family:'Bebas Neue';letter-spacing:1px"><b style="display:block;font-size:18px">${label}</b><span style="display:block;font:10px 'IBM Plex Sans';letter-spacing:0;opacity:.75">${sub}</span></button>`;
  return`<div style="max-width:600px;margin:0 auto">
    <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px;text-align:center;margin-bottom:24px">âš™ï¸ SETTINGS</h2>
    ${renderConqueror()}
    
    ${state.wcFormat===32?'':`<div class="group-card" style="padding:20px;margin-bottom:12px">
      <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">TOURNAMENT FORMAT</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${fmtBtn(48,'48 TEAMS','World Cup groups')}
        ${fmtBtn(64,'64 TEAMS','Expanded World Cup')}
        ${fmtBtn(256,'256 SUPER CUP','Countries, clubs, 512 Cup, or FA Cup')}
      </div>
    </div>`}

    ${typeof sbPreStartPickerHTML==='function'?sbPreStartPickerHTML():''}

    <div class="group-card" style="padding:20px;margin-bottom:12px">
      <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">SIMULATION</div>
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-weight:600">Upset Chance</span><span id="upVal" style="font-family:'Bebas Neue';font-size:16px;color:#d4a843">${s.upsetChance}/10</span></div>
        <input type="range" min="0" max="10" step="0.5" value="${s.upsetChance}" style="width:100%;accent-color:#d4a843" oninput="state.settings.upsetChance=parseFloat(this.value);document.getElementById('upVal').textContent=this.value+'/10'">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#999"><span>Never (0)</span><span>Auto (5)</span><span>Chaos (10)</span></div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-weight:600;margin-bottom:6px">Live Match View (ðŸŽ¬)</div>
        <div style="display:flex;gap:6px">
          <button onclick="state.settings.liveView='pitch';render()" style="flex:1;padding:8px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${(s.liveView||'pitch')==='pitch'?'#d4a843':'#ddd'};color:${(s.liveView||'pitch')==='pitch'?'#1a1a2e':'#666'}">âš½ 2D PITCH</button>
          <button onclick="state.settings.liveView='feed';render()" style="flex:1;padding:8px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${s.liveView==='feed'?'#d4a843':'#ddd'};color:${s.liveView==='feed'?'#1a1a2e':'#666'}">ðŸ“‹ COMMENTARY</button>
        </div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-weight:600;margin-bottom:6px">Top Scoreboard Team Names</div>
        <div style="display:flex;gap:6px">
          <button onclick="state.settings.scoreboardNames='full';render()" style="flex:1;padding:8px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${(s.scoreboardNames||'full')==='full'?'#d4a843':'#ddd'};color:${(s.scoreboardNames||'full')==='full'?'#1a1a2e':'#666'}">FULL NAMES</button>
          <button onclick="state.settings.scoreboardNames='abbr';render()" style="flex:1;padding:8px;border:none;border-radius:6px;cursor:pointer;font-family:'Bebas Neue';letter-spacing:1px;background:${s.scoreboardNames==='abbr'?'#d4a843':'#ddd'};color:${s.scoreboardNames==='abbr'?'#1a1a2e':'#666'}">ABBREVIATIONS</button>
        </div>
      </div>
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-weight:600">Guest Team Swap Rate</span><span id="gsVal" style="font-family:'Bebas Neue';font-size:16px;color:#d4a843">${s.guestSwapChance}/10</span></div>
        <input type="range" min="0" max="10" value="${s.guestSwapChance}" style="width:100%;accent-color:#d4a843" oninput="state.settings.guestSwapChance=parseInt(this.value);document.getElementById('gsVal').textContent=this.value+'/10'">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#999"><span>None (0)</span><span>Auto (5)</span><span>Full chaos (10)</span></div>
      </div>
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-weight:600">Card Frequency</span><span id="cfVal" style="font-family:'Bebas Neue';font-size:16px;color:#d4a843">${state.settings.cardFreq||5}/10</span></div>
        <input type="range" min="0" max="10" value="${state.settings.cardFreq||5}" style="width:100%;accent-color:#d4a843" oninput="state.settings.cardFreq=parseInt(this.value);document.getElementById('cfVal').textContent=this.value+'/10'">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#999"><span>Fair play (0)</span><span>Normal (5)</span><span>Bloodbath (10)</span></div>
      </div>
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-weight:600">Extra Time Frequency</span><span id="etVal" style="font-family:'Bebas Neue';font-size:16px;color:#d4a843">${state.settings.etFreq||5}/10</span></div>
        <input type="range" min="0" max="10" value="${state.settings.etFreq||5}" style="width:100%;accent-color:#d4a843" oninput="state.settings.etFreq=parseInt(this.value);document.getElementById('etVal').textContent=this.value+'/10'">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#999"><span>Decisive (0)</span><span>Normal (5)</span><span>Always close (10)</span></div>
      </div>
    </div>
    
    <div class="group-card" style="padding:20px;margin-bottom:12px">
      <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">HISTORICAL STATS (${state.history.simCount} SIMULATIONS)</div>
      ${state.history.simCount===0?'<div style="color:#999;text-align:center;padding:20px">Run Simulate All to start tracking</div>'
      :renderHistoryStats()}
    </div>
    
    ${renderWCSaves()}

    <div class="group-card" style="padding:20px">
      <div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin-bottom:12px">ACTIONS</div>
      <button class="sim-btn" style="width:100%;padding:10px;margin-bottom:6px;text-align:center;background:#cc3333;color:#fff" onclick="if(confirm('Erase all rankings, records & history? (ELO resets to original)')){state.history={wins:{},simCount:0,r32:{},r16:{},qf:{},sf:{},finals:{}};if(typeof resetLifetime==='function')resetLifetime();if(typeof resetElo==='function')resetElo();render()}">RESET HISTORY</button>
      <button class="sim-btn" style="width:100%;padding:10px;margin-bottom:6px;text-align:center;background:#8b4513;color:#ffd" onclick="if(confirm('Reset all squads & ratings to their original lineups? (undoes all player transfers)')){if(typeof resetWorld==='function')resetWorld();render()}">â†º RESET ALL SQUADS</button>
      <button class="sim-btn" style="width:100%;padding:10px;text-align:center;background:#1a1a3a;color:#d4a843" onclick="for(let i=0;i<10;i++)simulateAll();render()">RUN 10 SIMULATIONS</button>
    </div>
  </div>`;
}

function renderHistoryStats(){
  const h=state.history;const n=h.simCount;
  if(!n)return'';
  // Top winners
  const winners=Object.entries(h.wins||{}).sort((a,b)=>b[1]-a[1]).slice(0,10);
  // Team progression probabilities
  const activeTeams=Object.keys(G).reduce((a,g)=>a.concat(G[g]),[]);
  const probs=activeTeams.map(tid=>{
    const t=T[tid]||{n:tid,f:'xx'};
    return{
      id:tid,n:t.n,f:t.f,
      r32:Math.round(((h.r32||{})[tid]||0)/n*100),
      r16:Math.round(((h.r16||{})[tid]||0)/n*100),
      qf:Math.round(((h.qf||{})[tid]||0)/n*100),
      sf:Math.round(((h.sf||{})[tid]||0)/n*100),
      finals:Math.round(((h.f||{})[tid]||0)/n*100),
      win:Math.round(((h.wins||{})[tid]||0)/n*100),
    };
  }).sort((a,b)=>b.win-a.win||b.finals-a.finals||b.sf-a.sf);
  
  let html=`<div style="font-family:'Bebas Neue';font-size:13px;color:#d4a843;letter-spacing:2px;margin-bottom:8px">MOST FREQUENT WINNERS</div>`;
  winners.forEach(([tid,cnt],i)=>{
    const t=T[tid]||{n:tid,f:'xx'};const pct=Math.round(cnt/n*100);
    html+=`<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;padding:4px 8px;background:${i===0?'rgba(212,168,67,.1)':'transparent'};border-radius:6px">
      <span style="font-family:'Bebas Neue';min-width:22px;color:${i===0?'#d4a843':'#888'}">${i+1}</span>
      <img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">
      <span style="flex:1;font-weight:600">${t.n}</span>
      <span style="font-family:'Bebas Neue';font-size:16px;color:#d4a843">${pct}%</span>
      <span style="font-size:11px;color:#888">(${cnt}/${n})</span>
    </div>`;
  });
  
  html+=`<div style="font-family:'Bebas Neue';font-size:13px;color:#d4a843;letter-spacing:2px;margin:16px 0 8px">KNOCKOUT STAGE PROBABILITIES</div>`;
  html+=`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11px">
    <thead><tr style="color:#888;font-size:9px;letter-spacing:1px"><th style="text-align:left;padding:4px">TEAM</th><th>R32</th><th>R16</th><th>QF</th><th>SF</th><th>FINAL</th><th>WIN</th></tr></thead><tbody>`;
  probs.slice(0,20).forEach(p=>{
    const bar=(v,max)=>`<div style="background:rgba(76,205,196,${v/100*0.5+0.05});padding:2px 4px;border-radius:3px;text-align:center;font-weight:600">${v}%</div>`;
    html+=`<tr style="border-bottom:1px solid #ece4d4"><td style="padding:4px;font-weight:600;white-space:nowrap"><img class="flag-img" src="${flagUrl(p.f)}" style="width:16px;height:11px" onerror="this.style.display='none'">${p.n}</td>
      <td style="padding:2px">${bar(p.r32)}</td><td style="padding:2px">${bar(p.r16)}</td><td style="padding:2px">${bar(p.qf)}</td>
      <td style="padding:2px">${bar(p.sf)}</td><td style="padding:2px">${bar(p.finals)}</td><td style="padding:2px">${bar(p.win)}</td></tr>`;
  });
  html+=`</tbody></table></div>`;
  
  // Group stage finishing position probabilities
  html+=`<div style="font-family:'Bebas Neue';font-size:13px;color:#d4a843;letter-spacing:2px;margin:16px 0 8px">GROUP STAGE FINISHING POSITION</div>`;
  html+=`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11px">
    <thead><tr style="color:#888;font-size:9px;letter-spacing:1px"><th style="text-align:left;padding:4px">TEAM</th><th style="color:#2d8543">1ST</th><th style="color:#4ecdc4">2ND</th><th style="color:#d4a843">3RD</th><th style="color:#cc3333">4TH</th></tr></thead><tbody>`;
  const grpProbs=activeTeams.map(tid=>{
    const t=T[tid]||{n:tid,f:'xx'};
    const grp=Object.keys(G).find(g=>G[g].includes(tid))||'?';
    return{id:tid,n:t.n,f:t.f,grp,
      g1:Math.round(((h.grp1||{})[tid]||0)/n*100),
      g2:Math.round(((h.grp2||{})[tid]||0)/n*100),
      g3:Math.round(((h.grp3||{})[tid]||0)/n*100),
      g4:Math.round(((h.grp4||{})[tid]||0)/n*100)};
  }).sort((a,b)=>a.grp.localeCompare(b.grp)||(b.g1+b.g2)-(a.g1+a.g2));
  let lastGrp='';
  grpProbs.forEach(p=>{
    if(p.grp!==lastGrp){lastGrp=p.grp;html+=`<tr><td colspan="5" style="padding:8px 4px 4px;font-family:'Bebas Neue';font-size:13px;color:#888;letter-spacing:2px;border-bottom:2px solid #d8d0c0">GROUP ${p.grp}</td></tr>`}
    html+=`<tr style="border-bottom:1px solid #ece4d4"><td style="padding:4px;font-weight:600;white-space:nowrap"><img class="flag-img" src="${flagUrl(p.f)}" style="width:16px;height:11px" onerror="this.style.display='none'">${p.n}</td>
      <td style="padding:2px"><div style="background:rgba(45,133,67,${p.g1/100*0.5+0.05});padding:2px 4px;border-radius:3px;text-align:center;font-weight:600;color:#2d8543">${p.g1}%</div></td>
      <td style="padding:2px"><div style="background:rgba(78,205,196,${p.g2/100*0.5+0.05});padding:2px 4px;border-radius:3px;text-align:center;font-weight:600;color:#4ecdc4">${p.g2}%</div></td>
      <td style="padding:2px"><div style="background:rgba(212,168,67,${p.g3/100*0.5+0.05});padding:2px 4px;border-radius:3px;text-align:center;font-weight:600;color:#d4a843">${p.g3}%</div></td>
      <td style="padding:2px"><div style="background:rgba(204,51,51,${p.g4/100*0.5+0.05});padding:2px 4px;border-radius:3px;text-align:center;font-weight:600;color:#cc3333">${p.g4}%</div></td></tr>`;
  });
  html+=`</tbody></table></div>`;
  return html;
}

// â”€â”€ Styled manual score-entry modal (group + knockout) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let _se=null;
function showScoreEntry(type,a,b,ctx){
  _se={type,a,b,ctx,ga:0,gb:0,manual:false,scorersA:[],scorersB:[],penA:4,penB:3};
  seRender();
}
function seSyncScorers(){
  _se.scorersA.length=_se.ga;_se.scorersB.length=_se.gb;
  for(let i=0;i<_se.ga;i++)if(_se.scorersA[i]==null)_se.scorersA[i]='';
  for(let i=0;i<_se.gb;i++)if(_se.scorersB[i]==null)_se.scorersB[i]='';
}
function seAdj(side,d){if(side==='a')_se.ga=Math.max(0,Math.min(20,_se.ga+d));else _se.gb=Math.max(0,Math.min(20,_se.gb+d));seSyncScorers();seRender();}
function sePen(side,d){if(side==='a')_se.penA=Math.max(0,Math.min(30,_se.penA+d));else _se.penB=Math.max(0,Math.min(30,_se.penB+d));seRender();}
function seToggleManual(){_se.manual=!_se.manual;seSyncScorers();seRender();}
function seSetScorer(side,i,v){(side==='a'?_se.scorersA:_se.scorersB)[i]=v;}
function seConfirm(){
  if(!_se)return;
  const force={gA:_se.ga,gB:_se.gb};
  if(_se.manual){force.scorersA=_se.scorersA.map(s=>(s||'').trim());force.scorersB=_se.scorersB.map(s=>(s||'').trim());}
  if(_se.type==='ko'&&_se.ga===_se.gb){
    if(_se.penA===_se.penB){alert('A penalty shootout needs a winner â€” set different penalty scores.');return;}
    force.penA=_se.penA;force.penB=_se.penB;
  }
  const {type,a,b,ctx}=_se;closeModal();
  if(type==='group')commitGroupScore(ctx.gId,a,b,force);else commitKOScore(ctx.round,ctx.idx,force);
}
function seRender(){
  if(!_se)return;
  const {a,b,type}=_se,tA=T[a],tB=T[b],isKO=type==='ko',draw=_se.ga===_se.gb;
  const dl=(tid,id)=>{const s=(T[tid]&&T[tid].s)||{};const names=[].concat(s.FWD||[],s.MID||[],s.DEF||[],s.GK||[]);return `<datalist id="${id}">${names.map(n=>`<option value="${String(n).replace(/"/g,'')}">`).join('')}</datalist>`;};
  const step=(fn,side,val)=>`<div class="se-step"><button onclick="${fn}('${side}',-1)">âˆ’</button><div class="se-num">${val}</div><button onclick="${fn}('${side}',1)">+</button></div>`;
  const inputs=(side,n,arr,dlid)=>{let h='';for(let i=0;i<n;i++)h+=`<input class="se-scorer" list="${dlid}" value="${String(arr[i]||'').replace(/"/g,'&quot;')}" placeholder="Goal ${i+1} scorer (optional)" oninput="seSetScorer('${side}',${i},this.value)">`;return h||'<div class="se-none">No goals</div>';};
  let body=`<div class="se-scoreline">
      <div class="se-team"><img src="${flagUrl(tA.f)}" onerror="this.style.display='none'"><span>${a}</span></div>
      ${step('seAdj','a',_se.ga)}<div class="se-dash">â€“</div>${step('seAdj','b',_se.gb)}
      <div class="se-team right"><span>${b}</span><img src="${flagUrl(tB.f)}" onerror="this.style.display='none'"></div>
    </div>
    <button class="se-toggle ${_se.manual?'on':''}" onclick="seToggleManual()">${_se.manual?'â˜‘':'â˜'} Choose scorers manually <small>(otherwise auto-generated)</small></button>`;
  if(_se.manual)body+=`<div class="se-scorers">
      <div><div class="se-lbl">${tA.n}</div>${dl(a,'seDlA')}${inputs('a',_se.ga,_se.scorersA,'seDlA')}</div>
      <div><div class="se-lbl">${tB.n}</div>${dl(b,'seDlB')}${inputs('b',_se.gb,_se.scorersB,'seDlB')}</div></div>`;
  if(isKO&&draw)body+=`<div class="se-pens"><div class="se-lbl">âš½ Penalty shootout â€” required (scores level)</div>
      <div class="se-penrow"><span>${a}</span>${step('sePen','a',_se.penA)}<div class="se-dash">â€“</div>${step('sePen','b',_se.penB)}<span>${b}</span></div></div>`;
  document.getElementById('modalContainer').innerHTML=`<div class="modal-overlay" onclick="closeModal()"><div class="modal se-modal" onclick="event.stopPropagation()">
      <div class="se-head"><b>ENTER SCORE</b><span>${isKO?'KNOCKOUT':'GROUP STAGE'}</span></div>
      <div class="se-bd">${body}</div>
      <div class="se-foot"><button class="se-cancel" onclick="closeModal()">Cancel</button><button class="se-confirm" onclick="seConfirm()">Confirm Result</button></div>
    </div></div>`;
}

// Pre-knockout LIST view: a Round-of-32 list in the exact knockout list style, with
// TBD vs TBD (gray "?" flags) that fill in as the group stage is simulated.
function renderPreBracketList(){
  const fmt32=state.wcFormat===32;
  const matches=(typeof projectedR32==='function')?projectedR32():[];
  const labels=fmt32?(typeof WC32_R16_LABELS!=='undefined'?WC32_R16_LABELS:[]):((state.wcFormat||48)===64&&typeof WC64_R32_LABELS!=='undefined'?WC64_R32_LABELS:((typeof R32_LABELS!=='undefined')?R32_LABELS:[]));
  const flag=(code,t)=>code?`<img class="flag-img" src="${flagUrl(t.f)}" onerror="this.style.display='none'">`:'<span class="ko-flag-tbd">?</span>';
  let html=`<div class="group-card"><div class="group-header ko-head"><h2>${fmt32?'ROUND OF 16':'ROUND OF 32'}</h2><div></div></div>
    <div style="padding:12px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:6px">`;
  matches.forEach((pair,i)=>{
    const a=(pair&&pair[0])||null,b=(pair&&pair[1])||null;
    const tA=T[a]||{n:(labels[i]&&labels[i].lA)||'TBD',f:''},tB=T[b]||{n:(labels[i]&&labels[i].lB)||'TBD',f:''};
    html+=`<div class="fixture ko-fix${conquestFocusClass(a,b)}">
        <div class="ko-team" title="${tA.n}">${flag(a,tA)}<b style="color:#1a1a3a;font-weight:600">${a||'TBD'}</b></div>
        <span class="vs">VS</span>
        <div class="ko-team right" title="${tB.n}"><b style="color:#1a1a3a;font-weight:600">${b||'TBD'}</b>${flag(b,tB)}</div>
        ${a&&b?conquestDuelBadge(a,b,true):''}
      </div>`;
  });
  html+=`</div></div>`;
  return html;
}

function renderVisualBracket(){
  const cur=state.knockout.round; // current round (R32/R16/QF/SF/F/3RD/DONE)
  const fmt32=state.wcFormat===32; // 32-team WC: knockout starts at the Round of 16 (no R32 columns)
  const firstRnd=fmt32?'R16':'R32';
  // Before knockouts begin, fill the first knockout round from the projected bracket (group slots
  // resolve as each group finishes); every other round is empty/TBD until those matches are decided.
  const preR32=(round)=>round===firstRnd&&!(state.knockout.matches[firstRnd]&&state.knockout.matches[firstRnd].length)&&typeof projectedR32==='function'?projectedR32():null;
  function mb(round,idx,mirror){
    const matches=preR32(round)||state.knockout.matches[round]||[];
    const results=state.knockout.results[round]||[];
    const rcls='bmr-'+String(round).toLowerCase();
    const pair=matches[idx]||[];const a=pair[0]||null,b=pair[1]||null;
    if(idx>=matches.length||(!a&&!b))return `<div class="bm empty ${rcls}"></div>`;
    const r=results[idx];
    const playable=!r&&!!a&&!!b;
    const tA=T[a]||{n:'TBD',f:''},tB=T[b]||{n:'TBD',f:''};
    const wA=r&&r.winner===a,wB=r&&r.winner===b;
    const row=(code,t,win,lose,score)=>`<div class="bt ${win?'w':''}${lose?'l':''}${code?'':' tbd'}" title="${t.n}">
        ${code?`<img src="${flagUrl(t.f)}" onerror="this.style.display='none'">`:'<span class="bflag-tbd">?</span>'}<span class="bn">${typeof teamDisplayCode==='function'?teamDisplayCode(code):(code||'TBD')}</span><span class="bs">${score}</span></div>`;
    return `<div class="bm ${rcls} ${r?'played':''}${mirror?' mirror':''}${conquestFocusClass(a,b)}" style="animation-delay:${idx*0.05}s" onclick="${r?`showKODetail('${round}',${idx})`:''}">
      ${row(a,tA,wA,r&&!wA,r?r.gA:'')}
      ${row(b,tB,wB,r&&!wB,r?r.gB:'')}
      ${r&&r.penA!==null?`<div class="bpen">${r.penA}â€“${r.penB} pens</div>`:''}
      ${a&&b?conquestDuelBadge(a,b,true):''}
      ${playable?`<div class="bm-actions bm-actions-3"><button title="Quick simulate" onclick="event.stopPropagation();simKO('${round}',${idx})">âš¡ QUICK</button><button title="Live 2D match" onclick="event.stopPropagation();showPreMatchKO('${round}',${idx})">\u{1F3AC} LIVE</button><button title="Enter score" onclick="event.stopPropagation();enterKOScore('${round}',${idx})">âœŽ SCORE</button></div>`:''}
    </div>`;
  }

  // Build bracket as pairs
  function pairCol(round,indices,side){
    const mirror=side==='right';
    let h=`<div class="bracket-col">`;
    for(let i=0;i<indices.length;i+=2){
      h+=`<div class="bracket-pair ${side}">`;
      h+=mb(round,indices[i],mirror);
      if(indices[i+1]!==undefined)h+=mb(round,indices[i+1],mirror);
      h+=`</div>`;
    }
    h+=`</div>`;return h;
  }
  function singleCol(round,indices,side){
    const mirror=side==='right';
    let h=`<div class="bracket-col">`;
    indices.forEach(i=>{h+=`<div class="bracket-single">${mb(round,i,mirror)}</div>`});
    h+=`</div>`;return h;
  }

  const thirdM=state.knockout.matches['3RD']||[];
  const lab=(rnd,txt,extra)=>`<span class="${extra||''} ${cur===rnd?'cur':''}">${txt}</span>`;

  let html=`<style>
    .bracket-scroll{overflow-x:auto;padding:14px 0 8px;background:#f4eedf;border-radius:14px}
    .bracket-wrap{position:relative;display:flex;align-items:stretch;justify-content:center;min-width:1040px;padding:8px 0;gap:0}
    .bracket-col{display:flex;flex-direction:column;justify-content:space-around;min-width:130px;padding:0 6px}
    .bracket-pair{display:flex;flex-direction:column;justify-content:center;flex:1;position:relative;padding:5px 0}
    .bracket-pair.left::after{content:'';position:absolute;right:-6px;top:25%;height:50%;width:6px;border:2px solid rgba(26,26,58,.5);border-left:none;border-radius:0 8px 8px 0}
    .bracket-pair.right::before{content:'';position:absolute;left:-6px;top:25%;height:50%;width:6px;border:2px solid rgba(26,26,58,.5);border-right:none;border-radius:8px 0 0 8px}
    .bracket-single{display:flex;flex-direction:column;justify-content:center;flex:1;padding:5px 0}
    .bm{background:#fff;border:1px solid #e4dcc8;border-radius:9px;overflow:hidden;margin:5px 0;box-shadow:0 2px 6px rgba(26,26,58,.09);animation:bracketReveal .45s cubic-bezier(.2,.8,.3,1) both;transition:transform .18s,box-shadow .18s}
    .bm.played{cursor:pointer}
    .bm.played:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 6px 16px rgba(212,168,67,.3);border-color:#d4a843}
    .bm.empty{background:#fbf8f1;border:1.5px solid #e7dfce;min-height:62px}
    /* Only the FINAL gets a glow (gold) â€” handled by .bfinal below; all other rounds are plain. */
    .bt{display:flex;align-items:center;gap:6px;padding:4px 8px;border-bottom:1px solid #f0e8d6;transition:all .3s}
    .bt:last-child{border-bottom:none}
    .bm.mirror .bt{flex-direction:row-reverse}
    .bt img{width:24px;height:24px;object-fit:contain;border-radius:6px;border:1px solid #e1d8c4;box-shadow:0 1px 2px rgba(0,0,0,.15)}
    .bt .bn{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:'Microgramma Ext','Eurostile Ext','Bebas Neue',sans-serif;font-weight:700;font-size:13px;letter-spacing:.3px;color:#1a1a3a}
    .bt .bs{font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:14px;min-width:13px;text-align:center;color:#1a1a3a;flex:none}
    /* Winner indicator (no checkmark): green tint + an advance bar on the inner edge + bold green name */
    .bt.w{background:linear-gradient(90deg,rgba(45,133,67,.18),transparent);box-shadow:inset -4px 0 0 #2d8543}
    .bm.mirror .bt.w{background:linear-gradient(270deg,rgba(45,133,67,.18),transparent);box-shadow:inset 4px 0 0 #2d8543}
    .bt.w .bn{color:#15602e}
    .bt.l{opacity:.5}.bt.l img{filter:grayscale(.65)}
    .bt.tbd .bn{color:#b8ad90;font-style:italic;letter-spacing:1px}
    .bflag-tbd{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex:none;border-radius:6px;background:#b9b3a6;color:#fff;font:700 14px 'Microgramma Ext','Bebas Neue',sans-serif;border:1px solid #cfc9bc;box-shadow:0 1px 2px rgba(0,0,0,.12)}
    .bpen{text-align:center;font-size:9px;color:#b5651d;background:#fff4ea;padding:2px;font-family:'Microgramma Ext','Bebas Neue',sans-serif;letter-spacing:1px}
    .bm-actions{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:4px;background:#f3ecdb}.bm-actions.bm-actions-3{grid-template-columns:1fr 1fr 1fr}.bm-actions button{border:0;border-radius:4px;padding:4px;background:#1a1a3a;color:#d4a843;font:8px 'Microgramma Ext','Bebas Neue',sans-serif;letter-spacing:.6px;cursor:pointer}.bm-actions button:nth-child(2){background:#8b4513;color:#fff1c9}.bm-actions button:nth-child(3){background:#2d6a4f;color:#fff}.bm-actions button:hover{filter:brightness(1.2)}
    .bracket-header{font-family:'Microgramma Ext','Eurostile Ext','Bebas Neue',sans-serif;display:flex;justify-content:center;padding:0 6px;margin-bottom:4px;font-size:9px;letter-spacing:1.4px;min-width:1040px}
    .bracket-header span{min-width:130px;text-align:center;color:#8a8270;padding:4px 0;margin:0 3px;transition:color .2s}
    .bracket-header span.cur{color:#e9b21e;font-weight:700}
    .bracket-header .final-label{color:#b8901f;font-size:11px;font-weight:700}
    .bracket-header .final-label.cur{color:#e9b21e}
    .bracket-center{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:178px;padding:184px 6px 0}
    .bracket-bigmark{position:absolute;top:4px;left:50%;transform:translateX(-50%);z-index:3;text-align:center;pointer-events:none}
    .bracket-bigmark .bracket-wc-logo{width:172px!important;max-width:none!important;height:auto!important;filter:drop-shadow(0 8px 18px rgba(0,0,0,.3))}
    .bracket-center .bfinal-label{font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:12px;letter-spacing:3px;color:#d4a843;margin-bottom:5px}
    .bfinal{width:100%}
    .bfinal .bm{border:2px solid #d4a843;box-shadow:0 0 22px rgba(212,168,67,.35);animation:glowPulse 2.4s ease infinite}
    .bfinal .bt{padding:8px 11px}
    .bbronze-label{margin-top:16px;font-family:'Microgramma Ext','Bebas Neue',sans-serif;font-size:10px;color:#9a8550;letter-spacing:2px;text-align:center}
    .bbronze{width:100%}.bbronze .bm{border:1.5px solid #cdab63}
  </style>
  <div class="bracket-scroll">
    <div class="bracket-header"${fmt32?' style="min-width:840px"':''}>
      ${fmt32?'':lab('R32','R32')}${lab('R16','R16')}${lab('QF','QF')}${lab('SF','SF')}${lab('F','FINAL','final-label')}${lab('SF','SF')}${lab('QF','QF')}${lab('R16','R16')}${fmt32?'':lab('R32','R32')}
    </div>
    <div class="bracket-wrap"${fmt32?' style="min-width:840px"':''}>
      ${fmt32?'':pairCol('R32',KO_DISPLAY.R32.left,'left')}
      ${pairCol('R16',KO_DISPLAY.R16.left,'left')}
      ${pairCol('QF',KO_DISPLAY.QF.left,'left')}
      ${singleCol('SF',KO_DISPLAY.SF.left,'left')}
      <div class="bracket-center">
        <div class="bracket-bigmark">${typeof wcEditionMark==='function'?wcEditionMark(state.wcYear||2026,'bracket-wc-logo'):'\u{1F3C6}'}</div>
        <div class="bfinal-label">FINAL</div>
        <div class="bfinal">${mb('F',0,false)}</div>
        ${thirdM.length?`<div class="bbronze-label">\u{1F949} BRONZE FINAL</div><div class="bbronze">${mb('3RD',0,false)}</div>`:''}
      </div>
      ${singleCol('SF',KO_DISPLAY.SF.right,'right')}
      ${pairCol('QF',KO_DISPLAY.QF.right,'right')}
      ${pairCol('R16',KO_DISPLAY.R16.right,'right')}
      ${fmt32?'':pairCol('R32',KO_DISPLAY.R32.right,'right')}
    </div>
  </div>`;
  return html;
}


// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// CONFETTI
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
function triggerConfetti(){
  const c=document.getElementById('confettiContainer');
  const colors=['#d4a843','#cc3333','#4ecdc4','#1a1a3a','#fff','#45b7d1','#2d8543'];
  let h='';
  for(let i=0;i<80;i++){
    h+=`<div class="confetti-piece" style="left:${Math.random()*100}%;top:-20px;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>.5?'50%':'0'};animation-duration:${2+Math.random()*3}s;animation-delay:${Math.random()*2}s"></div>`;
  }
  c.innerHTML=h;
  setTimeout(()=>c.innerHTML='',5000);
}

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// INIT
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•


function renderBetting(){
  const b=state.betting||{bankroll:1000,bets:[],history:[]};
  // Get next unsimmed fixtures
  const upcoming=[];
  Object.keys(G).forEach(gId=>{
    const fixtures=getFixtures(gId);const results=state.groupResults[gId]||[];
    fixtures.forEach(([a,bb])=>{
      if(!results.find(r=>r.tA===a&&r.tB===bb))upcoming.push({a,b:bb,gId});
    });
  });
  
  let html=`<div style="max-width:700px;margin:0 auto">
    <h2 style="font-family:'Bebas Neue';font-size:30px;letter-spacing:3px;text-align:center;margin-bottom:8px">ðŸ’° BETTING SIMULATOR</h2>
    <div style="text-align:center;font-family:'Bebas Neue';font-size:36px;color:#d4a843;margin-bottom:20px">$${b.bankroll.toLocaleString()}</div>`;
  
  // Show pending bets
  if(b.bets&&b.bets.length){
    html+=`<div class="group-card" style="padding:12px;margin-bottom:12px;border-left:3px solid #d4a843">
      <div style="font-family:'Bebas Neue';font-size:12px;color:#d4a843;letter-spacing:2px;margin-bottom:6px">PENDING BETS (${b.bets.length})</div>`;
    b.bets.forEach(bet=>{
      const tA=T[bet.a],tB=T[bet.b];
      html+=`<div style="font-size:12px;padding:3px 0;display:flex;justify-content:space-between">
        <span>${tA.n} vs ${tB.n} â€” ${bet.pick==='A'?tA.n:bet.pick==='B'?tB.n:'Draw'} @ ${bet.odds}</span>
        <span style="color:#d4a843">$${bet.bet}</span></div>`;
    });
    html+=`</div>`;
  }
  
  if(!upcoming.length){
    html+=`<div style="text-align:center;color:#888;padding:40px">No upcoming matches to bet on. Start a new tournament!</div>`;
  }
  
  upcoming.slice(0,8).forEach(({a,b:bId,gId})=>{
    const tA=T[a],tB=T[bId];
    const p=typeof winProb==='function'?winProb(a,bId):{a:45,d:10,b:45};
    const pA=Math.max(.001,p.a/100),pB=Math.max(.001,p.b/100);
    const oddsA=Math.max(1.1,(1/pA*(0.9+Math.random()*0.15))).toFixed(2);
    const oddsD=(2.5+Math.random()*1.5).toFixed(2);
    const oddsB=Math.max(1.1,(1/pB*(0.9+Math.random()*0.15))).toFixed(2);
    html+=`<div class="group-card" style="padding:14px;margin-bottom:8px">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
        <img class="flag-img" src="${flagUrl(tA.f)}" onerror="this.style.display='none'">
        <span style="flex:1;font-weight:600">${tA.n}</span>
        <span style="font-family:'Bebas Neue';color:#888;font-size:12px">Group ${gId}</span>
        <span style="flex:1;text-align:right;font-weight:600">${tB.n}</span>
        <img class="flag-img" src="${flagUrl(tB.f)}" onerror="this.style.display='none'">
      </div>
      <div style="display:flex;gap:6px">
        <button onclick="placeBet('${a}','${bId}','${gId}','A',${oddsA})" class="sim-btn" style="flex:1;padding:8px;text-align:center;background:#1a3a1a;color:#4ecdc4">${tA.n} <b>${oddsA}</b></button>
        <button onclick="placeBet('${a}','${bId}','${gId}','D',${oddsD})" class="sim-btn" style="flex:1;padding:8px;text-align:center;background:#3a3a1a;color:#d4a843">Draw <b>${oddsD}</b></button>
        <button onclick="placeBet('${a}','${bId}','${gId}','B',${oddsB})" class="sim-btn" style="flex:1;padding:8px;text-align:center;background:#3a1a1a;color:#ff8888">${tB.n} <b>${oddsB}</b></button>
      </div>
    </div>`;
  });
  
  // Bet history
  if(b.history.length){
    html+=`<div style="font-family:'Bebas Neue';font-size:14px;color:#888;letter-spacing:2px;margin:16px 0 8px">BET HISTORY</div>`;
    b.history.slice(-10).reverse().forEach(h=>{
      html+=`<div style="display:flex;align-items:center;gap:8px;padding:6px 8px;margin-bottom:2px;border-radius:6px;background:${h.won?'rgba(76,205,196,.08)':'rgba(204,51,51,.05)'}">
        <span style="font-size:11px;flex:1">${h.desc}</span>
        <span style="font-family:'Bebas Neue';font-size:14px;color:${h.won?'#4ecdc4':'#cc3333'}">${h.won?'+':''}$${h.payout}</span>
      </div>`;
    });
  }
  
  html+=`</div>`;
  return html;
}

// Replacement team modal: tabbed layout with richer squad/player/history panels.
function showTeam(id){
  syncConfOverrides();
  if(!T[id]&&typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id])T[id]=clubResolve(id);
  if(typeof syncTeamRatingFromPlayers==='function'){
    const ps=typeof teamPlayers==='function'?teamPlayers(id):[];
    if(ps&&ps.some(p=>p&&p.nat&&p.nat!==id))syncTeamRatingFromPlayers(id);
  }
  const t=T[id];if(!t)return;
  const ovr=Math.round((t.a+t.m+t.d)/3),active=state.teamPanelTab||'overview',conf=teamConfed(id);
  const colors={GK:'#d4a843',DEF:'#45b7d1',MID:'#4ecdc4',FWD:'#cc3333'};
  const labels={GK:'Goalkeepers',DEF:'Defenders',MID:'Midfielders',FWD:'Forwards'};
  const tabButton=(key,label)=>`<button class="team-tab ${active===key?'active':''}" onclick="event.stopPropagation();state.teamPanelTab='${key}';showTeam('${id}')">${label}</button>`;
  const ovrCol=v=>v>=85?'#d4a843':v>=80?'#7be3dc':v>=73?'#bfe3a0':v>=65?'#e8d48a':'#e4d3a0';
  let players=(typeof teamPlayers==='function')?teamPlayers(id):[];
  if(!players.length&&t.s)players=Object.entries(t.s).flatMap(([pos,arr])=>arr.map(nm=>{const pi=(typeof playerInfo==='function')?playerInfo(id,nm):null;return{name:nm,pos,ovr:pi?pi.ovr:60,age:pi?pi.age:25,nat:id}}));
  const playerNatData=p=>{
    if(typeof playerNationalityInfo==='function')return playerNationalityInfo(id,p.name);
    const c=(p&&(p.nat||p.origin||p.nationality||p.country))||id;
    const base=T[c]||GUEST_TEAMS[c]||(ALL_NATIONS[c]?{n:ALL_NATIONS[c][0],f:ALL_NATIONS[c][1]}:null);
    return{code:c,n:(base&&base.n)||c,f:(base&&base.f)||'xx'};
  };
  const playerNatFlag=(p,extra='')=>{const nat=playerNatData(p);return`<img class="player-nat-flag ${extra}" title="${nat.n}" src="${flagUrl(nat.f)}" onerror="this.style.display='none'">`;};
  const best=(typeof pickBestXI==='function')?pickBestXI(players):null;
  let squadHtml=`<div class="squad-section"><div class="team-section-head"><span>STARTING XI</span>`;
  if(best){const xi=[].concat(best.rows.GK,best.rows.DEF,best.rows.MID,best.rows.FWD);const avg=Math.round(xi.reduce((s,p)=>s+p.ovr,0)/xi.length);squadHtml+=`<small>${best.F.name} - OVR ${avg}</small>`;}
  squadHtml+=`</div>`;
  if(best){
    const pchip=(p,label)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:2px;width:62px">
      <div class="player-photo-wrap">${(typeof playerImg==='function')?playerImg(p.name,id,38):''}${playerNatFlag(p,'xi-nat-flag')}</div>
      <div style="font-size:9px;color:#fff;font-weight:600;text-align:center;line-height:1.1;text-shadow:0 1px 2px #000;max-width:62px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${p.name.split(' ').pop()}</div>
      <div style="display:flex;gap:3px;align-items:center"><span style="font-size:8px;background:rgba(0,0,0,.45);color:#cfe;padding:0 3px;border-radius:3px">${label||''}</span><span style="font-size:9px;font-weight:800;color:#1a1a2e;background:${ovrCol(p.ovr)};padding:0 4px;border-radius:3px">${p.ovr}</span></div>
    </div>`;
    const row=arr=>`<div style="display:flex;justify-content:space-around;align-items:flex-start;width:100%;margin:8px 0">${arr.map(p=>pchip(p,best.labels[p.name])).join('')}</div>`;
    squadHtml+=`<div style="background:linear-gradient(180deg,#2d7a3a,#327f3c,#2d7a3a);border-radius:10px;padding:14px 6px;margin-bottom:16px;border:1px solid rgba(255,255,255,.15)">${row(best.rows.FWD)}${row(best.rows.MID)}${row(best.rows.DEF)}${row(best.rows.GK)}</div>`;
  }
  squadHtml+=`<div class="team-section-head"><span>FULL SQUAD</span><small>${players.length} players</small></div>`;
  ['GK','DEF','MID','FWD'].forEach(g=>{
    const ps=players.filter(p=>p.pos===g).sort((a,b)=>b.ovr-a.ovr);if(!ps.length)return;
    squadHtml+=`<div class="squad-pos" style="color:${colors[g]};border-color:${colors[g]}">${labels[g]}</div>`;
    ps.forEach((p,i)=>{const dp=(typeof detailPos==='function')?detailPos(g,i):g;const esc=p.name.replace(/'/g,"\\'");
      squadHtml+=`<div class="team-squad-row">
        ${(typeof playerImg==='function')?playerImg(p.name,id,30):''}${playerNatFlag(p)}
        <span class="team-squad-pos">${dp}</span><span class="team-squad-name">${p.name}</span>
        <span class="team-squad-age">${p.age||''}${p.age?'y':''}</span><span class="team-squad-ovr" style="background:${ovrCol(p.ovr)}">${p.ovr}</span>
        <span onclick="event.stopPropagation();showTransfer('${id}','${esc}')" class="team-transfer-btn" title="Transfer to another team">swap</span>
      </div>`;
    });
  });
  squadHtml+=`</div>`;
  const overviewHtml=`<div class="team-rating-card">
    <div class="team-section-head"><span>RATINGS</span><small>${ovr} overall</small></div>
    <div class="rating-bar"><label style="color:#cc3333">ATT</label><div class="rating-track"><div class="rating-fill" style="width:${t.a}%;background:#cc3333"></div></div><span class="rating-val">${t.a}</span></div>
    <div class="rating-bar"><label style="color:#4ecdc4">MID</label><div class="rating-track"><div class="rating-fill" style="width:${t.m}%;background:#4ecdc4"></div></div><span class="rating-val">${t.m}</span></div>
    <div class="rating-bar"><label style="color:#45b7d1">DEF</label><div class="rating-track"><div class="rating-fill" style="width:${t.d}%;background:#45b7d1"></div></div><span class="rating-val">${t.d}</span></div>
  </div><div class="team-overview-grid">${teamTournamentFormHTML(id)}${(typeof recentGamesHTML==='function')?recentGamesHTML(id):''}</div><div class="team-info-grid">${teamAvailabilityHTML(id)}${teamRivalryHTML(id)}</div>`;
  const playersHtml=(typeof teamPlayerStatsHTML==='function')?teamPlayerStatsHTML(id):'<div class="team-info-empty">No player career stats yet.</div>';
  const historyHtml=`${(typeof lifetimePanelHTML==='function')?lifetimePanelHTML(id):''}${(typeof rankingGraphHTML==='function')?rankingGraphHTML(id):''}`;
  const body={overview:overviewHtml,squad:squadHtml,players:playersHtml,history:historyHtml}[active]||overviewHtml;
  const html=`<div class="modal-overlay" onclick="closeModal()">
    <div class="team-modal" onclick="event.stopPropagation()">
      <div class="team-header">
        <img src="${flagUrl(t.f)}" onerror="this.style.display='none'">
        <div style="flex:1;min-width:0"><h2>${t.n}</h2><div class="conf">${conf} - OVERALL: ${ovr}</div><div class="team-kpis"><span>ATT ${t.a}</span><span>MID ${t.m}</span><span>DEF ${t.d}</span></div>${teamConfSelectHTML(id,'team-modal-conf')}</div>
        <button onclick="closeModal()" style="margin-left:auto;background:none;border:none;color:#888;font-size:20px;cursor:pointer">x</button>
      </div>
      <div class="team-tabs">${tabButton('overview','Overview')}${tabButton('squad','Squad')}${tabButton('players','Players')}${tabButton('history','History')}</div>
      <div class="team-body">${body}</div>
    </div>
  </div>`;
  document.getElementById('modalContainer').innerHTML=html;
  if(typeof applyFlagTreatments==='function')applyFlagTreatments(document.getElementById('modalContainer'));
  if(typeof loadWikiPhotos==='function')loadWikiPhotos();
}
