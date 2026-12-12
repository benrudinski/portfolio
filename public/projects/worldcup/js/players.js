// ═══════════════════════════════════════════════════════════════
// PLAYERS — curated individual ratings (FIFA-like), granular
// positions, auto-formation selection, and player photos/avatars.
// Loaded AFTER squads.js and BEFORE progression.js so seedWorld()
// can give each player a realistic individual overall (a world-class
// player on a weak national team is rated on his own merit, not the
// team's level). Names must match the squad strings exactly.
// ═══════════════════════════════════════════════════════════════

// value = overall, OR [overall, potential] for players who can still grow.
const STAR_OVR={...(typeof EA_FC_OVR!=='undefined'?EA_FC_OVR:{}),
// ── Elite / Brazil ──
"Vinicius Jr":90,"Neymar":86,"Raphinha":87,"Rodrygo":86,"Alisson":89,"Ederson":87,"Marquinhos":86,"Gabriel Magalhaes":86,"Bremer":85,"Danilo":81,"Bruno Guimaraes":87,"Casemiro":83,"Lucas Paqueta":83,"Endrick":[79,90],"Gabriel Martinelli":83,"Matheus Cunha":83,"Savinho":[82,88],"Igor Jesus":76,
// ── Argentina ──
"Lionel Messi":90,"Lautaro Martinez":89,"Julian Alvarez":87,"Emiliano Martinez":86,"Cristian Romero":86,"Lisandro Martinez":84,"Nicolas Otamendi":82,"Nahuel Molina":81,"Nicolas Tagliafico":81,"Rodrigo De Paul":84,"Alexis Mac Allister":86,"Enzo Fernandez":85,"Giovani Lo Celso":81,"Leandro Paredes":80,"Paulo Dybala":84,"Alejandro Garnacho":[81,88],"Angel Di Maria":83,"Nicolas Gonzalez":81,"Thiago Almada":[80,87],
// ── France ──
"Kylian Mbappe":91,"Ousmane Dembele":87,"Marcus Thuram":84,"Bradley Barcola":[82,88],"Michael Olise":[84,89],"Rayan Cherki":[81,88],"Desire Doue":[80,89],"Jean-Philippe Mateta":80,"Randal Kolo Muani":81,"Mike Maignan":87,"Jules Kounde":84,"William Saliba":86,"Ibrahima Konate":83,"Theo Hernandez":84,"Dayot Upamecano":84,"N'Golo Kante":83,"Aurelien Tchouameni":85,"Eduardo Camavinga":85,"Warren Zaire-Emery":[79,90],"Manu Kone":81,
// ── Spain ──
"Lamine Yamal":[87,96],"Nico Williams":85,"Dani Olmo":84,"Ferran Torres":81,"Mikel Oyarzabal":83,"Alvaro Morata":82,"Rodri":91,"Pedri":88,"Gavi":[83,90],"Fabian Ruiz":84,"Martin Zubimendi":84,"Mikel Merino":83,"Unai Simon":85,"David Raya":85,"Aymeric Laporte":83,"Pedro Porro":82,"Marc Cucurella":83,"Alejandro Grimaldo":83,"Pau Cubarsi":[80,93],
// ── England ──
"Harry Kane":90,"Bukayo Saka":87,"Phil Foden":86,"Cole Palmer":[85,90],"Marcus Rashford":82,"Anthony Gordon":82,"Ollie Watkins":83,"Jarrod Bowen":81,"Dominic Solanke":80,"Noni Madueke":79,"Declan Rice":87,"Jude Bellingham":[88,94],"Kobbie Mainoo":[79,89],"Eberechi Eze":82,"James Maddison":82,"Morgan Rogers":[78,86],"Jordan Pickford":84,"Dean Henderson":80,"John Stones":83,"Marc Guehi":82,"Reece James":83,"Tino Livramento":[78,86],"Dan Burn":78,
// ── Portugal ──
"Cristiano Ronaldo":85,"Rafael Leao":86,"Goncalo Ramos":82,"Pedro Neto":82,"Joao Felix":81,"Francisco Conceicao":[80,87],"Bruno Fernandes":87,"Bernardo Silva":86,"Vitinha":86,"Joao Neves":[83,91],"Ruben Dias":87,"Diogo Costa":85,"Joao Cancelo":83,"Nuno Mendes":84,"Diogo Dalot":83,"Goncalo Inacio":82,
// ── Netherlands ──
"Cody Gakpo":84,"Memphis Depay":82,"Donyell Malen":80,"Crysencio Summerville":79,"Virgil van Dijk":87,"Nathan Ake":83,"Jurrien Timber":82,"Denzel Dumfries":82,"Jorrel Hato":[78,90],"Frenkie de Jong":86,"Ryan Gravenberch":[83,88],"Tijjani Reijnders":83,"Teun Koopmeiners":83,"Bart Verbruggen":[80,87],
// ── Germany ──
"Kai Havertz":84,"Deniz Undav":81,"Maximilian Beier":[78,85],"Niclas Fullkrug":80,"Serge Gnabry":81,"Jamal Musiala":[88,94],"Florian Wirtz":[88,94],"Leroy Sane":83,"Joshua Kimmich":87,"Leon Goretzka":82,"Aleksandar Pavlovic":[79,89],"Antonio Rudiger":86,"Manuel Neuer":85,"Jonathan Tah":83,"Nico Schlotterbeck":82,"David Raum":81,
// ── Belgium ──
"Kevin De Bruyne":87,"Romelu Lukaku":84,"Jeremy Doku":[83,89],"Leandro Trossard":82,"Charles De Ketelaere":80,"Thibaut Courtois":89,"Amadou Onana":81,"Youri Tielemans":82,"Timothy Castagne":80,"Arthur Theate":79,"Zeno Debast":[78,86],
// ── Croatia ──
"Luka Modric":84,"Mateo Kovacic":84,"Andrej Kramaric":81,"Ante Budimir":79,"Petar Musa":79,"Josko Gvardiol":85,"Josip Sutalo":79,"Mario Pasalic":80,"Luka Sucic":[79,86],"Martin Baturina":[78,88],"Dominik Livakovic":82,
// ── Uruguay ──
"Federico Valverde":88,"Darwin Nunez":83,"Facundo Pellistri":78,"Ronald Araujo":85,"Jose Maria Gimenez":83,"Mathias Olivera":80,"Manuel Ugarte":81,"Rodrigo Bentancur":82,"Nicolas de la Cruz":81,"Giorgian de Arrascaeta":81,"Sergio Rochet":79,
// ── Colombia ──
"Luis Diaz":86,"Jhon Cordoba":78,"Luis Suarez":78,"James Rodriguez":81,"Richard Rios":[80,86],"Jhon Arias":80,"Jefferson Lerma":79,"Davinson Sanchez":81,"Daniel Munoz":81,"Yerry Mina":78,"Johan Mojica":78,"Camilo Vargas":78,
// ── Ecuador ──
"Moises Caicedo":86,"Piero Hincapie":83,"Willian Pacho":83,"Pervis Estupinan":82,"Kendry Paez":[74,90],"Enner Valencia":77,"Gonzalo Plata":78,"Felix Torres":78,
// ── USA / Mexico / Canada ──
"Christian Pulisic":84,"Weston McKennie":80,"Tyler Adams":80,"Folarin Balogun":79,"Gio Reyna":78,"Yunus Musah":79,"Tim Weah":78,"Antonee Robinson":81,"Sergino Dest":79,"Chris Richards":79,"Matt Turner":78,"Ricardo Pepi":78,
"Santiago Gimenez":81,"Hirving Lozano":80,"Edson Alvarez":81,"Raul Jimenez":78,"Cesar Montes":78,"Orbelin Pineda":77,"Johan Vasquez":78,"Alvaro Fidalgo":78,"Luis Chavez":77,"Gilberto Mora":[70,89],
"Alphonso Davies":84,"Jonathan David":83,"Stephen Eustaquio":79,"Tajon Buchanan":78,"Ismael Kone":76,"Cyle Larin":76,"Moise Bombito":[76,84],"Alistair Johnston":78,
// ── Morocco ──
"Achraf Hakimi":85,"Brahim Diaz":83,"Hakim Ziyech":80,"Youssef En-Nesyri":81,"Noussair Mazraoui":81,"Nayef Aguerd":80,"Sofyan Amrabat":80,"Yassine Bounou":83,"Azzedine Ounahi":79,"Ayoub El Kaabi":80,"Soufiane Rahimi":78,"Bilal El Khannouss":[78,88],"Abdesamad Ezzalzouli":[78,85],
// ── Senegal ──
"Sadio Mane":82,"Nicolas Jackson":81,"Ismaila Sarr":80,"Iliman Ndiaye":79,"Boulaye Dia":78,"Kalidou Koulibaly":81,"Abdou Diallo":78,"Edouard Mendy":80,"Pape Matar Sarr":[79,87],"Idrissa Gana Gueye":79,"Lamine Camara":[76,88],
// ── Egypt ──
"Mohamed Salah":89,"Omar Marmoush":83,"Trezeguet":77,"Mostafa Mohamed":77,"Mohamed Elneny":75,"Emam Ashour":77,"Mohamed Abdelmonem":76,
// ── Norway / Sweden ──
"Erling Haaland":91,"Martin Odegaard":87,"Alexander Sorloth":82,"Antonio Nusa":[78,89],"Oscar Bobb":[76,88],"Jorgen Strand Larsen":78,"Sander Berge":78,"Kristoffer Ajer":78,"Orjan Nyland":75,"Fredrik Aursnes":78,
"Alexander Isak":86,"Viktor Gyokeres":85,"Anthony Elanga":81,"Dejan Kulusevski":83,"Victor Lindelof":79,"Isak Hien":79,"Lucas Bergvall":[75,89],"Yasin Ayari":[74,86],
// ── Türkiye / Switzerland / Austria ──
"Hakan Calhanoglu":85,"Arda Guler":[79,91],"Kenan Yildiz":[79,90],"Ferdi Kadioglu":80,"Merih Demiral":79,"Kerem Akturkoglu":80,"Orkun Kokcu":79,"Ugurcan Cakir":80,"Cengiz Under":79,
"Granit Xhaka":84,"Manuel Akanji":84,"Breel Embolo":80,"Dan Ndoye":79,"Denis Zakaria":81,"Remo Freuler":79,"Gregor Kobel":83,"Nico Elvedi":79,"Ricardo Rodriguez":78,"Fabian Rieder":[76,84],
"David Alaba":83,"Marcel Sabitzer":82,"Konrad Laimer":81,"Christoph Baumgartner":80,"Kevin Danso":79,"Nicolas Seiwald":79,"Marko Arnautovic":77,"Paul Wanner":[73,87],
// ── Scotland / Australia ──
"Andy Robertson":83,"Scott McTominay":83,"John McGinn":80,"Billy Gilmour":78,"Kieran Tierney":79,"Che Adams":76,"Lewis Ferguson":78,"Angus Gunn":75,
"Mathew Ryan":77,"Harry Souttar":76,"Jackson Irvine":75,"Aziz Behich":74,"Riley McGree":74,"Connor Metcalfe":73,"Alessandro Circati":[73,84],
// ── Japan / Korea / Iran ──
"Takefusa Kubo":83,"Kaoru Mitoma":83,"Wataru Endo":80,"Ritsu Doan":80,"Daichi Kamada":80,"Ao Tanaka":78,"Junya Ito":79,"Ko Itakura":79,"Takehiro Tomiyasu":79,"Zion Suzuki":[78,87],"Ayase Ueda":78,"Daizen Maeda":78,"Hiroki Ito":78,
"Son Heungmin":86,"Kim Minjae":84,"Lee Kangin":80,"Hwang Heechan":79,"Hwang Inbeom":77,"Lee Jaesung":77,"Cho Guesung":76,"Jo Hyeonwoo":77,"Bae Junho":[74,85],
"Mehdi Taremi":78,"Sardar Azmoun":77,"Alireza Jahanbakhsh":76,"Alireza Beiranvand":75,"Saman Ghoddos":75,
// ── Algeria / Côte d'Ivoire / Ghana / DR Congo ──
"Riyad Mahrez":83,"Amine Gouiri":79,"Mohamed Amine Amoura":79,"Rayan Ait Nouri":80,"Ramy Bensebaini":79,"Houssem Aouar":78,"Ibrahim Maza":[73,85],"Anis Hadj Moussa":75,
"Sebastien Haller":78,"Franck Kessie":81,"Simon Adingra":[79,86],"Amad Diallo":[79,87],"Nicolas Pepe":78,"Ousmane Diomande":[78,87],"Wilfried Singo":80,"Evan Ndicka":79,"Seko Fofana":79,"Eric Bailly":75,"Elye Wahi":77,
"Mohammed Kudus":84,"Thomas Partey":82,"Inaki Williams":80,"Antoine Semenyo":79,"Jordan Ayew":77,"Ernest Nuamah":76,"Kamaldeen Sulemana":77,"Abdul Fatawu Issahaku":[76,85],
"Yoane Wissa":79,"Chancel Mbemba":79,"Aaron Wan-Bissaka":80,"Cedric Bakambu":76,"Theo Bongonda":76,"Simon Banza":76,
// Cameroon — individual EA FC ratings (never derived from the national-team OVR)
"Andre Onana":83,"Devis Epassy":69,"Simon Ngapandouetnbu":[68,77],"Jean-Charles Castelletto":75,"Christopher Wooh":[74,81],"Harold Moukoudi":76,"Nouhou Tolo":71,"Jackson Tchatchoua":[73,82],"Michael Ngadeu":74,"Enzo Ebosse":71,"Collins Fai":69,"Andre-Frank Zambo Anguissa":80,"Carlos Baleba":[73,86],"Martin Hongla":72,"Olivier Ntcham":71,"Yvan Neyou":71,"Olivier Kemen":72,"Bryan Mbeumo":80,"Vincent Aboubakar":77,"Karl Toko Ekambi":78,"Eric Maxim Choupo-Moting":76,"Georges-Kevin Nkoudou":77,"Faris Moumbagna":[74,80],"Frank Magri":72,
// ── Smaller nations: key players ──
"Miguel Almiron":78,"Julio Enciso":[76,86],"Antonio Sanabria":76,"Gustavo Gomez":79,"Omar Alderete":77,"Diego Gomez":[75,84],"Andres Cubas":76,
"Adalberto Carrasquilla":74,"Jose Luis Rodriguez":73,"Cecilio Waterman":72,"Ismael Diaz":73,
"Akram Afif":78,"Almoez Ali":76,"Hassan Al Haydos":74,
"Salem Al Dawsari":78,"Mohamed Kanno":74,"Feras Al Brikan":73,"Mohamed Al Owais":74,
"Ellyes Skhiri":78,"Hannibal Mejbri":[74,84],"Youssef Msakni":74,"Montassar Talbi":75,"Naim Sliti":74,"Dylan Bronn":74,
"Logan Costa":76,"Ryan Mendes":74,"Garry Rodrigues":74,"Jovane Cabral":73,"Roberto Lopes":73,
"Eldor Shomurodov":75,"Abbosbek Fayzullaev":[74,86],"Abdukodir Khusanov":[74,87],
"Aymen Hussein":72,"Zidane Iqbal":[72,83],"Ali Al Hamadi":72,
"Mousa Al Tamari":76,"Ali Olwan":73,
"Wilson Isidor":73,"Frantzdy Pierrot":72,"Jean-Ricner Bellegarde":76,"Derrick Etienne Jr.":72,
"Tahith Chong":74,"Juninho Bacuna":73,"Leandro Bacuna":73,"Eloy Room":72,
"Chris Wood":77,"Marko Stamenic":[73,82],"Liberato Cacace":74,"Tyler Bindon":[72,83],"Matt Garbett":72,
"Ronwen Williams":76,"Percy Tau":74,"Lyle Foster":75,"Relebohile Mofokeng":[72,86],"Teboho Mokoena":74,"Themba Zwane":73,
"Patrik Schick":80,"Adam Hlozek":78,"Tomas Soucek":80,"Lukas Provod":77,"Vladimir Coufal":77,"Pavel Sulc":77,
"Edin Dzeko":78,"Sead Kolasinac":77,"Amar Dedic":[76,84],"Anel Ahmedhodzic":78,"Ermedin Demirovic":77,"Miralem Pjanic":76,
// Republic of Ireland — EA SPORTS FC 26
"Caoimhin Kelleher":79,"Mark Travers":72,"Gavin Bazunu":73,"Nathan Collins":79,"Dara O'Shea":75,"Jake O'Brien":[76,82],"Andrew Omobamidele":[73,80],"Seamus Coleman":70,"Matt Doherty":74,"Liam Scales":74,"Robbie Brady":69,"Josh Cullen":76,"Jayson Molumby":70,"Jason Knight":73,"Finn Azaz":74,"Sammie Szmodics":74,"Will Smallbone":72,"Evan Ferguson":[73,83],"Troy Parrott":[74,79],"Adam Idah":74,"Chiedozie Ogbene":74,"Mikey Johnston":72,
// Northern Ireland — EA SPORTS FC 26 (latest EA entry used where a player is absent from FC 26)
"Bailey Peacock-Farrell":68,"Conor Hazard":69,"Pierce Charles":[65,78],"Daniel Ballard":73,"Paddy McNair":73,"Ciaron Brown":70,"Trai Hume":74,"Conor Bradley":[78,85],"Jamal Lewis":70,"Eoin Toal":67,"Shea Charles":[72,82],"George Saville":72,"Isaac Price":[69,81],"Jordan Thompson":68,"Ali McCann":70,"Ethan Galbraith":68,"Dion Charles":66,"Callum Marshall":[63,79],"Paul Smyth":68,"Jamie Reid":66,"Ross McCausland":[67,78]
};

