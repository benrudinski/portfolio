// ═══════════════════════════════════════════════════════════════
// MULTI-EDITION PLAYER PROGRESSION (persistent, evolving world)
// Every player has age / overall / potential. Advancing editions ages
// players, retires veterans, and brings through new youth — so squads
// (and team ratings, derived from them) evolve over time, and small
// nations can develop a superstar. Persists across sessions.
// ═══════════════════════════════════════════════════════════════
const WORLD_KEY='wcsim_world_v10';
let world=null; // {snapshots:{year:{players:{code:[..]},ratings:{code:{a,m,d}}}}, maxYear}

const PF_FIRST=["Liam","Mateo","Noah","Lucas","Diego","Adam","Leo","Hugo","Ethan","Marco","Andre","Youssef","Kenji","Tariq","Ivan","Felix","Omar","Sami","Bruno","Carlos","Mohamed","Daniel","Viktor","Luka","Sven","Pavel","Kofi","Jamal","Nico","Rafael","Aleksandr","Thabo","Hiro","Min-jun","Ali","Juan","Pedro","Stefan","Emre","Mads","Gabriel","Mehdi","Dani","Kai","Tom"];
const PF_LAST=["Silva","Jensen","Kovac","Mensah","Yilmaz","Tanaka","Okafor","Moreau","Rossi","Nakamura","Andersen","Diallo","Hassan","Popov","Costa","Fernandez","Schmidt","Nguyen","Haddad","Bauer","Larsson","Ferreira","Kone","Dlamini","Reyes","Vidic","Suzuki","Park","Khan","Mwangi","Becker","Marin","Ortega","Sato","Ivanov","Boateng","Ramos","Novak","Petrov","Lindgren","Mendez","Traore","Abbas","Olsen","Marquez"];
function pIrnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pClamp(v){return Math.max(10,Math.min(99,Math.round(v)))}
const PLACEHOLDER=/^(Forward|Midfielder|Defender|Goalkeeper) \d+$/;

// Large curated regional name pools (authentic per confederation) for deep variety.
const REGION_NAMES={
  UEFA:{first:["Lukas","Florian","Marco","Tomas","Andrei","Niklas","Mateusz","Stefan","Lars","Pierre","Antoine","Matteo","Sergio","Diego","Kacper","Viktor","Janne","Nikola","Dimitri","Henrik","Ruben","Felix","Emil","Joren","Ivan","Pavel","Milan","Goran","Aleksander","Kasper","Bjorn","Theo","Hugo","Mathis","Leon","Finn","Oliver","Sebastian","Daniel","Marek","Jonas","Dawid","Aron","Cristian","Adrien","Lorenzo","Gennaro","Kristoffer","Roman","Yannick","Anton","Luca","Mario","Sander","Karim","Tobias"],last:["Muller","Schneider","Kowalski","Novak","Horvat","Petrov","Andersson","Nielsen","Bianchi","Romano","Garcia","Fernandez","Dubois","Lefebvre","Rossi","Ferrari","Costa","Silva","Jansen","Visser","Kovac","Markovic","Popovic","Nowak","Wojcik","Lindqvist","Bergstrom","Virtanen","Korhonen","O'Brien","Walsh","Murphy","Schmidt","Weber","Fischer","Hoffmann","Moreau","Laurent","Esposito","Conti","Lopez","Martin","Sanchez","Janssen","De Vries","Sokolov","Ivanov","Hansen","Larsen","Eriksson","Kuznetsov","Vidal","Toth","Nagy","Becker","Klein"]},
  CONMEBOL:{first:["Santiago","Mateo","Thiago","Lucas","Bruno","Gabriel","Matias","Joaquin","Facundo","Agustin","Rodrigo","Felipe","Emanuel","Cristian","Nicolas","Diego","Alejandro","Maximiliano","Lautaro","Gonzalo","Vinicius","Rafael","Eduardo","Marcelo","Carlos","Andres","Sebastian","Ivan","Juan","Pedro","Renato","Everton","Luiz","Joao","Ezequiel","Franco","Tomas","Benjamin","Kevin","Brian","Enzo","Julian","Cristobal","Rodrigo","Wesley"],last:["Silva","Santos","Oliveira","Souza","Pereira","Gomez","Rodriguez","Fernandez","Lopez","Martinez","Gonzalez","Diaz","Sanchez","Romero","Torres","Ramirez","Flores","Benitez","Acosta","Cardozo","Suarez","Vargas","Castro","Rojas","Medina","Caceres","Quintero","Moreno","Herrera","Nunez","Almeida","Ribeiro","Carvalho","Barbosa","Correa","Ferreira","Lima","Costa","Araujo","Mendoza","Paredes","Cabrera","Aguilar","Ortiz","Velazquez"]},
  CONCACAF:{first:["Jose","Luis","Carlos","Miguel","Roberto","Jesus","Marco","Diego","Edwin","Bryan","Kevin","Anthony","Tyler","Aaron","Damion","Andre","Devon","Jamal","Romario","Khaleem","Jonathan","Cyle","Brandon","Sebastian","Orbelin","Hirving","Raul","Joel","Cecilio","Ismael","Tajon","Liam","Mark","Shamar","Dwayne","Leon","Daniel","Emmanuel","Alphonso","Gerardo","Cesar","Ronald","Marvin"],last:["Hernandez","Martinez","Gonzalez","Rodriguez","Perez","Lopez","Ramirez","Flores","Vasquez","Reyes","Campbell","Brown","Thomas","Williams","Francis","Lawrence","Bailey","Antonio","Powell","Davies","Larin","Hoilett","Buchanan","Escobar","Carrasquilla","Murillo","Quioto","Lozano","Jimenez","Dominguez","Castillo","Aguilar","Blake","Gordon","Nelson","Charles","Joseph","Pierre","Saint-Louis","Rosales","Calderon","Watson","Mitchell"]},
  AFC:{first:["Takumi","Sho","Ren","Haruki","Daiki","Min-jun","Ji-ho","Seung-woo","Dong-hyun","Ali","Mohammed","Hassan","Omar","Khalid","Saeed","Yusuf","Reza","Amir","Mehdi","Arman","Akira","Kaito","Hiroto","Jin","Wei","Hao","Chen","Anh","Minh","Surya","Aditya","Arjun","Rahul","Somchai","Adib","Faiz","Hadi","Karim","Tariq","Salman","Kenji","Riku","Tao","Bao","Naoki"],last:["Tanaka","Suzuki","Watanabe","Yamamoto","Nakamura","Kim","Lee","Park","Choi","Jung","Al-Ahmadi","Al-Dosari","Al-Harbi","Hosseini","Rezaei","Karimi","Ahmadi","Nguyen","Tran","Pham","Wang","Zhang","Liu","Sharma","Singh","Kumar","Patel","Rahman","Hassan","Saleh","Abdullah","Ismail","Ito","Kato","Yoshida","Sato","Kobayashi","Al-Mutairi","Ng","Tan","Lim","Cho","Kang","Faramarzi"]},
  CAF:{first:["Mohamed","Ahmed","Youssef","Karim","Ismael","Sadio","Kalidou","Riyad","Achraf","Hakim","Thomas","Kwame","Kofi","Emmanuel","Samuel","Victor","Ibrahim","Moussa","Cheikh","Pape","Sekou","Yves","Serge","Franck","Bertrand","Wilfried","Odion","Joel","Percy","Themba","Bongani","Sipho","Ayoub","Nayef","Bilal","Aziz","Habib","Lamine","Boubacar","Demba","Stephane","Christian","Aaron","Nicolas"],last:["Diallo","Traore","Kone","Toure","Diop","Ndiaye","Cisse","Mensah","Owusu","Asante","Boateng","Adebayo","Okafor","Eze","Osei","Dlamini","Nkosi","Khumalo","Ben Ali","El Amrani","Hakimi","Sarr","Mane","Camara","Bamba","Mwamba","Kabamba","Obi","Sane","Aubameyang","Zaha","Partey","Mendy","Gueye","Koulibaly","Salah","Mahrez","Ziyech","Bounou","Tau","Modise","Onana","Wague","Fofana"]},
  OFC:{first:["Tama","Kauri","Manu","Sione","Viliami","Tevita","Roy","Chris","Liberato","Marco","Sarpreet","Bill","Justin","Kosta","Alex","Noah","Elijah","Logan","Ben","Matthew","Joe","Sam","Tyler","Dane","Storm","Clayton","Gagame","Raphael","Benjamin","Micah","Brian","Tony","Jean","Fenedy","Jonathan","Mickael","Ricky","Setareki","Iosefo","Atta"],last:["Wood","Bell","Garbett","Stamenic","Cacace","Bindon","Smith","Just","Rufer","Barbarouses","Waine","Kaltack","Lea'i","Feni","Totori","Nawo","Pijnaker","Ingham","Krishna","Nalaubu","Hughes","Verevou","Tehau","Bourebare","Tihoni","Aitamai","Gope-Fenepej","Roine","Wakanumune","Sapo","Maeke","Tangis","Soromon","Singh","Lameko","Vaeau","Tovia","Berg","Kai","Daniel"]}
};

