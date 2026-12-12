// ═══════════════════════════════════════════════════════════════
// PREMIER LEAGUE CLUBS — swap-in "guest" teams with real squads.
// These are NOT nations: they never enter qualifying or the auto draw. They only appear in the
// GUEST TEAMS swap modal, where you can drop a club into any group slot in place of a nation.
// `f` is the official Premier League crest URL (flagUrl passes full URLs through unchanged).
// Ratings use the same a/m/d scale as national teams (top nations ~88-90).
// ═══════════════════════════════════════════════════════════════
const plBadge=id=>`https://resources.premierleague.com/premierleague/badges/70/t${id}.png`;
const PL_TEAMS={
  MCI:{n:"Man City",f:plBadge(43),c:"PREMIER LEAGUE",a:88,m:87,d:85,s:{GK:["Ederson","Stefan Ortega"],DEF:["Ruben Dias","Josko Gvardiol","Kyle Walker","Nathan Ake","John Stones","Manuel Akanji"],MID:["Rodri","Kevin De Bruyne","Bernardo Silva","Mateo Kovacic","Ilkay Gundogan"],FWD:["Erling Haaland","Phil Foden","Jeremy Doku","Savinho"]}},
  LIV:{n:"Liverpool",f:plBadge(14),c:"PREMIER LEAGUE",a:87,m:84,d:84,s:{GK:["Alisson","Caoimhin Kelleher"],DEF:["Virgil van Dijk","Ibrahima Konate","Trent Alexander-Arnold","Andrew Robertson","Jarell Quansah"],MID:["Alexis Mac Allister","Dominik Szoboszlai","Ryan Gravenberch","Curtis Jones"],FWD:["Mohamed Salah","Luis Diaz","Diogo Jota","Cody Gakpo","Darwin Nunez"]}},
  ARS:{n:"Arsenal",f:plBadge(3),c:"PREMIER LEAGUE",a:85,m:86,d:86,s:{GK:["David Raya","Neto"],DEF:["William Saliba","Gabriel Magalhaes","Ben White","Jurrien Timber","Riccardo Calafiori"],MID:["Declan Rice","Martin Odegaard","Kai Havertz","Jorginho","Thomas Partey"],FWD:["Bukayo Saka","Gabriel Martinelli","Gabriel Jesus","Leandro Trossard"]}},
  CHE:{n:"Chelsea",f:plBadge(8),c:"PREMIER LEAGUE",a:82,m:82,d:80,s:{GK:["Robert Sanchez","Filip Jorgensen"],DEF:["Levi Colwill","Wesley Fofana","Marc Cucurella","Reece James","Malo Gusto","Benoit Badiashile"],MID:["Enzo Fernandez","Moises Caicedo","Cole Palmer","Romeo Lavia"],FWD:["Nicolas Jackson","Christopher Nkunku","Pedro Neto","Noni Madueke"]}},
  MUN:{n:"Man Utd",f:plBadge(1),c:"PREMIER LEAGUE",a:80,m:79,d:79,s:{GK:["Andre Onana","Altay Bayindir"],DEF:["Lisandro Martinez","Matthijs de Ligt","Diogo Dalot","Noussair Mazraoui","Luke Shaw","Leny Yoro"],MID:["Bruno Fernandes","Casemiro","Kobbie Mainoo","Manuel Ugarte","Mason Mount"],FWD:["Rasmus Hojlund","Marcus Rashford","Alejandro Garnacho","Amad Diallo"]}},
  TOT:{n:"Tottenham",f:plBadge(6),c:"PREMIER LEAGUE",a:83,m:80,d:77,s:{GK:["Guglielmo Vicario","Fraser Forster"],DEF:["Cristian Romero","Micky van de Ven","Destiny Udogie","Pedro Porro","Radu Dragusin"],MID:["James Maddison","Yves Bissouma","Pape Matar Sarr","Rodrigo Bentancur","Dejan Kulusevski"],FWD:["Son Heung-min","Dominic Solanke","Brennan Johnson","Timo Werner"]}},
  NEW:{n:"Newcastle",f:plBadge(4),c:"PREMIER LEAGUE",a:80,m:79,d:80,s:{GK:["Nick Pope","Martin Dubravka"],DEF:["Sven Botman","Fabian Schar","Kieran Trippier","Dan Burn","Tino Livramento"],MID:["Bruno Guimaraes","Sandro Tonali","Joelinton","Sean Longstaff"],FWD:["Alexander Isak","Anthony Gordon","Harvey Barnes","Jacob Murphy"]}},
  AVL:{n:"Aston Villa",f:plBadge(7),c:"PREMIER LEAGUE",a:80,m:79,d:78,s:{GK:["Emiliano Martinez","Robin Olsen"],DEF:["Ezri Konsa","Pau Torres","Tyrone Mings","Matty Cash","Lucas Digne"],MID:["Youri Tielemans","John McGinn","Boubacar Kamara","Morgan Rogers","Leon Bailey"],FWD:["Ollie Watkins","Jhon Duran","Marco Asensio"]}},
  BHA:{n:"Brighton",f:plBadge(36),c:"PREMIER LEAGUE",a:77,m:78,d:75,s:{GK:["Bart Verbruggen","Jason Steele"],DEF:["Lewis Dunk","Jan Paul van Hecke","Pervis Estupinan","Tariq Lamptey","Joel Veltman"],MID:["Carlos Baleba","Yasin Ayari","Kaoru Mitoma","Simon Adingra","Georginio Rutter"],FWD:["Danny Welbeck","Joao Pedro","Julio Enciso"]}},
  WHU:{n:"West Ham",f:plBadge(21),c:"PREMIER LEAGUE",a:76,m:75,d:75,s:{GK:["Alphonse Areola","Lukasz Fabianski"],DEF:["Kurt Zouma","Max Kilman","Emerson Palmieri","Aaron Wan-Bissaka","Nayef Aguerd"],MID:["Lucas Paqueta","Edson Alvarez","Tomas Soucek","Mohammed Kudus","Guido Rodriguez"],FWD:["Michail Antonio","Jarrod Bowen","Niclas Fullkrug"]}},
  BOU:{n:"Bournemouth",f:plBadge(91),c:"PREMIER LEAGUE",a:75,m:74,d:74,s:{GK:["Kepa Arrizabalaga","Neto"],DEF:["Illia Zabarnyi","Marcos Senesi","Milos Kerkez","Adam Smith","Dean Huijsen"],MID:["Ryan Christie","Lewis Cook","Tyler Adams","Justin Kluivert","Marcus Tavernier"],FWD:["Antoine Semenyo","Evanilson","Dango Ouattara"]}},
  CRY:{n:"Crystal Palace",f:plBadge(31),c:"PREMIER LEAGUE",a:74,m:73,d:74,s:{GK:["Dean Henderson"],DEF:["Marc Guehi","Maxence Lacroix","Joachim Andersen","Tyrick Mitchell","Daniel Munoz"],MID:["Adam Wharton","Will Hughes","Eberechi Eze","Daichi Kamada","Jefferson Lerma"],FWD:["Jean-Philippe Mateta","Ismaila Sarr","Odsonne Edouard"]}},
  BRE:{n:"Brentford",f:plBadge(94),c:"PREMIER LEAGUE",a:75,m:72,d:72,s:{GK:["Mark Flekken"],DEF:["Nathan Collins","Ethan Pinnock","Kristoffer Ajer","Aaron Hickey","Rico Henry"],MID:["Christian Norgaard","Vitaly Janelt","Mathias Jensen","Mikkel Damsgaard"],FWD:["Bryan Mbeumo","Yoane Wissa","Kevin Schade"]}},
  FUL:{n:"Fulham",f:plBadge(54),c:"PREMIER LEAGUE",a:74,m:74,d:73,s:{GK:["Bernd Leno"],DEF:["Calvin Bassey","Issa Diop","Antonee Robinson","Timothy Castagne","Kenny Tete"],MID:["Sasa Lukic","Harrison Reed","Andreas Pereira","Emile Smith Rowe","Alex Iwobi"],FWD:["Raul Jimenez","Rodrigo Muniz","Adama Traore"]}},
  EVE:{n:"Everton",f:plBadge(11),c:"PREMIER LEAGUE",a:71,m:71,d:74,s:{GK:["Jordan Pickford"],DEF:["James Tarkowski","Jarrad Branthwaite","Vitalii Mykolenko","Ashley Young","Michael Keane"],MID:["Idrissa Gueye","James Garner","Abdoulaye Doucoure","Dwight McNeil","Jack Harrison"],FWD:["Dominic Calvert-Lewin","Beto","Iliman Ndiaye"]}},
  WOL:{n:"Wolves",f:plBadge(39),c:"PREMIER LEAGUE",a:72,m:71,d:71,s:{GK:["Jose Sa"],DEF:["Craig Dawson","Toti Gomes","Rayan Ait-Nouri","Nelson Semedo","Yerson Mosquera"],MID:["Joao Gomes","Mario Lemina","Andre","Pablo Sarabia","Goncalo Guedes"],FWD:["Matheus Cunha","Jorgen Strand Larsen","Hwang Hee-chan"]}},
  NFO:{n:"Nottm Forest",f:plBadge(17),c:"PREMIER LEAGUE",a:74,m:72,d:74,s:{GK:["Matz Sels"],DEF:["Murillo","Nikola Milenkovic","Neco Williams","Ola Aina","Morato"],MID:["Elliot Anderson","Ryan Yates","Morgan Gibbs-White","Anthony Elanga","Callum Hudson-Odoi"],FWD:["Chris Wood","Taiwo Awoniyi","Ramon Sosa"]}},
  LEI:{n:"Leicester",f:plBadge(13),c:"PREMIER LEAGUE",a:71,m:70,d:69,s:{GK:["Mads Hermansen"],DEF:["Wout Faes","Conor Coady","James Justin","Ricardo Pereira","Victor Kristiansen"],MID:["Wilfred Ndidi","Harry Winks","Bilal El Khannouss","Facundo Buonanotte","Abdul Fatawu"],FWD:["Jamie Vardy","Patson Daka","Stephy Mavididi"]}},
  IPS:{n:"Ipswich",f:plBadge(40),c:"PREMIER LEAGUE",a:68,m:67,d:67,s:{GK:["Arijanet Muric"],DEF:["Dara O'Shea","Jacob Greaves","Leif Davis","Harry Clarke","Axel Tuanzebe"],MID:["Sam Morsy","Jens Cajuste","Kalvin Phillips","Omari Hutchinson","Jack Clarke"],FWD:["Liam Delap","George Hirst","Nathan Broadhead"]}},
  SOU:{n:"Southampton",f:plBadge(20),c:"PREMIER LEAGUE",a:69,m:68,d:67,s:{GK:["Aaron Ramsdale"],DEF:["Jan Bednarek","Taylor Harwood-Bellis","Kyle Walker-Peters","Yukinari Sugawara","Jack Stephens"],MID:["Flynn Downes","Will Smallbone","Mateus Fernandes","Adam Lallana","Joe Aribo"],FWD:["Cameron Archer","Ben Brereton Diaz","Tyler Dibling"]}}
};