// Real ages as of 2026 for well-known players (kept accurate; everyone else gets a realistic
// default). Progression ages everyone +4 per cycle from here, so 2026 stays correct.
const AGE_2026={
"Andre Onana":30,"Devis Epassy":33,"Simon Ngapandouetnbu":23,"Jean-Charles Castelletto":31,"Christopher Wooh":24,"Harold Moukoudi":28,"Nouhou Tolo":29,"Jackson Tchatchoua":25,"Michael Ngadeu":35,"Enzo Ebosse":27,"Collins Fai":34,"Andre-Frank Zambo Anguissa":30,"Carlos Baleba":22,"Martin Hongla":28,"Olivier Ntcham":30,"Yvan Neyou":29,"Olivier Kemen":30,"Bryan Mbeumo":27,"Vincent Aboubakar":34,"Karl Toko Ekambi":33,"Eric Maxim Choupo-Moting":37,"Georges-Kevin Nkoudou":31,"Faris Moumbagna":26,"Frank Magri":26,
"Lionel Messi":39,"Cristiano Ronaldo":41,"Luka Modric":40,"Neymar":34,"Angel Di Maria":38,"Edin Dzeko":40,"Miralem Pjanic":36,"Marko Arnautovic":37,"Olivier Giroud":39,"Pepe":43,
"Kylian Mbappe":27,"Erling Haaland":26,"Vinicius Jr":26,"Jude Bellingham":23,"Lamine Yamal":18,"Pedri":24,"Gavi":22,"Pau Cubarsi":19,"Jamal Musiala":23,"Florian Wirtz":23,"Endrick":20,"Kenan Yildiz":21,"Arda Guler":21,"Warren Zaire-Emery":20,"Desire Doue":21,"Kendry Paez":19,"Gilberto Mora":18,"Estevao":19,"Savinho":22,"Alejandro Garnacho":22,"Kobbie Mainoo":21,"Jorrel Hato":20,"Antonio Nusa":21,"Lucas Bergvall":20,"Ibrahim Maza":21,
"Lautaro Martinez":29,"Julian Alvarez":26,"Emiliano Martinez":34,"Cristian Romero":28,"Lisandro Martinez":28,"Rodrigo De Paul":32,"Alexis Mac Allister":28,"Enzo Fernandez":25,"Nicolas Otamendi":38,"Nahuel Molina":28,"Nicolas Tagliafico":34,"Giovani Lo Celso":30,"Leandro Paredes":32,"Paulo Dybala":33,"Nicolas Gonzalez":28,"Thiago Almada":25,
"Ousmane Dembele":29,"Marcus Thuram":29,"Bradley Barcola":24,"Michael Olise":25,"Rayan Cherki":23,"Randal Kolo Muani":28,"Jean-Philippe Mateta":29,"Mike Maignan":31,"Jules Kounde":28,"William Saliba":25,"Ibrahima Konate":27,"Theo Hernandez":29,"Dayot Upamecano":28,"N'Golo Kante":35,"Aurelien Tchouameni":26,"Eduardo Camavinga":24,"Manu Kone":25,
"Nico Williams":24,"Dani Olmo":28,"Ferran Torres":26,"Mikel Oyarzabal":29,"Alvaro Morata":34,"Rodri":30,"Fabian Ruiz":30,"Martin Zubimendi":27,"Mikel Merino":30,"Unai Simon":29,"David Raya":31,"Aymeric Laporte":32,"Pedro Porro":27,"Marc Cucurella":28,"Alejandro Grimaldo":31,
"Harry Kane":33,"Bukayo Saka":25,"Phil Foden":26,"Cole Palmer":24,"Marcus Rashford":29,"Anthony Gordon":25,"Ollie Watkins":31,"Jarrod Bowen":30,"Dominic Solanke":29,"Noni Madueke":24,"Declan Rice":27,"Eberechi Eze":28,"James Maddison":30,"Morgan Rogers":24,"Jordan Pickford":32,"Dean Henderson":29,"John Stones":32,"Marc Guehi":26,"Reece James":27,"Tino Livramento":24,"Dan Burn":34,
"Rafael Leao":27,"Goncalo Ramos":25,"Pedro Neto":26,"Joao Felix":27,"Francisco Conceicao":24,"Bruno Fernandes":32,"Bernardo Silva":32,"Vitinha":26,"Joao Neves":22,"Ruben Dias":29,"Diogo Costa":27,"Joao Cancelo":32,"Nuno Mendes":24,"Diogo Dalot":27,"Goncalo Inacio":25,
"Cody Gakpo":27,"Memphis Depay":32,"Donyell Malen":27,"Crysencio Summerville":25,"Virgil van Dijk":35,"Nathan Ake":31,"Jurrien Timber":25,"Denzel Dumfries":30,"Frenkie de Jong":29,"Ryan Gravenberch":24,"Tijjani Reijnders":28,"Teun Koopmeiners":28,"Bart Verbruggen":24,
"Kai Havertz":27,"Deniz Undav":30,"Maximilian Beier":24,"Niclas Fullkrug":33,"Serge Gnabry":31,"Leroy Sane":30,"Joshua Kimmich":31,"Leon Goretzka":31,"Aleksandar Pavlovic":22,"Antonio Rudiger":33,"Manuel Neuer":40,"Jonathan Tah":30,"Nico Schlotterbeck":27,"David Raum":28,
"Kevin De Bruyne":35,"Romelu Lukaku":33,"Jeremy Doku":24,"Leandro Trossard":32,"Charles De Ketelaere":25,"Thibaut Courtois":34,"Amadou Onana":25,"Youri Tielemans":29,"Timothy Castagne":31,"Arthur Theate":26,"Zeno Debast":23,
"Mateo Kovacic":32,"Andrej Kramaric":35,"Ante Budimir":35,"Petar Musa":28,"Josko Gvardiol":24,"Josip Sutalo":26,"Mario Pasalic":31,"Luka Sucic":24,"Martin Baturina":23,"Dominik Livakovic":31,
"Federico Valverde":28,"Darwin Nunez":27,"Facundo Pellistri":25,"Ronald Araujo":27,"Jose Maria Gimenez":31,"Mathias Olivera":29,"Manuel Ugarte":25,"Rodrigo Bentancur":29,"Nicolas de la Cruz":29,"Giorgian de Arrascaeta":32,"Sergio Rochet":33,
"Luis Diaz":29,"Jhon Cordoba":33,"Luis Suarez":24,"James Rodriguez":35,"Richard Rios":26,"Jhon Arias":29,"Jefferson Lerma":32,"Davinson Sanchez":30,"Daniel Munoz":30,"Yerry Mina":32,"Johan Mojica":34,"Camilo Vargas":37,
"Moises Caicedo":25,"Piero Hincapie":24,"Willian Pacho":25,"Pervis Estupinan":28,"Enner Valencia":37,"Gonzalo Plata":26,"Felix Torres":29,
"Christian Pulisic":28,"Weston McKennie":28,"Tyler Adams":27,"Folarin Balogun":25,"Gio Reyna":24,"Yunus Musah":24,"Tim Weah":26,"Antonee Robinson":29,"Sergino Dest":26,"Chris Richards":26,"Matt Turner":32,"Ricardo Pepi":23,
"Santiago Gimenez":25,"Hirving Lozano":31,"Edson Alvarez":29,"Raul Jimenez":35,"Cesar Montes":29,"Orbelin Pineda":30,"Johan Vasquez":28,"Alvaro Fidalgo":30,"Luis Chavez":30,
"Alphonso Davies":26,"Jonathan David":26,"Stephen Eustaquio":30,"Tajon Buchanan":27,"Ismael Kone":24,"Cyle Larin":31,"Moise Bombito":26,"Alistair Johnston":28,
"Achraf Hakimi":28,"Brahim Diaz":27,"Hakim Ziyech":33,"Youssef En-Nesyri":29,"Noussair Mazraoui":29,"Nayef Aguerd":30,"Sofyan Amrabat":30,"Yassine Bounou":35,"Azzedine Ounahi":26,"Ayoub El Kaabi":33,"Soufiane Rahimi":30,"Bilal El Khannouss":22,"Abdesamad Ezzalzouli":25,
"Sadio Mane":34,"Nicolas Jackson":25,"Ismaila Sarr":28,"Iliman Ndiaye":26,"Boulaye Dia":30,"Kalidou Koulibaly":35,"Abdou Diallo":30,"Edouard Mendy":34,"Pape Matar Sarr":24,"Idrissa Gana Gueye":37,"Lamine Camara":22,
"Mohamed Salah":34,"Omar Marmoush":27,"Trezeguet":32,"Mostafa Mohamed":29,"Mohamed Elneny":34,"Emam Ashour":28,"Mohamed Abdelmonem":29,
"Martin Odegaard":28,"Alexander Sorloth":31,"Oscar Bobb":23,"Jorgen Strand Larsen":26,"Sander Berge":28,"Kristoffer Ajer":28,"Orjan Nyland":36,"Fredrik Aursnes":31,
"Alexander Isak":27,"Viktor Gyokeres":28,"Anthony Elanga":24,"Dejan Kulusevski":26,"Victor Lindelof":32,"Isak Hien":27,"Yasin Ayari":23,
"Hakan Calhanoglu":32,"Ferdi Kadioglu":27,"Merih Demiral":28,"Kerem Akturkoglu":28,"Orkun Kokcu":26,"Ugurcan Cakir":30,"Cengiz Under":29,
"Granit Xhaka":34,"Manuel Akanji":31,"Breel Embolo":29,"Dan Ndoye":26,"Denis Zakaria":30,"Remo Freuler":34,"Gregor Kobel":29,"Nico Elvedi":30,"Ricardo Rodriguez":34,"Fabian Rieder":24,
"David Alaba":34,"Marcel Sabitzer":32,"Konrad Laimer":29,"Christoph Baumgartner":27,"Kevin Danso":28,"Nicolas Seiwald":25,"Paul Wanner":21,
"Andy Robertson":32,"Scott McTominay":30,"John McGinn":32,"Billy Gilmour":25,"Kieran Tierney":29,"Che Adams":30,"Lewis Ferguson":27,"Angus Gunn":30,
"Mathew Ryan":34,"Harry Souttar":28,"Jackson Irvine":33,"Aziz Behich":36,"Riley McGree":28,"Connor Metcalfe":27,"Alessandro Circati":23,
"Takefusa Kubo":25,"Kaoru Mitoma":29,"Wataru Endo":33,"Ritsu Doan":28,"Daichi Kamada":30,"Ao Tanaka":28,"Junya Ito":33,"Ko Itakura":29,"Takehiro Tomiyasu":28,"Zion Suzuki":24,"Ayase Ueda":28,"Daizen Maeda":29,"Hiroki Ito":27,
"Son Heungmin":34,"Kim Minjae":30,"Lee Kangin":25,"Hwang Heechan":30,"Hwang Inbeom":30,"Lee Jaesung":34,"Cho Guesung":28,"Jo Hyeonwoo":35,"Bae Junho":23,
"Mehdi Taremi":34,"Sardar Azmoun":31,"Alireza Jahanbakhsh":33,"Alireza Beiranvand":34,"Saman Ghoddos":33,
"Riyad Mahrez":35,"Amine Gouiri":26,"Mohamed Amine Amoura":26,"Rayan Ait Nouri":25,"Ramy Bensebaini":31,"Houssem Aouar":28,"Anis Hadj Moussa":24,
"Sebastien Haller":32,"Franck Kessie":30,"Simon Adingra":24,"Amad Diallo":24,"Nicolas Pepe":31,"Ousmane Diomande":23,"Wilfried Singo":26,"Evan Ndicka":27,"Seko Fofana":31,"Eric Bailly":32,"Elye Wahi":23,
"Mohammed Kudus":26,"Thomas Partey":33,"Inaki Williams":32,"Antoine Semenyo":26,"Jordan Ayew":35,"Ernest Nuamah":23,"Kamaldeen Sulemana":24,"Abdul Fatawu Issahaku":22,
"Yoane Wissa":30,"Chancel Mbemba":32,"Aaron Wan-Bissaka":29,"Cedric Bakambu":35,"Theo Bongonda":31,"Simon Banza":30,
"Miguel Almiron":32,"Julio Enciso":22,"Antonio Sanabria":30,"Gustavo Gomez":33,"Omar Alderete":30,"Diego Gomez":23,"Andres Cubas":30,
"Adalberto Carrasquilla":28,"Akram Afif":30,"Almoez Ali":30,"Salem Al Dawsari":35,"Ellyes Skhiri":31,"Hannibal Mejbri":23,"Youssef Msakni":36,
"Eldor Shomurodov":31,"Abbosbek Fayzullaev":23,"Abdukodir Khusanov":22,"Chris Wood":35,"Patrik Schick":30,"Adam Hlozek":24,"Tomas Soucek":31,
"Victor Osimhen":28,"Ademola Lookman":29,"Robert Lewandowski":38,"Dusan Vlahovic":26,
// Explicit 2026 ages for both Irish squads (derived from EA birthdates)
"Caoimhin Kelleher":27,"Mark Travers":27,"Gavin Bazunu":24,"Nathan Collins":25,"Dara O'Shea":27,"Jake O'Brien":25,"Andrew Omobamidele":23,"Seamus Coleman":37,"Matt Doherty":34,"Liam Scales":27,"Robbie Brady":34,"Josh Cullen":30,"Jayson Molumby":26,"Jason Knight":25,"Finn Azaz":25,"Sammie Szmodics":30,"Will Smallbone":26,"Evan Ferguson":21,"Troy Parrott":24,"Adam Idah":25,"Chiedozie Ogbene":29,"Mikey Johnston":27,
"Bailey Peacock-Farrell":29,"Conor Hazard":28,"Pierce Charles":20,"Daniel Ballard":26,"Paddy McNair":31,"Ciaron Brown":28,"Trai Hume":24,"Conor Bradley":22,"Jamal Lewis":28,"Eoin Toal":27,"Shea Charles":22,"George Saville":33,"Isaac Price":22,"Jordan Thompson":29,"Ali McCann":26,"Ethan Galbraith":25,"Dion Charles":30,"Callum Marshall":21,"Paul Smyth":28,"Jamie Reid":31,"Ross McCausland":23
};
// Large GENERIC (non-current-player) name pools per country, so generated youth get
// nation-appropriate names that differ between countries (Dutch ≠ English ≠ German) and don't
// clone current stars. Merged on top of COUNTRY_NAMES in pGenName. Surnames are common real
// family names; first names are common given names. Covers the prominent distinct-name nations;
// others fall back to their confederation pool.
const GENERIC_NAMES={
ENG:{first:["Jack","Tom","Charlie","George","Jacob","Alfie","Oscar","Lewis","Callum","Connor","Ryan","Dylan","Joe","Sam","Ben","Max","Luke","Nathan","Reuben","Aaron","Josh","Harvey","Freddie","Archie"],last:["Smith","Taylor","Brown","Wilson","Wright","Roberts","Hughes","Green","Hall","Clarke","Turner","Hill","Cooper","Ward","Baker","Morris","Cook","Bennett","Carter","Phillips","Collins","Murray","Reid","Barnes","Ellis","Chambers","Holmes","Webb","Fletcher","Holloway"]},
SCO:{first:["Callum","Ryan","Lewis","Connor","Scott","Jack","Liam","Aaron","Kieran","Cameron","Greig","Fraser","Stuart","Grant","Craig","Euan","Lyall","Murray","Robbie","Ross"],last:["Campbell","Stewart","Reid","Murray","Fraser","Ross","Kerr","Boyd","Cameron","Wallace","Munro","Grant","Sinclair","Henderson","Bruce","Hamilton","Gallacher","Docherty","Maguire","Brodie"]},
NED:{first:["Daan","Sem","Lucas","Levi","Finn","Bram","Sven","Thijs","Jesse","Ruben","Tijn","Lars","Stijn","Niels","Bas","Wout","Teun","Gijs","Koen","Joris"],last:["de Boer","Bakker","Smit","Meijer","de Wit","van Dam","Mulder","de Groot","Bos","Vos","Peters","Hendriks","van Leeuwen","Dekker","Brouwer","van der Meer","Kok","Jacobs","Kuiper","Scholten","Willems","Maas","Vermeulen","de Lange"]},
GER:{first:["Lukas","Leon","Finn","Paul","Jonas","Luca","Felix","Maximilian","Tim","Moritz","Erik","Jan","Niklas","Tom","David","Julian","Florian","Philipp","Nico","Linus"],last:["Schmidt","Fischer","Meyer","Wagner","Schulz","Hoffmann","Koch","Bauer","Richter","Klein","Wolf","Schroder","Neumann","Schwarz","Zimmermann","Braun","Krause","Lehmann","Werner","Hartmann","Lange","Kruger","Frank","Vogel"]},
FRA:{first:["Hugo","Lucas","Gabriel","Louis","Raphael","Jules","Adam","Noah","Sacha","Liam","Nathan","Theo","Enzo","Clement","Antoine","Maxime","Quentin","Bastien","Mathis","Evan"],last:["Bernard","Thomas","Robert","Richard","Petit","Durand","Leroy","Simon","Michel","David","Bertrand","Roux","Vincent","Fournier","Morel","Girard","Mercier","Boyer","Blanc","Guerin","Rousseau","Faure","Garnier","Chevalier"]},
ESP:{first:["Hugo","Martin","Lucas","Mateo","Leo","Daniel","Pablo","Alvaro","Adrian","David","Diego","Mario","Marcos","Sergio","Javier","Marc","Pau","Nico","Iker","Hector"],last:["Garcia","Fernandez","Gonzalez","Lopez","Sanchez","Perez","Martin","Jimenez","Ruiz","Hernandez","Moreno","Munoz","Alonso","Gutierrez","Navarro","Dominguez","Vazquez","Gil","Serrano","Blanco","Molina","Castro","Ortega","Delgado"]},
POR:{first:["Joao","Francisco","Afonso","Martim","Tomas","Santiago","Duarte","Tiago","Miguel","Pedro","Andre","Rafael","Gabriel","Dinis","Vasco","Salvador","Gui","Simao","Lourenco","Henrique"],last:["Ferreira","Pereira","Oliveira","Rodrigues","Martins","Sousa","Goncalves","Gomes","Lopes","Marques","Alves","Ribeiro","Pinto","Teixeira","Moreira","Correia","Nunes","Soares","Vieira","Monteiro","Cardoso","Carvalho","Coelho","Tavares"]},
ITA:{first:["Leonardo","Francesco","Alessandro","Lorenzo","Mattia","Andrea","Gabriele","Riccardo","Tommaso","Edoardo","Matteo","Giuseppe","Federico","Davide","Simone","Marco","Luca","Diego","Samuele","Christian"],last:["Russo","Ferrari","Esposito","Romano","Colombo","Ricci","Marino","Greco","Gallo","Conti","De Luca","Mancini","Giordano","Rizzo","Lombardi","Moretti","Barbieri","Fontana","Santoro","Mariani","Rinaldi","Caruso","Ferrara","Galli"]},
BEL:{first:["Lucas","Liam","Noah","Louis","Arthur","Jules","Adam","Victor","Mathis","Finn","Mauro","Vince","Tuur","Wout","Senne","Lars","Milan","Stan","Ferre","Lowie"],last:["Peeters","Janssens","Maes","Jacobs","Mertens","Claes","Goossens","Wouters","De Smet","Lambert","Dupont","Hermans","Van Damme","De Clercq","Verhoeven","Coppens","Segers","Smets","Michiels","Aerts","Willems","De Backer"]},
SUI:{first:["Noah","Liam","Leon","Luca","Elias","Gabriel","David","Tim","Jan","Nico","Loris","Joel","Dario","Sven","Yanick","Levin","Andri","Fabio","Simon","Nevio"],last:["Meier","Muller","Keller","Huber","Schmid","Steiner","Brunner","Baumann","Gerber","Frei","Widmer","Moser","Graf","Suter","Bachmann","Hofer","Kaufmann","Zimmermann","Vogel","Roth"]},
AUT:{first:["David","Maximilian","Tobias","Lukas","Julian","Felix","Jakob","Paul","Elias","Fabian","Simon","Florian","Sebastian","Matthias","Daniel","Lorenz","Raphael","Valentin","Stefan","Manuel"],last:["Gruber","Huber","Bauer","Wagner","Mayer","Steiner","Moser","Hofer","Leitner","Berger","Fuchs","Eder","Fischer","Schwarz","Wimmer","Reiter","Lang","Pichler","Wolf","Brunner"]},
SWE:{first:["Liam","William","Lucas","Oscar","Elias","Hugo","Noah","Adam","Albin","Filip","Axel","Viktor","Melker","Theo","Gustav","Erik","Nils","Anton","Emil","Ludvig"],last:["Andersson","Johansson","Karlsson","Nilsson","Eriksson","Larsson","Olsson","Persson","Svensson","Gustafsson","Pettersson","Jonsson","Jansson","Hansson","Bengtsson","Lindberg","Lindqvist","Berg","Lundgren","Sandberg"]},
NOR:{first:["Jakob","Emil","Noah","Oliver","Filip","William","Aksel","Henrik","Mathias","Tobias","Sander","Magnus","Kristian","Markus","Elias","Sindre","Even","Herman","Iver","Jonas"],last:["Hansen","Johansen","Olsen","Larsen","Andersen","Pedersen","Nilsen","Kristiansen","Jensen","Karlsen","Johnsen","Eriksen","Berg","Haugen","Moen","Lie","Halvorsen","Iversen","Bakken","Strand"]},
DEN:{first:["William","Oscar","Lucas","Victor","Alfred","Carl","Malthe","Noah","Valdemar","August","Emil","Frederik","Magnus","Anton","Elias","Oliver","Storm","Aksel","Felix","Villads"],last:["Nielsen","Jensen","Hansen","Pedersen","Andersen","Christensen","Larsen","Sorensen","Rasmussen","Jorgensen","Petersen","Madsen","Kristensen","Olsen","Thomsen","Christiansen","Poulsen","Johansen","Knudsen","Mortensen"]},
POL:{first:["Jakub","Kacper","Antoni","Filip","Jan","Szymon","Franciszek","Mikolaj","Wojciech","Aleksander","Bartosz","Igor","Adam","Marcel","Tomasz","Piotr","Pawel","Michal","Krzysztof","Dawid"],last:["Nowak","Kowalski","Wisniewski","Wojcik","Kowalczyk","Kaminski","Lewandowski","Zielinski","Szymanski","Wozniak","Dabrowski","Kozlowski","Jankowski","Mazur","Kwiatkowski","Krawczyk","Piotrowski","Grabowski","Pawlak","Michalski"]},
TUR:{first:["Yusuf","Eymen","Omer","Mustafa","Ahmet","Mehmet","Emir","Berat","Burak","Kerem","Arda","Ali","Can","Efe","Mert","Baris","Emre","Furkan","Kaan","Tunahan"],last:["Yilmaz","Kaya","Demir","Sahin","Celik","Yildiz","Yildirim","Ozturk","Aydin","Ozdemir","Arslan","Dogan","Kilic","Aslan","Cetin","Kara","Koc","Kurt","Sen","Polat"]},
CRO:{first:["Luka","Ivan","Marko","Matej","David","Filip","Ante","Josip","Karlo","Bruno","Petar","Roko","Nikola","Toma","Jakov","Borna","Mateo","Leon","Fran","Dominik"],last:["Horvat","Kovacevic","Babic","Maric","Juric","Novak","Kovacic","Vukovic","Knezevic","Markovic","Petrovic","Matic","Tomic","Blazevic","Grgic","Pavlovic","Radic","Bozic","Saric","Vidovic"]},
SRB:{first:["Luka","Stefan","Nikola","Lazar","Marko","Filip","Vukasin","Aleksa","Andrej","Mihailo","Dusan","Petar","Ognjen","Vasilije","Strahinja","Uros","Milos","Nemanja","Bogdan","Veljko"],last:["Jovanovic","Petrovic","Nikolic","Markovic","Stojanovic","Ilic","Stankovic","Pavlovic","Milosevic","Djordjevic","Kostic","Lukic","Ristic","Mitrovic","Savic","Popovic","Todorovic","Simic","Maksimovic","Vasic"]},
JPN:{first:["Haruto","Sota","Yuto","Haruki","Sora","Itsuki","Yuma","Riku","Aoi","Hinata","Yamato","Ren","Kaito","Sho","Takumi","Daiki","Kenta","Ryo","Kei","Hayato"],last:["Sato","Suzuki","Takahashi","Tanaka","Watanabe","Yamamoto","Nakamura","Kobayashi","Kato","Yoshida","Yamada","Sasaki","Yamaguchi","Matsumoto","Inoue","Kimura","Hayashi","Shimizu","Yamazaki","Mori","Abe","Ikeda","Hashimoto","Ishikawa"]},
KOR:{first:["Min-jun","Seo-jun","Do-yun","Ye-jun","Si-woo","Ju-won","Ha-jun","Jun-seo","Geon-woo","Hyun-woo","Ji-ho","Sung-min","Jae-won","Woo-jin","Min-seok","Tae-yang","Dong-hyun","Sang-woo","Jin-woo","Seung-min"],last:["Kim","Lee","Park","Choi","Jung","Kang","Cho","Yoon","Jang","Lim","Han","Oh","Seo","Shin","Kwon","Hwang","Ahn","Song","Yoo","Hong"]},
USA:{first:["Liam","Noah","Oliver","Elijah","James","William","Mason","Ethan","Logan","Jacob","Jack","Luke","Owen","Caleb","Ryan","Nathan","Cooper","Hudson","Easton","Brody"],last:["Johnson","Williams","Jones","Davis","Miller","Brown","Wilson","Moore","Taylor","Anderson","Thomas","Jackson","White","Harris","Martin","Thompson","Robinson","Clark","Lewis","Young","King","Allen","Scott","Adams"]}
};
// Realistic squad age when a real age isn't known: GKs skew older, very few teenagers.
function realisticAge(pos){
  if(pos==='GK')return pIrnd(24,34);
  const r=Math.random();
  if(r<0.08)return pIrnd(18,21);
  if(r<0.72)return pIrnd(22,29);
  return pIrnd(30,34);
}