// Curated per-country name pools (authentic first + last names) — the primary source (70%).
const COUNTRY_NAMES={
BRA:{first:["Gabriel","Lucas","Bruno","Matheus","Rafael","Thiago","Felipe","Rodrigo","Pedro","Joao","Caio","Gustavo","Eduardo","Murilo","Igor","Wesley","Andre","Diego","Leonardo","Vitor"],last:["Silva","Santos","Souza","Oliveira","Lima","Costa","Pereira","Almeida","Ribeiro","Carvalho","Gomes","Martins","Rocha","Barbosa","Araujo","Cardoso","Nascimento","Moraes","Teixeira","Fernandes"]},
ARG:{first:["Lionel","Lautaro","Julian","Enzo","Santiago","Nicolas","Alejandro","Gonzalo","Franco","Tomas","Joaquin","Matias","Agustin","Facundo","Cristian","Emiliano","Nahuel","Lucas","Ezequiel","Ignacio"],last:["Martinez","Fernandez","Gonzalez","Rodriguez","Lopez","Garcia","Perez","Sosa","Romero","Alvarez","Gomez","Diaz","Acosta","Benitez","Medina","Ortiz","Paredes","Molina","Ruiz","Aguero"]},
URU:{first:["Federico","Luis","Diego","Rodrigo","Nicolas","Sebastian","Maximiliano","Facundo","Matias","Gaston","Nahitan","Giorgian","Brian","Agustin","Santiago","Manuel","Cristian","Ronald","Mathias","Jonathan"],last:["Suarez","Nunez","Valverde","Gimenez","Araujo","Bentancur","Pellistri","Cavani","Rochet","Olivera","Vecino","Torreira","Caceres","Coates","Vina","Gomez","Rodriguez","Fernandez","Cabrera","Pereiro"]},
COL:{first:["James","Luis","Juan","Davinson","Jhon","Rafael","Daniel","Wilmar","Yerry","Duvan","Radamel","Santiago","Johan","Kevin","Carlos","Andres","Sebastian","Mateo","Jorge","Camilo"],last:["Rodriguez","Diaz","Cuadrado","Sanchez","Mina","Borja","Munoz","Lerma","Arias","Cordoba","Ospina","Mojica","Uribe","Falcao","Quintero","Zapata","Bacca","Murillo","Lucumi","Carrascal"]},
MEX:{first:["Hirving","Raul","Santiago","Edson","Cesar","Carlos","Jesus","Luis","Andres","Diego","Orbelin","Roberto","Alexis","Uriel","Erik","Jorge","Israel","Johan","Gerardo","Hector"],last:["Lozano","Jimenez","Gimenez","Alvarez","Montes","Rodriguez","Vega","Romo","Pineda","Sanchez","Antuna","Alvarado","Chavez","Gutierrez","Sepulveda","Arteaga","Reyes","Vasquez","Huerta","Gallardo"]},
USA:{first:["Christian","Weston","Tyler","Gio","Brenden","Tim","Yunus","Folarin","Ricardo","Sergino","Antonee","Chris","Matt","Josh","Gianluca","Malik","Cameron","Kevin","Joe","Auston"],last:["Pulisic","McKennie","Adams","Reyna","Aaronson","Weah","Musah","Balogun","Pepi","Dest","Robinson","Richards","Turner","Sargent","Busio","Tillman","Scally","Wright","Morris","Ream"]},
CAN:{first:["Alphonso","Jonathan","Cyle","Stephen","Tajon","Ismael","Liam","Sam","Richie","Derek","Moise","Alistair","Dayne","Jacob","Tani","Theo","Mark-Anthony","Jacen","Kamal","Lucas"],last:["Davies","David","Larin","Eustaquio","Buchanan","Kone","Osorio","Millar","Adekugbe","Laryea","Cornelius","Bombito","Johnston","Shaffelburg","Oluwaseyi","Corbeanu","Kaye","Miller","Hoilett","Crepeau"]},
ENG:{first:["Harry","Jude","Phil","Bukayo","Marcus","Cole","Declan","Jordan","Trent","John","Kyle","Reece","Mason","Jack","Ollie","Conor","James","Jarrod","Anthony","Levi"],last:["Kane","Bellingham","Foden","Saka","Rashford","Palmer","Rice","Henderson","Stones","Walker","James","Mount","Grealish","Watkins","Maddison","Gallagher","Bowen","Gordon","Shaw","Guehi"]},
FRA:{first:["Kylian","Antoine","Ousmane","Aurelien","Theo","Jules","William","Ibrahima","Marcus","Randal","Adrien","Kingsley","Olivier","Dayot","Mike","Bradley","Warren","Youssouf","Christopher","Lucas"],last:["Mbappe","Griezmann","Dembele","Tchouameni","Camavinga","Hernandez","Kounde","Saliba","Konate","Thuram","Rabiot","Coman","Giroud","Upamecano","Maignan","Barcola","Fofana","Nkunku","Zaire-Emery","Cherki"]},
ESP:{first:["Pedri","Gavi","Rodri","Lamine","Nico","Dani","Alvaro","Mikel","Fabian","Marco","Ferran","Unai","Aymeric","Pau","Pedro","Sergio","Fermin","Martin","Joselu","Ayoze"],last:["Gonzalez","Garcia","Yamal","Williams","Olmo","Morata","Oyarzabal","Ruiz","Asensio","Torres","Simon","Laporte","Cubarsi","Porro","Busquets","Lopez","Zubimendi","Merino","Perez","Cucurella"]},
GER:{first:["Jamal","Florian","Kai","Joshua","Leroy","Ilkay","Antonio","Niclas","Serge","Leon","Thomas","Robin","Pascal","Maximilian","Deniz","Benjamin","David","Julian","Marc","Nico"],last:["Musiala","Wirtz","Havertz","Kimmich","Sane","Gundogan","Rudiger","Fullkrug","Gnabry","Goretzka","Muller","Gross","Mittelstadt","Undav","Henrichs","Raum","Brandt","Tah","Schlotterbeck","Neuer"]},
ITA:{first:["Federico","Nicolo","Sandro","Gianluigi","Alessandro","Giovanni","Davide","Lorenzo","Mateo","Giacomo","Riccardo","Bryan","Matteo","Andrea","Manuel","Stephan","Moise","Destiny","Samuele","Nicola"],last:["Chiesa","Barella","Tonali","Donnarumma","Bastoni","Di Lorenzo","Frattesi","Pellegrini","Retegui","Raspadori","Calafiori","Cristante","Politano","Dimarco","Locatelli","Scamacca","Kean","Udogie","Ricci","Buongiorno"]},
POR:{first:["Cristiano","Bruno","Bernardo","Rafael","Joao","Diogo","Ruben","Goncalo","Vitinha","Nuno","Pedro","Francisco","Otavio","Antonio","Danilo","Geovany","Nelson","Tiago","Goncalo","Renato"],last:["Ronaldo","Fernandes","Silva","Leao","Felix","Dias","Cancelo","Ramos","Neves","Mendes","Neto","Inacio","Costa","Conceicao","Dalot","Pereira","Semedo","Palhinha","Trincao","Vitinha"]},
NED:{first:["Virgil","Frenkie","Cody","Memphis","Nathan","Denzel","Tijjani","Xavi","Jeremie","Donyell","Wout","Bart","Stefan","Jurrien","Micky","Joey","Teun","Lutsharel","Jorrel","Quilindschy"],last:["van Dijk","de Jong","Gakpo","Depay","Ake","Dumfries","Reijnders","Simons","Frimpong","Malen","Weghorst","Verbruggen","de Vrij","Timber","van de Ven","Veerman","Koopmeiners","Geertruida","Hato","Hartman"]},
BEL:{first:["Kevin","Romelu","Jeremy","Youri","Leandro","Amadou","Dodi","Wout","Thibaut","Arthur","Timothy","Zeno","Charles","Lois","Maxim","Orel","Aster","Johan","Thomas","Koen"],last:["De Bruyne","Lukaku","Doku","Tielemans","Trossard","Onana","Lukebakio","Faes","Courtois","Theate","Castagne","Debast","De Ketelaere","Openda","De Cuyper","Mangala","Vanaken","Bakayoko","Meunier","Casteels"]},
CRO:{first:["Luka","Mateo","Josko","Ivan","Marcelo","Andrej","Mario","Borna","Josip","Marko","Dominik","Martin","Lovro","Nikola","Petar","Ante","Bruno","Igor","Kristijan","Dejan"],last:["Modric","Kovacic","Gvardiol","Perisic","Brozovic","Kramaric","Pasalic","Sosa","Juranovic","Livaja","Livakovic","Sucic","Majer","Budimir","Vlasic","Stanisic","Erlic","Petkovic","Baturina","Sutalo"]},
SRB:{first:["Dusan","Aleksandar","Sergej","Filip","Nemanja","Luka","Andrija","Strahinja","Sasa","Vanja","Predrag","Ivan","Lazar","Marko","Stefan","Veljko","Mihailo","Nikola","Uros","Bogdan"],last:["Vlahovic","Mitrovic","Milinkovic-Savic","Kostic","Gudelj","Jovic","Zivkovic","Pavlovic","Tadic","Lukic","Milenkovic","Babic","Samardzic","Maksimovic","Veljkovic","Ilic","Rajkovic","Birmancevic","Lazovic","Mladenovic"]},
POL:{first:["Robert","Piotr","Wojciech","Jakub","Sebastian","Karol","Bartosz","Przemyslaw","Kamil","Krzysztof","Damian","Lukasz","Pawel","Michal","Adam","Jan","Tomasz","Arkadiusz","Nicola","Mateusz"],last:["Lewandowski","Zielinski","Szczesny","Kiwior","Zalewski","Szymanski","Swiderski","Bednarek","Frankowski","Grosicki","Piatek","Skoras","Moder","Krychowiak","Glik","Dawidowicz","Walukiewicz","Slisz","Buksa","Cash"]},
TUR:{first:["Hakan","Arda","Kenan","Kerem","Baris","Ferdi","Merih","Orkun","Cengiz","Yusuf","Salih","Zeki","Abdulkadir","Irfan","Altay","Ugurcan","Samet","Kaan","Bertug","Semih"],last:["Calhanoglu","Guler","Yildiz","Akturkoglu","Yilmaz","Kadioglu","Demiral","Kokcu","Under","Yazici","Ozcan","Celik","Omur","Can","Bayindir","Cakir","Akaydin","Ayhan","Yildirim","Kilicsoy"]},
SUI:{first:["Granit","Manuel","Breel","Xherdan","Remo","Denis","Fabian","Dan","Ricardo","Silvan","Noah","Yann","Gregor","Michel","Ruben","Zeki","Cedric","Renato","Vincent","Leonidas"],last:["Xhaka","Akanji","Embolo","Shaqiri","Freuler","Zakaria","Rieder","Ndoye","Rodriguez","Widmer","Okafor","Sommer","Kobel","Aebischer","Vargas","Amdouni","Zuber","Steffen","Sierro","Stergiou"]},
DEN:{first:["Christian","Pierre-Emile","Rasmus","Joakim","Andreas","Simon","Victor","Kasper","Thomas","Jonas","Mikkel","Jacob","Morten","Anders","Mathias","Yussuf","Alexander","Pierre","Robert","Jannik"],last:["Eriksen","Hojbjerg","Hojlund","Maehle","Christensen","Kjaer","Nelsson","Schmeichel","Delaney","Wind","Damsgaard","Hjulmand","Dolberg","Andersen","Poulsen","Bah","Jensen","Vestergaard","Norgaard","Olsen"]},
SWE:{first:["Alexander","Viktor","Dejan","Emil","Anthony","Victor","Isak","Mattias","Robin","Ludwig","Gustav","Jesper","Albin","Yasin","Lucas","Daniel","Joel","Hjalmar","Sebastian","Carl"],last:["Isak","Gyokeres","Kulusevski","Forsberg","Elanga","Lindelof","Svanberg","Olsen","Quaison","Augustinsson","Karlsson","Ayari","Bergvall","Nilsson","Hien","Cajuste","Holm","Larsson","Johansson","Krafth"]},
NOR:{first:["Erling","Martin","Alexander","Sander","Fredrik","Antonio","Oscar","Kristoffer","Julian","Leo","Mohamed","Jorgen","Patrick","Birger","Morten","Stefan","Aron","Hakon","Marcus","Andreas"],last:["Haaland","Odegaard","Sorloth","Berge","Aursnes","Nusa","Bobb","Ajer","Ryerson","Ostigard","Elyounoussi","Berg","Meling","Thorstvedt","Strandberg","Donnum","Nyland","Pedersen","Hanche-Olsen","King"]},
SCO:{first:["Andy","Scott","John","Billy","Kieran","Che","Lyndon","Ryan","Stuart","Grant","Callum","Lewis","Anthony","Jack","Aaron","Nathan","Angus","Greg","Tommy","Ben"],last:["Robertson","McTominay","McGinn","Gilmour","Tierney","Adams","Dykes","Christie","Armstrong","Hanley","McGregor","Ferguson","Ralston","Hendry","Hickey","Patterson","Gunn","Taylor","Conway","Doak"]},
AUS:{first:["Mathew","Harry","Aaron","Jackson","Riley","Connor","Craig","Mitchell","Jamie","Awer","Cameron","Nathaniel","Kye","Aziz","Alessandro","Keanu","Jordan","Martin","Adam","Sam"],last:["Ryan","Souttar","Mooy","Irvine","McGree","Metcalfe","Goodwin","Duke","Maclaren","Mabil","Devlin","Atkinson","Rowles","Behich","Circati","Baccus","Boyle","Taggart","Karacic","Tilio"]},
JPN:{first:["Takefusa","Wataru","Ritsu","Kaoru","Daichi","Hidemasa","Junya","Ao","Takumi","Ayase","Daizen","Koki","Hiroki","Ko","Takehiro","Reo","Kyogo","Yukinari","Seiya","Shogo"],last:["Kubo","Endo","Doan","Mitoma","Kamada","Morita","Ito","Tanaka","Minamino","Ueda","Maeda","Ogawa","Itakura","Tomiyasu","Hatate","Furuhashi","Sugawara","Nakamura","Taniguchi","Machida"]},
KOR:{first:["Heung-min","Kang-in","Min-jae","Jae-sung","Woo-young","In-beom","Seung-ho","Young-gwon","Ui-jo","Tae-hwan","Gue-sung","Chang-hoon","Moon-hwan","Jin-su","Jun-ho","Hyeon-gyu","Jae-ik","Sang-ho","Min-kyu","Seung-gyu"],last:["Son","Lee","Kim","Hwang","Hong","Jung","Park","Cho","Kwon","Bae","Paik","Seol","Kang","Na","Yang","Joo","Oh","Koo","Jeong","Cho"]},
KSA:{first:["Salem","Firas","Saleh","Mohamed","Abdullah","Salman","Sami","Nasser","Hassan","Yasser","Saud","Ali","Abdulelah","Feras","Hattan","Khalid","Riyadh","Fahad","Sultan","Ayman"],last:["Al-Dawsari","Al-Brikan","Al-Shehri","Kanno","Al-Owais","Al-Faraj","Al-Najei","Al-Amri","Tambakti","Al-Shahrani","Abdulhamid","Al-Malki","Bahebri","Al-Hamdan","Asiri","Ghareeb","Madu","Al-Bulaihi","Sharahili","Al-Aboud"]},
IRN:{first:["Mehdi","Sardar","Alireza","Saman","Karim","Ramin","Ehsan","Saeid","Shoja","Ali","Hossein","Milad","Omid","Morteza","Majid","Vahid","Ahmad","Kaveh","Allahyar","Mohammad"],last:["Taremi","Azmoun","Jahanbakhsh","Ghoddos","Ansarifard","Rezaeian","Hajsafi","Torabi","Ezatolahi","Gholizadeh","Kanaani","Mohammadi","Noorollahi","Pouraliganji","Hosseini","Amiri","Rezaei","Sayyadmanesh","Karimi","Beiranvand"]},
MAR:{first:["Achraf","Hakim","Sofyan","Youssef","Azzedine","Noussair","Nayef","Yassine","Romain","Bilal","Abde","Selim","Amine","Ilias","Brahim","Walid","Ayoub","Soufiane","Chadi","Eliesse"],last:["Hakimi","Ziyech","Amrabat","En-Nesyri","Ounahi","Mazraoui","Aguerd","Bounou","Saiss","El Khannouss","Ezzalzouli","Amallah","Harit","Chair","Diaz","Cheddira","El Kaabi","Rahimi","Riad","Ben Seghir"]},
SEN:{first:["Sadio","Kalidou","Edouard","Idrissa","Ismaila","Nampalys","Pape","Boulaye","Nicolas","Krepin","Habib","Lamine","Iliman","Abdou","Formose","Moussa","Pathe","Cheikhou","Fode","Seny"],last:["Mane","Koulibaly","Mendy","Gueye","Sarr","Diatta","Jackson","Diallo","Camara","Ndiaye","Dia","Niang","Ciss","Sabaly","Jakobs","Diedhiou","Kouyate","Ballo-Toure","Gomis","Dieng"]},
NGA:{first:["Victor","Ademola","Samuel","Wilfred","Alex","Kelechi","Calvin","William","Moses","Frank","Kenneth","Terem","Bright","Ola","Semi","Raphael","Paul","Cyriel","Taiwo","Joe"],last:["Osimhen","Lookman","Chukwueze","Ndidi","Iwobi","Iheanacho","Bassey","Troost-Ekong","Simon","Aribo","Onyeka","Omeruo","Moffi","Osayi-Samuel","Aina","Ajayi","Onyedika","Onuachu","Dessers","Awoniyi"]},
EGY:{first:["Mohamed","Omar","Mostafa","Emam","Ahmed","Ibrahim","Akram","Hamdi","Mahmoud","Ramadan","Abdallah","Karim","Mohanad","Tarek","Marwan","Amr","Hossam","Mohammed","Trezeguet","Zizo"],last:["Salah","Marmoush","Mohamed","Hamed","Ashour","Hegazi","Adel","Tawfik","Fattouh","Hamdy","Sobhi","El Said","Fathi","Lasheen","Attia","El Solia","Hassan","Abdelmonem","Saad","Elneny"]},
CMR:{first:["Andre-Frank","Vincent","Karl","Bryan","Andre","Christian","Olivier","Collins","Jean-Charles","Nouhou","Martin","James","Frank","Georges","Jerome","Enzo","Carlos","Pierre","Moumi","Samuel"],last:["Zambo Anguissa","Aboubakar","Toko Ekambi","Mbeumo","Choupo-Moting","Onana","Bassogog","Ntcham","Fai","Castelletto","Tolo","Hongla","Magri","Mandjeck","Onguene","Ebosse","Baleba","Kunde","Ngamaleu","Wooh"]},
CIV:{first:["Sebastien","Franck","Nicolas","Simon","Wilfried","Serge","Ibrahim","Max","Jean-Philippe","Evan","Odilon","Ousmane","Hamed","Christian","Amad","Seko","Oumar","Cheick","Emmanuel","Yahia"],last:["Haller","Kessie","Pepe","Adingra","Singo","Aurier","Sangare","Gradel","Ndicka","Kossounou","Diomande","Traore","Kouame","Diallo","Fofana","Bayo","Doumbia","Boga","Gbamin","Konan"]},
ALG:{first:["Riyad","Ismael","Said","Youcef","Aissa","Ramy","Rayan","Houssem","Sofiane","Adam","Islam","Baghdad","Andy","Amine","Ahmed","Mohamed","Farouk","Nabil","Yacine","Ramiz"],last:["Mahrez","Bennacer","Benrahma","Atal","Mandi","Bensebaini","Ait-Nouri","Aouar","Feghouli","Ounas","Slimani","Bounedjah","Delort","Zerrouki","Touba","Gouiri","Chaibi","Bentaleb","Brahimi","Zorgane"]},
GHA:{first:["Thomas","Mohammed","Inaki","Jordan","Andre","Antoine","Kamaldeen","Abdul","Daniel","Alidu","Gideon","Tariq","Ernest","Osman","Joseph","Baba","Jerome","Salis","Lawrence","Fatawu"],last:["Partey","Kudus","Williams","Ayew","Semenyo","Sulemana","Lamptey","Amartey","Seidu","Mensah","Opoku","Rahman","Nuamah","Bukari","Paintsil","Salisu","Abdul Samed","Owusu","Aidoo","Issahaku"]}
};

