// English lower-league expansion for the 128-team FA Cup path.
(function(){
  if(typeof CLUB_TEAMS==='undefined'||typeof CLUB_COUNTRIES==='undefined')return;

  const LEAGUE_LOGOS={
    'LEAGUE ONE':'https://upload.wikimedia.org/wikipedia/en/thumb/3/39/EFL_League_One.svg/640px-EFL_League_One.svg.png',
    'LEAGUE TWO':'https://upload.wikimedia.org/wikipedia/en/thumb/6/68/EFL_League_Two.svg/640px-EFL_League_Two.svg.png',
    'NATIONAL LEAGUE':'https://upload.wikimedia.org/wikipedia/en/thumb/2/24/National_League_logo.svg/640px-National_League_logo.svg.png',
    'NATIONAL LEAGUE NORTH':'https://upload.wikimedia.org/wikipedia/en/thumb/2/24/National_League_logo.svg/640px-National_League_logo.svg.png',
    'NATIONAL LEAGUE SOUTH':'https://upload.wikimedia.org/wikipedia/en/thumb/2/24/National_League_logo.svg/640px-National_League_logo.svg.png'
  };
  if(typeof CLUB_LEAGUE_LOGOS!=='undefined')Object.assign(CLUB_LEAGUE_LOGOS,LEAGUE_LOGOS);
  else window.CLUB_LEAGUE_LOGOS=LEAGUE_LOGOS;

  const clubs=[
    ['HUD','Huddersfield','LEAGUE ONE',65],['BTN','Bolton','LEAGUE ONE',65],['BAR','Barnsley','LEAGUE ONE',64],
    ['REA','Reading','LEAGUE ONE',64],['WRE','Wrexham','LEAGUE ONE',64],['CTN','Charlton','LEAGUE ONE',63],
    ['PET','Peterborough','LEAGUE ONE',63],['BLP','Blackpool','LEAGUE ONE',63],['LEY','Leyton Orient','LEAGUE ONE',62],
    ['LIN','Lincoln City','LEAGUE ONE',62],['ROT','Rotherham','LEAGUE ONE',62],['WIG','Wigan','LEAGUE ONE',62],
    ['WYC','Wycombe','LEAGUE ONE',61],['SPT','Stockport County','LEAGUE ONE',61],['MAN','Mansfield Town','LEAGUE ONE',60],
    ['NHT','Northampton Town','LEAGUE ONE',60],['BRO','Bristol Rovers','LEAGUE ONE',60],['STE','Stevenage','LEAGUE ONE',60],
    ['EXE','Exeter City','LEAGUE ONE',59],['CBG','Cambridge United','LEAGUE ONE',59],['SHR','Shrewsbury Town','LEAGUE ONE',58],
    ['CRA','Crawley Town','LEAGUE ONE',58],['BUT','Burton Albion','LEAGUE ONE',58],['CAR','Carlisle United','LEAGUE ONE',57],
    ['WIM','AFC Wimbledon','LEAGUE TWO',58],['ACC','Accrington Stanley','LEAGUE TWO',57],['BRW','Barrow','LEAGUE TWO',57],
    ['BFD','Bradford City','LEAGUE TWO',57],['BRM','Bromley','LEAGUE TWO',56],['CHL','Cheltenham','LEAGUE TWO',56],
    ['CHF','Chesterfield','LEAGUE TWO',56],['CCH','Colchester United','LEAGUE TWO',56],['CRE','Crewe Alexandra','LEAGUE TWO',56],
    ['DON','Doncaster Rovers','LEAGUE TWO',56],['FLE','Fleetwood Town','LEAGUE TWO',55],['GIL','Gillingham','LEAGUE TWO',55],
    ['GRI','Grimsby Town','LEAGUE TWO',55],['HAR','Harrogate Town','LEAGUE TWO',54],['MKN','MK Dons','LEAGUE TWO',55],
    ['MOR','Morecambe','LEAGUE TWO',53],['NPC','Newport County','LEAGUE TWO',54],['NCT','Notts County','LEAGUE TWO',57],
    ['SAL','Salford City','LEAGUE TWO',54],['SWI','Swindon Town','LEAGUE TWO',55],['TRA','Tranmere Rovers','LEAGUE TWO',54],
    ['WSL','Walsall','LEAGUE TWO',55],['PVA','Port Vale','LEAGUE TWO',56],['ARO','AFC Rochdale','LEAGUE TWO',52],
    ['ALD','Aldershot Town','NATIONAL LEAGUE',50],['ALT','Altrincham','NATIONAL LEAGUE',50],['BOS','Boston United','NATIONAL LEAGUE',49],
    ['BRT','Braintree Town','NATIONAL LEAGUE',48],['DAG','Dagenham & Redbridge','NATIONAL LEAGUE',49],['EAS','Eastleigh','NATIONAL LEAGUE',49],
    ['EBB','Ebbsfleet United','NATIONAL LEAGUE',48],['FGR','Forest Green Rovers','NATIONAL LEAGUE',51],['GAT','Gateshead','NATIONAL LEAGUE',51],
    ['HAL','Halifax Town','NATIONAL LEAGUE',50],['HPL','Hartlepool United','NATIONAL LEAGUE',50],['MAI','Maidenhead United','NATIONAL LEAGUE',48],
    ['OLD','Oldham Athletic','NATIONAL LEAGUE',51],['ROC','Rochdale','NATIONAL LEAGUE',51],['SMH','Solihull Moors','NATIONAL LEAGUE',50],
    ['SOU','Southend United','NATIONAL LEAGUE',51],['SUT','Sutton United','NATIONAL LEAGUE',50],['TAM','Tamworth','NATIONAL LEAGUE',48],
    ['WEA','Wealdstone','NATIONAL LEAGUE',48],['WOK','Woking','NATIONAL LEAGUE',49],['YEO','Yeovil Town','NATIONAL LEAGUE',49],
    ['YOR','York City','NATIONAL LEAGUE',51],['FYL','AFC Fylde','NATIONAL LEAGUE',48],['BNT','Barnet','NATIONAL LEAGUE',51],
    ['SCU','Scunthorpe United','NATIONAL LEAGUE NORTH',46],['CHS','Chester','NATIONAL LEAGUE NORTH',46],
    ['KID','Kidderminster Harriers','NATIONAL LEAGUE NORTH',45],['HER','Hereford','NATIONAL LEAGUE NORTH',44],
    ['TOR','Torquay United','NATIONAL LEAGUE SOUTH',46],['MST','Maidstone United','NATIONAL LEAGUE SOUTH',45],
    ['CHM','Chelmsford City','NATIONAL LEAGUE SOUTH',44],['WOR','Worthing','NATIONAL LEAGUE SOUTH',44],
    ['BOR','Boreham Wood','NATIONAL LEAGUE SOUTH',46],['DOR','Dorking Wanderers','NATIONAL LEAGUE SOUTH',45],
    ['BAT','Bath City','NATIONAL LEAGUE SOUTH',44],['HEM','Hemel Hempstead Town','NATIONAL LEAGUE SOUTH',43],
    ['OXC','Oxford City','NATIONAL LEAGUE SOUTH',44],['SLT','Slough Town','NATIONAL LEAGUE SOUTH',43]
  ];
  const wikiFile=f=>'https://en.wikipedia.org/wiki/Special:FilePath/'+encodeURIComponent(f);
  const REAL_LOGOS={
    'Huddersfield':wikiFile('Huddersfield Town AFC crest.svg'),'Bolton':wikiFile('Bolton Wanderers FC logo.svg'),'Barnsley':wikiFile('Barnsley FC.svg'),
    'Reading':wikiFile('Reading FC.svg'),'Wrexham':wikiFile('Wrexham AFC.svg'),'Charlton':wikiFile('Charlton Athletic.svg'),
    'Peterborough':wikiFile('Peterborough United FC logo.svg'),'Blackpool':wikiFile('Blackpool FC logo.svg'),'Leyton Orient':wikiFile('Leyton Orient F.C. logo.svg'),
    'Lincoln City':wikiFile('Lincoln City FC logo.svg'),'Rotherham':wikiFile('Rotherham United FC.svg'),'Wigan':wikiFile('Wigan Athletic.svg'),
    'Wycombe':wikiFile('Wycombe Wanderers FC logo.svg'),'Stockport County':wikiFile('Stockport County FC.svg'),'Mansfield Town':wikiFile('Mansfield Town FC.svg'),
    'Northampton Town':wikiFile('Northampton Town F.C. logo.svg'),'Bristol Rovers':wikiFile('Bristol Rovers F.C. logo.svg'),'Stevenage':wikiFile('Stevenage FC.svg'),
    'Exeter City':wikiFile('Exeter City FC.svg'),'Cambridge United':wikiFile('Cambridge United FC logo.svg'),'Shrewsbury Town':wikiFile('Shrewsbury Town FC.svg'),
    'Crawley Town':wikiFile('Crawley Town FC logo.svg'),'Burton Albion':wikiFile('Burton Albion FC logo.svg'),'Carlisle United':wikiFile('Carlisle United FC.svg'),
    'AFC Wimbledon':wikiFile('AFC Wimbledon (2020) logo.svg'),'Accrington Stanley':wikiFile('Accrington Stanley FC logo.svg'),'Barrow':wikiFile('Barrow AFC logo.svg'),
    'Bradford City':wikiFile('Bradford City AFC logo.svg'),'Bromley':wikiFile('Bromley FC logo.svg'),'Cheltenham':wikiFile('Cheltenham Town F.C. logo.svg'),
    'Chesterfield':wikiFile('Chesterfield FC logo.svg'),'Colchester United':wikiFile('Colchester United FC logo.svg'),'Crewe Alexandra':wikiFile('Crewe Alexandra FC logo.svg'),
    'Doncaster Rovers':wikiFile('Doncaster Rovers FC logo.svg'),'Fleetwood Town':wikiFile('Fleetwood Town FC logo.svg'),'Gillingham':wikiFile('Gillingham FC.svg'),
    'Grimsby Town':wikiFile('Grimsby Town F.C. logo.svg'),'Harrogate Town':wikiFile('Harrogate Town A.F.C. logo.svg'),'MK Dons':wikiFile('Milton Keynes Dons.svg'),
    'Morecambe':wikiFile('Morecambe FC logo.svg'),'Newport County':wikiFile('Newport County AFC logo.svg'),'Notts County':wikiFile('Notts County Logo.svg'),
    'Salford City':wikiFile('Salford City FC logo.svg'),'Swindon Town':wikiFile('Swindon Town FC.svg'),'Tranmere Rovers':wikiFile('Tranmere Rovers FC.svg'),
    'Walsall':wikiFile('Walsall FC.svg'),'Port Vale':wikiFile('Port Vale FC logo.svg'),'AFC Rochdale':wikiFile('Rochdale AFC crest.svg'),
    'Aldershot Town':wikiFile('Aldershot Town FC logo.svg'),'Altrincham':wikiFile('Altrincham FC logo.svg'),'Boston United':wikiFile('Boston United FC logo.svg'),
    'Braintree Town':wikiFile('Braintree Town FC logo.svg'),'Dagenham & Redbridge':wikiFile('Dagenham & Redbridge FC.svg'),'Eastleigh':wikiFile('Eastleigh FC logo.svg'),
    'Ebbsfleet United':wikiFile('Ebbsfleet United FC logo.svg'),'Forest Green Rovers':wikiFile('Forest Green Rovers F.C. logo.svg'),'Gateshead':wikiFile('Gateshead FC logo.svg'),
    'Halifax Town':wikiFile('FC Halifax Town logo.svg'),'Hartlepool United':wikiFile('Hartlepool United FC logo.svg'),'Maidenhead United':wikiFile('Maidenhead United FC logo.svg'),
    'Oldham Athletic':wikiFile('Oldham Athletic AFC badge.svg'),'Rochdale':wikiFile('Rochdale AFC crest.svg'),'Solihull Moors':wikiFile('Solihull Moors FC logo.svg'),
    'Southend United':wikiFile('Southend United FC logo.svg'),'Sutton United':wikiFile('Sutton United FC logo.svg'),'Tamworth':wikiFile('Tamworth FC logo.svg'),
    'Wealdstone':wikiFile('Wealdstone FC logo.svg'),'Woking':wikiFile('Woking FC.svg'),'Yeovil Town':wikiFile('Yeovil Town FC logo.svg'),
    'York City':wikiFile('York City FC logo.svg'),'AFC Fylde':wikiFile('AFC Fylde logo.svg'),'Barnet':wikiFile('Barnet FC.svg'),
    'Scunthorpe United':wikiFile('Scunthorpe United FC logo.svg'),'Chester':wikiFile('Chester FC logo.svg'),'Kidderminster Harriers':wikiFile('Kidderminster Harriers FC logo.svg'),
    'Hereford':wikiFile('Hereford FC logo.svg'),'Torquay United':wikiFile('Torquay United FC crest.svg'),'Maidstone United':wikiFile('Maidstone United FC logo.svg'),
    'Chelmsford City':wikiFile('Chelmsford City FC logo.svg'),'Worthing':wikiFile('Worthing FC logo.svg'),'Boreham Wood':wikiFile('Boreham Wood FC logo.svg'),
    'Dorking Wanderers':wikiFile('Dorking Wanderers FC logo.svg'),'Bath City':wikiFile('Bath City FC logo.svg'),'Hemel Hempstead Town':wikiFile('Hemel Hempstead Town FC logo.svg'),
    'Oxford City':wikiFile('Oxford City FC logo.svg'),'Slough Town':wikiFile('Slough Town FC logo.svg')
  };

  const first=['James','Tom','Daniel','George','Harry','Luke','Ben','Jack','Sam','Ryan','Lewis','Joe','Alfie','Charlie','Oliver','Josh','Ethan','Max','Alex','Nathan','Callum','Jake','Reece','Owen','Mason','Taylor','Jordan','Kyle','Liam','Archie','Finley','Harvey'];
  const last=['Smith','Jones','Taylor','Brown','Wilson','Davies','Evans','Thomas','Johnson','Roberts','Walker','Wright','Hall','Green','Baker','Adams','Carter','Mitchell','Turner','Phillips','Cooper','Parker','Hughes','Ward','Bennett','Foster','Reed','Cook','Morgan','Bailey','Collins','Murphy'];
  const shape=['GK','GK','DEF','DEF','DEF','DEF','DEF','DEF','MID','MID','MID','MID','MID','MID','MID','FWD','FWD','FWD','FWD','FWD','DEF','MID','FWD'];
  function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
  function squad(id,ovr){
    const h=hash(id),seen=new Set();
    return shape.map((pos,i)=>{
      let name=first[(h+i*7)%first.length]+' '+last[(h+i*11)%last.length];
      while(seen.has(name))name=first[(h+i*13+seen.size)%first.length]+' '+last[(h+i*17+seen.size)%last.length];
      seen.add(name);
      const age=18+((h+i*5)%18);
      const bump=pos==='GK'?1:(pos==='FWD'&&i>17?1:0);
      const val=Math.max(35,Math.min(72,ovr+bump-3+(i%6)));
      return {name,pos,ovr:val,age,nat:'ENG',pot:Math.min(78,val+(age<23?4:1))};
    });
  }
  function grouped(players){
    const g={GK:[],DEF:[],MID:[],FWD:[]};
    players.forEach(p=>g[p.pos].push(p.name));
    return g;
  }
  function uniqueCode(code,name){
    const base=String(code||name).replace(/[^A-Za-z0-9]/g,'').slice(0,3).toUpperCase()||'ENG';
    const reserved=k=>!!(CLUB_TEAMS[k]||(typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[k])||(typeof GUEST_TEAMS!=='undefined'&&GUEST_TEAMS[k])||(typeof T!=='undefined'&&T[k]&&!T[k]._club));
    if(!reserved(base))return base;
    for(let i=0;i<10;i++){
      const k=(base.slice(0,2)+i).slice(0,3);
      if(!reserved(k))return k;
    }
    for(let i=0;i<36;i++){
      const k=(base.slice(0,2)+i.toString(36).toUpperCase()).slice(0,3);
      if(!reserved(k))return k;
    }
    return base;
  }
  function colors(seed){
    const palette=[['#8b1e3f','#f4d35e'],['#0b3d91','#ffffff'],['#d71920','#ffffff'],['#1f7a41','#f6f1d1'],['#111827','#facc15'],['#7c2d12','#fdf2d0'],['#155e75','#ffffff'],['#4c1d95','#e9d5ff']];
    return palette[hash(seed)%palette.length];
  }
  const existingNames=new Set(Object.values(CLUB_TEAMS).map(t=>String(t.n||'').toLowerCase()));
  clubs.forEach(([code,name,league,ovr])=>{
    if(existingNames.has(name.toLowerCase()))return;
    const id=uniqueCode(code,name),cs=colors(name),players=squad(id,ovr);
    CLUB_TEAMS[id]={n:name,f:REAL_LOGOS[name]||clubBadge(typeof teamDisplayCode==='function'?teamDisplayCode(id):id,cs[0],cs[1]),c:league,a:ovr+1,m:ovr,d:Math.max(35,ovr-1),s:grouped(players),_club:true};
    CLUB_COUNTRIES[id]='England';
    if(typeof CLUB_PLAYER_DATA!=='undefined')CLUB_PLAYER_DATA[id]=players;
    if(typeof CLUB_REAL_SQUADS!=='undefined')CLUB_REAL_SQUADS[id]=grouped(players);
    if(typeof T!=='undefined')T[id]={...CLUB_TEAMS[id]};
    existingNames.add(name.toLowerCase());
  });
})();