// ── Granular position label for a player given his group + rank within it ──
function detailPos(group,idx){
  if(group==='GK')return'GK';
  const map={
    DEF:['CB','RB','LB','CB','RB','LB','CB','CB'],
    MID:['CM','CDM','CAM','CM','LM','RM','CDM','CM'],
    FWD:['ST','LW','RW','ST','LW','RW','ST']
  };
  const a=map[group]||['SUB'];return a[idx]||a[a.length-1];
}

// ── Formations, by outfield group counts (DEF/MID/FWD), with per-slot labels ──
const FORMATIONS=[
  {name:'4-3-3', d:4,m:3,f:3, DEF:['LB','CB','CB','RB'], MID:['CM','CDM','CM'], FWD:['LW','ST','RW']},
  {name:'4-2-3-1',d:4,m:5,f:1, DEF:['LB','CB','CB','RB'], MID:['LM','CDM','CDM','CAM','RM'], FWD:['ST']},
  {name:'4-4-2', d:4,m:4,f:2, DEF:['LB','CB','CB','RB'], MID:['LM','CM','CM','RM'], FWD:['ST','ST']},
  {name:'3-4-3', d:3,m:4,f:3, DEF:['CB','CB','CB'], MID:['LM','CM','CM','RM'], FWD:['LW','ST','RW']},
  {name:'3-5-2', d:3,m:5,f:2, DEF:['CB','CB','CB'], MID:['LM','CM','CDM','CM','RM'], FWD:['ST','ST']},
  {name:'5-3-2', d:5,m:3,f:2, DEF:['LB','CB','CB','CB','RB'], MID:['CM','CDM','CM'], FWD:['ST','ST']}
];