// Name banks built from real squads so generated youth get nation-appropriate names.
// A nation uses its own squad's name parts; otherwise its confederation's pool; otherwise generic.
let NAME_BANKS=null;
function buildNameBanks(){
  if(NAME_BANKS)return NAME_BANKS;
  const byTeam={},byConf={},allFirst=[],allLast=[];
  const add=(bank,nm)=>{const p=nm.trim().split(/\s+/);const f=p[0],l=p[p.length-1];if(f&&!/\d/.test(f)){bank.first.push(f)}if(l&&!/\d/.test(l)){bank.last.push(l)}};
  const collect=(code,squad)=>{if(!squad)return;const conf=(ALL_NATIONS[code]||[])[2]||'?';
    const tb=byTeam[code]=byTeam[code]||{first:[],last:[]};const cb=byConf[conf]=byConf[conf]||{first:[],last:[]};
    Object.values(squad).flat().forEach(nm=>{if(PLACEHOLDER.test(nm))return;add(tb,nm);add(cb,nm);
      const p=nm.trim().split(/\s+/);if(p[0]&&!/\d/.test(p[0]))allFirst.push(p[0]);if(p[p.length-1]&&!/\d/.test(p[p.length-1]))allLast.push(p[p.length-1])})};
  Object.keys(T).forEach(c=>collect(c,T[c].s));
  Object.keys(GUEST_TEAMS).forEach(c=>collect(c,GUEST_TEAMS[c].s));
  if(typeof NATION_SQUADS!=='undefined')Object.keys(NATION_SQUADS).forEach(c=>collect(c,NATION_SQUADS[c]));
  // Global pools = every real squad name + all curated regional names (huge well for immigration mix)
  const gF=allFirst.slice(),gL=allLast.slice();
  Object.values(REGION_NAMES).forEach(r=>{gF.push(...r.first);gL.push(...r.last)});
  // ICONIC surnames to keep off generated youth (so we don't breed clones of today's superstars).
  // Deliberately SMALL — only curated stars + a few extra megastars — so common/curated country
  // surnames (Silva, Tanaka, Smith…) stay available and country pools keep their national flavour.
  const lastOf=nm=>{const p=nm.trim().split(/\s+/);return p[p.length-1]};
  const famousLast=new Set();
  if(typeof STAR_OVR!=='undefined')Object.keys(STAR_OVR).forEach(nm=>famousLast.add(lastOf(nm)));
  ["Osimhen","Lookman","Chukwueze","Lewandowski","Zielinski","Szczesny","Vlahovic","Mitrovic","Tadic","Milinkovic-Savic","Kvaratskhelia","Bruno Fernandes","Felix","Hojlund","Eriksen","Schmeichel","Nkunku","Diaby"].forEach(nm=>famousLast.add(lastOf(nm)));
  NAME_BANKS={byTeam,byConf,allFirst:gF,allLast:gL,famousLast};return NAME_BANKS;
}
function pGenName(code,existing){
  const nb=buildNameBanks();const conf=(ALL_NATIONS[code]||[])[2]||'?';
  const tb=nb.byTeam[code]||{first:[],last:[]},cb=nb.byConf[conf]||{first:[],last:[]};
  const cn=COUNTRY_NAMES[code],gn=(typeof GENERIC_NAMES!=='undefined')?GENERIC_NAMES[code]:null,rn=REGION_NAMES[conf]||REGION_NAMES.UEFA;
  // Confederation tier (curated regional pool + this confederation's squad names)
  const confF=rn.first.concat(cb.first),confL=rn.last.concat(cb.last);
  // Country tier = generic country pool + curated country pool + the nation's own squad
  let ctryF=(gn?gn.first:[]).concat(cn?cn.first:[],tb.first);if(ctryF.length<18)ctryF=ctryF.concat(confF);
  let ctryL=(gn?gn.last:[]).concat(cn?cn.last:[],tb.last);if(ctryL.length<18)ctryL=ctryL.concat(confL);
  // 80% country · 12% confederation · 8% international (strong national flavour)
  const pick=(ctry,cf,intl)=>{
    const r=Math.random();const pool=(r<0.80&&ctry.length)?ctry:(r<0.92&&cf.length)?cf:intl;
    return (pool&&pool.length?pool:intl)[pIrnd(0,(pool&&pool.length?pool:intl).length-1)];
  };
  // Last name: drop recognizable current surnames entirely so new generations bring fresh
  // names (no fields of "Osimhen" clones). Falls through tiers when a pool empties out.
  const fam=nb.famousLast||new Set();
  const notFam=arr=>arr.filter(n=>!fam.has(n));
  // Confederation/global: filter out current-player surnames, but for a small confederation (OFC)
  // whose filtered pool collapses, keep the raw ethnic pool over leaking to generic global names.
  const keep=(filt,raw)=>(new Set(filt).size>=12?filt:raw);
  const L2=keep(notFam(confL),confL),L3=keep(notFam(nb.allLast),nb.allLast);
  // Country tier: filtered country pool when rich enough; else the raw country pool (keep national
  // flavour — the famous set is tiny so this rarely re-clones an actual star).
  const cFilt=notFam(ctryL);const L1=(new Set(cFilt).size>=8)?cFilt:(ctryL.length?ctryL:L2);
  // Avoid repeating a surname already used in THIS squad (stops "10 players, same last name")
  const usedLast=new Set(existing.map(p=>p.name.split(' ').pop()));
  const pickLast=()=>{for(let k=0;k<14;k++){const n=pick(L1.length?L1:L2,L2,L3.length?L3:nb.allLast);if(!usedLast.has(n))return n}return pick(L1.length?L1:L2,L2,L3.length?L3:nb.allLast)};
  const used=new Set(existing.map(p=>p.name));
  for(let i=0;i<140;i++){const nm=pick(ctryF,confF,nb.allFirst)+' '+pickLast();if(!used.has(nm))return nm}
  return 'Player '+(existing.length+1);
}