function clubBadge(label,bg,fg){
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="#111827"/></linearGradient></defs><rect width="80" height="80" rx="18" fill="url(#g)"/><circle cx="40" cy="40" r="30" fill="none" stroke="${fg}" stroke-width="4"/><text x="40" y="47" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-size="${label.length>3?19:24}" fill="${fg}">${label}</text></svg>`;
  return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
}
function clubSquad(name,core){
  core=core||{};
  return{GK:(core.GK||[]).slice(),DEF:(core.DEF||[]).slice(),MID:(core.MID||[]).slice(),FWD:(core.FWD||[]).slice()};
}
function clubTeam(n,label,league,a,m,d,bg,fg,core){
  return{n,f:clubBadge(label,bg,fg||'#fff'),c:league,a,m,d,s:clubSquad(n,core),_club:true};
}
const EXTRA_CLUB_TEAMS={
  LEE:clubTeam('Leeds United','LEE','CHAMPIONSHIP',75,74,73,'#f6c845','#1b2b6f',{GK:['Illan Meslier'],DEF:['Joe Rodon','Pascal Struijk','Junior Firpo'],MID:['Ethan Ampadu','Ilia Gruev','Daniel James'],FWD:['Joel Piroe','Wilfried Gnonto','Patrick Bamford']}),
  BUR:clubTeam('Burnley','BUR','CHAMPIONSHIP',73,72,72,'#6c1d45','#99d6ea',{GK:['James Trafford'],DEF:['Maxime Esteve','Jordan Beyer','Connor Roberts'],MID:['Josh Brownhill','Sander Berge','Hannibal Mejbri'],FWD:['Zeki Amdouni','Lyle Foster','Manuel Benson']}),
  SHU:clubTeam('Sheffield Utd','SHU','CHAMPIONSHIP',71,70,70,'#d71920','#fff',{GK:['Wes Foderingham'],DEF:['Anel Ahmedhodzic','Jack Robinson','Jayden Bogle'],MID:['Gustavo Hamer','Oliver Arblaster','Sydie Peck'],FWD:['Kieffer Moore','Rhian Brewster','Andre Brooks']}),
  SUN:clubTeam('Sunderland','SUN','CHAMPIONSHIP',70,70,69,'#d71920','#fff',{GK:['Anthony Patterson'],DEF:['Luke O Nien','Dan Ballard','Dennis Cirkin'],MID:['Jobe Bellingham','Dan Neil','Patrick Roberts'],FWD:['Jack Clarke','Eliezer Mayenda','Nazariy Rusyn']}),
  MID:clubTeam('Middlesbrough','MID','CHAMPIONSHIP',70,70,69,'#d71920','#fff',{GK:['Seny Dieng'],DEF:['Dael Fry','Rav van den Berg','Luke Ayling'],MID:['Hayden Hackney','Aidan Morris','Finn Azaz'],FWD:['Emmanuel Latte Lath','Isaiah Jones','Morgan Whittaker']}),
  WBA:clubTeam('West Brom','WBA','CHAMPIONSHIP',70,69,70,'#132257','#fff',{GK:['Alex Palmer'],DEF:['Kyle Bartley','Darnell Furlong','Torbjorn Heggem'],MID:['Alex Mowatt','John Swift','Grady Diangana'],FWD:['Josh Maja','Jed Wallace','Karlan Grant']}),
  NCH:clubTeam('Norwich City','NOR','CHAMPIONSHIP',69,70,68,'#00a650','#fff200',{GK:['Angus Gunn'],DEF:['Shane Duffy','Jack Stacey','Callum Doyle'],MID:['Kenny McLean','Marcelino Nunez','Borja Sainz'],FWD:['Josh Sargent','Adam Idah','Onel Hernandez']}),
  COV:clubTeam('Coventry City','COV','CHAMPIONSHIP',70,69,68,'#77bde8','#102a43',{GK:['Ben Wilson'],DEF:['Bobby Thomas','Liam Kitching','Milan van Ewijk'],MID:['Ben Sheaf','Josh Eccles','Jack Rudoni'],FWD:['Haji Wright','Ellis Simms','Tatsuhiro Sakamoto']}),
  WAT:clubTeam('Watford','WAT','CHAMPIONSHIP',69,68,68,'#fbee23','#d71920',{GK:['Daniel Bachmann'],DEF:['Ryan Porteous','Wes Hoedt','Jeremy Ngakia'],MID:['Tom Dele-Bashiru','Imran Louza','Edo Kayembe'],FWD:['Vakoun Bayo','Ken Sema','Yaser Asprilla']}),
  QPR:clubTeam('QPR','QPR','CHAMPIONSHIP',67,67,67,'#1d4ed8','#fff',{GK:['Asmir Begovic'],DEF:['Jimmy Dunne','Jake Clarke-Salter','Kenneth Paal'],MID:['Sam Field','Ilias Chair','Koki Saito'],FWD:['Lyndon Dykes','Michael Frey','Paul Smyth']}),
  STO:clubTeam('Stoke City','STO','CHAMPIONSHIP',67,67,68,'#d71920','#fff',{GK:['Viktor Johansson'],DEF:['Ben Wilmot','Michael Rose','Enda Stevens'],MID:['Wouter Burger','Lewis Baker','Bae Jun-ho'],FWD:['Million Manhoef','Ryan Mmaee','Tyrese Campbell']}),
  HUL:clubTeam('Hull City','HUL','CHAMPIONSHIP',68,68,67,'#f59e0b','#111',{GK:['Ivor Pandur'],DEF:['Sean McLoughlin','Cody Drameh','Alfie Jones'],MID:['Regan Slater','Jean Michael Seri','Abdulkadir Omur'],FWD:['Liam Millar','Mason Burstow','Ryan Longman']}),

  PSG:clubTeam('Paris SG','PSG','LIGUE 1',88,86,83,'#0b1f5e','#e11d48',{GK:['Gianluigi Donnarumma'],DEF:['Achraf Hakimi','Marquinhos','Nuno Mendes'],MID:['Vitinha','Warren Zaire-Emery','Fabian Ruiz'],FWD:['Ousmane Dembele','Bradley Barcola','Goncalo Ramos']}),
  OM:clubTeam('Marseille','OM','LIGUE 1',80,79,78,'#7dd3fc','#fff',{GK:['Geronimo Rulli'],DEF:['Leonardo Balerdi','Quentin Merlin','Chancel Mbemba'],MID:['Adrien Rabiot','Geoffrey Kondogbia','Amine Harit'],FWD:['Mason Greenwood','Pierre-Emerick Aubameyang','Elye Wahi']}),
  LYO:clubTeam('Lyon','LYO','LIGUE 1',78,78,76,'#1d4ed8','#fff',{GK:['Lucas Perri'],DEF:['Duje Caleta-Car','Nicolas Tagliafico','Clinton Mata'],MID:['Corentin Tolisso','Nemanja Matic','Rayan Cherki'],FWD:['Alexandre Lacazette','Malick Fofana','Georges Mikautadze']}),
  ASM:clubTeam('Monaco','ASM','LIGUE 1',80,79,78,'#ef4444','#fff',{GK:['Radoslaw Majecki'],DEF:['Thilo Kehrer','Caio Henrique','Wilfried Singo'],MID:['Denis Zakaria','Aleksandr Golovin','Lamine Camara'],FWD:['Folarin Balogun','Breel Embolo','Takumi Minamino']}),
  LIL:clubTeam('Lille','LIL','LIGUE 1',79,78,78,'#dc2626','#fff',{GK:['Lucas Chevalier'],DEF:['Bafode Diakite','Alexsandro','Ismaily'],MID:['Benjamin Andre','Angel Gomes','Hakon Haraldsson'],FWD:['Jonathan David','Edon Zhegrova','Remy Cabella']}),
  LEN:clubTeam('Lens','LEN','LIGUE 1',76,76,77,'#facc15','#b91c1c',{GK:['Brice Samba'],DEF:['Kevin Danso','Jonathan Gradit','Facundo Medina'],MID:['Neil El Aynaoui','Andy Diouf','Florian Sotoca'],FWD:['Elye Wahi','Wesley Said','Angelo Fulgini']}),
  REN:clubTeam('Rennes','REN','LIGUE 1',76,76,75,'#ef4444','#111',{GK:['Steve Mandanda'],DEF:['Arthur Theate','Adrien Truffert','Christopher Wooh'],MID:['Baptiste Santamaria','Ludovic Blas','Benjamin Bourigeaud'],FWD:['Arnaud Kalimuendo','Amine Gouiri','Martin Terrier']}),
  OGC:clubTeam('Nice','NIC','LIGUE 1',75,75,76,'#111827','#ef4444',{GK:['Marcin Bulka'],DEF:['Jean-Clair Todibo','Dante','Melvin Bard'],MID:['Youssouf Ndayishimiye','Hicham Boudaoui','Sofiane Diop'],FWD:['Terem Moffi','Gaetan Laborde','Jeremie Boga']}),

  INT:clubTeam('Inter','INT','SERIE A',87,86,85,'#111827','#2563eb',{GK:['Yann Sommer'],DEF:['Alessandro Bastoni','Benjamin Pavard','Federico Dimarco'],MID:['Nicolo Barella','Hakan Calhanoglu','Henrikh Mkhitaryan'],FWD:['Lautaro Martinez','Marcus Thuram','Mehdi Taremi']}),
  ACM:clubTeam('AC Milan','MIL','SERIE A',84,83,82,'#dc2626','#111',{GK:['Mike Maignan'],DEF:['Theo Hernandez','Fikayo Tomori','Matteo Gabbia'],MID:['Tijjani Reijnders','Ruben Loftus-Cheek','Yunus Musah'],FWD:['Rafael Leao','Christian Pulisic','Alvaro Morata']}),
  JUV:clubTeam('Juventus','JUV','SERIE A',83,82,83,'#111827','#fff',{GK:['Michele Di Gregorio'],DEF:['Gleison Bremer','Federico Gatti','Andrea Cambiaso'],MID:['Manuel Locatelli','Teun Koopmeiners','Weston McKennie'],FWD:['Dusan Vlahovic','Kenan Yildiz','Nicolas Gonzalez']}),
  NAP:clubTeam('Napoli','NAP','SERIE A',84,82,81,'#38bdf8','#fff',{GK:['Alex Meret'],DEF:['Giovanni Di Lorenzo','Amir Rrahmani','Mathias Olivera'],MID:['Stanislav Lobotka','Frank Anguissa','Scott McTominay'],FWD:['Romelu Lukaku','Khvicha Kvaratskhelia','Matteo Politano']}),
  ROMA:clubTeam('Roma','ROM','SERIE A',80,80,79,'#7f1d1d','#f59e0b',{GK:['Mile Svilar'],DEF:['Gianluca Mancini','Evan Ndicka','Angelino'],MID:['Lorenzo Pellegrini','Bryan Cristante','Leandro Paredes'],FWD:['Paulo Dybala','Artem Dovbyk','Stephan El Shaarawy']}),
  LAZ:clubTeam('Lazio','LAZ','SERIE A',78,78,78,'#60a5fa','#fff',{GK:['Ivan Provedel'],DEF:['Alessio Romagnoli','Mario Gila','Adam Marusic'],MID:['Matteo Guendouzi','Nicolo Rovella','Mattia Zaccagni'],FWD:['Taty Castellanos','Boulaye Dia','Pedro']}),
  ATAL:clubTeam('Atalanta','ATA','SERIE A',82,81,80,'#111827','#2563eb',{GK:['Marco Carnesecchi'],DEF:['Isak Hien','Berat Djimsiti','Sead Kolasinac'],MID:['Marten de Roon','Ederson','Charles De Ketelaere'],FWD:['Ademola Lookman','Mateo Retegui','Gianluca Scamacca']}),
  FIO:clubTeam('Fiorentina','FIO','SERIE A',77,77,76,'#7c3aed','#fff',{GK:['David de Gea'],DEF:['Lucas Martinez Quarta','Cristiano Biraghi','Dodô'],MID:['Rolando Mandragora','Yacine Adli','Andrea Colpani'],FWD:['Moise Kean','Christian Kouame','Riccardo Sottil']}),

  RMA:clubTeam('Real Madrid','RMA','LA LIGA',91,89,86,'#f8fafc','#b45309',{GK:['Thibaut Courtois'],DEF:['Antonio Rudiger','Eder Militao','Dani Carvajal'],MID:['Jude Bellingham','Federico Valverde','Aurelien Tchouameni'],FWD:['Kylian Mbappe','Vinicius Junior','Rodrygo']}),
  BAR:clubTeam('Barcelona','BAR','LA LIGA',87,86,83,'#1e3a8a','#a21caf',{GK:['Marc-Andre ter Stegen'],DEF:['Jules Kounde','Ronald Araujo','Pau Cubarsi'],MID:['Pedri','Frenkie de Jong','Gavi'],FWD:['Lamine Yamal','Robert Lewandowski','Raphinha']}),
  ATM:clubTeam('Atletico Madrid','ATM','LA LIGA',84,83,84,'#dc2626','#fff',{GK:['Jan Oblak'],DEF:['Jose Gimenez','Robin Le Normand','Nahuel Molina'],MID:['Koke','Rodrigo De Paul','Pablo Barrios'],FWD:['Antoine Griezmann','Julian Alvarez','Alexander Sorloth']}),
  ATH:clubTeam('Athletic Club','ATH','LA LIGA',80,79,80,'#ef4444','#fff',{GK:['Unai Simon'],DEF:['Dani Vivian','Yeray Alvarez','Yuri Berchiche'],MID:['Oihan Sancet','Mikel Jauregizar','Benat Prados'],FWD:['Nico Williams','Inaki Williams','Gorka Guruzeta']}),
  RSO:clubTeam('Real Sociedad','RSO','LA LIGA',79,80,80,'#2563eb','#fff',{GK:['Alex Remiro'],DEF:['Igor Zubeldia','Aritz Elustondo','Javi Lopez'],MID:['Martin Zubimendi','Brais Mendez','Takefusa Kubo'],FWD:['Mikel Oyarzabal','Umar Sadiq','Sheraldo Becker']}),
  VIL:clubTeam('Villarreal','VIL','LA LIGA',78,78,76,'#facc15','#1f2937',{GK:['Diego Conde'],DEF:['Raul Albiol','Pau Navarro','Alfonso Pedraza'],MID:['Dani Parejo','Santi Comesana','Alex Baena'],FWD:['Gerard Moreno','Ayoze Perez','Nicolas Pepe']}),
  BET:clubTeam('Real Betis','BET','LA LIGA',78,78,77,'#16a34a','#fff',{GK:['Rui Silva'],DEF:['Marc Bartra','Diego Llorente','Romain Perraud'],MID:['Isco','William Carvalho','Pablo Fornals'],FWD:['Chimy Avila','Vitor Roque','Abde Ezzalzouli']}),
  SEV:clubTeam('Sevilla','SEV','LA LIGA',76,76,75,'#dc2626','#fff',{GK:['Orjan Nyland'],DEF:['Loic Bade','Nemanja Gudelj','Jesus Navas'],MID:['Suso','Djibril Sow','Saul Niguez'],FWD:['Dodi Lukebakio','Isaac Romero','Kelechi Iheanacho']}),

  BAY:clubTeam('Bayern Munich','BAY','BUNDESLIGA',90,88,85,'#dc2626','#fff',{GK:['Manuel Neuer'],DEF:['Kim Min-jae','Dayot Upamecano','Alphonso Davies'],MID:['Joshua Kimmich','Jamal Musiala','Leon Goretzka'],FWD:['Harry Kane','Leroy Sane','Michael Olise']}),
  BVB:clubTeam('Dortmund','BVB','BUNDESLIGA',83,82,81,'#facc15','#111',{GK:['Gregor Kobel'],DEF:['Nico Schlotterbeck','Waldemar Anton','Ramy Bensebaini'],MID:['Julian Brandt','Emre Can','Felix Nmecha'],FWD:['Serhou Guirassy','Karim Adeyemi','Donyell Malen']}),
  B04:clubTeam('Leverkusen','B04','BUNDESLIGA',86,85,83,'#dc2626','#111',{GK:['Lukas Hradecky'],DEF:['Jonathan Tah','Edmond Tapsoba','Jeremie Frimpong'],MID:['Granit Xhaka','Florian Wirtz','Aleix Garcia'],FWD:['Victor Boniface','Patrik Schick','Amine Adli']}),
  RBL:clubTeam('RB Leipzig','RBL','BUNDESLIGA',83,83,81,'#f8fafc','#dc2626',{GK:['Peter Gulacsi'],DEF:['Willi Orban','Castello Lukeba','David Raum'],MID:['Xavi Simons','Amadou Haidara','Christoph Baumgartner'],FWD:['Benjamin Sesko','Lois Openda','Yussuf Poulsen']}),
  SGE:clubTeam('Eintracht Frankfurt','SGE','BUNDESLIGA',79,78,78,'#111827','#ef4444',{GK:['Kevin Trapp'],DEF:['Robin Koch','Tuta','Arthur Theate'],MID:['Ellyes Skhiri','Mario Gotze','Hugo Larsson'],FWD:['Omar Marmoush','Hugo Ekitike','Ansgar Knauff']}),
  VFB:clubTeam('Stuttgart','VFB','BUNDESLIGA',80,80,78,'#ef4444','#fff',{GK:['Alexander Nubel'],DEF:['Waldemar Anton','Dan-Axel Zagadou','Maximilian Mittelstadt'],MID:['Angelo Stiller','Atakan Karazor','Chris Fuhrich'],FWD:['Deniz Undav','Ermedin Demirovic','Jamie Leweling']}),
  SCF:clubTeam('Freiburg','SCF','BUNDESLIGA',75,75,75,'#ef4444','#111',{GK:['Noah Atubolu'],DEF:['Philipp Lienhart','Matthias Ginter','Christian Gunter'],MID:['Nicolas Hofler','Vincenzo Grifo','Merlin Rohl'],FWD:['Michael Gregoritsch','Lucas Holer','Ritsu Doan']}),
  WOB:clubTeam('Wolfsburg','WOB','BUNDESLIGA',75,75,75,'#22c55e','#fff',{GK:['Kamil Grabara'],DEF:['Maxence Lacroix','Sebastiaan Bornauw','Joakim Maehle'],MID:['Maximilian Arnold','Mattias Svanberg','Lovro Majer'],FWD:['Jonas Wind','Mohamed Amoura','Patrick Wimmer']}),

  SLB:clubTeam('Benfica','BEN','OTHER EUROPE',82,82,80,'#dc2626','#fff',{GK:['Anatoliy Trubin'],DEF:['Nicolas Otamendi','Antonio Silva','Alvaro Carreras'],MID:['Orkun Kokcu','Florentino Luis','Fredrik Aursnes'],FWD:['Angel Di Maria','Vangelis Pavlidis','Kerem Akturkoglu']}),
  FCP:clubTeam('Porto','FCP','OTHER EUROPE',80,80,79,'#2563eb','#fff',{GK:['Diogo Costa'],DEF:['Pepe','Otavio','Joao Mario'],MID:['Alan Varela','Nico Gonzalez','Stephen Eustaquio'],FWD:['Pepe Aquino','Samu Omorodion','Francisco Conceicao']}),
  SCP:clubTeam('Sporting CP','SCP','OTHER EUROPE',83,82,80,'#16a34a','#fff',{GK:['Franco Israel'],DEF:['Goncalo Inacio','Ousmane Diomande','Matheus Reis'],MID:['Morten Hjulmand','Hidemasa Morita','Pedro Goncalves'],FWD:['Viktor Gyokeres','Francisco Trincao','Geny Catamo']}),
  AJA:clubTeam('Ajax','AJA','OTHER EUROPE',77,77,75,'#f8fafc','#dc2626',{GK:['Remko Pasveer'],DEF:['Jorrel Hato','Devyne Rensch','Josip Sutalo'],MID:['Kenneth Taylor','Jordan Henderson','Steven Berghuis'],FWD:['Brian Brobbey','Chuba Akpom','Steven Bergwijn']}),
  PSV:clubTeam('PSV','PSV','OTHER EUROPE',82,82,79,'#dc2626','#fff',{GK:['Walter Benitez'],DEF:['Olivier Boscagli','Ryan Flamingo','Sergino Dest'],MID:['Jerdy Schouten','Joey Veerman','Malik Tillman'],FWD:['Luuk de Jong','Johan Bakayoko','Noa Lang']}),
  FEY:clubTeam('Feyenoord','FEY','OTHER EUROPE',79,79,78,'#dc2626','#fff',{GK:['Justin Bijlow'],DEF:['David Hancko','Gernot Trauner','Lutsharel Geertruida'],MID:['Quinten Timber','Ramiz Zerrouki','Calvin Stengs'],FWD:['Santiago Gimenez','Igor Paixao','Ayase Ueda']}),
  CEL:clubTeam('Celtic','CEL','OTHER EUROPE',76,76,75,'#16a34a','#fff',{GK:['Kasper Schmeichel'],DEF:['Cameron Carter-Vickers','Liam Scales','Alistair Johnston'],MID:['Callum McGregor','Reo Hatate','Matt O Riley'],FWD:['Kyogo Furuhashi','Daizen Maeda','Nicolas Kuhn']}),
  RAN:clubTeam('Rangers','RAN','OTHER EUROPE',74,74,74,'#1d4ed8','#fff',{GK:['Jack Butland'],DEF:['James Tavernier','John Souttar','Ridvan Yilmaz'],MID:['Nicolas Raskin','Todd Cantwell','Tom Lawrence'],FWD:['Cyriel Dessers','Rabbi Matondo','Danilo']}),
  GAL:clubTeam('Galatasaray','GAL','OTHER EUROPE',80,80,78,'#f59e0b','#b91c1c',{GK:['Fernando Muslera'],DEF:['Davinson Sanchez','Abdulkerim Bardakci','Kaan Ayhan'],MID:['Lucas Torreira','Dries Mertens','Gabriel Sara'],FWD:['Victor Osimhen','Mauro Icardi','Baris Alper Yilmaz']}),
  FEN:clubTeam('Fenerbahce','FEN','OTHER EUROPE',79,79,77,'#facc15','#1d4ed8',{GK:['Dominik Livakovic'],DEF:['Caglar Soyuncu','Alexander Djiku','Bright Osayi-Samuel'],MID:['Fred','Sofyan Amrabat','Sebastian Szymanski'],FWD:['Edin Dzeko','Youssef En-Nesyri','Allan Saint-Maximin']}),
  CBR:clubTeam('Club Brugge','BRU','OTHER EUROPE',76,76,75,'#111827','#2563eb',{GK:['Simon Mignolet'],DEF:['Brandon Mechele','Maxim De Cuyper','Joel Ordonez'],MID:['Hans Vanaken','Raphael Onyedika','Hugo Vetlesen'],FWD:['Andreas Skov Olsen','Ferran Jutgla','Christos Tzolis']}),
  SHA:clubTeam('Shakhtar Donetsk','SHA','OTHER EUROPE',76,76,74,'#f97316','#111',{GK:['Dmytro Riznyk'],DEF:['Mykola Matviyenko','Valeriy Bondar','Yukhym Konoplya'],MID:['Heorhiy Sudakov','Taras Stepanenko','Artem Bondarenko'],FWD:['Danylo Sikan','Eguinaldo','Kevin']})
};
const CLUB_TEAMS=Object.assign({},PL_TEAMS,EXTRA_CLUB_TEAMS);
const CLUB_LOGOS={
  LEE:'https://upload.wikimedia.org/wikipedia/en/thumb/5/54/Leeds_United_F.C._logo.svg/1280px-Leeds_United_F.C._logo.svg.png',
  BUR:'https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Burnley_FC_Logo.svg/1280px-Burnley_FC_Logo.svg.png',
  SHU:'https://upload.wikimedia.org/wikipedia/en/thumb/9/9c/Sheffield_United_FC_logo.svg/1280px-Sheffield_United_FC_logo.svg.png',
  SUN:'https://upload.wikimedia.org/wikipedia/en/thumb/7/77/Logo_Sunderland.svg/1280px-Logo_Sunderland.svg.png',
  MID:'https://upload.wikimedia.org/wikipedia/en/thumb/2/2c/Middlesbrough_FC_crest.svg/1280px-Middlesbrough_FC_crest.svg.png',
  WBA:'https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/West_Bromwich_Albion.svg/1280px-West_Bromwich_Albion.svg.png',
  NCH:'https://upload.wikimedia.org/wikipedia/en/thumb/1/17/Norwich_City_FC_logo.svg/1280px-Norwich_City_FC_logo.svg.png',
  COV:'https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Coventry_City_FC_crest.svg/960px-Coventry_City_FC_crest.svg.png',
  WAT:'https://upload.wikimedia.org/wikipedia/en/thumb/e/e2/Watford.svg/1280px-Watford.svg.png',
  QPR:'https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Queens_Park_Rangers_crest.svg/1280px-Queens_Park_Rangers_crest.svg.png',
  STO:'https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/Stoke_City_FC_crest_2026.svg/1280px-Stoke_City_FC_crest_2026.svg.png',
  HUL:'https://upload.wikimedia.org/wikipedia/en/thumb/5/54/Hull_City_A.F.C._logo.svg/960px-Hull_City_A.F.C._logo.svg.png',
  PSG:'https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/1280px-Paris_Saint-Germain_F.C..svg.png',
  OM:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Olympique_de_Marseille_2026_logo.svg/1280px-Olympique_de_Marseille_2026_logo.svg.png',
  LYO:'https://upload.wikimedia.org/wikipedia/en/thumb/1/1c/Olympique_Lyonnais_logo.svg/1280px-Olympique_Lyonnais_logo.svg.png',
  ASM:'https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/LogoASMonacoFC2021.svg/960px-LogoASMonacoFC2021.svg.png',
  LIL:'https://upload.wikimedia.org/wikipedia/en/thumb/3/3f/Lille_OSC_2018_logo.svg/1280px-Lille_OSC_2018_logo.svg.png',
  LEN:'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/RC_Lens_logo.svg/960px-RC_Lens_logo.svg.png',
  REN:'https://upload.wikimedia.org/wikipedia/en/thumb/9/9e/Stade_Rennais_FC.svg/1280px-Stade_Rennais_FC.svg.png',
  OGC:'https://upload.wikimedia.org/wikipedia/en/thumb/2/2e/OGC_Nice_logo.svg/1280px-OGC_Nice_logo.svg.png',
  INT:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/1280px-FC_Internazionale_Milano_2021.svg.png',
  ACM:'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/960px-Logo_of_AC_Milan.svg.png',
  JUV:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg/960px-Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg.png',
  NAP:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/SSC_Napoli_2025_%28white_and_azure%29.svg/1280px-SSC_Napoli_2025_%28white_and_azure%29.svg.png',
  ROMA:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/AS_Roma_logo_%282017%29.svg/960px-AS_Roma_logo_%282017%29.svg.png',
  LAZ:'https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/S.S._Lazio_badge.svg/1280px-S.S._Lazio_badge.svg.png',
  ATAL:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f2/Atalanta_BC_new_logo.svg/1280px-Atalanta_BC_new_logo.svg.png',
  FIO:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg/1280px-ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg.png',
  RMA:'https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/960px-Real_Madrid_CF.svg.png',
  BAR:'https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/1280px-FC_Barcelona_%28crest%29.svg.png',
  ATM:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f9/Atletico_Madrid_Logo_2024.svg/960px-Atletico_Madrid_Logo_2024.svg.png',
  ATH:'https://upload.wikimedia.org/wikipedia/en/thumb/9/98/Club_Athletic_Bilbao_logo.svg/1280px-Club_Athletic_Bilbao_logo.svg.png',
  RSO:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f1/Real_Sociedad_logo.svg/1280px-Real_Sociedad_logo.svg.png',
  VIL:'https://upload.wikimedia.org/wikipedia/en/thumb/b/b9/Villarreal_CF_logo-en.svg/1280px-Villarreal_CF_logo-en.svg.png',
  BET:'https://upload.wikimedia.org/wikipedia/en/thumb/2/2f/Real_Betis_2022_logo.svg/1280px-Real_Betis_2022_logo.svg.png',
  SEV:'https://upload.wikimedia.org/wikipedia/en/thumb/3/3b/Sevilla_FC_logo.svg/1280px-Sevilla_FC_logo.svg.png',
  BAY:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/1280px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png',
  BVB:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Borussia_Dortmund_logo.svg/1280px-Borussia_Dortmund_logo.svg.png',
  B04:'https://upload.wikimedia.org/wikipedia/en/thumb/5/59/Bayer_04_Leverkusen_logo.svg/1280px-Bayer_04_Leverkusen_logo.svg.png',
  RBL:'https://upload.wikimedia.org/wikipedia/en/thumb/0/04/RB_Leipzig_2014_logo.svg/1280px-RB_Leipzig_2014_logo.svg.png',
  SGE:'https://upload.wikimedia.org/wikipedia/en/thumb/7/7e/Eintracht_Frankfurt_crest.svg/1280px-Eintracht_Frankfurt_crest.svg.png',
  VFB:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/VfB_Stuttgart_1893_Logo.svg/1280px-VfB_Stuttgart_1893_Logo.svg.png',
  SCF:'https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/SC_Freiburg_logo.svg/960px-SC_Freiburg_logo.svg.png',
  WOB:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/VfL_Wolfsburg_logo_2026.svg/1280px-VfL_Wolfsburg_logo_2026.svg.png',
  SLB:'https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/SL_Benfica_logo.svg/1280px-SL_Benfica_logo.svg.png',
  FCP:'https://upload.wikimedia.org/wikipedia/en/thumb/f/f1/FC_Porto.svg/960px-FC_Porto.svg.png',
  SCP:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Sporting_Clube_de_Portugal_2026.svg/960px-Sporting_Clube_de_Portugal_2026.svg.png',
  AJA:'https://upload.wikimedia.org/wikipedia/commons/0/0d/Logo_AFC_Ajax_%281928-1991%2C_2025-%29.png',
  PSV:'https://upload.wikimedia.org/wikipedia/en/thumb/0/05/PSV_Eindhoven.svg/1280px-PSV_Eindhoven.svg.png',
  FEY:'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Feyenoord_logo_since_2024.svg/1280px-Feyenoord_logo_since_2024.svg.png',
  CEL:'https://upload.wikimedia.org/wikipedia/en/thumb/7/71/Celtic_FC_crest.svg/1280px-Celtic_FC_crest.svg.png',
  RAN:'https://upload.wikimedia.org/wikipedia/en/thumb/4/43/Rangers_FC.svg/1280px-Rangers_FC.svg.png',
  GAL:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Galatasaray_S.K._Logo_2026_5-stars.svg/1280px-Galatasaray_S.K._Logo_2026_5-stars.svg.png',
  FEN:'https://upload.wikimedia.org/wikipedia/en/thumb/3/39/Fenerbah%C3%A7e.svg/1280px-Fenerbah%C3%A7e.svg.png',
  CBR:'https://upload.wikimedia.org/wikipedia/commons/9/97/Club_brugge.png',
  SHA:'https://upload.wikimedia.org/wikipedia/en/thumb/a/a1/FC_Shakhtar_Donetsk.svg/960px-FC_Shakhtar_Donetsk.svg.png'
};
Object.keys(CLUB_LOGOS).forEach(id=>{if(CLUB_TEAMS[id])CLUB_TEAMS[id].f=CLUB_LOGOS[id]});
const CLUB_COUNTRIES={
  MCI:'England',LIV:'England',ARS:'England',CHE:'England',MUN:'England',TOT:'England',NEW:'England',AVL:'England',BHA:'England',WHU:'England',BOU:'England',CRY:'England',BRE:'England',FUL:'England',EVE:'England',WOL:'England',NFO:'England',LEI:'England',IPS:'England',SOU:'England',
  LEE:'England',BUR:'England',SHU:'England',SUN:'England',MID:'England',WBA:'England',NCH:'England',COV:'England',WAT:'England',QPR:'England',STO:'England',HUL:'England',
  PSG:'France',OM:'France',LYO:'France',ASM:'Monaco',LIL:'France',LEN:'France',REN:'France',OGC:'France',
  INT:'Italy',ACM:'Italy',JUV:'Italy',NAP:'Italy',ROMA:'Italy',LAZ:'Italy',ATAL:'Italy',FIO:'Italy',
  RMA:'Spain',BAR:'Spain',ATM:'Spain',ATH:'Spain',RSO:'Spain',VIL:'Spain',BET:'Spain',SEV:'Spain',
  BAY:'Germany',BVB:'Germany',B04:'Germany',RBL:'Germany',SGE:'Germany',VFB:'Germany',SCF:'Germany',WOB:'Germany',
  SLB:'Portugal',FCP:'Portugal',SCP:'Portugal',AJA:'Netherlands',PSV:'Netherlands',FEY:'Netherlands',CEL:'Scotland',RAN:'Scotland',GAL:'Turkey',FEN:'Turkey',CBR:'Belgium',SHA:'Ukraine'
};
function clubCountry(id){
  return (typeof CLUB_COUNTRIES!=='undefined'&&CLUB_COUNTRIES[id])||((CLUB_TEAMS[id]&&CLUB_TEAMS[id].c)||'Other');
}
function completeClubSquad(t){
  const s=t.s||(t.s={});
  ['GK','DEF','MID','FWD'].forEach(pos=>{s[pos]=Array.isArray(s[pos])?s[pos]:[]});
}
Object.keys(CLUB_TEAMS).forEach(id=>{CLUB_TEAMS[id]._club=true;completeClubSquad(CLUB_TEAMS[id])});
function isClubTeam(id){return !!(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[id])||!!(T[id]&&T[id]._club)}
function clubResolve(id){return CLUB_TEAMS[id]?{...CLUB_TEAMS[id]}:null}
function teamDisplayCode(id){
  if(!id)return 'TBD';
  const s=String(id);
  if(!(typeof isClubTeam==='function'&&isClubTeam(s)))return s;
  const t=(typeof T!=='undefined'&&T[s])||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[s])||{};
  let base=String(t.n||s)
    .replace(/\b(AFC|FC|CF|SC|AC|BC|CP|SV|SK|FK)\b/gi,'')
    .replace(/\b(Football Club|Club de Futbol|Calcio|United|City|Town|County)\b/gi,'')
    .replace(/[^A-Za-z0-9]/g,'');
  if(base.length<2)base=s.replace(/[^A-Za-z0-9]/g,'');
  return (base.slice(0,3)||s.slice(0,3)).toUpperCase();
}

// Pool for the guest-swap modal (id + team object), sorted by rating.
function plTeamsPool(){
  return Object.keys(CLUB_TEAMS).map(id=>({id,t:CLUB_TEAMS[id]}))
    .sort((a,b)=>((b.t.a+b.t.m+b.t.d)-(a.t.a+a.t.m+a.t.d)));
}
// Resolve a code to a PL club team object (used by swapTeam / save-load).
function plResolve(id){return clubResolve(id);}

// Real individual OVRs for every Premier League player above (EA FC-style), keyed by the exact
// squad name. Merged into STAR_OVR below so playerOvrEstimate/pickBestXI/showTeam use them
// instead of team-level guesses — and so name-spelling mismatches with EA_FC_OVR don't matter.
const PL_OVR={
  Ederson:88,"Stefan Ortega":79,"Ruben Dias":88,"Josko Gvardiol":84,"Kyle Walker":82,"Nathan Ake":82,"John Stones":84,"Manuel Akanji":83,Rodri:91,"Kevin De Bruyne":88,"Bernardo Silva":87,"Mateo Kovacic":84,"Ilkay Gundogan":84,"Erling Haaland":91,"Phil Foden":88,"Jeremy Doku":82,Savinho:79,
  Alisson:89,"Caoimhin Kelleher":78,"Virgil van Dijk":89,"Ibrahima Konate":84,"Trent Alexander-Arnold":87,"Andrew Robertson":85,"Jarell Quansah":76,"Alexis Mac Allister":86,"Dominik Szoboszlai":84,"Ryan Gravenberch":82,"Curtis Jones":80,"Mohamed Salah":89,"Luis Diaz":85,"Diogo Jota":84,"Cody Gakpo":83,"Darwin Nunez":82,
  "David Raya":85,Neto:78,"William Saliba":87,"Gabriel Magalhaes":86,"Ben White":84,"Jurrien Timber":82,"Riccardo Calafiori":81,"Declan Rice":87,"Martin Odegaard":88,"Kai Havertz":84,Jorginho:82,"Thomas Partey":83,"Bukayo Saka":88,"Gabriel Martinelli":84,"Gabriel Jesus":83,"Leandro Trossard":83,
  "Robert Sanchez":81,"Filip Jorgensen":76,"Levi Colwill":82,"Wesley Fofana":82,"Marc Cucurella":82,"Reece James":84,"Malo Gusto":79,"Benoit Badiashile":79,"Enzo Fernandez":85,"Moises Caicedo":85,"Cole Palmer":86,"Romeo Lavia":79,"Nicolas Jackson":80,"Christopher Nkunku":83,"Pedro Neto":82,"Noni Madueke":79,
  "Andre Onana":84,"Altay Bayindir":74,"Lisandro Martinez":84,"Matthijs de Ligt":85,"Diogo Dalot":82,"Noussair Mazraoui":81,"Luke Shaw":82,"Leny Yoro":78,"Bruno Fernandes":88,Casemiro:85,"Kobbie Mainoo":79,"Manuel Ugarte":80,"Mason Mount":80,"Rasmus Hojlund":80,"Marcus Rashford":84,"Alejandro Garnacho":81,"Amad Diallo":77,
  "Guglielmo Vicario":84,"Fraser Forster":76,"Cristian Romero":87,"Micky van de Ven":83,"Destiny Udogie":82,"Pedro Porro":83,"Radu Dragusin":77,"James Maddison":84,"Yves Bissouma":82,"Pape Matar Sarr":80,"Rodrigo Bentancur":82,"Dejan Kulusevski":84,"Son Heung-min":87,"Dominic Solanke":82,"Brennan Johnson":79,"Timo Werner":80,
  "Nick Pope":83,"Martin Dubravka":77,"Sven Botman":83,"Fabian Schar":83,"Kieran Trippier":83,"Dan Burn":79,"Tino Livramento":78,"Bruno Guimaraes":87,"Sandro Tonali":84,Joelinton:82,"Sean Longstaff":77,"Alexander Isak":85,"Anthony Gordon":83,"Harvey Barnes":80,"Jacob Murphy":77,
  "Emiliano Martinez":86,"Robin Olsen":74,"Ezri Konsa":82,"Pau Torres":83,"Tyrone Mings":80,"Matty Cash":80,"Lucas Digne":80,"Youri Tielemans":83,"John McGinn":82,"Boubacar Kamara":83,"Morgan Rogers":78,"Leon Bailey":81,"Ollie Watkins":85,"Jhon Duran":78,"Marco Asensio":83,
  "Bart Verbruggen":79,"Jason Steele":74,"Lewis Dunk":82,"Jan Paul van Hecke":79,"Pervis Estupinan":82,"Tariq Lamptey":76,"Joel Veltman":78,"Carlos Baleba":79,"Yasin Ayari":74,"Kaoru Mitoma":83,"Simon Adingra":78,"Georginio Rutter":79,"Danny Welbeck":78,"Joao Pedro":80,"Julio Enciso":77,
  "Alphonse Areola":82,"Lukasz Fabianski":76,"Kurt Zouma":80,"Max Kilman":80,"Emerson Palmieri":80,"Aaron Wan-Bissaka":79,"Nayef Aguerd":80,"Lucas Paqueta":84,"Edson Alvarez":82,"Tomas Soucek":80,"Mohammed Kudus":83,"Guido Rodriguez":81,"Michail Antonio":76,"Jarrod Bowen":83,"Niclas Fullkrug":80,
  "Kepa Arrizabalaga":80,"Illia Zabarnyi":80,"Marcos Senesi":79,"Milos Kerkez":79,"Adam Smith":75,"Dean Huijsen":77,"Ryan Christie":77,"Lewis Cook":76,"Tyler Adams":78,"Justin Kluivert":78,"Marcus Tavernier":77,"Antoine Semenyo":79,Evanilson:79,"Dango Ouattara":77,
  "Dean Henderson":79,"Marc Guehi":82,"Maxence Lacroix":78,"Joachim Andersen":80,"Tyrick Mitchell":78,"Daniel Munoz":78,"Adam Wharton":79,"Will Hughes":75,"Eberechi Eze":82,"Daichi Kamada":79,"Jefferson Lerma":78,"Jean-Philippe Mateta":79,"Ismaila Sarr":78,"Odsonne Edouard":76,
  "Mark Flekken":79,"Nathan Collins":78,"Ethan Pinnock":77,"Kristoffer Ajer":76,"Aaron Hickey":76,"Rico Henry":77,"Christian Norgaard":78,"Vitaly Janelt":76,"Mathias Jensen":77,"Mikkel Damsgaard":77,"Bryan Mbeumo":82,"Yoane Wissa":80,"Kevin Schade":76,
  "Bernd Leno":82,"Calvin Bassey":77,"Issa Diop":76,"Antonee Robinson":80,"Timothy Castagne":79,"Kenny Tete":77,"Sasa Lukic":78,"Harrison Reed":75,"Andreas Pereira":78,"Emile Smith Rowe":77,"Alex Iwobi":79,"Raul Jimenez":78,"Rodrigo Muniz":77,"Adama Traore":77,
  "Jordan Pickford":84,"James Tarkowski":80,"Jarrad Branthwaite":80,"Vitalii Mykolenko":77,"Ashley Young":73,"Michael Keane":76,"Idrissa Gueye":78,"James Garner":75,"Abdoulaye Doucoure":78,"Dwight McNeil":78,"Jack Harrison":76,"Dominic Calvert-Lewin":78,Beto:75,"Iliman Ndiaye":77,
  "Jose Sa":80,"Craig Dawson":76,"Toti Gomes":76,"Rayan Ait-Nouri":79,"Nelson Semedo":79,"Yerson Mosquera":72,"Joao Gomes":80,"Mario Lemina":79,Andre:79,"Pablo Sarabia":78,"Goncalo Guedes":78,"Matheus Cunha":83,"Jorgen Strand Larsen":76,"Hwang Hee-chan":78,
  "Matz Sels":79,Murillo:80,"Nikola Milenkovic":80,"Neco Williams":76,"Ola Aina":77,Morato:74,"Elliot Anderson":77,"Ryan Yates":74,"Morgan Gibbs-White":81,"Anthony Elanga":78,"Callum Hudson-Odoi":77,"Chris Wood":78,"Taiwo Awoniyi":76,"Ramon Sosa":73,
  "Mads Hermansen":76,"Wout Faes":77,"Conor Coady":75,"James Justin":76,"Ricardo Pereira":77,"Victor Kristiansen":74,"Wilfred Ndidi":80,"Harry Winks":76,"Bilal El Khannouss":75,"Facundo Buonanotte":75,"Abdul Fatawu":75,"Jamie Vardy":77,"Patson Daka":75,"Stephy Mavididi":75,
  "Arijanet Muric":75,"Dara O'Shea":74,"Jacob Greaves":71,"Leif Davis":74,"Harry Clarke":70,"Axel Tuanzebe":70,"Sam Morsy":73,"Jens Cajuste":74,"Kalvin Phillips":76,"Omari Hutchinson":73,"Jack Clarke":74,"Liam Delap":74,"George Hirst":70,"Nathan Broadhead":72,
  "Aaron Ramsdale":79,"Jan Bednarek":75,"Taylor Harwood-Bellis":73,"Kyle Walker-Peters":76,"Yukinari Sugawara":74,"Jack Stephens":72,"Flynn Downes":73,"Will Smallbone":72,"Mateus Fernandes":73,"Adam Lallana":73,"Joe Aribo":73,"Cameron Archer":74,"Ben Brereton Diaz":74,"Tyler Dibling":71
};
// Merge into the global overall-rating table (loaded after players.js so STAR_OVR exists).
if(typeof STAR_OVR!=='undefined')Object.assign(STAR_OVR,PL_OVR);