// Place the best players into the most central slots of a line (so the top striker is ST,
// the top centre-back is a CB, etc.), then return them in positional left→right order.
function assignLine(labels,sorted){
  const n=labels.length,order=[...Array(n).keys()].sort((a,b)=>Math.abs(a-(n-1)/2)-Math.abs(b-(n-1)/2));
  const slots=new Array(n);order.forEach((slotI,k)=>{slots[slotI]=sorted[k];});
  return slots;
}
// Choose the formation that maximises the combined overall of the best XI it can field.
function pickBestXI(players){
  if(!players||!players.length)return null;
  const grp=g=>players.filter(p=>p.pos===g).sort((a,b)=>b.ovr-a.ovr);
  const gk=grp('GK'),df=grp('DEF'),mf=grp('MID'),fw=grp('FWD');
  if(!gk.length)return null;
  let best=null;
  FORMATIONS.forEach(F=>{
    if(df.length<F.d||mf.length<F.m||fw.length<F.f)return;
    const dS=df.slice(0,F.d),mS=mf.slice(0,F.m),fS=fw.slice(0,F.f);
    const sum=gk[0].ovr+dS.concat(mS,fS).reduce((s,p)=>s+p.ovr,0);
    if(!best||sum>best.sum)best={sum,F,raw:{DEF:dS,MID:mS,FWD:fS},gk:gk[0]};
  });
  if(!best){ // tiny squad: best-effort 4-3-3-ish from whatever exists
    const F=FORMATIONS[0];
    best={sum:0,F,raw:{DEF:df.slice(0,4),MID:mf.slice(0,3),FWD:fw.slice(0,3)},gk:gk[0]};
  }
  // positional rows + slot labels
  const rows={GK:[best.gk]},lbl={[best.gk.name]:'GK'};
  ['DEF','MID','FWD'].forEach(g=>{
    const slots=assignLine(best.F[g],best.raw[g]).filter(Boolean);
    rows[g]=slots;slots.forEach((p,i)=>{lbl[p.name]=best.F[g][i]||detailPos(g,i)});
  });
  best.rows=rows;best.labels=lbl;
  return best;
}