// Derive team attack/mid/def ratings from the best players in each position group.
// Kept per-position (no cross-mixing) so it reproduces the seed ratings → no systematic drift.
function ratingsWithOverall(r){
  r.ovr=pClamp(((Number(r.a)||0)+(Number(r.m)||0)+(Number(r.d)||0))/3);
  return r;
}
function deriveClubRatings(players,code){
  const avg=arr=>arr.length?arr.reduce((s,p)=>s+(Number(p.ovr)||0),0)/arr.length:45;
  const line=(pos,starters,targetSize)=>{
    const pool=players.filter(p=>p.pos===pos).sort((a,b)=>(Number(b.ovr)||0)-(Number(a.ovr)||0));
    if(!pool.length)return 45;
    const first=avg(pool.slice(0,starters));
    const bench=pool.length>starters?avg(pool.slice(starters,targetSize)):first-8;
    const depthPenalty=(1-Math.min(1,pool.length/targetSize))*4;
    return pClamp(first*.82+bench*.18-depthPenalty);
  };
  let attack=line('FWD',3,6),midfield=line('MID',3,7),defence=line('DEF',4,8),keeper=line('GK',1,3);
  const bestXI=(typeof pickBestXI==='function')?pickBestXI(players):null;
  if(bestXI&&bestXI.rows){
    const blend=(oldV,row,w)=>row&&row.length?pClamp(oldV*(1-w)+avg(row)*w):oldV;
    attack=blend(attack,bestXI.rows.FWD,.55);
    midfield=blend(midfield,bestXI.rows.MID,.52);
    defence=blend(defence,bestXI.rows.DEF,.50);
    keeper=blend(keeper,bestXI.rows.GK,.65);
  }
  return ratingsWithOverall({a:pClamp(attack),m:pClamp(midfield),d:pClamp(defence*.84+keeper*.16)});
}
function deriveRatings(players,code){
  if(typeof isClubTeam==='function'?isClubTeam(code):(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code])||(T[code]&&T[code]._club)){
    return deriveClubRatings(players,code);
  }
  const avg=arr=>arr.length?arr.reduce((s,p)=>s+p.ovr,0)/arr.length:35;
  const original=(ALL_NATIONS[code]&&ALL_NATIONS[code][3])||((T[code]&&((T[code].a+T[code].m+T[code].d)/3))||45);
  // Stretch the national scale to roughly 18–90, then blend it with real player
  // quality. This stops one famous player from making a very low-ranked nation elite.
  const nationAnchor=Math.max(18,Math.min(90,18+(original-20)*(72/66)));
  const imported=p=>p&&p.nat&&p.nat!==code;
  const bestXI=(typeof pickBestXI==='function')?pickBestXI(players):null;
  const xiRows=bestXI&&bestXI.rows?bestXI.rows:null;
  const role=(pos,starters,targetSize)=>{
    const pool=players.filter(p=>p.pos===pos).sort((a,b)=>b.ovr-a.ovr);
    const first=avg(pool.slice(0,starters));
    const bench=pool.length>starters?avg(pool.slice(starters,targetSize)):first-9;
    const depthPenalty=(1-Math.min(1,pool.length/targetSize))*7;
    const squadValue=first*.76+bench*.24-depthPenalty;
    let rating=pClamp(Math.min(nationAnchor+8,squadValue*.62+nationAnchor*.38));
    const imports=pool.filter(imported).sort((a,b)=>(Number(b.ovr)||0)-(Number(a.ovr)||0)).slice(0,starters);
    if(imports.length){
      const importAvg=avg(imports),coverage=Math.min(1,imports.length/Math.max(1,starters));
      const importTarget=nationAnchor+(importAvg-nationAnchor)*(.35+coverage*.45);
      rating=Math.max(rating,pClamp(importTarget));
    }
    return rating;
  };
  let attack=role('FWD',3,5),midfield=role('MID',3,7),defence=role('DEF',4,8),keeper=role('GK',1,3);
  if(xiRows){
    const blendLine=(oldV,row)=>{
      row=row||[];const n=row.filter(imported).length;if(!n)return oldV;
      const w=Math.min(.88,.42+(n/Math.max(1,row.length))*.42);
      return pClamp(oldV*(1-w)+avg(row)*w);
    };
    attack=blendLine(attack,xiRows.FWD);
    midfield=blendLine(midfield,xiRows.MID);
    defence=blendLine(defence,xiRows.DEF);
    keeper=blendLine(keeper,xiRows.GK);
  }
  return ratingsWithOverall({a:attack,m:midfield,d:pClamp(defence*.82+keeper*.18)});
}
// Rebuild a team's name-only squad object (sorted best-first) from rated players
function squadFromPlayers(players){
  const s={GK:[],DEF:[],MID:[],FWD:[]};
  ['GK','DEF','MID','FWD'].forEach(pos=>{s[pos]=players.filter(p=>p.pos===pos).sort((a,b)=>b.ovr-a.ovr).map(p=>p.name)});
  return s;
}

