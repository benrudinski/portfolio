// Manual current-squad patch for Bradford City, whose first lookup hit a redirect page.
(function(){
  if(typeof CLUB_TEAMS==='undefined'||!CLUB_TEAMS.BFD)return;
  const players=[
    ['Sam Walker','GK',56,35,'ENG'],['Jon McCracken','GK',55,26,'SCO'],['Zac Hadi','GK',45,20,'ENG'],
    ['Ibou Touray','DEF',56,31,'GAM'],['Joe Wright','DEF',57,31,'WAL'],['Macaulay Gillesphey','DEF',57,30,'ENG'],
    ['Josh Neufville','DEF',56,25,'ENG'],['Aden Baldwin','DEF',55,29,'ENG'],['Matthew Pennington','DEF',58,31,'ENG'],
    ['Oscar Lunn','DEF',44,19,'ENG'],['Callum Connolly','MID',57,28,'ENG'],['Adam Phillips','MID',57,28,'ENG'],
    ['Antoni Sarcevic','MID',58,34,'ENG'],['Tyreik Wright','MID',55,24,'IRL'],['Henry Cartwright','MID',49,21,'ENG'],
    ['Bobby Pointon','MID',53,22,'ENG'],['George Lapslie','MID',56,28,'ENG'],['Jake Beesley','FWD',57,29,'ENG'],
    ['Stephen Humphrys','FWD',58,28,'ENG'],['Kayden Jackson','FWD',56,32,'ENG'],['Will Swan','FWD',55,25,'ENG'],
    ['Harry Ibbitson','FWD',45,19,'ENG']
  ].map(([name,pos,ovr,age,nat])=>({name,pos,ovr,age,nat,pot:Math.max(ovr,ovr+(age<23?4:1))}));
  const group=ps=>{const g={GK:[],DEF:[],MID:[],FWD:[]};ps.forEach(p=>g[p.pos].push(p.name));return g};
  CLUB_TEAMS.BFD.f='https://football-logos.cc/logos/england/1500x1500/bradford.78da3f9b.png';
  CLUB_TEAMS.BFD.s=group(players);
  CLUB_TEAMS.BFD.a=57;CLUB_TEAMS.BFD.m=56;CLUB_TEAMS.BFD.d=55;
  if(typeof CLUB_PLAYER_DATA!=='undefined')CLUB_PLAYER_DATA.BFD=players;
  if(typeof CLUB_REAL_SQUADS!=='undefined')CLUB_REAL_SQUADS.BFD=group(players);
  if(typeof T!=='undefined'&&T.BFD)Object.assign(T.BFD,CLUB_TEAMS.BFD);
})();