// ── Player photos: try a Wikipedia thumbnail, fall back to a nationality-aware avatar ──
function regionSkin(conf,name){
  const sets={
    CAF:['614335','ae5d29','d08b5b'],
    CONMEBOL:['d08b5b','edb98a','ae5d29'],
    CONCACAF:['d08b5b','edb98a','ffdbb4'],
    AFC:['edb98a','d08b5b','fd9841'],
    UEFA:['ffdbb4','edb98a','f8d25c'],
    OFC:['d08b5b','edb98a','614335']
  };
  const a=sets[conf]||['edb98a','ffdbb4'];
  let h=0;for(let i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))>>>0;
  return a[h%a.length];
}
function genAvatar(name,code){
  const conf=(typeof ALL_NATIONS!=='undefined'&&ALL_NATIONS[code]&&ALL_NATIONS[code][2])||'UEFA';
  const skin=regionSkin(conf,name||'');
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name||'x')}&skinColor=${skin}&radius=50&backgroundColor=1a3a5a,2a2050,1a5c3a`;
}
// Returns an <img> tag (avatar src) with a data-pl hook; loadWikiPhotos() upgrades it to a real photo.
function playerImg(name,code,size){
  const s=size||40;
  return `<img class="pl-photo" data-pl="${(name||'').replace(/"/g,'')}" src="${genAvatar(name,code)}" loading="lazy" style="width:${s}px;height:${s}px;border-radius:50%;object-fit:cover;object-position:50% 50%;background:#1a1a3a;vertical-align:middle">`;
}
// Fetch real Wikipedia thumbnails. Uses SEARCH (not exact title) so it resolves names that
// don't match the article title (e.g. "Son Heungmin" → "Son Heung-min"); pans to the face.
const _wikiCache={};
function loadWikiPhotos(){
  document.querySelectorAll('img.pl-photo[data-pl]').forEach(img=>{
    const name=img.getAttribute('data-pl');if(!name)return;img.removeAttribute('data-pl');
    const apply=thumb=>{if(thumb){img.src=thumb;img.style.objectPosition='50% 20%';}};
    if(_wikiCache[name]!==undefined){apply(_wikiCache[name]);return;}
    const url=`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(name+' footballer')}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=200&format=json&origin=*`;
    fetch(url).then(r=>r.json()).then(d=>{
      const pages=d&&d.query&&d.query.pages;
      const arr=pages?Object.values(pages).sort((a,b)=>(a.index||9)-(b.index||9)):[];
      const hit=arr.find(p=>p.thumbnail&&p.thumbnail.source);
      const thumb=hit&&hit.thumbnail.source;
      _wikiCache[name]=thumb||null;apply(thumb);
    }).catch(()=>{_wikiCache[name]=null;});
  });
}