function normalizeClubPlayer(p,clubCode){
  const ovr=pClamp(Number(p&&p.ovr)||50),age=pClamp(Number(p&&p.age)||25);
  return{
    name:(p&&p.name)||'Player',
    pos:(p&&p.pos)||'MID',
    age,
    ovr,
    pot:pClamp(Math.max(ovr,Number(p&&p.pot)||ovr)),
    nat:(p&&p.nat&&p.nat!=='UNK')?p.nat:inferPlayerNationality((p&&p.name)||'',clubCode)
  };
}

function realClubPlayers(code){
  if(typeof CLUB_PLAYER_DATA==='undefined'||!CLUB_PLAYER_DATA[code])return null;
  return CLUB_PLAYER_DATA[code].map(p=>normalizeClubPlayer(p,code));
}

// Seed the 2026 player universe from the current squads + ratings (preserving calibration)
function seedWorld(){
  Object.keys(ALL_NATIONS).forEach(c=>{if(!T[c])T[c]=nationToTeam(c)});
  const codes=new Set([...Object.keys(T),...Object.keys(GUEST_TEAMS),...Object.keys(ALL_NATIONS),...Object.keys(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS:{})]);
  const players={},ratings={},intrinsic={};
  codes.forEach(code=>{
    const team=T[code]||GUEST_TEAMS[code]||(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS[code]:null);if(!team||!team.s)return;
    const clubPlayers=realClubPlayers(code);
    if(clubPlayers&&clubPlayers.length){
      players[code]=clubPlayers;
      ratings[code]=deriveRatings(clubPlayers,code);
      intrinsic[code]={a:team.a,m:team.m,d:team.d};
      const sq=squadFromPlayers(clubPlayers);
      if(T[code])T[code].s=sq;
      if(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code])CLUB_TEAMS[code].s=sq;
      if(GUEST_TEAMS[code])GUEST_TEAMS[code].s=sq;
      return;
    }
    const ps=[];
    const ageOf=(name,pos)=>(typeof AGE_2026!=='undefined'&&AGE_2026[name]!=null)?AGE_2026[name]:(typeof realisticAge==='function'?realisticAge(pos):pIrnd(22,30));
    const addGroup=(pos,names,base)=>{
      (names||[]).forEach((nm,i)=>{
        const name=PLACEHOLDER.test(nm)?pGenName(code,ps):nm;
        const age=ageOf(name,pos);
        let ovr,pot;
        const star=(typeof STAR_OVR!=='undefined')?STAR_OVR[name]:null;
        if(star!=null){
          // Curated individual rating — a great player keeps his quality even on a weak team
          if(Array.isArray(star)){ovr=star[0];pot=Math.max(star[0],star[1]);}else{ovr=star;pot=star;}
        }else{
          // Unrated player: spread around the team's positional level (starters near it, depth below)
          const minnowSpread=base<25?5:0;
          ovr=pClamp(base+minnowSpread+1-i*1.5+pIrnd(-3,3));
          pot=age<=22?pClamp(ovr+pIrnd(4,15)):age<=25?pClamp(ovr+pIrnd(1,6)):pClamp(ovr+pIrnd(0,2));
        }
        ps.push({name,pos,age,ovr,pot:Math.max(ovr,pot),nat:code});
      });
    };
    addGroup('GK',team.s.GK,team.d);addGroup('DEF',team.s.DEF,team.d);
    addGroup('MID',team.s.MID,team.m);addGroup('FWD',team.s.FWD,team.a);
    // Every nation gets a complete 23-player tournament squad. Missing players are
    // generated as varied depth pieces; authentic EA-rated players stay untouched.
    const NEEDMIN={GK:3,DEF:8,MID:7,FWD:5},baseFor={GK:team.d,DEF:team.d,MID:team.m,FWD:team.a};
    ['GK','DEF','MID','FWD'].forEach(pos=>{
      let cur=ps.filter(p=>p.pos===pos).length;
      while(cur<NEEDMIN[pos]){
        const name=pGenName(code,ps),age=realisticAge(pos),slot=cur;
        const depthBase=Math.max(16,baseFor[pos]);
        const depthDrop=Math.round((slot/Math.max(1,NEEDMIN[pos]-1))*Math.min(10,Math.max(6,depthBase-10)));
        const prospect=age<=21&&Math.random()<.16;
        const ovr=pClamp(depthBase-depthDrop+pIrnd(-4,4)+(prospect?3:0));
        const pot=age<=22?pClamp(ovr+pIrnd(prospect?8:3,prospect?17:11)):age<=25?pClamp(ovr+pIrnd(1,6)):pClamp(ovr+pIrnd(0,2));
        ps.push({name,pos,age,ovr,pot:Math.max(ovr,pot),generated:true,nat:code});cur++;
      }
    });
    players[code]=ps;
    ratings[code]=deriveRatings(ps,code); // starters + bench depth + original nation anchor
    intrinsic[code]={a:team.a,m:team.m,d:team.d}; // stable nation level that youth are produced from
  });
  return{snapshots:{2026:{players,ratings,intrinsic}},maxYear:2026};
}

// How a player's overall changes over a 4-year cycle, by age.
// Young players close most of the gap to their potential each cycle; veterans decline.
function ageDelta(p){
  const gap=Math.max(0,p.pot-p.ovr);
  if(p.age<=22)return Math.round(gap*0.7)+pIrnd(0,2);
  if(p.age<=26)return Math.round(gap*0.6)+pIrnd(0,1);
  if(p.age<=29)return Math.min(gap,pIrnd(0,2));
  if(p.age<=32)return -pIrnd(1,4);
  if(p.age<=35)return -pIrnd(3,6);
  return -pIrnd(5,9);
}
// Progress one snapshot forward by a 4-year cycle
function progressSnapshot(prev){
  const NEED={GK:3,DEF:8,MID:7,FWD:5};
  const players={},ratings={},intrinsic={};
  Object.keys(prev.players).forEach(code=>{
    // Intrinsic nation level drifts slowly (long-term rise/fall) and seeds the youth
    const pin=prev.intrinsic&&prev.intrinsic[code]?prev.intrinsic[code]:(prev.ratings[code]||{a:50,m:50,d:50});
    const nin={a:pClamp(pin.a+pIrnd(-2,2)),m:pClamp(pin.m+pIrnd(-2,2)),d:pClamp(pin.d+pIrnd(-2,2))};
    intrinsic[code]=nin;
    let ps=prev.players[code].map(p=>({...p}));
    ps.forEach(p=>{p.age+=4;p.ovr=pClamp(p.ovr+ageDelta(p))});
    const retentionFloor=Math.max(10,((ALL_NATIONS[code]&&ALL_NATIONS[code][3])||40)-18);
    ps=ps.filter(p=>p.age<37&&p.ovr>=retentionFloor); // relative floor keeps legitimate minnow players
    // Wonderkid rate & ceiling scale with the nation's strength — strong football nations
    // produce far more talent; minnows rarely do (so a tiny nation won't drift up to 80).
    const tier=(nin.a+nin.m+nin.d)/3;
    const gemChance=Math.max(0.008,Math.min(0.12,(tier-32)/520));
    ['GK','DEF','MID','FWD'].forEach(pos=>{
      const base=nin[{GK:'d',DEF:'d',MID:'m',FWD:'a'}[pos]];
      let cur=ps.filter(p=>p.pos===pos).length;
      while(cur<NEED[pos]){
        const age=pIrnd(17,20);const roll=Math.random();let ovr,pot;
        if(roll<0.004){ // generational talent — vanishingly rare, can appear ANYWHERE
          ovr=pClamp(60+pIrnd(0,8));pot=pClamp(86+pIrnd(0,9));
        }else if(roll<0.004+gemChance){ // wonderkid — ceiling tied to the nation's level
          ovr=pClamp(base-pIrnd(0,8));pot=pClamp(Math.min(94,tier+10+pIrnd(0,14)));
        }else{ // ordinary youth — stay around the nation's level
          ovr=pClamp(base-pIrnd(2,12));pot=pClamp(base+pIrnd(-3,6));
        }
        ps.push({name:pGenName(code,ps),pos,age,ovr,pot:Math.max(ovr,pot),nat:code});
        cur++;
      }
    });
    players[code]=ps;ratings[code]=deriveRatings(ps,code);
  });
  return{players,ratings,intrinsic};
}

function inferPlayerNationality(name,fallback){
  if(typeof NATION_SQUADS!=='undefined'){
    for(const [code,sq] of Object.entries(NATION_SQUADS)){
      if(Object.values(sq||{}).some(arr=>(arr||[]).includes(name)))return code;
    }
  }
  return fallback;
}

function ensureWorldPlayerNationalities(w){
  let changed=false;
  Object.values((w&&w.snapshots)||{}).forEach(snap=>{
    Object.entries((snap&&snap.players)||{}).forEach(([code,ps])=>{
      (ps||[]).forEach(p=>{if(p&&(!p.nat||p.nat==='UNK')){p.nat=inferPlayerNationality(p.name,code);changed=true;}});
    });
  });
  return changed;
}

function ensureClubPlayerDataInWorld(w){
  if(typeof CLUB_PLAYER_DATA==='undefined')return false;
  const snap=w&&w.snapshots&&w.snapshots[2026];if(!snap)return false;
  snap.players=snap.players||{};snap.ratings=snap.ratings||{};snap.intrinsic=snap.intrinsic||{};
  let changed=false;
  Object.keys(CLUB_PLAYER_DATA).forEach(code=>{
    const ps=realClubPlayers(code);if(!ps||!ps.length)return;
    const current=snap.players[code]||[];
    const same=current.length===ps.length&&current.every((p,i)=>p&&ps[i]&&p.name===ps[i].name&&p.pos===ps[i].pos&&p.age===ps[i].age&&p.ovr===ps[i].ovr&&p.nat===ps[i].nat);
    if(!same){snap.players[code]=ps;changed=true;}
    const team=T[code]||GUEST_TEAMS[code]||(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS[code]:null);
    if(team){
      snap.ratings[code]=deriveRatings(snap.players[code],code);
      snap.intrinsic[code]={a:team.a,m:team.m,d:team.d};
      const sq=squadFromPlayers(snap.players[code]);
      if(T[code])T[code].s=sq;
      if(GUEST_TEAMS[code])GUEST_TEAMS[code].s=sq;
      if(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code])CLUB_TEAMS[code].s=sq;
    }
  });
  return changed;
}

function loadWorld(){
  if(world)return world;
  try{world=JSON.parse(localStorage.getItem(typeof careerKey==='function'?careerKey(WORLD_KEY):WORLD_KEY))}catch(e){world=null}
  if(!world||!world.snapshots||!world.snapshots[2026])world=seedWorld();
  const fixedNats=ensureWorldPlayerNationalities(world);
  const fixedClubs=ensureClubPlayerDataInWorld(world);
  const changed=fixedNats||fixedClubs;
  if(changed)saveWorld();
  return world;
}
function saveWorld(){try{localStorage.setItem(typeof careerKey==='function'?careerKey(WORLD_KEY):WORLD_KEY,JSON.stringify(world))}catch(e){}}
function resetWorld(){world=seedWorld();saveWorld();applyWorldYear(state.wcYear||2026);render();}

// Move a player from one nation to another and recompute both teams' ratings (overall)
function transferPlayer(fromCode,name,toCode){
  if(!fromCode||!toCode||fromCode===toCode)return false;
  const yr=state._worldYear||state.wcYear||2026;
  const snap=ensureSnapshot(yr);if(!snap)return false;
  const from=snap.players[fromCode],to=snap.players[toCode];
  if(!from||!to)return false;
  const idx=from.findIndex(p=>p.name===name);if(idx<0)return false;
  const[pl]=from.splice(idx,1);pl.nat=pl.nat||fromCode;to.push(pl);
  snap.ratings[fromCode]=deriveRatings(from,fromCode);
  snap.ratings[toCode]=deriveRatings(to,toCode);
  applyWorldYear(yr);saveWorld();
  return true;
}

// Ensure a snapshot exists for the given year (progressing forward from the latest)
function ensureSnapshot(year){
  const w=loadWorld();
  if(w.snapshots[year])return w.snapshots[year];
  let y=w.maxYear;
  while(y<year){const next=progressSnapshot(w.snapshots[y]);y+=4;w.snapshots[y]={players:next.players,ratings:next.ratings,intrinsic:next.intrinsic}}
  if(year>w.maxYear)w.maxYear=year;
  saveWorld();
  return w.snapshots[year]||w.snapshots[w.maxYear];
}
// Apply a year's squads + ratings to the live data (T / GUEST_TEAMS / ALL_NATIONS)
function applyWorldYear(year){
  const snap=ensureSnapshot(year);if(!snap)return;
  Object.keys(snap.players||{}).forEach(code=>{
    const ps=snap.players[code]||[];
    if(ps.some(p=>p&&p.nat&&p.nat!==code))snap.ratings[code]=deriveRatings(ps,code);
  });
  Object.keys(snap.players).forEach(code=>{
    const r=snap.ratings[code];const sq=squadFromPlayers(snap.players[code]);
    if(T[code]){T[code].a=r.a;T[code].m=r.m;T[code].d=r.d;T[code].ovr=r.ovr;T[code].s=sq}
    else if(GUEST_TEAMS[code]){GUEST_TEAMS[code].a=r.a;GUEST_TEAMS[code].m=r.m;GUEST_TEAMS[code].d=r.d;GUEST_TEAMS[code].ovr=r.ovr;GUEST_TEAMS[code].s=sq}
    else if(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code]){CLUB_TEAMS[code].a=r.a;CLUB_TEAMS[code].m=r.m;CLUB_TEAMS[code].d=r.d;CLUB_TEAMS[code].ovr=r.ovr;CLUB_TEAMS[code].s=sq}
    if(ALL_NATIONS[code])ALL_NATIONS[code][3]=r.ovr;
  });
  state._worldYear=year;
  // Keep the 256 Super-Cup joke/filler sides genuinely terrible in every mode (they'd otherwise be
  // floored ~14 by the seeder and shown that high on the ALL TEAMS list).
  if(typeof sc256ClampMinnows==='function')sc256ClampMinnows();
}
function syncTeamRatingFromPlayers(code){
  const snap=ensureSnapshot(state._worldYear||state.wcYear||2026);if(!snap||!snap.players||!snap.players[code])return false;
  const ps=snap.players[code],r=deriveRatings(ps,code),sq=squadFromPlayers(ps);
  const old=(snap.ratings&&snap.ratings[code])||{};
  const changed=Math.round(old.a)!==Math.round(r.a)||Math.round(old.m)!==Math.round(r.m)||Math.round(old.d)!==Math.round(r.d);
  snap.ratings=snap.ratings||{};snap.ratings[code]=r;
  if(T[code]){T[code].a=r.a;T[code].m=r.m;T[code].d=r.d;T[code].ovr=r.ovr;T[code].s=sq}
  else if(GUEST_TEAMS[code]){GUEST_TEAMS[code].a=r.a;GUEST_TEAMS[code].m=r.m;GUEST_TEAMS[code].d=r.d;GUEST_TEAMS[code].ovr=r.ovr;GUEST_TEAMS[code].s=sq}
  else if(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code]){CLUB_TEAMS[code].a=r.a;CLUB_TEAMS[code].m=r.m;CLUB_TEAMS[code].d=r.d;CLUB_TEAMS[code].ovr=r.ovr;CLUB_TEAMS[code].s=sq}
  if(ALL_NATIONS[code])ALL_NATIONS[code][3]=r.ovr;
  if(changed)saveWorld();return true;
}
function initWorld(){loadWorld();applyWorldYear(state.wcYear||2026);}

// The active historic snapshot (2018/2022), if a historic edition is loaded — else null.
function _historicSnap(){return (typeof HISTORIC_SNAPSHOTS!=='undefined'&&state._worldYear&&HISTORIC_SNAPSHOTS[state._worldYear])||null;}
// Look up a player's age/overall/potential (for the team modal)
function playerInfo(code,name){
  const hs=_historicSnap();
  if(hs&&hs.players[code]){const hp=hs.players[code].find(p=>p.name===name);if(hp)return hp;}
  const yr=state._worldYear||state.wcYear||2026;
  if(Number(yr)===2026){const cp=realClubPlayers(code);if(cp){const p=cp.find(p=>p.name===name);if(p)return p;}}
  const w=loadWorld();const snap=w.snapshots[yr]||w.snapshots[2026];
  const ps=snap&&snap.players[code];if(!ps)return null;
  return ps.find(p=>p.name===name)||null;
}
// All rated player objects for a team in the active edition (for the squad/XI UI)
function teamPlayers(code){
  const hs=_historicSnap();
  if(hs&&hs.players[code])return hs.players[code];
  const yr=state._worldYear||state.wcYear||2026;
  if(Number(yr)===2026){const cp=realClubPlayers(code);if(cp)return cp;}
  const w=loadWorld();const snap=w.snapshots[yr]||w.snapshots[2026];
  if(snap&&snap.players[code])return snap.players[code];
  const t=T[code]||(typeof CLUB_TEAMS!=='undefined'?CLUB_TEAMS[code]:null)||null;if(!t||!t.s)return[];
  const out=[];
  ['GK','DEF','MID','FWD'].forEach(pos=>{
    (t.s[pos]||[]).forEach((name,idx)=>{
      const ovr=typeof playerOvrEstimate==='function'?playerOvrEstimate(code,name,pos,idx):Math.round(({GK:t.d,DEF:t.d,MID:t.m,FWD:t.a}[pos]||50)-idx*.7);
      out.push({name,pos,ovr,age:25,nat:code,_fallback:true});
    });
  });
  return out;
}
function playerNationality(teamCode,name){
  const hs=_historicSnap();
  if(hs&&hs.players){const home=(hs.players[teamCode]||[]).find(p=>p.name===name);if(home)return home.nat||teamCode;}
  const yr=state._worldYear||state.wcYear||2026;
  if(Number(yr)===2026){const cp=realClubPlayers(teamCode);if(cp){const home=cp.find(p=>p.name===name);if(home)return home.nat||teamCode;}}
  const w=loadWorld();const snap=w.snapshots[yr]||w.snapshots[2026];
  const home=((snap&&snap.players&&snap.players[teamCode])||[]).find(p=>p.name===name);
  if(home)return (home.nat&&home.nat!=='UNK')?home.nat:inferPlayerNationality(name,teamCode);
  if(snap&&snap.players){
    for(const [code,ps] of Object.entries(snap.players)){
      const p=(ps||[]).find(x=>x.name===name);
      if(p)return p.nat||code;
    }
  }
  return inferPlayerNationality(name,teamCode);
}
function playerNationalityInfo(teamCode,name){
  const code=(typeof playerNationality==='function'?playerNationality(teamCode,name):teamCode)||teamCode;
  const base=T[code]||GUEST_TEAMS[code]||(typeof CLUB_TEAMS!=='undefined'&&CLUB_TEAMS[code])||(ALL_NATIONS[code]?{n:ALL_NATIONS[code][0],f:ALL_NATIONS[code][1]}:null);
  return{code,n:(base&&base.n)||code,f:(base&&base.f)||'xx'};
}

// ── CONQUEROR MODE helpers ───────────────────────────────────────────────────
// The single loser player who would most improve the winner's matchday squad, plus the winner
// player he'd replace. A conquest only happens if the incoming player is a strict same-position
// upgrade over at least one current starter/sub; otherwise the winner keeps its squad.
function conquestBestUpgrade(winCode,loseCode){
  const wp=teamPlayers(winCode),lp=teamPlayers(loseCode);
  if(!wp.length||!lp.length)return null;
  const replaceableAt={};['GK','DEF','MID','FWD'].forEach(pos=>{
    const pool=wp.filter(p=>p.pos===pos);
    if(pool.length)replaceableAt[pos]=pool.reduce((a,b)=>(Number(a.ovr)||0)<=(Number(b.ovr)||0)?a:b);
  });
  let best=null;
  lp.forEach(p=>{
    const w=replaceableAt[p.pos];if(!w)return;
    const delta=Math.round(((Number(p.ovr)||0)-(Number(w.ovr)||0))*10)/10;
    const score=delta+(p.pos==='GK'?0.4:0);
    const bestScore=best?best.delta+(best.pos==='GK'?0.4:0):-999;
    if(delta>0&&(!best||score>bestScore||(score===bestScore&&(Number(p.ovr)||0)>(Number(best.inPlayer.ovr)||0))))best={inPlayer:p,outPlayer:w,delta,pos:p.pos};
  });
  return best||conquestForcedSteal(winCode,loseCode);
}
// Move loser's `inName` → winner and winner's `outName` → loser, re-derive both, apply live.
function conquestForcedSteal(winCode,loseCode){
  const wp=teamPlayers(winCode),lp=teamPlayers(loseCode);
  if(!wp.length||!lp.length)return null;
  const weakestAt={};['GK','DEF','MID','FWD'].forEach(pos=>{
    const pool=wp.filter(p=>p.pos===pos);
    if(pool.length)weakestAt[pos]=pool.reduce((a,b)=>(Number(a.ovr)||0)<=(Number(b.ovr)||0)?a:b);
  });
  const ordered=lp.slice().sort((a,b)=>((Number(b.ovr)||0)+(b.pos==='GK'?1.5:0))-((Number(a.ovr)||0)+(a.pos==='GK'?1.5:0)));
  for(const p of ordered){
    const w=weakestAt[p.pos];if(!w)continue;
    return{inPlayer:p,outPlayer:w,delta:Math.round(((Number(p.ovr)||0)-(Number(w.ovr)||0))*10)/10,pos:p.pos,forced:true};
  }
  return null;
}
function conquestReturnPlayer(thiefCode,originCode,playerName){
  const thief=teamPlayers(thiefCode),origin=teamPlayers(originCode);
  if(!thief.length||!origin.length)return null;
  const p=thief.find(x=>x.name===playerName);if(!p)return null;
  const pool=origin.filter(x=>x.pos===p.pos);
  const out=(pool.length?pool:origin).reduce((a,b)=>(Number(a.ovr)||0)<=(Number(b.ovr)||0)?a:b);
  if(!out)return null;
  const ok=conquestSwap(originCode,thiefCode,p.name,out.name);
  return ok?{inPlayer:p,outPlayer:out,delta:Math.round(((Number(p.ovr)||0)-(Number(out.ovr)||0))*10)/10,pos:p.pos}:null;
}
function conquestSwap(winCode,loseCode,inName,outName){
  const yr=state._worldYear||state.wcYear||2026;
  const snap=ensureSnapshot(yr);if(!snap)return false;
  snap.players=snap.players||{};snap.ratings=snap.ratings||{};
  [winCode,loseCode].forEach(code=>{
    if(!snap.players[code]||!snap.players[code].length){
      const ps=teamPlayers(code);
      if(ps&&ps.length)snap.players[code]=ps.map(p=>({...p,nat:p.nat||code}));
    }
  });
  const wArr=snap.players[winCode],lArr=snap.players[loseCode];
  if(!wArr||!lArr)return false;
  const li=lArr.findIndex(p=>p.name===inName),wi=wArr.findIndex(p=>p.name===outName);
  if(li<0||wi<0)return false;
  const[inP]=lArr.splice(li,1);inP.nat=inP.nat||loseCode;wArr.push(inP);
  const[outP]=wArr.splice(wi,1);outP.nat=outP.nat||winCode;lArr.push(outP);
  snap.ratings[winCode]=deriveRatings(wArr,winCode);
  snap.ratings[loseCode]=deriveRatings(lArr,loseCode);
  applyWorldYear(yr);saveWorld();
  return true;
}
