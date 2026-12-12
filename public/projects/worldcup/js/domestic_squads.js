// English club squads — re-scraped 2026-09-11 (first-team only, loan-outs excluded,
// academy trimmed, accent/alias-aware ratings). Deterministic from Wikipedia squad templates.
const DOMESTIC_SQUADS={
 "ARS": {
  "n": "Arsenal",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t3.png",
  "wiki": "Arsenal F.C.",
  "players": [
   {
    "name": "Bukayo Saka",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Martin Ødegaard",
    "pos": "MID",
    "nat": "NOR",
    "no": 8,
    "ovr": 87,
    "pot": 87,
    "age": 28
   },
   {
    "name": "Bruno Guimarães",
    "pos": "MID",
    "nat": "BRA",
    "no": 39,
    "ovr": 87,
    "pot": 91,
    "age": 20
   },
   {
    "name": "Declan Rice",
    "pos": "MID",
    "nat": "ENG",
    "no": 41,
    "ovr": 87,
    "pot": 87,
    "age": 27
   },
   {
    "name": "William Saliba",
    "pos": "DEF",
    "nat": "FRA",
    "no": 2,
    "ovr": 86,
    "pot": 86,
    "age": 25
   },
   {
    "name": "Gabriel Magalhães",
    "pos": "DEF",
    "nat": "BRA",
    "no": 6,
    "ovr": 86,
    "pot": 86,
    "age": 25
   },
   {
    "name": "David Raya",
    "pos": "GK",
    "nat": "ESP",
    "no": 1,
    "ovr": 85,
    "pot": 85,
    "age": 31
   },
   {
    "name": "Viktor Gyökeres",
    "pos": "FWD",
    "nat": "SWE",
    "no": 14,
    "ovr": 85,
    "pot": 85,
    "age": 28
   },
   {
    "name": "Ben White",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 84,
    "pot": 84,
    "age": 25
   },
   {
    "name": "Kai Havertz",
    "pos": "FWD",
    "nat": "GER",
    "no": 29,
    "ovr": 84,
    "pot": 84,
    "age": 27
   },
   {
    "name": "Martín Zubimendi",
    "pos": "MID",
    "nat": "ESP",
    "no": 36,
    "ovr": 84,
    "pot": 84,
    "age": 27
   },
   {
    "name": "Piero Hincapié",
    "pos": "DEF",
    "nat": "ECU",
    "no": 5,
    "ovr": 83,
    "pot": 83,
    "age": 24
   },
   {
    "name": "Mikel Merino",
    "pos": "MID",
    "nat": "ESP",
    "no": 23,
    "ovr": 83,
    "pot": 83,
    "age": 30
   },
   {
    "name": "Eberechi Eze",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 82,
    "pot": 82,
    "age": 28
   },
   {
    "name": "Jurriën Timber",
    "pos": "DEF",
    "nat": "NED",
    "no": 12,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Ezri Konsa",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Kepa Arrizabalaga",
    "pos": "GK",
    "nat": "ESP",
    "no": 13,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "Noni Madueke",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 79,
    "pot": 79,
    "age": 24
   },
   {
    "name": "Myles Lewis-Skelly",
    "pos": "DEF",
    "nat": "ENG",
    "no": 49,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Riccardo Calafiori",
    "pos": "DEF",
    "nat": "ITA",
    "no": 33,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Christos Tzolis",
    "pos": "FWD",
    "nat": "GRE",
    "no": 17,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Illan Meslier",
    "pos": "GK",
    "nat": "FRA",
    "no": 30,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Cristhian Mosquera",
    "pos": "DEF",
    "nat": "ESP",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "David Raya",
    "Kepa Arrizabalaga",
    "Illan Meslier"
   ],
   "DEF": [
    "William Saliba",
    "Gabriel Magalhães",
    "Ben White",
    "Piero Hincapié",
    "Jurriën Timber",
    "Ezri Konsa",
    "Myles Lewis-Skelly",
    "Riccardo Calafiori",
    "Cristhian Mosquera"
   ],
   "MID": [
    "Bukayo Saka",
    "Martin Ødegaard",
    "Bruno Guimarães",
    "Declan Rice",
    "Martín Zubimendi",
    "Mikel Merino",
    "Eberechi Eze"
   ],
   "FWD": [
    "Viktor Gyökeres",
    "Kai Havertz",
    "Noni Madueke",
    "Christos Tzolis"
   ]
  },
  "a": 81,
  "m": 86,
  "d": 84
 },
 "AVL": {
  "n": "Aston Villa",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t7.png",
  "wiki": "Aston Villa F.C.",
  "players": [
   {
    "name": "Emiliano Buendía",
    "pos": "MID",
    "nat": "ARG",
    "no": 10,
    "ovr": 86,
    "pot": 86,
    "age": 25
   },
   {
    "name": "Boubacar Kamara",
    "pos": "MID",
    "nat": "FRA",
    "no": 8,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Leon Goretzka",
    "pos": "MID",
    "nat": "GER",
    "no": 27,
    "ovr": 82,
    "pot": 82,
    "age": 31
   },
   {
    "name": "Nicolas Jackson",
    "pos": "FWD",
    "nat": "SEN",
    "no": 11,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Alejandro Garnacho",
    "pos": "FWD",
    "nat": "ARG",
    "no": 17,
    "ovr": 81,
    "pot": 88,
    "age": 22
   },
   {
    "name": "Amadou Onana",
    "pos": "MID",
    "nat": "BEL",
    "no": 24,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Matty Cash",
    "pos": "DEF",
    "nat": "POL",
    "no": 2,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Tyrone Mings",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "John McGinn",
    "pos": "MID",
    "nat": "SCO",
    "no": 7,
    "ovr": 80,
    "pot": 80,
    "age": 32
   },
   {
    "name": "Pau Torres",
    "pos": "DEF",
    "nat": "ESP",
    "no": 14,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Aaron Wan-Bissaka",
    "pos": "DEF",
    "nat": "COD",
    "no": 29,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "João Gomes",
    "pos": "MID",
    "nat": "BRA",
    "no": 35,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Victor Lindelöf",
    "pos": "DEF",
    "nat": "SWE",
    "no": 3,
    "ovr": 79,
    "pot": 79,
    "age": 32
   },
   {
    "name": "Zion Suzuki",
    "pos": "GK",
    "nat": "JPN",
    "no": 1,
    "ovr": 78,
    "pot": 87,
    "age": 24
   },
   {
    "name": "Ross Barkley",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Lamare Bogarde",
    "pos": "MID",
    "nat": "NED",
    "no": 26,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Ian Maatsen",
    "pos": "DEF",
    "nat": "NED",
    "no": 22,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Ibrahim Mbaye",
    "pos": "FWD",
    "nat": "SEN",
    "no": 19,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Modou Kéba Cissé",
    "pos": "DEF",
    "nat": "SEN",
    "no": 48,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Johan Manzambi",
    "pos": "MID",
    "nat": "SUI",
    "no": 44,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Taylor Harwood-Bellis",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Matteo Ruggeri",
    "pos": "DEF",
    "nat": "ITA",
    "no": 13,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "James Wright",
    "pos": "GK",
    "nat": "ENG",
    "no": 42,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Marco Bizot",
    "pos": "GK",
    "nat": "NED",
    "no": 40,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Jamaldeen Jimoh-Aloba",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "George Hemmings",
    "pos": "MID",
    "nat": "ENG",
    "no": 53,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Tammy Abraham",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Alysson",
    "pos": "FWD",
    "nat": "BRA",
    "no": 47,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Brian Madjo",
    "pos": "FWD",
    "nat": "ENG",
    "no": 39,
    "ovr": 67,
    "pot": 71,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Zion Suzuki",
    "James Wright",
    "Marco Bizot"
   ],
   "DEF": [
    "Matty Cash",
    "Tyrone Mings",
    "Pau Torres",
    "Aaron Wan-Bissaka",
    "Victor Lindelöf",
    "Ian Maatsen",
    "Modou Kéba Cissé",
    "Taylor Harwood-Bellis",
    "Matteo Ruggeri"
   ],
   "MID": [
    "Emiliano Buendía",
    "Boubacar Kamara",
    "Leon Goretzka",
    "Amadou Onana",
    "John McGinn",
    "João Gomes",
    "Ross Barkley",
    "Lamare Bogarde",
    "Johan Manzambi",
    "Jamaldeen Jimoh-Aloba",
    "George Hemmings"
   ],
   "FWD": [
    "Nicolas Jackson",
    "Alejandro Garnacho",
    "Ibrahim Mbaye",
    "Tammy Abraham",
    "Alysson",
    "Brian Madjo"
   ]
  },
  "a": 76,
  "m": 82,
  "d": 80
 },
 "BOU": {
  "n": "Bournemouth",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t91.png",
  "wiki": "AFC Bournemouth",
  "players": [
   {
    "name": "António Silva",
    "pos": "DEF",
    "nat": "POR",
    "no": 14,
    "ovr": 86,
    "pot": 86,
    "age": 25
   },
   {
    "name": "Alex Scott",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Juanlu Sánchez",
    "pos": "DEF",
    "nat": "ESP",
    "no": 24,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Tyler Adams",
    "pos": "MID",
    "nat": "USA",
    "no": 12,
    "ovr": 80,
    "pot": 80,
    "age": 27
   },
   {
    "name": "Daniel Jebbison",
    "pos": "FWD",
    "nat": "CAN",
    "no": 29,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Evanilson",
    "pos": "FWD",
    "nat": "BRA",
    "no": 9,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Alex Tóth",
    "pos": "MID",
    "nat": "HUN",
    "no": 27,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Justin Kluivert",
    "pos": "FWD",
    "nat": "NED",
    "no": 19,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Amine Adli",
    "pos": "MID",
    "nat": "MAR",
    "no": 21,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Eli Junior Kroupi",
    "pos": "FWD",
    "nat": "FRA",
    "no": 22,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Ryan Christie",
    "pos": "MID",
    "nat": "SCO",
    "no": 10,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Marcus Tavernier",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Lewis Cook",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Julio Soler",
    "pos": "DEF",
    "nat": "ARG",
    "no": 6,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Fraser Forster",
    "pos": "GK",
    "nat": "ENG",
    "no": 17,
    "ovr": 76,
    "pot": 76,
    "age": 29
   },
   {
    "name": "Bafodé Diakité",
    "pos": "DEF",
    "nat": "FRA",
    "no": 18,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Julián Araujo",
    "pos": "DEF",
    "nat": "MEX",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Veljko Milosavljević",
    "pos": "DEF",
    "nat": "SRB",
    "no": 44,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Álvaro Rodríguez",
    "pos": "FWD",
    "nat": "URU",
    "no": 30,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Ben Gannon-Doak",
    "pos": "FWD",
    "nat": "SCO",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Max Aarons",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Đorđe Petrović",
    "pos": "GK",
    "nat": "SRB",
    "no": 1,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "David Brooks",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Michele Di Gregorio",
    "pos": "GK",
    "nat": "ITA",
    "no": 20,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "James Hill",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Adrien Truffert",
    "pos": "DEF",
    "nat": "FRA",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Rayan",
    "pos": "FWD",
    "nat": "BRA",
    "no": 37,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Adam Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 62,
    "pot": 62,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Fraser Forster",
    "Đorđe Petrović",
    "Michele Di Gregorio"
   ],
   "DEF": [
    "António Silva",
    "Juanlu Sánchez",
    "Julio Soler",
    "Bafodé Diakité",
    "Julián Araujo",
    "Veljko Milosavljević",
    "Max Aarons",
    "James Hill",
    "Adrien Truffert",
    "Adam Smith"
   ],
   "MID": [
    "Alex Scott",
    "Tyler Adams",
    "Alex Tóth",
    "Amine Adli",
    "Ryan Christie",
    "Marcus Tavernier",
    "Lewis Cook",
    "David Brooks"
   ],
   "FWD": [
    "Daniel Jebbison",
    "Evanilson",
    "Justin Kluivert",
    "Eli Junior Kroupi",
    "Álvaro Rodríguez",
    "Ben Gannon-Doak",
    "Rayan"
   ]
  },
  "a": 79,
  "m": 79,
  "d": 79
 },
 "BRE": {
  "n": "Brentford",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t94.png",
  "wiki": "Brentford F.C.",
  "players": [
   {
    "name": "Mathias Jensen",
    "pos": "MID",
    "nat": "DEN",
    "no": 8,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Igor Thiago",
    "pos": "FWD",
    "nat": "BRA",
    "no": 9,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Kim Ji-soo",
    "pos": "DEF",
    "nat": "KOR",
    "no": 36,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Caoimhín Kelleher",
    "pos": "GK",
    "nat": "IRL",
    "no": 1,
    "ovr": 79,
    "pot": 79,
    "age": 27
   },
   {
    "name": "Nathan Collins",
    "pos": "DEF",
    "nat": "IRL",
    "no": 22,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Gustavo Nunes",
    "pos": "FWD",
    "nat": "BRA",
    "no": 39,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Kristoffer Ajer",
    "pos": "DEF",
    "nat": "NOR",
    "no": 20,
    "ovr": 78,
    "pot": 78,
    "age": 28
   },
   {
    "name": "El Hadji Malick Diouf",
    "pos": "DEF",
    "nat": "SEN",
    "no": 25,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Rico Henry",
    "pos": "DEF",
    "nat": "JAM",
    "no": 3,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Mamadou Sangaré",
    "pos": "MID",
    "nat": "MLI",
    "no": 18,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Keane Lewis-Potter",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Mikkel Damsgaard",
    "pos": "MID",
    "nat": "DEN",
    "no": 24,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Aaron Hickey",
    "pos": "DEF",
    "nat": "SCO",
    "no": 2,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Sepp van den Berg",
    "pos": "DEF",
    "nat": "NED",
    "no": 4,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Kevin Schade",
    "pos": "FWD",
    "nat": "GER",
    "no": 7,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Vitaly Janelt",
    "pos": "MID",
    "nat": "GER",
    "no": 27,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Kaye Furo",
    "pos": "FWD",
    "nat": "BEL",
    "no": 47,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Dango Ouattara",
    "pos": "FWD",
    "nat": "BFA",
    "no": 11,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Fábio Carvalho",
    "pos": "MID",
    "nat": "POR",
    "no": 14,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Michael Kayode",
    "pos": "DEF",
    "nat": "ITA",
    "no": 33,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Josh Dasilva",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Hákon Valdimarsson",
    "pos": "GK",
    "nat": "ISL",
    "no": 12,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Ellery Balcombe",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Yehor Yarmolyuk",
    "pos": "MID",
    "nat": "UKR",
    "no": 6,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Callum Wilson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 13,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jaidon Anthony",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Benjamin Fredrick",
    "pos": "DEF",
    "nat": "NGA",
    "no": 48,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Antoni Milambo",
    "pos": "MID",
    "nat": "NED",
    "no": 17,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Jannik Schuster",
    "pos": "DEF",
    "nat": "AUT",
    "no": 44,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Caoimhín Kelleher",
    "Hákon Valdimarsson",
    "Ellery Balcombe"
   ],
   "DEF": [
    "Kim Ji-soo",
    "Nathan Collins",
    "Kristoffer Ajer",
    "El Hadji Malick Diouf",
    "Rico Henry",
    "Aaron Hickey",
    "Sepp van den Berg",
    "Michael Kayode",
    "Benjamin Fredrick",
    "Jannik Schuster"
   ],
   "MID": [
    "Mathias Jensen",
    "Mamadou Sangaré",
    "Keane Lewis-Potter",
    "Mikkel Damsgaard",
    "Vitaly Janelt",
    "Fábio Carvalho",
    "Josh Dasilva",
    "Yehor Yarmolyuk",
    "Antoni Milambo"
   ],
   "FWD": [
    "Igor Thiago",
    "Gustavo Nunes",
    "Kevin Schade",
    "Kaye Furo",
    "Dango Ouattara",
    "Callum Wilson",
    "Jaidon Anthony"
   ]
  },
  "a": 78,
  "m": 77,
  "d": 78
 },
 "BHA": {
  "n": "Brighton",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t36.png",
  "wiki": "Brighton & Hove Albion F.C.",
  "players": [
   {
    "name": "Kaoru Mitoma",
    "pos": "MID",
    "nat": "JPN",
    "no": 7,
    "ovr": 83,
    "pot": 83,
    "age": 29
   },
   {
    "name": "Lewis Dunk",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Bart Verbruggen",
    "pos": "GK",
    "nat": "NED",
    "no": 1,
    "ovr": 80,
    "pot": 87,
    "age": 24
   },
   {
    "name": "Ferdi Kadıoğlu",
    "pos": "DEF",
    "nat": "TUR",
    "no": 24,
    "ovr": 80,
    "pot": 80,
    "age": 27
   },
   {
    "name": "Matt O'Riley",
    "pos": "MID",
    "nat": "DEN",
    "no": 33,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Georginio Rutter",
    "pos": "FWD",
    "nat": "FRA",
    "no": 10,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Promise David",
    "pos": "FWD",
    "nat": "CAN",
    "no": 12,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Mats Wieffer",
    "pos": "DEF",
    "nat": "NED",
    "no": 27,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Jack Hinshelwood",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Chema Andrés",
    "pos": "MID",
    "nat": "ESP",
    "no": 14,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Maxim De Cuyper",
    "pos": "DEF",
    "nat": "BEL",
    "no": 29,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Luka Vušković",
    "pos": "DEF",
    "nat": "CRO",
    "no": 44,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Jaouen Hadjam",
    "pos": "DEF",
    "nat": "ALG",
    "no": 3,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Costinha",
    "pos": "DEF",
    "nat": "POR",
    "no": 20,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Diego Gómez (Paraguayan footballer)",
    "pos": "MID",
    "nat": "PAR",
    "no": 25,
    "ovr": 75,
    "pot": 75,
    "age": 23
   },
   {
    "name": "Yankuba Minteh",
    "pos": "MID",
    "nat": "GAM",
    "no": 11,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Yasin Ayari",
    "pos": "MID",
    "nat": "SWE",
    "no": 26,
    "ovr": 74,
    "pot": 86,
    "age": 23
   },
   {
    "name": "Malick Yalcouyé",
    "pos": "MID",
    "nat": "CIV",
    "no": 35,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Pascal Groß",
    "pos": "MID",
    "nat": "GER",
    "no": 13,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jason Steele",
    "pos": "GK",
    "nat": "ENG",
    "no": 23,
    "ovr": 73,
    "pot": 73,
    "age": 29
   },
   {
    "name": "Evan Ferguson",
    "pos": "FWD",
    "nat": "IRL",
    "no": 28,
    "ovr": 73,
    "pot": 83,
    "age": 21
   },
   {
    "name": "Michael Svoboda",
    "pos": "DEF",
    "nat": "AUT",
    "no": 30,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Ibrahim Osman",
    "pos": "MID",
    "nat": "GHA",
    "no": 15,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Stefanos Tzimas",
    "pos": "FWD",
    "nat": "GRE",
    "no": 9,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Tom McGill",
    "pos": "GK",
    "nat": "CAN",
    "no": 38,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Pascal Struijk",
    "pos": "DEF",
    "nat": "NED",
    "no": 4,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Olivier Boscagli",
    "pos": "DEF",
    "nat": "FRA",
    "no": 21,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Femi Azeez",
    "pos": "MID",
    "nat": "NGA",
    "no": 39,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Charalampos Kostoulas",
    "pos": "FWD",
    "nat": "GRE",
    "no": 19,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Zadok Yohanna",
    "pos": "MID",
    "nat": "NGA",
    "no": 36,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Bart Verbruggen",
    "Jason Steele",
    "Tom McGill"
   ],
   "DEF": [
    "Lewis Dunk",
    "Ferdi Kadıoğlu",
    "Mats Wieffer",
    "Maxim De Cuyper",
    "Luka Vušković",
    "Jaouen Hadjam",
    "Costinha",
    "Michael Svoboda",
    "Pascal Struijk",
    "Olivier Boscagli"
   ],
   "MID": [
    "Kaoru Mitoma",
    "Matt O'Riley",
    "Jack Hinshelwood",
    "Chema Andrés",
    "Diego Gómez (Paraguayan footballer)",
    "Yankuba Minteh",
    "Yasin Ayari",
    "Malick Yalcouyé",
    "Pascal Groß",
    "Ibrahim Osman",
    "Femi Azeez",
    "Zadok Yohanna"
   ],
   "FWD": [
    "Georginio Rutter",
    "Promise David",
    "Evan Ferguson",
    "Stefanos Tzimas",
    "Charalampos Kostoulas"
   ]
  },
  "a": 76,
  "m": 78,
  "d": 78
 },
 "CHE": {
  "n": "Chelsea",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t8.png",
  "wiki": "Chelsea F.C.",
  "players": [
   {
    "name": "Emiliano Martínez",
    "pos": "GK",
    "nat": "ARG",
    "no": 1,
    "ovr": 86,
    "pot": 86,
    "age": 34
   },
   {
    "name": "Moisés Caicedo",
    "pos": "MID",
    "nat": "ECU",
    "no": 25,
    "ovr": 86,
    "pot": 86,
    "age": 25
   },
   {
    "name": "Cole Palmer",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 85,
    "pot": 90,
    "age": 24
   },
   {
    "name": "Reece James",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 83,
    "pot": 83,
    "age": 27
   },
   {
    "name": "Estêvão Willian",
    "pos": "FWD",
    "nat": "BRA",
    "no": 41,
    "ovr": 83,
    "pot": 87,
    "age": 19
   },
   {
    "name": "Wesley Fofana",
    "pos": "DEF",
    "nat": "FRA",
    "no": 3,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Levi Colwill",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Pedro Neto",
    "pos": "FWD",
    "nat": "POR",
    "no": 7,
    "ovr": 82,
    "pot": 82,
    "age": 26
   },
   {
    "name": "João Pedro",
    "pos": "FWD",
    "nat": "BRA",
    "no": 9,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Jordan Henderson",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Josh Acheampong",
    "pos": "DEF",
    "nat": "ENG",
    "no": 34,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Jamie Gittens",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Malo Gusto",
    "pos": "DEF",
    "nat": "FRA",
    "no": 27,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Reggie Watson",
    "pos": "MID",
    "nat": "ENG",
    "no": 31,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Roméo Lavia",
    "pos": "MID",
    "nat": "BEL",
    "no": 45,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Maxence Lacroix",
    "pos": "DEF",
    "nat": "FRA",
    "no": 5,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Morgan Rogers",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 78,
    "pot": 86,
    "age": 24
   },
   {
    "name": "Jorrel Hato",
    "pos": "DEF",
    "nat": "NED",
    "no": 21,
    "ovr": 78,
    "pot": 90,
    "age": 20
   },
   {
    "name": "Teddy Sharman-Lowe",
    "pos": "GK",
    "nat": "ENG",
    "no": 28,
    "ovr": 78,
    "pot": 78,
    "age": 29
   },
   {
    "name": "Pep Chavarría",
    "pos": "DEF",
    "nat": "ESP",
    "no": 29,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Marco Palestra",
    "pos": "DEF",
    "nat": "ITA",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Emmanuel Emegha",
    "pos": "FWD",
    "nat": "NED",
    "no": 22,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Olutayo Subuloye",
    "pos": "DEF",
    "nat": "ENG",
    "no": 37,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Mahdi Nicoll-Jazuli",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Danny Welbeck",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Aarón Anselmino",
    "pos": "DEF",
    "nat": "ARG",
    "no": 30,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Mike Penders",
    "pos": "GK",
    "nat": "BEL",
    "no": 39,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Gabriel Slonina",
    "pos": "GK",
    "nat": "USA",
    "no": 44,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Geovany Quenda",
    "pos": "FWD",
    "nat": "POR",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Valentín Barco",
    "pos": "MID",
    "nat": "ARG",
    "no": 4,
    "ovr": 67,
    "pot": 67,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Emiliano Martínez",
    "Teddy Sharman-Lowe",
    "Mike Penders",
    "Gabriel Slonina"
   ],
   "DEF": [
    "Reece James",
    "Wesley Fofana",
    "Levi Colwill",
    "Josh Acheampong",
    "Malo Gusto",
    "Maxence Lacroix",
    "Jorrel Hato",
    "Pep Chavarría",
    "Marco Palestra",
    "Olutayo Subuloye",
    "Aarón Anselmino"
   ],
   "MID": [
    "Moisés Caicedo",
    "Cole Palmer",
    "Jordan Henderson",
    "Reggie Watson",
    "Roméo Lavia",
    "Morgan Rogers",
    "Mahdi Nicoll-Jazuli",
    "Valentín Barco"
   ],
   "FWD": [
    "Estêvão Willian",
    "Pedro Neto",
    "João Pedro",
    "Jamie Gittens",
    "Emmanuel Emegha",
    "Danny Welbeck",
    "Geovany Quenda"
   ]
  },
  "a": 81,
  "m": 82,
  "d": 81
 },
 "CRY": {
  "n": "Crystal Palace",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t31.png",
  "wiki": "Crystal Palace F.C.",
  "players": [
   {
    "name": "Quinten Timber",
    "pos": "MID",
    "nat": "NED",
    "no": 23,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Dean Henderson",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "Ismaïla Sarr",
    "pos": "FWD",
    "nat": "SEN",
    "no": 7,
    "ovr": 80,
    "pot": 80,
    "age": 28
   },
   {
    "name": "Jean-Philippe Mateta",
    "pos": "FWD",
    "nat": "FRA",
    "no": 14,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "Daichi Kamada",
    "pos": "MID",
    "nat": "JPN",
    "no": 18,
    "ovr": 80,
    "pot": 80,
    "age": 30
   },
   {
    "name": "Óscar Mingueza",
    "pos": "DEF",
    "nat": "ESP",
    "no": 30,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Jefferson Lerma",
    "pos": "MID",
    "nat": "COL",
    "no": 8,
    "ovr": 79,
    "pot": 79,
    "age": 32
   },
   {
    "name": "Takehiro Tomiyasu",
    "pos": "DEF",
    "nat": "JPN",
    "no": 17,
    "ovr": 79,
    "pot": 79,
    "age": 28
   },
   {
    "name": "Adam Wharton",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Chris Richards",
    "pos": "DEF",
    "nat": "USA",
    "no": 26,
    "ovr": 79,
    "pot": 79,
    "age": 26
   },
   {
    "name": "Cheick Doucouré",
    "pos": "MID",
    "nat": "MLI",
    "no": 28,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Tyrick Mitchell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Eddie Nketiah",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Dwight McNeil",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Jørgen Strand Larsen",
    "pos": "FWD",
    "nat": "NOR",
    "no": 22,
    "ovr": 78,
    "pot": 78,
    "age": 26
   },
   {
    "name": "Anan Khalaili",
    "pos": "DEF",
    "nat": "ISR",
    "no": 25,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Axel Disasi",
    "pos": "DEF",
    "nat": "FRA",
    "no": 5,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Honest Ahanor",
    "pos": "DEF",
    "nat": "ITA",
    "no": 21,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Will Hughes",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Zavier Gozo",
    "pos": "FWD",
    "nat": "USA",
    "no": 12,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Evann Guessand",
    "pos": "FWD",
    "nat": "CIV",
    "no": 29,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Chadi Riad",
    "pos": "DEF",
    "nat": "MAR",
    "no": 4,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Yéremy Pino",
    "pos": "FWD",
    "nat": "ESP",
    "no": 10,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Darío Osorio",
    "pos": "FWD",
    "nat": "CHI",
    "no": 24,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Remi Matthews",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Walter Benítez",
    "pos": "GK",
    "nat": "ARG",
    "no": 44,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Jaydee Canvot",
    "pos": "DEF",
    "nat": "FRA",
    "no": 6,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ben Chilwell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Dean Henderson",
    "Remi Matthews",
    "Walter Benítez"
   ],
   "DEF": [
    "Óscar Mingueza",
    "Takehiro Tomiyasu",
    "Chris Richards",
    "Tyrick Mitchell",
    "Anan Khalaili",
    "Axel Disasi",
    "Honest Ahanor",
    "Chadi Riad",
    "Jaydee Canvot",
    "Ben Chilwell"
   ],
   "MID": [
    "Quinten Timber",
    "Daichi Kamada",
    "Jefferson Lerma",
    "Adam Wharton",
    "Cheick Doucouré",
    "Will Hughes"
   ],
   "FWD": [
    "Ismaïla Sarr",
    "Jean-Philippe Mateta",
    "Eddie Nketiah",
    "Dwight McNeil",
    "Jørgen Strand Larsen",
    "Zavier Gozo",
    "Evann Guessand",
    "Yéremy Pino",
    "Darío Osorio"
   ]
  },
  "a": 79,
  "m": 80,
  "d": 79
 },
 "EVE": {
  "n": "Everton",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t11.png",
  "wiki": "Everton F.C.",
  "players": [
   {
    "name": "Jordan Pickford",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 84,
    "pot": 84,
    "age": 32
   },
   {
    "name": "Jarrad Branthwaite",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "James Tarkowski",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Tyrique George",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Brennan Johnson",
    "pos": "FWD",
    "nat": "WAL",
    "no": 22,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Christian Nørgaard",
    "pos": "MID",
    "nat": "DEN",
    "no": 23,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Kiernan Dewsbury-Hall",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Merlin Röhl",
    "pos": "MID",
    "nat": "GER",
    "no": 34,
    "ovr": 77,
    "pot": 81,
    "age": 20
   },
   {
    "name": "Michael Keane",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Jake O'Brien",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 76,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Hayden Hackney",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Ainsley Maitland-Niles",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "James Garner",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Harrison Armstrong",
    "pos": "MID",
    "nat": "ENG",
    "no": 45,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Mark Travers",
    "pos": "GK",
    "nat": "IRL",
    "no": 12,
    "ovr": 72,
    "pot": 72,
    "age": 27
   },
   {
    "name": "Jack Grealish",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Tyler Dibling",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Tom King",
    "pos": "GK",
    "nat": "WAL",
    "no": 31,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Charly Alcaraz",
    "pos": "MID",
    "nat": "ARG",
    "no": 24,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Thierno Barry",
    "pos": "FWD",
    "nat": "FRA",
    "no": 11,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Vitaliy Mykolenko",
    "pos": "DEF",
    "nat": "UKR",
    "no": 16,
    "ovr": 68,
    "pot": 70,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Jordan Pickford",
    "Mark Travers",
    "Tom King"
   ],
   "DEF": [
    "Jarrad Branthwaite",
    "James Tarkowski",
    "Michael Keane",
    "Jake O'Brien",
    "Ainsley Maitland-Niles",
    "Vitaliy Mykolenko"
   ],
   "MID": [
    "Christian Nørgaard",
    "Kiernan Dewsbury-Hall",
    "Merlin Röhl",
    "Hayden Hackney",
    "James Garner",
    "Harrison Armstrong",
    "Jack Grealish",
    "Charly Alcaraz"
   ],
   "FWD": [
    "Tyrique George",
    "Brennan Johnson",
    "Tyler Dibling",
    "Thierno Barry"
   ]
  },
  "a": 73,
  "m": 77,
  "d": 77
 },
 "FUL": {
  "n": "Fulham",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t54.png",
  "wiki": "Fulham F.C.",
  "players": [
   {
    "name": "Manuel Ángel",
    "pos": "MID",
    "nat": "ESP",
    "no": 20,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Bernd Leno",
    "pos": "GK",
    "nat": "GER",
    "no": 1,
    "ovr": 82,
    "pot": 82,
    "age": 29
   },
   {
    "name": "Antonee Robinson",
    "pos": "DEF",
    "nat": "USA",
    "no": 33,
    "ovr": 81,
    "pot": 81,
    "age": 29
   },
   {
    "name": "Joachim Andersen",
    "pos": "DEF",
    "nat": "DEN",
    "no": 5,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Timothy Castagne",
    "pos": "DEF",
    "nat": "BEL",
    "no": 21,
    "ovr": 80,
    "pot": 80,
    "age": 31
   },
   {
    "name": "Tom Cairney",
    "pos": "MID",
    "nat": "SCO",
    "no": 10,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Ryan Sessegnon",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Gonzalo García",
    "pos": "FWD",
    "nat": "ESP",
    "no": 7,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "César Palacios",
    "pos": "MID",
    "nat": "ESP",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Sander Berge",
    "pos": "MID",
    "nat": "NOR",
    "no": 16,
    "ovr": 78,
    "pot": 78,
    "age": 28
   },
   {
    "name": "Kenny Tete",
    "pos": "DEF",
    "nat": "NED",
    "no": 2,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Alex Iwobi",
    "pos": "MID",
    "nat": "NGA",
    "no": 17,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Calvin Bassey",
    "pos": "DEF",
    "nat": "NGA",
    "no": 3,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Jorge Cuenca",
    "pos": "DEF",
    "nat": "ESP",
    "no": 4,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Oscar Bobb",
    "pos": "FWD",
    "nat": "NOR",
    "no": 14,
    "ovr": 76,
    "pot": 88,
    "age": 23
   },
   {
    "name": "Harrison Reed",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Hugo Larsson",
    "pos": "MID",
    "nat": "SWE",
    "no": 15,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Kevin",
    "pos": "FWD",
    "nat": "BRA",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Shea Charles",
    "pos": "MID",
    "nat": "NIR",
    "no": 19,
    "ovr": 72,
    "pot": 82,
    "age": 22
   },
   {
    "name": "Josh King",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "David Affengruber",
    "pos": "DEF",
    "nat": "AUT",
    "no": 22,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Benjamin Lecomte",
    "pos": "GK",
    "nat": "FRA",
    "no": 23,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Alex Borto",
    "pos": "GK",
    "nat": "USA",
    "no": 36,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Jonah Kusi-Asare",
    "pos": "FWD",
    "nat": "SWE",
    "no": 18,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Emile Smith Rowe",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Rodrigo Muniz (Brazilian footballer)",
    "pos": "FWD",
    "nat": "BRA",
    "no": 9,
    "ovr": 68,
    "pot": 70,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Bernd Leno",
    "Benjamin Lecomte",
    "Alex Borto"
   ],
   "DEF": [
    "Antonee Robinson",
    "Joachim Andersen",
    "Timothy Castagne",
    "Kenny Tete",
    "Calvin Bassey",
    "Jorge Cuenca",
    "David Affengruber"
   ],
   "MID": [
    "Manuel Ángel",
    "Tom Cairney",
    "Ryan Sessegnon",
    "César Palacios",
    "Sander Berge",
    "Alex Iwobi",
    "Harrison Reed",
    "Hugo Larsson",
    "Shea Charles",
    "Josh King",
    "Emile Smith Rowe"
   ],
   "FWD": [
    "Gonzalo García",
    "Oscar Bobb",
    "Kevin",
    "Jonah Kusi-Asare",
    "Rodrigo Muniz (Brazilian footballer)"
   ]
  },
  "a": 74,
  "m": 79,
  "d": 79
 },
 "IPS": {
  "n": "Ipswich",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t40.png",
  "wiki": "Ipswich Town F.C.",
  "players": [
   {
    "name": "Marcelino Núñez",
    "pos": "MID",
    "nat": "CHI",
    "no": 32,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Florentino Luís",
    "pos": "MID",
    "nat": "POR",
    "no": 12,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Sindre Walle Egeli",
    "pos": "FWD",
    "nat": "NOR",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Daizen Maeda",
    "pos": "FWD",
    "nat": "JPN",
    "no": 38,
    "ovr": 78,
    "pot": 78,
    "age": 29
   },
   {
    "name": "Cédric Kipré",
    "pos": "DEF",
    "nat": "CIV",
    "no": 4,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Issa Diop",
    "pos": "DEF",
    "nat": "MAR",
    "no": 6,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Abdul Fatawu",
    "pos": "FWD",
    "nat": "GHA",
    "no": 7,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Julio Enciso",
    "pos": "FWD",
    "nat": "PAR",
    "no": 10,
    "ovr": 76,
    "pot": 86,
    "age": 22
   },
   {
    "name": "Darnell Furlong",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Saša Lukić",
    "pos": "MID",
    "nat": "SER",
    "no": 23,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Dara O'Shea",
    "pos": "DEF",
    "nat": "IRL",
    "no": 26,
    "ovr": 75,
    "pot": 75,
    "age": 27
   },
   {
    "name": "Leif Davis",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Jack Taylor",
    "pos": "MID",
    "nat": "IRL",
    "no": 14,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Abdoul Ouattara",
    "pos": "DEF",
    "nat": "CIV",
    "no": 42,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Jack Clarke",
    "pos": "FWD",
    "nat": "ENG",
    "no": 47,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Jaden Philogene",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Anis Mehmeti",
    "pos": "FWD",
    "nat": "ALB",
    "no": 33,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Zian Flemming",
    "pos": "FWD",
    "nat": "NED",
    "no": 9,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Chuba Akpom",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Alex Palmer",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "David Button",
    "pos": "GK",
    "nat": "ENG",
    "no": 27,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Christian Walton",
    "pos": "GK",
    "nat": "ENG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Kjell Scherpen",
    "pos": "GK",
    "nat": "NED",
    "no": 37,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Azor Matusiwa",
    "pos": "MID",
    "nat": "NED",
    "no": 5,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Kasey McAteer",
    "pos": "FWD",
    "nat": "IRL",
    "no": 20,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Exequiel Palacios",
    "pos": "MID",
    "nat": "ARG",
    "no": 25,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jacob Greaves",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Emersonn",
    "pos": "FWD",
    "nat": "BRA",
    "no": 19,
    "ovr": 68,
    "pot": 68,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Alex Palmer",
    "David Button",
    "Christian Walton",
    "Kjell Scherpen"
   ],
   "DEF": [
    "Cédric Kipré",
    "Issa Diop",
    "Darnell Furlong",
    "Dara O'Shea",
    "Leif Davis",
    "Abdoul Ouattara",
    "Jacob Greaves"
   ],
   "MID": [
    "Marcelino Núñez",
    "Florentino Luís",
    "Saša Lukić",
    "Jack Taylor",
    "Azor Matusiwa",
    "Exequiel Palacios"
   ],
   "FWD": [
    "Sindre Walle Egeli",
    "Daizen Maeda",
    "Abdul Fatawu",
    "Julio Enciso",
    "Jack Clarke",
    "Jaden Philogene",
    "Anis Mehmeti",
    "Zian Flemming",
    "Chuba Akpom",
    "Kasey McAteer",
    "Emersonn"
   ]
  },
  "a": 77,
  "m": 76,
  "d": 75
 },
 "LEI": {
  "n": "Leicester",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t13.png",
  "wiki": "Leicester City F.C.",
  "players": [
   {
    "name": "Luke Thomas",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Warren O'Hora",
    "pos": "DEF",
    "nat": "IRL",
    "no": 16,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Conor Chaplin",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Woyo Coulibaly",
    "pos": "DEF",
    "nat": "MLI",
    "no": 26,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Wout Faes",
    "pos": "DEF",
    "nat": "BEL",
    "no": 3,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "John Lundstram",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Ilari Kangasniemi",
    "pos": "DEF",
    "nat": "FIN",
    "no": 24,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Ben Nelson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Liam Cullen",
    "pos": "MID",
    "nat": "WAL",
    "no": 11,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Harry Souttar",
    "pos": "DEF",
    "nat": "AUS",
    "no": 15,
    "ovr": 76,
    "pot": 76,
    "age": 28
   },
   {
    "name": "Bobby De Cordova-Reid",
    "pos": "FWD",
    "nat": "JAM",
    "no": 14,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Christian McFarlane",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Jayden Joseph",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Sammy Braybrooke",
    "pos": "MID",
    "nat": "ENG",
    "no": 36,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Olabade Aluko",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Admir Bristrić",
    "pos": "FWD",
    "nat": "BIH",
    "no": 9,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Kamari Doyle",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Jakub Stolarczyk",
    "pos": "GK",
    "nat": "POL",
    "no": 1,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Wes Burns",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Franco Ravizzoli",
    "pos": "GK",
    "nat": "ARG",
    "no": 21,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Louis Page",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Alex McCarthy",
    "pos": "GK",
    "nat": "ENG",
    "no": 29,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Caleb Okoli",
    "pos": "DEF",
    "nat": "ITA",
    "no": 5,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Tommy Watson",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Harry Howell",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Emil Riis",
    "pos": "FWD",
    "nat": "DEN",
    "no": 17,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Will Alves",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Jakub Stolarczyk",
    "Franco Ravizzoli",
    "Alex McCarthy"
   ],
   "DEF": [
    "Luke Thomas",
    "Warren O'Hora",
    "Woyo Coulibaly",
    "Wout Faes",
    "Ilari Kangasniemi",
    "Ben Nelson",
    "Harry Souttar",
    "Christian McFarlane",
    "Jayden Joseph",
    "Olabade Aluko",
    "Caleb Okoli"
   ],
   "MID": [
    "Conor Chaplin",
    "John Lundstram",
    "Liam Cullen",
    "Sammy Braybrooke",
    "Kamari Doyle",
    "Wes Burns",
    "Louis Page",
    "Tommy Watson",
    "Harry Howell",
    "Will Alves"
   ],
   "FWD": [
    "Bobby De Cordova-Reid",
    "Admir Bristrić",
    "Emil Riis"
   ]
  },
  "a": 72,
  "m": 75,
  "d": 78
 },
 "LIV": {
  "n": "Liverpool",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t14.png",
  "wiki": "Liverpool F.C.",
  "players": [
   {
    "name": "Alisson Becker",
    "pos": "GK",
    "nat": "BRA",
    "no": 1,
    "ovr": 89,
    "pot": 89,
    "age": 29
   },
   {
    "name": "Florian Wirtz",
    "pos": "MID",
    "nat": "GER",
    "no": 7,
    "ovr": 88,
    "pot": 94,
    "age": 23
   },
   {
    "name": "Virgil van Dijk",
    "pos": "DEF",
    "nat": "NED",
    "no": 4,
    "ovr": 87,
    "pot": 87,
    "age": 35
   },
   {
    "name": "Alexander Isak",
    "pos": "FWD",
    "nat": "SWE",
    "no": 9,
    "ovr": 86,
    "pot": 86,
    "age": 27
   },
   {
    "name": "Alexis Mac Allister",
    "pos": "MID",
    "nat": "ARG",
    "no": 10,
    "ovr": 86,
    "pot": 86,
    "age": 28
   },
   {
    "name": "Giorgi Mamardashvili",
    "pos": "GK",
    "nat": "GEO",
    "no": 25,
    "ovr": 85,
    "pot": 85,
    "age": 29
   },
   {
    "name": "Ronald Araújo",
    "pos": "DEF",
    "nat": "URU",
    "no": 33,
    "ovr": 85,
    "pot": 85,
    "age": 27
   },
   {
    "name": "Federico Chiesa",
    "pos": "FWD",
    "nat": "ITA",
    "no": 14,
    "ovr": 84,
    "pot": 84,
    "age": 25
   },
   {
    "name": "Cody Gakpo",
    "pos": "FWD",
    "nat": "NED",
    "no": 18,
    "ovr": 84,
    "pot": 84,
    "age": 27
   },
   {
    "name": "Jérémy Jacquet",
    "pos": "DEF",
    "nat": "FRA",
    "no": 5,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Ryan Gravenberch",
    "pos": "MID",
    "nat": "NED",
    "no": 38,
    "ovr": 83,
    "pot": 88,
    "age": 24
   },
   {
    "name": "Giovanni Leoni",
    "pos": "DEF",
    "nat": "ITA",
    "no": 15,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Bradley Barcola",
    "pos": "FWD",
    "nat": "FRA",
    "no": 29,
    "ovr": 82,
    "pot": 88,
    "age": 24
   },
   {
    "name": "Dominik Szoboszlai",
    "pos": "MID",
    "nat": "HUN",
    "no": 8,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Víctor Muñoz",
    "pos": "FWD",
    "nat": "ESP",
    "no": 23,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Wataru Endo",
    "pos": "MID",
    "nat": "JPN",
    "no": 3,
    "ovr": 80,
    "pot": 80,
    "age": 33
   },
   {
    "name": "Luke Chambers",
    "pos": "DEF",
    "nat": "ENG",
    "no": 44,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Milos Kerkez",
    "pos": "DEF",
    "nat": "HUN",
    "no": 6,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Conor Bradley",
    "pos": "DEF",
    "nat": "NIR",
    "no": 12,
    "ovr": 78,
    "pot": 85,
    "age": 22
   },
   {
    "name": "Jeremie Frimpong",
    "pos": "DEF",
    "nat": "NED",
    "no": 30,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Jayden Danns",
    "pos": "FWD",
    "nat": "ENG",
    "no": 76,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Calvin Ramsay",
    "pos": "DEF",
    "nat": "SCO",
    "no": 47,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Kostas Tsimikas",
    "pos": "DEF",
    "nat": "GRE",
    "no": 21,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Lewis Koumas",
    "pos": "FWD",
    "nat": "WAL",
    "no": 67,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "James McConnell",
    "pos": "MID",
    "nat": "ENG",
    "no": 53,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Trey Nyoni",
    "pos": "MID",
    "nat": "ENG",
    "no": 42,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Ifeanyi Ndukwe",
    "pos": "DEF",
    "nat": "AUT",
    "no": 83,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Freddie Woodman",
    "pos": "GK",
    "nat": "ENG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Vítězslav Jaroš",
    "pos": "GK",
    "nat": "CZE",
    "no": 56,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Hugo Ekitike",
    "pos": "FWD",
    "nat": "FRA",
    "no": 22,
    "ovr": 69,
    "pot": 69,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Alisson Becker",
    "Giorgi Mamardashvili",
    "Freddie Woodman",
    "Vítězslav Jaroš"
   ],
   "DEF": [
    "Virgil van Dijk",
    "Ronald Araújo",
    "Jérémy Jacquet",
    "Giovanni Leoni",
    "Luke Chambers",
    "Milos Kerkez",
    "Conor Bradley",
    "Jeremie Frimpong",
    "Calvin Ramsay",
    "Kostas Tsimikas",
    "Ifeanyi Ndukwe"
   ],
   "MID": [
    "Florian Wirtz",
    "Alexis Mac Allister",
    "Ryan Gravenberch",
    "Dominik Szoboszlai",
    "Wataru Endo",
    "James McConnell",
    "Trey Nyoni"
   ],
   "FWD": [
    "Alexander Isak",
    "Federico Chiesa",
    "Cody Gakpo",
    "Bradley Barcola",
    "Víctor Muñoz",
    "Jayden Danns",
    "Lewis Koumas",
    "Hugo Ekitike"
   ]
  },
  "a": 84,
  "m": 84,
  "d": 83
 },
 "MCI": {
  "n": "Man City",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t43.png",
  "wiki": "Manchester City F.C.",
  "players": [
   {
    "name": "Erling Haaland",
    "pos": "FWD",
    "nat": "NOR",
    "no": 9,
    "ovr": 91,
    "pot": 91,
    "age": 26
   },
   {
    "name": "Gianluigi Donnarumma",
    "pos": "GK",
    "nat": "ITA",
    "no": 1,
    "ovr": 89,
    "pot": 89,
    "age": 29
   },
   {
    "name": "Rúben Dias",
    "pos": "DEF",
    "nat": "POR",
    "no": 3,
    "ovr": 87,
    "pot": 87,
    "age": 29
   },
   {
    "name": "Phil Foden",
    "pos": "MID",
    "nat": "ENG",
    "no": 47,
    "ovr": 86,
    "pot": 86,
    "age": 26
   },
   {
    "name": "Enzo Fernández",
    "pos": "MID",
    "nat": "ARG",
    "no": 17,
    "ovr": 85,
    "pot": 85,
    "age": 25
   },
   {
    "name": "Joško Gvardiol",
    "pos": "DEF",
    "nat": "CRO",
    "no": 24,
    "ovr": 85,
    "pot": 85,
    "age": 24
   },
   {
    "name": "Mateo Kovačić",
    "pos": "MID",
    "nat": "CRO",
    "no": 8,
    "ovr": 84,
    "pot": 84,
    "age": 32
   },
   {
    "name": "Jérémy Doku",
    "pos": "FWD",
    "nat": "BEL",
    "no": 11,
    "ovr": 83,
    "pot": 89,
    "age": 24
   },
   {
    "name": "Matheus Nunes",
    "pos": "MID",
    "nat": "POR",
    "no": 27,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Jeremy Monga",
    "pos": "MID",
    "nat": "ENG",
    "no": 40,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Marc Guéhi",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 82,
    "pot": 82,
    "age": 26
   },
   {
    "name": "Rayan Cherki",
    "pos": "MID",
    "nat": "FRA",
    "no": 10,
    "ovr": 81,
    "pot": 88,
    "age": 23
   },
   {
    "name": "Floyd Samba",
    "pos": "MID",
    "nat": "FRA",
    "no": 75,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Iliman Ndiaye",
    "pos": "FWD",
    "nat": "SEN",
    "no": 7,
    "ovr": 79,
    "pot": 79,
    "age": 26
   },
   {
    "name": "Rayan Aït-Nouri",
    "pos": "DEF",
    "nat": "ALG",
    "no": 21,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Antoine Semenyo",
    "pos": "FWD",
    "nat": "GHA",
    "no": 42,
    "ovr": 79,
    "pot": 79,
    "age": 26
   },
   {
    "name": "Ryan McAidoo",
    "pos": "FWD",
    "nat": "ENG",
    "no": 56,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Allan",
    "pos": "FWD",
    "nat": "BRA",
    "no": 37,
    "ovr": 77,
    "pot": 81,
    "age": 20
   },
   {
    "name": "Max Alleyne",
    "pos": "DEF",
    "nat": "ENG",
    "no": 68,
    "ovr": 77,
    "pot": 81,
    "age": 20
   },
   {
    "name": "Ayyoub Bouaddi",
    "pos": "MID",
    "nat": "MAR",
    "no": 32,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Sverre Nypan",
    "pos": "MID",
    "nat": "NOR",
    "no": 41,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Kalvin Phillips",
    "pos": "MID",
    "nat": "ENG",
    "no": 44,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Vitor Reis",
    "pos": "DEF",
    "nat": "BRA",
    "no": 22,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Abdukodir Khusanov",
    "pos": "DEF",
    "nat": "UZB",
    "no": 45,
    "ovr": 74,
    "pot": 87,
    "age": 22
   },
   {
    "name": "Rico Lewis",
    "pos": "DEF",
    "nat": "ENG",
    "no": 82,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Kaden Braithwaite",
    "pos": "DEF",
    "nat": "ENG",
    "no": 61,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Marcus Bettinelli",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Gerónimo Rulli",
    "pos": "GK",
    "nat": "ARG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 29
   }
  ],
  "s": {
   "GK": [
    "Gianluigi Donnarumma",
    "Marcus Bettinelli",
    "Gerónimo Rulli"
   ],
   "DEF": [
    "Rúben Dias",
    "Joško Gvardiol",
    "Marc Guéhi",
    "Rayan Aït-Nouri",
    "Max Alleyne",
    "Vitor Reis",
    "Abdukodir Khusanov",
    "Rico Lewis",
    "Kaden Braithwaite"
   ],
   "MID": [
    "Phil Foden",
    "Enzo Fernández",
    "Mateo Kovačić",
    "Matheus Nunes",
    "Jeremy Monga",
    "Rayan Cherki",
    "Floyd Samba",
    "Ayyoub Bouaddi",
    "Sverre Nypan",
    "Kalvin Phillips"
   ],
   "FWD": [
    "Erling Haaland",
    "Jérémy Doku",
    "Iliman Ndiaye",
    "Antoine Semenyo",
    "Ryan McAidoo",
    "Allan"
   ]
  },
  "a": 83,
  "m": 84,
  "d": 82
 },
 "MUN": {
  "n": "Man Utd",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t1.png",
  "wiki": "Manchester United F.C.",
  "players": [
   {
    "name": "Bruno Fernandes",
    "pos": "MID",
    "nat": "POR",
    "no": 8,
    "ovr": 87,
    "pot": 87,
    "age": 32
   },
   {
    "name": "Joshua Zirkzee",
    "pos": "FWD",
    "nat": "NED",
    "no": 11,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Matthijs de Ligt",
    "pos": "DEF",
    "nat": "NED",
    "no": 4,
    "ovr": 85,
    "pot": 85,
    "age": 25
   },
   {
    "name": "Lisandro Martínez",
    "pos": "DEF",
    "nat": "ARG",
    "no": 6,
    "ovr": 84,
    "pot": 84,
    "age": 28
   },
   {
    "name": "Diogo Dalot",
    "pos": "DEF",
    "nat": "POR",
    "no": 2,
    "ovr": 83,
    "pot": 83,
    "age": 27
   },
   {
    "name": "Matheus Cunha",
    "pos": "FWD",
    "nat": "BRA",
    "no": 10,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Marcus Rashford",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 82,
    "pot": 82,
    "age": 29
   },
   {
    "name": "Youri Tielemans",
    "pos": "MID",
    "nat": "BEL",
    "no": 18,
    "ovr": 82,
    "pot": 82,
    "age": 29
   },
   {
    "name": "Luke Shaw",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Noussair Mazraoui",
    "pos": "DEF",
    "nat": "MAR",
    "no": 3,
    "ovr": 81,
    "pot": 81,
    "age": 29
   },
   {
    "name": "Manuel Ugarte",
    "pos": "MID",
    "nat": "URU",
    "no": 25,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Mason Mount",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Bryan Mbeumo",
    "pos": "FWD",
    "nat": "CMR",
    "no": 19,
    "ovr": 80,
    "pot": 80,
    "age": 27
   },
   {
    "name": "Shea Lacey",
    "pos": "FWD",
    "nat": "ENG",
    "no": 31,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Amad Diallo",
    "pos": "FWD",
    "nat": "CIV",
    "no": 16,
    "ovr": 79,
    "pot": 87,
    "age": 24
   },
   {
    "name": "Ayden Heaven",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Benjamin Šeško",
    "pos": "FWD",
    "nat": "SVN",
    "no": 30,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Kobbie Mainoo",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 79,
    "pot": 89,
    "age": 21
   },
   {
    "name": "Leny Yoro",
    "pos": "DEF",
    "nat": "FRA",
    "no": 15,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Tyler Fletcher",
    "pos": "MID",
    "nat": "SCO",
    "no": 39,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Patrick Dorgu",
    "pos": "DEF",
    "nat": "DEN",
    "no": 13,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Carlos Baleba",
    "pos": "MID",
    "nat": "CMR",
    "no": 20,
    "ovr": 73,
    "pot": 86,
    "age": 22
   },
   {
    "name": "Senne Lammens",
    "pos": "GK",
    "nat": "BEL",
    "no": 1,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Karl Darlow",
    "pos": "GK",
    "nat": "WAL",
    "no": 12,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Tom Heaton",
    "pos": "GK",
    "nat": "ENG",
    "no": 22,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Dermot Mee",
    "pos": "GK",
    "nat": "NIR",
    "no": 45,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Harry Maguire",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Andrey Santos",
    "pos": "MID",
    "nat": "BRA",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Harry Amass",
    "pos": "DEF",
    "nat": "ENG",
    "no": 41,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Jack Fletcher",
    "pos": "MID",
    "nat": "ENG",
    "no": 38,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Senne Lammens",
    "Karl Darlow",
    "Tom Heaton",
    "Dermot Mee"
   ],
   "DEF": [
    "Matthijs de Ligt",
    "Lisandro Martínez",
    "Diogo Dalot",
    "Luke Shaw",
    "Noussair Mazraoui",
    "Ayden Heaven",
    "Leny Yoro",
    "Patrick Dorgu",
    "Harry Maguire",
    "Harry Amass"
   ],
   "MID": [
    "Bruno Fernandes",
    "Youri Tielemans",
    "Manuel Ugarte",
    "Mason Mount",
    "Kobbie Mainoo",
    "Tyler Fletcher",
    "Carlos Baleba",
    "Andrey Santos",
    "Jack Fletcher"
   ],
   "FWD": [
    "Joshua Zirkzee",
    "Matheus Cunha",
    "Marcus Rashford",
    "Bryan Mbeumo",
    "Shea Lacey",
    "Amad Diallo",
    "Benjamin Šeško"
   ]
  },
  "a": 83,
  "m": 82,
  "d": 83
 },
 "NEW": {
  "n": "Newcastle",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t4.png",
  "wiki": "Newcastle United F.C.",
  "players": [
   {
    "name": "Nick Pope",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 83,
    "pot": 83,
    "age": 29
   },
   {
    "name": "Sven Botman",
    "pos": "DEF",
    "nat": "NED",
    "no": 4,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Fabian Schär",
    "pos": "DEF",
    "nat": "SUI",
    "no": 5,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Joelinton",
    "pos": "FWD",
    "nat": "BRA",
    "no": 7,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Anthony Elanga",
    "pos": "FWD",
    "nat": "SWE",
    "no": 19,
    "ovr": 81,
    "pot": 81,
    "age": 24
   },
   {
    "name": "Malick Thiaw",
    "pos": "DEF",
    "nat": "GER",
    "no": 12,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Lewis Miley",
    "pos": "MID",
    "nat": "ENG",
    "no": 67,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Yoane Wissa",
    "pos": "FWD",
    "nat": "COD",
    "no": 9,
    "ovr": 79,
    "pot": 79,
    "age": 30
   },
   {
    "name": "William Osula",
    "pos": "FWD",
    "nat": "DEN",
    "no": 10,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Tino Livramento",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 78,
    "pot": 86,
    "age": 24
   },
   {
    "name": "Aladji Bamba",
    "pos": "MID",
    "nat": "FRA",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Dan Burn",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 78,
    "pot": 78,
    "age": 34
   },
   {
    "name": "Nico González",
    "pos": "MID",
    "nat": "ESP",
    "no": 6,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Amar Dedić",
    "pos": "DEF",
    "nat": "BIH",
    "no": 37,
    "ovr": 76,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Sean Steur",
    "pos": "MID",
    "nat": "NED",
    "no": 14,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Bazoumana Touré",
    "pos": "FWD",
    "nat": "CIV",
    "no": 17,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Lukáš Horníček",
    "pos": "GK",
    "nat": "CZE",
    "no": 21,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Ewen Jaouen",
    "pos": "GK",
    "nat": "FRA",
    "no": 24,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Joe Willock",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Mark Gillespie",
    "pos": "GK",
    "nat": "ENG",
    "no": 29,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Lewis Hall",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jacob Murphy",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jacob Ramsey",
    "pos": "MID",
    "nat": "ENG",
    "no": 41,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Matias Fernandez-Pardo",
    "pos": "FWD",
    "nat": "BEL",
    "no": 20,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Harvey Barnes",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 56,
    "pot": 56,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Nick Pope",
    "Lukáš Horníček",
    "Ewen Jaouen",
    "Mark Gillespie"
   ],
   "DEF": [
    "Sven Botman",
    "Fabian Schär",
    "Malick Thiaw",
    "Tino Livramento",
    "Dan Burn",
    "Amar Dedić",
    "Lewis Hall"
   ],
   "MID": [
    "Lewis Miley",
    "Aladji Bamba",
    "Nico González",
    "Sean Steur",
    "Joe Willock",
    "Jacob Murphy",
    "Jacob Ramsey"
   ],
   "FWD": [
    "Joelinton",
    "Anthony Elanga",
    "Yoane Wissa",
    "William Osula",
    "Bazoumana Touré",
    "Matias Fernandez-Pardo",
    "Harvey Barnes"
   ]
  },
  "a": 80,
  "m": 76,
  "d": 80
 },
 "NFO": {
  "n": "Nottm Forest",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t17.png",
  "wiki": "Nottingham Forest F.C.",
  "players": [
   {
    "name": "Nicolò Savona",
    "pos": "DEF",
    "nat": "ITA",
    "no": 37,
    "ovr": 87,
    "pot": 91,
    "age": 20
   },
   {
    "name": "Jair Cunha",
    "pos": "DEF",
    "nat": "BRA",
    "no": 23,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Morgan Gibbs-White",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Daniel Muñoz",
    "pos": "DEF",
    "nat": "COL",
    "no": 27,
    "ovr": 81,
    "pot": 81,
    "age": 30
   },
   {
    "name": "Arnaud Kalimuendo",
    "pos": "FWD",
    "nat": "FRA",
    "no": 15,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Dan Ndoye",
    "pos": "FWD",
    "nat": "SUI",
    "no": 14,
    "ovr": 79,
    "pot": 79,
    "age": 26
   },
   {
    "name": "Matz Sels",
    "pos": "GK",
    "nat": "BEL",
    "no": 26,
    "ovr": 79,
    "pot": 79,
    "age": 29
   },
   {
    "name": "Nikola Milenković",
    "pos": "DEF",
    "nat": "SRB",
    "no": 31,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Ousmane Diomande",
    "pos": "DEF",
    "nat": "CIV",
    "no": 2,
    "ovr": 78,
    "pot": 87,
    "age": 23
   },
   {
    "name": "Ibrahim Sangaré (Ivorian footballer)",
    "pos": "MID",
    "nat": "CIV",
    "no": 6,
    "ovr": 77,
    "pot": 81,
    "age": 21
   },
   {
    "name": "Nicolás Domínguez",
    "pos": "MID",
    "nat": "ARG",
    "no": 8,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Chris Wood",
    "pos": "FWD",
    "nat": "NZL",
    "no": 9,
    "ovr": 77,
    "pot": 77,
    "age": 35
   },
   {
    "name": "Neco Williams",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Igor Jesus",
    "pos": "FWD",
    "nat": "BRA",
    "no": 11,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "James McAtee",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Ola Aina",
    "pos": "DEF",
    "nat": "NGA",
    "no": 34,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Murillo",
    "pos": "DEF",
    "nat": "BRA",
    "no": 5,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Liam Delap",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Ryan Yates",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Luca Netz",
    "pos": "DEF",
    "nat": "GER",
    "no": 25,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Callum Hudson-Odoi",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Steven Benda",
    "pos": "GK",
    "nat": "GER",
    "no": 33,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Xaver Schlager",
    "pos": "MID",
    "nat": "AUT",
    "no": 21,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "John Victor (Brazilian footballer)",
    "pos": "GK",
    "nat": "BRA",
    "no": 12,
    "ovr": 67,
    "pot": 69,
    "age": 29
   }
  ],
  "s": {
   "GK": [
    "Matz Sels",
    "Steven Benda",
    "John Victor (Brazilian footballer)"
   ],
   "DEF": [
    "Nicolò Savona",
    "Jair Cunha",
    "Daniel Muñoz",
    "Nikola Milenković",
    "Ousmane Diomande",
    "Neco Williams",
    "Ola Aina",
    "Murillo",
    "Luca Netz"
   ],
   "MID": [
    "Morgan Gibbs-White",
    "Ibrahim Sangaré (Ivorian footballer)",
    "Nicolás Domínguez",
    "James McAtee",
    "Ryan Yates",
    "Xaver Schlager"
   ],
   "FWD": [
    "Arnaud Kalimuendo",
    "Dan Ndoye",
    "Chris Wood",
    "Igor Jesus",
    "Liam Delap",
    "Callum Hudson-Odoi"
   ]
  },
  "a": 78,
  "m": 77,
  "d": 82
 },
 "SOU": {
  "n": "Southampton",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t20.png",
  "wiki": "Southampton F.C.",
  "players": [
   {
    "name": "Keven Schlotterbeck",
    "pos": "DEF",
    "nat": "GER",
    "no": 13,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Welington",
    "pos": "DEF",
    "nat": "BRA",
    "no": 34,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Aaron Ramsdale",
    "pos": "GK",
    "nat": "ENG",
    "no": 32,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Caspar Jander",
    "pos": "MID",
    "nat": "GER",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Romeo Akachukwu",
    "pos": "MID",
    "nat": "IRL",
    "no": 29,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Zach Abbott",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Kuryu Matsuki",
    "pos": "MID",
    "nat": "JPN",
    "no": 27,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Cyle Larin",
    "pos": "FWD",
    "nat": "CAN",
    "no": 9,
    "ovr": 76,
    "pot": 76,
    "age": 31
   },
   {
    "name": "Mads Roerslev",
    "pos": "DEF",
    "nat": "DEN",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Tom Fellows",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Barnaby Williams",
    "pos": "MID",
    "nat": "ENG",
    "no": 53,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Finn Azaz",
    "pos": "MID",
    "nat": "IRL",
    "no": 10,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "James Bree",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Joachim Kayi Sanda",
    "pos": "DEF",
    "nat": "FRA",
    "no": 39,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Flynn Downes",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Lewis Dobbin",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jack Stephens",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "James Ward-Prowse",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Daniel Peretz",
    "pos": "GK",
    "nat": "ISR",
    "no": 1,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Léo Scienza",
    "pos": "MID",
    "nat": "BRA",
    "no": 7,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "George Long",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Divin Mubama",
    "pos": "FWD",
    "nat": "ENG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jamie Jones",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Cam Bragg",
    "pos": "MID",
    "nat": "SCO",
    "no": 26,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ryan Manning",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Samuel Edozie",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Nathan Wood",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Princewill Ehibhatiomhan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 40,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Aaron Ramsdale",
    "Daniel Peretz",
    "George Long",
    "Jamie Jones"
   ],
   "DEF": [
    "Keven Schlotterbeck",
    "Welington",
    "Zach Abbott",
    "Mads Roerslev",
    "James Bree",
    "Joachim Kayi Sanda",
    "Jack Stephens",
    "Ryan Manning",
    "Nathan Wood"
   ],
   "MID": [
    "Caspar Jander",
    "Romeo Akachukwu",
    "Kuryu Matsuki",
    "Tom Fellows",
    "Barnaby Williams",
    "Finn Azaz",
    "Flynn Downes",
    "James Ward-Prowse",
    "Léo Scienza",
    "Cam Bragg",
    "Samuel Edozie"
   ],
   "FWD": [
    "Cyle Larin",
    "Lewis Dobbin",
    "Divin Mubama",
    "Princewill Ehibhatiomhan"
   ]
  },
  "a": 72,
  "m": 77,
  "d": 78
 },
 "TOT": {
  "n": "Tottenham",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t6.png",
  "wiki": "Tottenham Hotspur F.C.",
  "players": [
   {
    "name": "Sandro Tonali",
    "pos": "MID",
    "nat": "ITA",
    "no": 16,
    "ovr": 85,
    "pot": 85,
    "age": 25
   },
   {
    "name": "Mohammed Kudus",
    "pos": "FWD",
    "nat": "GHA",
    "no": 20,
    "ovr": 84,
    "pot": 84,
    "age": 26
   },
   {
    "name": "Guglielmo Vicario",
    "pos": "GK",
    "nat": "ITA",
    "no": 1,
    "ovr": 84,
    "pot": 84,
    "age": 29
   },
   {
    "name": "Andy Robertson",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 83,
    "pot": 83,
    "age": 32
   },
   {
    "name": "Dejan Kulusevski",
    "pos": "FWD",
    "nat": "SWE",
    "no": 21,
    "ovr": 83,
    "pot": 83,
    "age": 26
   },
   {
    "name": "Omar Marmoush",
    "pos": "FWD",
    "nat": "EGY",
    "no": 22,
    "ovr": 83,
    "pot": 83,
    "age": 27
   },
   {
    "name": "Micky van de Ven",
    "pos": "DEF",
    "nat": "NED",
    "no": 37,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "James Maddison",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 82,
    "pot": 82,
    "age": 30
   },
   {
    "name": "Destiny Udogie",
    "pos": "DEF",
    "nat": "ITA",
    "no": 13,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Pedro Porro",
    "pos": "DEF",
    "nat": "ESP",
    "no": 23,
    "ovr": 82,
    "pot": 82,
    "age": 27
   },
   {
    "name": "Rodrigo Bentancur",
    "pos": "MID",
    "nat": "URU",
    "no": 30,
    "ovr": 82,
    "pot": 82,
    "age": 29
   },
   {
    "name": "Dominic Solanke",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "Marcos Senesi",
    "pos": "DEF",
    "nat": "ARG",
    "no": 5,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Jan Paul van Hecke",
    "pos": "DEF",
    "nat": "NED",
    "no": 6,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Pape Matar Sarr",
    "pos": "MID",
    "nat": "SEN",
    "no": 29,
    "ovr": 79,
    "pot": 87,
    "age": 24
   },
   {
    "name": "Conor Gallagher",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Mykhailo Mudryk",
    "pos": "FWD",
    "nat": "UKR",
    "no": 27,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Souza",
    "pos": "DEF",
    "nat": "BRA",
    "no": 38,
    "ovr": 77,
    "pot": 81,
    "age": 20
   },
   {
    "name": "Ben Davies",
    "pos": "DEF",
    "nat": "WAL",
    "no": 33,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Martin Dúbravka",
    "pos": "GK",
    "nat": "SVK",
    "no": 39,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Kōta Takai",
    "pos": "DEF",
    "nat": "JPN",
    "no": 25,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Tosin Adarabioyo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Lucas Bergvall",
    "pos": "MID",
    "nat": "SWE",
    "no": 15,
    "ovr": 75,
    "pot": 89,
    "age": 20
   },
   {
    "name": "Wilson Odobert",
    "pos": "FWD",
    "nat": "FRA",
    "no": 28,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Radu Drăgușin",
    "pos": "DEF",
    "nat": "ROU",
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Archie Gray",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mateus Fernandes",
    "pos": "MID",
    "nat": "POR",
    "no": 18,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mathys Tel",
    "pos": "FWD",
    "nat": "FRA",
    "no": 11,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Yang Min-hyeok",
    "pos": "FWD",
    "nat": "KOR",
    "ovr": 72,
    "pot": 72,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Guglielmo Vicario",
    "Martin Dúbravka"
   ],
   "DEF": [
    "Andy Robertson",
    "Micky van de Ven",
    "Destiny Udogie",
    "Pedro Porro",
    "Marcos Senesi",
    "Jan Paul van Hecke",
    "Souza",
    "Ben Davies",
    "Kōta Takai",
    "Tosin Adarabioyo",
    "Radu Drăgușin"
   ],
   "MID": [
    "Sandro Tonali",
    "James Maddison",
    "Rodrigo Bentancur",
    "Pape Matar Sarr",
    "Conor Gallagher",
    "Lucas Bergvall",
    "Archie Gray",
    "Mateus Fernandes"
   ],
   "FWD": [
    "Mohammed Kudus",
    "Dejan Kulusevski",
    "Omar Marmoush",
    "Dominic Solanke",
    "Mykhailo Mudryk",
    "Wilson Odobert",
    "Mathys Tel",
    "Yang Min-hyeok"
   ]
  },
  "a": 83,
  "m": 81,
  "d": 82
 },
 "WHU": {
  "n": "West Ham",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t21.png",
  "wiki": "West Ham United F.C.",
  "players": [
   {
    "name": "Joshua Ajala",
    "pos": "FWD",
    "nat": "ENG",
    "no": 66,
    "ovr": 87,
    "pot": 91,
    "age": 20
   },
   {
    "name": "Mohamadou Kanté",
    "pos": "MID",
    "nat": "FRA",
    "no": 17,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Alphonse Areola",
    "pos": "GK",
    "nat": "FRA",
    "no": 23,
    "ovr": 82,
    "pot": 82,
    "age": 29
   },
   {
    "name": "Edson Álvarez",
    "pos": "MID",
    "nat": "MEX",
    "no": 4,
    "ovr": 81,
    "pot": 81,
    "age": 29
   },
   {
    "name": "Jarrod Bowen",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 81,
    "pot": 81,
    "age": 30
   },
   {
    "name": "Tomáš Souček",
    "pos": "MID",
    "nat": "CZE",
    "no": 28,
    "ovr": 80,
    "pot": 80,
    "age": 31
   },
   {
    "name": "Airidas Golambeckis",
    "pos": "DEF",
    "nat": "ENG",
    "no": 58,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Divine Mukasa",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Edvin Austbø",
    "pos": "FWD",
    "nat": "NOR",
    "no": 35,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Maximilian Kilman",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Oliver Scarles",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Joël Veltman",
    "pos": "DEF",
    "nat": "NED",
    "no": 34,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Arne Engels",
    "pos": "MID",
    "nat": "BEL",
    "no": 7,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Soungoutou Magassa",
    "pos": "MID",
    "nat": "FRA",
    "no": 27,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Mads Hermansen",
    "pos": "GK",
    "nat": "DEN",
    "no": 1,
    "ovr": 76,
    "pot": 76,
    "age": 29
   },
   {
    "name": "Kyle Walker-Peters",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Manor Solomon",
    "pos": "FWD",
    "nat": "ISR",
    "no": 10,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Maxwel Cornet",
    "pos": "FWD",
    "nat": "CIV",
    "no": 22,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Morato",
    "pos": "DEF",
    "nat": "BRA",
    "no": 5,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Adama Boiro",
    "pos": "DEF",
    "nat": "ESP",
    "no": 18,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Lewis Orford",
    "pos": "MID",
    "nat": "ENG",
    "no": 61,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Konstantinos Mavropanos",
    "pos": "DEF",
    "nat": "GRE",
    "no": 15,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Taty Castellanos",
    "pos": "FWD",
    "nat": "ARG",
    "no": 11,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Joël Piroe",
    "pos": "FWD",
    "nat": "SUR",
    "no": 9,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Pablo",
    "pos": "FWD",
    "nat": "BRA",
    "no": 19,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Finlay Herrick",
    "pos": "GK",
    "nat": "ENG",
    "no": 49,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Keiber Lamadrid",
    "pos": "MID",
    "nat": "VEN",
    "no": 21,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ezra Mayers",
    "pos": "DEF",
    "nat": "ENG",
    "no": 63,
    "ovr": 68,
    "pot": 72,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Alphonse Areola",
    "Mads Hermansen",
    "Finlay Herrick"
   ],
   "DEF": [
    "Airidas Golambeckis",
    "Maximilian Kilman",
    "Oliver Scarles",
    "Joël Veltman",
    "Kyle Walker-Peters",
    "Morato",
    "Adama Boiro",
    "Konstantinos Mavropanos",
    "Ezra Mayers"
   ],
   "MID": [
    "Mohamadou Kanté",
    "Edson Álvarez",
    "Tomáš Souček",
    "Divine Mukasa",
    "Arne Engels",
    "Soungoutou Magassa",
    "Lewis Orford",
    "Keiber Lamadrid"
   ],
   "FWD": [
    "Joshua Ajala",
    "Jarrod Bowen",
    "Edvin Austbø",
    "Manor Solomon",
    "Maxwel Cornet",
    "Taty Castellanos",
    "Joël Piroe",
    "Pablo"
   ]
  },
  "a": 81,
  "m": 80,
  "d": 78
 },
 "WOL": {
  "n": "Wolves",
  "league": "PREMIER LEAGUE",
  "crest": "https://resources.premierleague.com/premierleague/badges/70/t39.png",
  "wiki": "Wolverhampton Wanderers F.C.",
  "players": [
   {
    "name": "Santiago Bueno",
    "pos": "DEF",
    "nat": "URU",
    "no": 4,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "José Sá",
    "pos": "GK",
    "nat": "POR",
    "no": 1,
    "ovr": 80,
    "pot": 80,
    "age": 29
   },
   {
    "name": "Ghislain Konan",
    "pos": "DEF",
    "nat": "CIV",
    "no": 33,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Kieran Trippier",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "André",
    "pos": "MID",
    "nat": "BRA",
    "no": 7,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Raúl Jiménez",
    "pos": "FWD",
    "nat": "MEX",
    "no": 9,
    "ovr": 78,
    "pot": 78,
    "age": 35
   },
   {
    "name": "Tawanda Chirewa",
    "pos": "FWD",
    "nat": "ZIM",
    "no": 23,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Ladislav Krejčí",
    "pos": "DEF",
    "nat": "CZE",
    "no": 37,
    "ovr": 77,
    "pot": 81,
    "age": 20
   },
   {
    "name": "Marshall Munetsi",
    "pos": "MID",
    "nat": "ZIM",
    "no": 5,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Bertrand Traoré",
    "pos": "FWD",
    "nat": "BFA",
    "no": 11,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Tommy Doyle",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Toti Gomes",
    "pos": "DEF",
    "nat": "POR",
    "no": 24,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Jean‐Ricner Bellegarde",
    "pos": "MID",
    "nat": "HAI",
    "no": 27,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Tom Edozie",
    "pos": "MID",
    "nat": "ENG",
    "no": 74,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Pedro Lima",
    "pos": "DEF",
    "nat": "BRA",
    "no": 17,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Sean Neave",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Adam Armstrong",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Boubacar Traoré",
    "pos": "MID",
    "nat": "MLI",
    "no": 12,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Enso González",
    "pos": "FWD",
    "nat": "PAR",
    "no": 30,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Jackson Tchatchoua",
    "pos": "DEF",
    "nat": "CMR",
    "no": 38,
    "ovr": 73,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Yerson Mosquera",
    "pos": "DEF",
    "nat": "COL",
    "no": 15,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Jordan James",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "João Virgínia",
    "pos": "GK",
    "nat": "POR",
    "no": 13,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "John Ruddy",
    "pos": "GK",
    "nat": "ENG",
    "no": 26,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Rodrigo Gomes",
    "pos": "FWD",
    "nat": "POR",
    "no": 21,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Hugo Bueno",
    "pos": "DEF",
    "nat": "ESP",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Rafiki Saïd",
    "pos": "FWD",
    "nat": "COM",
    "no": 19,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Mateus Mané",
    "pos": "FWD",
    "nat": "POR",
    "no": 36,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Nasser Djiga",
    "pos": "DEF",
    "nat": "BFA",
    "no": 34,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Fer López",
    "pos": "MID",
    "nat": "ESP",
    "no": 28,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "José Sá",
    "João Virgínia",
    "John Ruddy"
   ],
   "DEF": [
    "Santiago Bueno",
    "Ghislain Konan",
    "Kieran Trippier",
    "Ladislav Krejčí",
    "Toti Gomes",
    "Pedro Lima",
    "Jackson Tchatchoua",
    "Yerson Mosquera",
    "Hugo Bueno",
    "Nasser Djiga"
   ],
   "MID": [
    "André",
    "Marshall Munetsi",
    "Tommy Doyle",
    "Jean‐Ricner Bellegarde",
    "Tom Edozie",
    "Boubacar Traoré",
    "Jordan James",
    "Fer López"
   ],
   "FWD": [
    "Raúl Jiménez",
    "Tawanda Chirewa",
    "Bertrand Traoré",
    "Sean Neave",
    "Adam Armstrong",
    "Enso González",
    "Rodrigo Gomes",
    "Rafiki Saïd",
    "Mateus Mané"
   ]
  },
  "a": 76,
  "m": 77,
  "d": 79
 },
 "BRF": {
  "n": "Blackburn Rovers",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/0/0f/Blackburn_Rovers.svg",
  "wiki": "Blackburn Rovers F.C.",
  "players": [
   {
    "name": "Scott Wharton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Mathias Jørgensen",
    "pos": "FWD",
    "nat": "DEN",
    "no": 29,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Felix Goddard",
    "pos": "GK",
    "nat": "ENG",
    "no": 37,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Yuri Ribeiro",
    "pos": "DEF",
    "nat": "POR",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Sam Morsy",
    "pos": "MID",
    "nat": "EGY",
    "no": 8,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Dapo Afolayan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 21,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "James Edmondson",
    "pos": "MID",
    "nat": "ENG",
    "no": 36,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Moussa Baradji",
    "pos": "MID",
    "nat": "FRA",
    "no": 24,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Frank Vare",
    "pos": "MID",
    "nat": "ENG",
    "no": 53,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Jayden Fevrier",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Adam Forshaw",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Ryan Alebiosu",
    "pos": "DEF",
    "nat": "NGA",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Kristi Montgomery",
    "pos": "MID",
    "nat": "SCO",
    "no": 31,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Tom Atcheson",
    "pos": "DEF",
    "nat": "NIR",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Andri Guðjohnsen",
    "pos": "FWD",
    "nat": "ISL",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Ryōya Morishita",
    "pos": "MID",
    "nat": "JPN",
    "no": 25,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Matty Litherland",
    "pos": "DEF",
    "nat": "ENG",
    "no": 40,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Dion De Neve",
    "pos": "MID",
    "nat": "BEL",
    "no": 14,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Michael Decandia",
    "pos": "DEF",
    "nat": "ITA",
    "no": 46,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Harry Pickering",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Hayden Carter",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Lewis Miller",
    "pos": "DEF",
    "nat": "AUS",
    "no": 33,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Aynsley Pears",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Balázs Tóth",
    "pos": "GK",
    "nat": "HUN",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Yūki Ōhashi",
    "pos": "FWD",
    "nat": "JPN",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Finley Taylor",
    "pos": "GK",
    "nat": "ENG",
    "no": 38,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Todd Cantwell",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Gady Beyuku",
    "pos": "DEF",
    "nat": "FRA",
    "no": 27,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Harry Lister",
    "pos": "MID",
    "nat": "ENG",
    "no": 42,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Augustus Kargbo",
    "pos": "FWD",
    "nat": "SLE",
    "no": 7,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Felix Goddard",
    "Aynsley Pears",
    "Balázs Tóth",
    "Finley Taylor"
   ],
   "DEF": [
    "Scott Wharton",
    "Yuri Ribeiro",
    "Ryan Alebiosu",
    "Tom Atcheson",
    "Matty Litherland",
    "Michael Decandia",
    "Harry Pickering",
    "Hayden Carter",
    "Lewis Miller",
    "Gady Beyuku"
   ],
   "MID": [
    "Sam Morsy",
    "James Edmondson",
    "Moussa Baradji",
    "Frank Vare",
    "Jayden Fevrier",
    "Adam Forshaw",
    "Kristi Montgomery",
    "Ryōya Morishita",
    "Dion De Neve",
    "Todd Cantwell",
    "Harry Lister"
   ],
   "FWD": [
    "Mathias Jørgensen",
    "Dapo Afolayan",
    "Andri Guðjohnsen",
    "Yūki Ōhashi",
    "Augustus Kargbo"
   ]
  },
  "a": 72,
  "m": 72,
  "d": 73
 },
 "BRIS": {
  "n": "Bristol City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/f/f5/Bristol_City_crest.svg",
  "wiki": "Bristol City F.C.",
  "players": [
   {
    "name": "Scott Twine",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Bradley Collins",
    "pos": "GK",
    "nat": "ENG",
    "no": 40,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Adam Randell",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jason Knight",
    "pos": "MID",
    "nat": "IRL",
    "no": 12,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Dom Ballard",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Noah Eile",
    "pos": "DEF",
    "nat": "SWE",
    "no": 38,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Yū Hirakawa",
    "pos": "FWD",
    "nat": "JPN",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Sam Greenwood",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Elijah Adebayo",
    "pos": "FWD",
    "nat": "ENG",
    "no": 45,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Seb Naylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Lisav Eissat",
    "pos": "DEF",
    "nat": "ROU",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Tomi Horvat",
    "pos": "MID",
    "nat": "SVN",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Elijah Morrison",
    "pos": "DEF",
    "nat": "ENG",
    "no": 31,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Robert Atkinson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jed Wallace",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Joe Williams",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Rio Cardines",
    "pos": "DEF",
    "nat": "TRI",
    "no": 21,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Brian De Keersmaecker",
    "pos": "MID",
    "nat": "BEL",
    "no": 6,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Sam Bell",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Gibson Yah",
    "pos": "MID",
    "nat": "NED",
    "no": 27,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Cameron Pring",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Luke McNally",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Sam Tickle",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Lewis Thomas",
    "pos": "GK",
    "nat": "WAL",
    "no": 32,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Daniel Ezendu",
    "pos": "MID",
    "nat": "ITA",
    "no": 42,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Lorent Tolaj",
    "pos": "FWD",
    "nat": "SUI",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Leo Pecover",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Robert Dickie",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 62,
    "pot": 64,
    "age": 38
   },
   {
    "name": "George Tanner (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 19,
    "ovr": 62,
    "pot": 64,
    "age": 33
   }
  ],
  "s": {
   "GK": [
    "Bradley Collins",
    "Sam Tickle",
    "Lewis Thomas"
   ],
   "DEF": [
    "Noah Eile",
    "Seb Naylor",
    "Lisav Eissat",
    "Elijah Morrison",
    "Robert Atkinson",
    "Rio Cardines",
    "Cameron Pring",
    "Luke McNally",
    "Robert Dickie",
    "George Tanner (English footballer)"
   ],
   "MID": [
    "Scott Twine",
    "Adam Randell",
    "Jason Knight",
    "Sam Greenwood",
    "Tomi Horvat",
    "Jed Wallace",
    "Joe Williams",
    "Brian De Keersmaecker",
    "Gibson Yah",
    "Daniel Ezendu",
    "Leo Pecover"
   ],
   "FWD": [
    "Dom Ballard",
    "Yū Hirakawa",
    "Elijah Adebayo",
    "Sam Bell",
    "Lorent Tolaj"
   ]
  },
  "a": 71,
  "m": 74,
  "d": 71
 },
 "BUR": {
  "n": "Burnley",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Burnley_FC_Logo.svg/1280px-Burnley_FC_Logo.svg.png",
  "wiki": "Burnley F.C.",
  "players": [
   {
    "name": "Kyle Walker",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Anel Ahmedhodžić",
    "pos": "DEF",
    "nat": "BIH",
    "no": 15,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Jamie Vardy",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Josh Cullen",
    "pos": "MID",
    "nat": "IRL",
    "no": 24,
    "ovr": 76,
    "pot": 76,
    "age": 30
   },
   {
    "name": "Igor Julio",
    "pos": "DEF",
    "nat": "BRA",
    "no": 44,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Lyle Foster",
    "pos": "FWD",
    "nat": "RSA",
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Aaron Ramsey (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 74,
    "pot": 74,
    "age": 29
   },
   {
    "name": "Hannibal Mejbri",
    "pos": "MID",
    "nat": "TUN",
    "no": 28,
    "ovr": 74,
    "pot": 84,
    "age": 23
   },
   {
    "name": "Reo Hatate",
    "pos": "MID",
    "nat": "JPN",
    "no": 5,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Zeki Amdouni",
    "pos": "FWD",
    "nat": "SUI",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Connor Roberts",
    "pos": "DEF",
    "nat": "WAL",
    "no": 14,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Armando Broja",
    "pos": "FWD",
    "nat": "ALB",
    "no": 27,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Enock Agyei",
    "pos": "FWD",
    "nat": "BEL",
    "no": 48,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Josh Laurent",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Ashley Barnes",
    "pos": "FWD",
    "nat": "ENG",
    "no": 35,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Hjalmar Ekdal",
    "pos": "DEF",
    "nat": "SWE",
    "no": 18,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Lesley Ugochukwu",
    "pos": "MID",
    "nat": "FRA",
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jacob Bruun Larsen",
    "pos": "FWD",
    "nat": "DEN",
    "no": 7,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Andréas Hountondji",
    "pos": "FWD",
    "nat": "BEN",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Oliver Sonne",
    "pos": "DEF",
    "nat": "PER",
    "no": 22,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Bashir Humphreys",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Shurandy Sambo",
    "pos": "DEF",
    "nat": "CUW",
    "no": 20,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Lluc Castell",
    "pos": "FWD",
    "nat": "ESP",
    "no": 30,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Michael Obafemi",
    "pos": "FWD",
    "nat": "IRL",
    "no": 45,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Largie Ramazani",
    "pos": "FWD",
    "nat": "BEL",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Oluwaseun Adewumi",
    "pos": "FWD",
    "nat": "AUT",
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Max Weiß",
    "pos": "GK",
    "nat": "GER",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Ugo Raghouber",
    "pos": "MID",
    "nat": "FRA",
    "no": 8,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Lucas Pires",
    "pos": "DEF",
    "nat": "BRA",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Max Weiß"
   ],
   "DEF": [
    "Kyle Walker",
    "Anel Ahmedhodžić",
    "Igor Julio",
    "Connor Roberts",
    "Hjalmar Ekdal",
    "Oliver Sonne",
    "Bashir Humphreys",
    "Shurandy Sambo",
    "Lucas Pires"
   ],
   "MID": [
    "Josh Cullen",
    "Aaron Ramsey (English footballer)",
    "Hannibal Mejbri",
    "Reo Hatate",
    "Josh Laurent",
    "Lesley Ugochukwu",
    "Ugo Raghouber"
   ],
   "FWD": [
    "Jamie Vardy",
    "Lyle Foster",
    "Zeki Amdouni",
    "Armando Broja",
    "Enock Agyei",
    "Ashley Barnes",
    "Jacob Bruun Larsen",
    "Andréas Hountondji",
    "Lluc Castell",
    "Michael Obafemi",
    "Largie Ramazani",
    "Oluwaseun Adewumi"
   ]
  },
  "a": 75,
  "m": 74,
  "d": 76
 },
 "CARD": {
  "n": "Cardiff City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/3/3c/Cardiff_City_crest.svg",
  "wiki": "Cardiff City F.C.",
  "players": [
   {
    "name": "Ollie Tanner",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Alexander Robertson",
    "pos": "MID",
    "nat": "AUS",
    "no": 18,
    "ovr": 83,
    "pot": 83,
    "age": 32
   },
   {
    "name": "Dylan Lawlor",
    "pos": "DEF",
    "nat": "WAL",
    "no": 48,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Gabriel Osho",
    "pos": "DEF",
    "nat": "NGA",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Joel Colwill",
    "pos": "MID",
    "nat": "WAL",
    "no": 27,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Yousef Salech",
    "pos": "FWD",
    "nat": "DEN",
    "no": 9,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Perry Ng",
    "pos": "DEF",
    "nat": "SGP",
    "no": 38,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Calum Chambers",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "David Turnbull",
    "pos": "MID",
    "nat": "SCO",
    "no": 14,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Will Fish",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Cian Ashford",
    "pos": "MID",
    "nat": "WAL",
    "no": 45,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Krystian Bielik",
    "pos": "DEF",
    "nat": "POL",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Robinson",
    "pos": "FWD",
    "nat": "IRL",
    "no": 47,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Rubin Colwill",
    "pos": "MID",
    "nat": "WAL",
    "no": 10,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Isaak Davies",
    "pos": "FWD",
    "nat": "WAL",
    "no": 39,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Paul Moreno",
    "pos": "MID",
    "nat": "WAL",
    "no": 43,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Joel Bagan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Calum Scanlon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Nathan Trott",
    "pos": "GK",
    "nat": "BER",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Jack Moylan",
    "pos": "MID",
    "nat": "IRL",
    "no": 8,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Harry Tyrer",
    "pos": "GK",
    "nat": "ENG",
    "no": 30,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Rob Tankiewicz",
    "pos": "MID",
    "nat": "WAL",
    "no": 33,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Noah Anyadike",
    "pos": "DEF",
    "nat": "WAL",
    "no": 40,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Matthew Turner",
    "pos": "GK",
    "nat": "WAL",
    "no": 41,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Chris Willock",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ronan Kpakio",
    "pos": "DEF",
    "nat": "WAL",
    "no": 44,
    "ovr": 63,
    "pot": 67,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Nathan Trott",
    "Harry Tyrer",
    "Matthew Turner"
   ],
   "DEF": [
    "Dylan Lawlor",
    "Gabriel Osho",
    "Perry Ng",
    "Calum Chambers",
    "Will Fish",
    "Krystian Bielik",
    "Joel Bagan",
    "Calum Scanlon",
    "Noah Anyadike",
    "Ronan Kpakio"
   ],
   "MID": [
    "Alexander Robertson",
    "Joel Colwill",
    "David Turnbull",
    "Cian Ashford",
    "Rubin Colwill",
    "Paul Moreno",
    "Jack Moylan",
    "Rob Tankiewicz",
    "Chris Willock"
   ],
   "FWD": [
    "Ollie Tanner",
    "Yousef Salech",
    "Callum Robinson",
    "Isaak Davies"
   ]
  },
  "a": 73,
  "m": 73,
  "d": 72
 },
 "COV": {
  "n": "Coventry City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Coventry_City_FC_crest.svg/960px-Coventry_City_FC_crest.svg.png",
  "wiki": "Coventry City F.C.",
  "players": [
   {
    "name": "Milan van Ewijk",
    "pos": "DEF",
    "nat": "NED",
    "no": 27,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Ethan Pinnock",
    "pos": "DEF",
    "nat": "JAM",
    "no": 2,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Gustavo Hamer",
    "pos": "MID",
    "nat": "NED",
    "no": 38,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Taiwo Awoniyi",
    "pos": "FWD",
    "nat": "NGA",
    "no": 14,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Bobby Thomas",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Ben Wilson",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 75,
    "pot": 75,
    "age": 29
   },
   {
    "name": "Jack Rudoni",
    "pos": "MID",
    "nat": "ENG",
    "no": 5,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Haji Wright",
    "pos": "FWD",
    "nat": "USA",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Stephen Mfuni",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Caleb Yirenkyi",
    "pos": "MID",
    "nat": "GHA",
    "no": 8,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Frank Onyeka",
    "pos": "MID",
    "nat": "NGA",
    "no": 16,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Joel Latibeaudiere",
    "pos": "DEF",
    "nat": "JAM",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Sidiki Cherif",
    "pos": "FWD",
    "nat": "GUI",
    "no": 49,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Jay Dasilva",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Josh Eccles",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Matt Grimes",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Kaine Kesler-Hayden",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Yann Gboho",
    "pos": "FWD",
    "nat": "FRA",
    "no": 34,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Ellis Simms",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Luke Woolfenden",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Loum Tchaouna",
    "pos": "FWD",
    "nat": "FRA",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Victor Torp",
    "pos": "MID",
    "nat": "DEN",
    "no": 29,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Tatsuhiro Sakamoto",
    "pos": "FWD",
    "nat": "JPN",
    "no": 7,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Carl Rushworth",
    "pos": "GK",
    "nat": "ENG",
    "no": 19,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Jake Bidwell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Dan Bentley",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Ephron Mason-Clark",
    "pos": "FWD",
    "nat": "JAM",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Aurèle Amenda",
    "pos": "DEF",
    "nat": "SUI",
    "no": 24,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Brandon Thomas-Asante",
    "pos": "FWD",
    "nat": "GHA",
    "no": 23,
    "ovr": 61,
    "pot": 61,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Ben Wilson",
    "Carl Rushworth",
    "Dan Bentley"
   ],
   "DEF": [
    "Milan van Ewijk",
    "Ethan Pinnock",
    "Bobby Thomas",
    "Stephen Mfuni",
    "Joel Latibeaudiere",
    "Jay Dasilva",
    "Kaine Kesler-Hayden",
    "Luke Woolfenden",
    "Jake Bidwell",
    "Aurèle Amenda"
   ],
   "MID": [
    "Gustavo Hamer",
    "Jack Rudoni",
    "Caleb Yirenkyi",
    "Frank Onyeka",
    "Josh Eccles",
    "Matt Grimes",
    "Victor Torp"
   ],
   "FWD": [
    "Taiwo Awoniyi",
    "Haji Wright",
    "Sidiki Cherif",
    "Yann Gboho",
    "Ellis Simms",
    "Loum Tchaouna",
    "Tatsuhiro Sakamoto",
    "Ephron Mason-Clark",
    "Brandon Thomas-Asante"
   ]
  },
  "a": 73,
  "m": 73,
  "d": 76
 },
 "DCF": {
  "n": "Derby County",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/4/4a/Derby_County_crest.svg",
  "wiki": "Derby County F.C.",
  "players": [
   {
    "name": "Bobby Clark",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Max Johnston",
    "pos": "DEF",
    "nat": "SCO",
    "no": 22,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Sammie Szmodics",
    "pos": "MID",
    "nat": "IRL",
    "no": 11,
    "ovr": 74,
    "pot": 74,
    "age": 30
   },
   {
    "name": "David Ozoh",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mohammed Fuseini",
    "pos": "FWD",
    "nat": "GHA",
    "no": 16,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Patrick Agyemang",
    "pos": "FWD",
    "nat": "USA",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Alex Mowatt",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Eiran Cashin",
    "pos": "DEF",
    "nat": "IRL",
    "no": 44,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Rhian Brewster",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Derry Murkin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Filip Bilbija",
    "pos": "MID",
    "nat": "GER",
    "no": 13,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Dion Sanderson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jacob Widell Zetterström",
    "pos": "GK",
    "nat": "SWE",
    "no": 1,
    "ovr": 69,
    "pot": 69,
    "age": 29
   },
   {
    "name": "Charlie Taylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Corey Blackett-Taylor",
    "pos": "FWD",
    "nat": "ENG",
    "no": 33,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Ryan Nyambe",
    "pos": "DEF",
    "nat": "NAM",
    "no": 24,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Ryan Hedges",
    "pos": "MID",
    "nat": "WAL",
    "no": 26,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Craig Forsyth",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Lars-Jørgen Salvesen",
    "pos": "FWD",
    "nat": "NOR",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Oscar Fraulo",
    "pos": "MID",
    "nat": "DEN",
    "no": 29,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Sondre Langås",
    "pos": "DEF",
    "nat": "NOR",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Henrik Meister",
    "pos": "FWD",
    "nat": "DEN",
    "no": 19,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Josh Vickers",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Matthew Clarke",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 64,
    "pot": 64,
    "age": 26
   },
   {
    "name": "Carlton Morris",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Joe Ward",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Nicholas Bilokapic",
    "pos": "GK",
    "nat": "AUS",
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Lewis Travis",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Charlie Smith",
    "pos": "MID",
    "nat": "ENG",
    "no": 41,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Richard O'Donnell",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 61,
    "pot": 61,
    "age": 29
   }
  ],
  "s": {
   "GK": [
    "Jacob Widell Zetterström",
    "Josh Vickers",
    "Nicholas Bilokapic",
    "Richard O'Donnell"
   ],
   "DEF": [
    "Max Johnston",
    "Eiran Cashin",
    "Derry Murkin",
    "Dion Sanderson",
    "Charlie Taylor",
    "Ryan Nyambe",
    "Craig Forsyth",
    "Sondre Langås",
    "Matthew Clarke"
   ],
   "MID": [
    "Bobby Clark",
    "Sammie Szmodics",
    "David Ozoh",
    "Alex Mowatt",
    "Filip Bilbija",
    "Ryan Hedges",
    "Oscar Fraulo",
    "Joe Ward",
    "Lewis Travis",
    "Charlie Smith"
   ],
   "FWD": [
    "Mohammed Fuseini",
    "Patrick Agyemang",
    "Rhian Brewster",
    "Corey Blackett-Taylor",
    "Lars-Jørgen Salvesen",
    "Henrik Meister",
    "Carlton Morris"
   ]
  },
  "a": 71,
  "m": 73,
  "d": 71
 },
 "HUL": {
  "n": "Hull City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/5/54/Hull_City_A.F.C._logo.svg/960px-Hull_City_A.F.C._logo.svg.png",
  "wiki": "Hull City A.F.C.",
  "players": [
   {
    "name": "Kieran Dowell",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Christos Mouzakitis",
    "pos": "MID",
    "nat": "GRE",
    "no": 36,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Charlie Hughes",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Paddy McNair",
    "pos": "DEF",
    "nat": "NIR",
    "no": 17,
    "ovr": 73,
    "pot": 73,
    "age": 31
   },
   {
    "name": "Ilyas Ansah",
    "pos": "FWD",
    "nat": "GER",
    "no": 28,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Sorba Thomas",
    "pos": "FWD",
    "nat": "WAL",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Óscar Zambrano",
    "pos": "MID",
    "nat": "ECU",
    "no": 20,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Abdülkadir Ömür",
    "pos": "MID",
    "nat": "TUR",
    "no": 33,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Mohamed Belloumi",
    "pos": "FWD",
    "nat": "ALG",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Matt Targett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Robinio Vaz",
    "pos": "FWD",
    "nat": "FRA",
    "no": 47,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Lewie Coyle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jens Hjertø-Dahl",
    "pos": "MID",
    "nat": "NOR",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Hidemasa Morita",
    "pos": "MID",
    "nat": "JPN",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Brooke Norton-Cuffy",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Lucas Gourna-Douath",
    "pos": "MID",
    "nat": "FRA",
    "no": 29,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Eliot Matazo",
    "pos": "MID",
    "nat": "BEL",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Joe Gelhardt",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Darko Gyabi",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Mohamed-Ali Cho",
    "pos": "FWD",
    "nat": "FRA",
    "no": 50,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Ryan Giles",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "John Egan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Regan Slater",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jack Butland",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Semi Ajayi",
    "pos": "DEF",
    "nat": "NGA",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Dillon Phillips",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Konstantinos Tzolakis",
    "pos": "GK",
    "nat": "GRE",
    "no": 19,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Nobel Mendy",
    "pos": "DEF",
    "nat": "SEN",
    "no": 32,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Oli McBurnie",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Elliot Stroud",
    "pos": "FWD",
    "nat": "SWE",
    "no": 21,
    "ovr": 64,
    "pot": 64,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Jack Butland",
    "Dillon Phillips",
    "Konstantinos Tzolakis"
   ],
   "DEF": [
    "Charlie Hughes",
    "Paddy McNair",
    "Matt Targett",
    "Lewie Coyle",
    "Brooke Norton-Cuffy",
    "Ryan Giles",
    "John Egan",
    "Semi Ajayi",
    "Nobel Mendy"
   ],
   "MID": [
    "Kieran Dowell",
    "Christos Mouzakitis",
    "Óscar Zambrano",
    "Abdülkadir Ömür",
    "Jens Hjertø-Dahl",
    "Hidemasa Morita",
    "Lucas Gourna-Douath",
    "Eliot Matazo",
    "Joe Gelhardt",
    "Darko Gyabi",
    "Regan Slater"
   ],
   "FWD": [
    "Ilyas Ansah",
    "Sorba Thomas",
    "Mohamed Belloumi",
    "Robinio Vaz",
    "Mohamed-Ali Cho",
    "Oli McBurnie",
    "Elliot Stroud"
   ]
  },
  "a": 72,
  "m": 74,
  "d": 71
 },
 "LEE": {
  "n": "Leeds United",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/5/54/Leeds_United_F.C._logo.svg/1280px-Leeds_United_F.C._logo.svg.png",
  "wiki": "Leeds United F.C.",
  "players": [
   {
    "name": "Dominic Calvert-Lewin",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Nico Elvedi",
    "pos": "DEF",
    "nat": "SUI",
    "no": 30,
    "ovr": 79,
    "pot": 79,
    "age": 30
   },
   {
    "name": "Noah Okafor",
    "pos": "FWD",
    "nat": "SUI",
    "no": 19,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Ao Tanaka",
    "pos": "MID",
    "nat": "JPN",
    "no": 22,
    "ovr": 78,
    "pot": 78,
    "age": 28
   },
   {
    "name": "Sean Longstaff",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "James Justin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Ethan Ampadu",
    "pos": "MID",
    "nat": "WAL",
    "no": 4,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Joe Rodon",
    "pos": "DEF",
    "nat": "WAL",
    "no": 6,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Daniel James",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Harry Wilson",
    "pos": "MID",
    "nat": "WAL",
    "no": 10,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Jaka Bijol",
    "pos": "DEF",
    "nat": "SVN",
    "no": 15,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Mateo Joseph",
    "pos": "FWD",
    "nat": "ESP",
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Brenden Aaronson",
    "pos": "MID",
    "nat": "USA",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Anton Stach",
    "pos": "MID",
    "nat": "GER",
    "no": 18,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Melvin Bard",
    "pos": "DEF",
    "nat": "FRA",
    "no": 26,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jayden Bogle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Tarik Muharemović",
    "pos": "DEF",
    "nat": "BIH",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jean-Mattéo Bahoya",
    "pos": "FWD",
    "nat": "FRA",
    "no": 23,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Gabriel Gudmundsson",
    "pos": "DEF",
    "nat": "SWE",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "James Trafford",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Michael Zetterer",
    "pos": "GK",
    "nat": "GER",
    "no": 16,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Alex Cairns",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Lukas Nmecha",
    "pos": "FWD",
    "nat": "GER",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ilia Gruev",
    "pos": "MID",
    "nat": "BUL",
    "no": 44,
    "ovr": 63,
    "pot": 67,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "James Trafford",
    "Michael Zetterer",
    "Alex Cairns"
   ],
   "DEF": [
    "Nico Elvedi",
    "James Justin",
    "Joe Rodon",
    "Jaka Bijol",
    "Melvin Bard",
    "Jayden Bogle",
    "Tarik Muharemović",
    "Gabriel Gudmundsson"
   ],
   "MID": [
    "Ao Tanaka",
    "Sean Longstaff",
    "Ethan Ampadu",
    "Daniel James",
    "Harry Wilson",
    "Brenden Aaronson",
    "Anton Stach",
    "Ilia Gruev"
   ],
   "FWD": [
    "Dominic Calvert-Lewin",
    "Noah Okafor",
    "Mateo Joseph",
    "Jean-Mattéo Bahoya",
    "Lukas Nmecha"
   ]
  },
  "a": 75,
  "m": 76,
  "d": 75
 },
 "LTF": {
  "n": "Luton Town",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/9/9d/Luton_Town_logo.svg",
  "wiki": "Luton Town F.C.",
  "players": [
   {
    "name": "Jake Richards",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Joe Johnson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "George Johnston",
    "pos": "DEF",
    "nat": "SCO",
    "no": 6,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Sverre Sandal",
    "pos": "MID",
    "nat": "NOR",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Dan Gore",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Harrison Ashby",
    "pos": "DEF",
    "nat": "SCO",
    "no": 33,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Jayden Luker",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Isaiah Jones",
    "pos": "DEF",
    "nat": "GUY",
    "no": 25,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Jamie Donley",
    "pos": "MID",
    "nat": "NIR",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Hakeem Odoffin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Shayden Morris",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Gideon Kodua",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Kasey Palmer",
    "pos": "MID",
    "nat": "JAM",
    "no": 45,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Christian Chigozie",
    "pos": "DEF",
    "nat": "ESP",
    "no": 42,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Liam Walsh",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Nahki Wells",
    "pos": "FWD",
    "nat": "BER",
    "no": 21,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Reuell Walters",
    "pos": "DEF",
    "nat": "ENG",
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Emilio Lawrence",
    "pos": "MID",
    "nat": "SCO",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Kal Naismith",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Teden Mengi",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Benny Benagr",
    "pos": "DEF",
    "nat": "ENG",
    "no": 31,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "James Shea",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Josh Keeley",
    "pos": "GK",
    "nat": "IRL",
    "no": 24,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Devante Cole",
    "pos": "FWD",
    "nat": "JAM",
    "no": 44,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Harry Fox",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Callum Marshall",
    "pos": "FWD",
    "nat": "NIR",
    "no": 9,
    "ovr": 63,
    "pot": 79,
    "age": 21
   },
   {
    "name": "Shandon Baptiste",
    "pos": "MID",
    "nat": "GRN",
    "no": 26,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Mads Juel Andersen",
    "pos": "DEF",
    "nat": "DEN",
    "no": 5,
    "ovr": 64,
    "pot": 66,
    "age": 26
   },
   {
    "name": "Tudor Mendel-Idowu",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 62,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jordan Clark (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 62,
    "pot": 64,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "James Shea",
    "Josh Keeley"
   ],
   "DEF": [
    "Joe Johnson",
    "George Johnston",
    "Harrison Ashby",
    "Isaiah Jones",
    "Hakeem Odoffin",
    "Christian Chigozie",
    "Reuell Walters",
    "Kal Naismith",
    "Teden Mengi",
    "Benny Benagr",
    "Harry Fox",
    "Mads Juel Andersen"
   ],
   "MID": [
    "Jake Richards",
    "Sverre Sandal",
    "Dan Gore",
    "Jayden Luker",
    "Jamie Donley",
    "Kasey Palmer",
    "Liam Walsh",
    "Emilio Lawrence",
    "Shandon Baptiste",
    "Jordan Clark (English footballer)"
   ],
   "FWD": [
    "Shayden Morris",
    "Gideon Kodua",
    "Nahki Wells",
    "Devante Cole",
    "Callum Marshall",
    "Tudor Mendel-Idowu"
   ]
  },
  "a": 68,
  "m": 74,
  "d": 74
 },
 "MID": {
  "n": "Middlesbrough",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/2/2c/Middlesbrough_FC_crest.svg/1280px-Middlesbrough_FC_crest.svg.png",
  "wiki": "Middlesbrough F.C.",
  "players": [
   {
    "name": "Jeremy Sarmiento",
    "pos": "MID",
    "nat": "ECU",
    "no": 16,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Riley McGree",
    "pos": "MID",
    "nat": "AUS",
    "no": 8,
    "ovr": 74,
    "pot": 74,
    "age": 28
   },
   {
    "name": "Kyle Joseph",
    "pos": "FWD",
    "nat": "SCO",
    "no": 22,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Ashley Phillips",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Will Lankshear",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Rokas Pukštas",
    "pos": "MID",
    "nat": "USA",
    "no": 21,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Connor Barron",
    "pos": "MID",
    "nat": "SCO",
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Aidan Morris",
    "pos": "MID",
    "nat": "USA",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "George Edmundson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "David Strelec",
    "pos": "FWD",
    "nat": "SVK",
    "no": 13,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Neto Borges",
    "pos": "DEF",
    "nat": "BRA",
    "no": 30,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Callum Brittain",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Alfie Jones",
    "pos": "DEF",
    "nat": "CAN",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Tommy Conway",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Max Arfsten",
    "pos": "DEF",
    "nat": "USA",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Cruz Ibeh",
    "pos": "MID",
    "nat": "ENG",
    "no": 44,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Amario Cozier-Duberry",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Law McCabe",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Sam Byram",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Myles Peart-Harris",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Radek Vítek",
    "pos": "GK",
    "nat": "CZE",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Leo Castledine",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Sol Brynn",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Jon McLaughlin",
    "pos": "GK",
    "nat": "SCO",
    "no": 33,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Micah Hamilton",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Alex Bangura",
    "pos": "DEF",
    "nat": "SLE",
    "no": 24,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Luke Ayling",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Adilson Malanda",
    "pos": "DEF",
    "nat": "FRA",
    "no": 29,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Sebastian Berhalter",
    "pos": "MID",
    "nat": "USA",
    "no": 6,
    "ovr": 62,
    "pot": 62,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Radek Vítek",
    "Sol Brynn",
    "Jon McLaughlin"
   ],
   "DEF": [
    "Ashley Phillips",
    "George Edmundson",
    "Neto Borges",
    "Callum Brittain",
    "Alfie Jones",
    "Max Arfsten",
    "Sam Byram",
    "Alex Bangura",
    "Luke Ayling",
    "Adilson Malanda"
   ],
   "MID": [
    "Jeremy Sarmiento",
    "Riley McGree",
    "Rokas Pukštas",
    "Connor Barron",
    "Aidan Morris",
    "Cruz Ibeh",
    "Law McCabe",
    "Myles Peart-Harris",
    "Leo Castledine",
    "Micah Hamilton",
    "Sebastian Berhalter"
   ],
   "FWD": [
    "Kyle Joseph",
    "Will Lankshear",
    "David Strelec",
    "Tommy Conway",
    "Amario Cozier-Duberry"
   ]
  },
  "a": 71,
  "m": 74,
  "d": 70
 },
 "MILL": {
  "n": "Millwall",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/9/98/Millwall_FC_crest.svg",
  "wiki": "Millwall F.C.",
  "players": [
   {
    "name": "Tristan Crama",
    "pos": "DEF",
    "nat": "FRA",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jenson Metcalfe",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Zak Lovelace",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Taïryk Arconte",
    "pos": "FWD",
    "nat": "GLP",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Ryan Leonard",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Danny Batth",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Derek Mazou-Sacko",
    "pos": "MID",
    "nat": "FRA",
    "no": 49,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Camiel Neghli",
    "pos": "MID",
    "nat": "ALG",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Kyrell Lisbie",
    "pos": "FWD",
    "nat": "ENG",
    "no": 22,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jordi Osei-Tutu",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Luke Cundle",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "George Evans",
    "pos": "GK",
    "nat": "ENG",
    "no": 41,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Joel Coleman",
    "pos": "GK",
    "nat": "ENG",
    "no": 43,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Jake Cooper",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Lyndon Dykes",
    "pos": "FWD",
    "nat": "SCO",
    "no": 13,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Mathis Servais",
    "pos": "MID",
    "nat": "BEL",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Josh Coburn",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Romain Esse",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Zak Sturge",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Daniel Kelly",
    "pos": "MID",
    "nat": "SCO",
    "no": 16,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Lukas Jensen",
    "pos": "GK",
    "nat": "DEN",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Caleb Taylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Max Crocombe",
    "pos": "GK",
    "nat": "NZL",
    "no": 15,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Mark Sykes",
    "pos": "MID",
    "nat": "IRL",
    "no": 17,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Filip Marschall",
    "pos": "GK",
    "nat": "ENG",
    "no": 34,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Yanis Issoufou",
    "pos": "FWD",
    "nat": "FRA",
    "no": 35,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Mihailo Ivanović",
    "pos": "FWD",
    "nat": "SER",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Massimo Luongo",
    "pos": "MID",
    "nat": "AUS",
    "no": 21,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Alfie Doughty",
    "pos": "DEF",
    "nat": "ENG",
    "no": 45,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Elkan Baggott",
    "pos": "DEF",
    "nat": "IDN",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "George Evans",
    "Joel Coleman",
    "Lukas Jensen",
    "Max Crocombe",
    "Filip Marschall"
   ],
   "DEF": [
    "Tristan Crama",
    "Ryan Leonard",
    "Danny Batth",
    "Jordi Osei-Tutu",
    "Jake Cooper",
    "Zak Sturge",
    "Caleb Taylor",
    "Alfie Doughty",
    "Elkan Baggott"
   ],
   "MID": [
    "Jenson Metcalfe",
    "Derek Mazou-Sacko",
    "Camiel Neghli",
    "Luke Cundle",
    "Mathis Servais",
    "Daniel Kelly",
    "Mark Sykes",
    "Massimo Luongo"
   ],
   "FWD": [
    "Zak Lovelace",
    "Taïryk Arconte",
    "Kyrell Lisbie",
    "Lyndon Dykes",
    "Josh Coburn",
    "Romain Esse",
    "Yanis Issoufou",
    "Mihailo Ivanović"
   ]
  },
  "a": 71,
  "m": 71,
  "d": 71
 },
 "NCH": {
  "n": "Norwich City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/1/17/Norwich_City_FC_logo.svg/1280px-Norwich_City_FC_logo.svg.png",
  "wiki": "Norwich City F.C.",
  "players": [
   {
    "name": "Mathias Kvistgaarden",
    "pos": "FWD",
    "nat": "DEN",
    "no": 30,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "José Córdoba",
    "pos": "DEF",
    "nat": "PAN",
    "no": 33,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Papa Amadou Diallo",
    "pos": "MID",
    "nat": "SEN",
    "no": 19,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Pelle Mattsson",
    "pos": "MID",
    "nat": "DEN",
    "no": 7,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mirko Topić",
    "pos": "MID",
    "nat": "SRB",
    "no": 22,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Kellen Fisher",
    "pos": "DEF",
    "nat": "ENG",
    "no": 35,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Darlin Yongwa",
    "pos": "DEF",
    "nat": "CMR",
    "no": 13,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Mohamed Touré",
    "pos": "FWD",
    "nat": "AUS",
    "no": 21,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Paris Maghoma",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Gabriel Forsyth",
    "pos": "MID",
    "nat": "SCO",
    "no": 41,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Oscar Schwartau",
    "pos": "MID",
    "nat": "DEN",
    "no": 29,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Anthony Musaba",
    "pos": "FWD",
    "nat": "NED",
    "no": 49,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Jack Stacey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Anis Ben Slimane",
    "pos": "MID",
    "nat": "TUN",
    "no": 20,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Andre Brooks",
    "pos": "MID",
    "nat": "JAM",
    "no": 11,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jacob Wright",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Kenny McLean",
    "pos": "MID",
    "nat": "SCO",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ali Ahmed",
    "pos": "MID",
    "nat": "CAN",
    "no": 37,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Ben Chrisene",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Sam Field",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Ante Crnac",
    "pos": "FWD",
    "nat": "CRO",
    "no": 17,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Harry Darling",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Vladan Kovačević",
    "pos": "GK",
    "nat": "BIH",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Lucien Mahovo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Jovon Makama",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Daniel Grimshaw",
    "pos": "GK",
    "nat": "ENG",
    "no": 32,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Vicente Reyes",
    "pos": "GK",
    "nat": "CHI",
    "no": 34,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Caleb Ansen",
    "pos": "GK",
    "nat": "ENG",
    "no": 40,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Ruairi McConville",
    "pos": "DEF",
    "nat": "NIR",
    "no": 15,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Bruno Alves",
    "pos": "DEF",
    "nat": "BRA",
    "no": 28,
    "ovr": 64,
    "pot": 64,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Vladan Kovačević",
    "Daniel Grimshaw",
    "Vicente Reyes",
    "Caleb Ansen"
   ],
   "DEF": [
    "José Córdoba",
    "Kellen Fisher",
    "Darlin Yongwa",
    "Jack Stacey",
    "Ben Chrisene",
    "Harry Darling",
    "Lucien Mahovo",
    "Ruairi McConville",
    "Bruno Alves"
   ],
   "MID": [
    "Papa Amadou Diallo",
    "Pelle Mattsson",
    "Mirko Topić",
    "Paris Maghoma",
    "Gabriel Forsyth",
    "Oscar Schwartau",
    "Anis Ben Slimane",
    "Andre Brooks",
    "Jacob Wright",
    "Kenny McLean",
    "Ali Ahmed",
    "Sam Field"
   ],
   "FWD": [
    "Mathias Kvistgaarden",
    "Mohamed Touré",
    "Anthony Musaba",
    "Ante Crnac",
    "Jovon Makama"
   ]
  },
  "a": 73,
  "m": 73,
  "d": 72
 },
 "OXFO": {
  "n": "Oxford United",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/3/3e/Oxford_United_FC_logo.svg",
  "wiki": "Oxford United F.C.",
  "players": [
   {
    "name": "Ruben Roosken",
    "pos": "DEF",
    "nat": "NED",
    "no": 12,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Siriki Dembélé",
    "pos": "FWD",
    "nat": "CIV",
    "no": 23,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Peter Kioso",
    "pos": "DEF",
    "nat": "COD",
    "no": 30,
    "ovr": 82,
    "pot": 86,
    "age": 20
   },
   {
    "name": "Michał Helik",
    "pos": "DEF",
    "nat": "POL",
    "no": 6,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Kai Andrews",
    "pos": "MID",
    "nat": "WAL",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jamie McDonnell",
    "pos": "MID",
    "nat": "NIR",
    "no": 18,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mo Missanga",
    "pos": "FWD",
    "nat": "ENG",
    "no": 57,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Jeon Jin-woo",
    "pos": "FWD",
    "nat": "KOR",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Aidomo Emakhu",
    "pos": "FWD",
    "nat": "IRL",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Sam Long",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ciaron Brown",
    "pos": "DEF",
    "nat": "NIR",
    "no": 3,
    "ovr": 70,
    "pot": 70,
    "age": 28
   },
   {
    "name": "Frankie Kent",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Gatlin O'Donkor",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Cameron Brannagan",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Tyler Goodrham",
    "pos": "MID",
    "nat": "IRL",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Leo Snowden",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Brodie Spencer",
    "pos": "DEF",
    "nat": "NIR",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Greg Leigh",
    "pos": "DEF",
    "nat": "JAM",
    "no": 22,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Louie Sibley",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Jamie Cumming",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Simon Eastwood",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Luka Lynch",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "James Golding",
    "pos": "DEF",
    "nat": "IRL",
    "no": 25,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Marselino Ferdinan",
    "pos": "FWD",
    "nat": "IDN",
    "no": 28,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Mark Harris (Welsh footballer)",
    "pos": "FWD",
    "nat": "WAL",
    "no": 9,
    "ovr": 62,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jack Currie (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 62,
    "pot": 64,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Jamie Cumming",
    "Simon Eastwood"
   ],
   "DEF": [
    "Ruben Roosken",
    "Peter Kioso",
    "Michał Helik",
    "Sam Long",
    "Ciaron Brown",
    "Frankie Kent",
    "Brodie Spencer",
    "Greg Leigh",
    "James Golding",
    "Jack Currie (English footballer)"
   ],
   "MID": [
    "Kai Andrews",
    "Jamie McDonnell",
    "Cameron Brannagan",
    "Tyler Goodrham",
    "Louie Sibley"
   ],
   "FWD": [
    "Siriki Dembélé",
    "Mo Missanga",
    "Jeon Jin-woo",
    "Aidomo Emakhu",
    "Gatlin O'Donkor",
    "Leo Snowden",
    "Luka Lynch",
    "Marselino Ferdinan",
    "Mark Harris (Welsh footballer)"
   ]
  },
  "a": 76,
  "m": 69,
  "d": 77
 },
 "PAF": {
  "n": "Plymouth Argyle",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/a/a8/Plymouth_Argyle_F.C._logo.svg",
  "wiki": "Plymouth Argyle F.C.",
  "players": [
   {
    "name": "Mathias Ross",
    "pos": "DEF",
    "nat": "DEN",
    "no": 2,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Julio Pleguezuelo",
    "pos": "DEF",
    "nat": "ESP",
    "no": 5,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Tyreeq Bakinson",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Caleb Roberts",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Wes Harding",
    "pos": "DEF",
    "nat": "JAM",
    "no": 45,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Joe Edwards",
    "pos": "DEF",
    "nat": "ENG",
    "no": 8,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Alex Hartridge",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Ronan Curtis",
    "pos": "FWD",
    "nat": "IRL",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Freddie Issaka",
    "pos": "FWD",
    "nat": "WAL",
    "no": 25,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Will Evans",
    "pos": "FWD",
    "nat": "WAL",
    "no": 9,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Caleb Watts",
    "pos": "MID",
    "nat": "AUS",
    "no": 17,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Malachi Boateng",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Michael Baidoo",
    "pos": "MID",
    "nat": "GHA",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Bradley Ibrahim",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Oliver Irow",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Tegan Finn",
    "pos": "FWD",
    "nat": "ENG",
    "no": 26,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Jack MacKenzie",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Owen Oseni",
    "pos": "FWD",
    "nat": "NGA",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Seb Campbell",
    "pos": "MID",
    "nat": "ENG",
    "no": 38,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Murphy Cooper",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "James Storer",
    "pos": "GK",
    "nat": "IRL",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Xavier Amaechi",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Matthew Sorinola",
    "pos": "DEF",
    "nat": "ENG",
    "no": 29,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Aribim Pepple",
    "pos": "FWD",
    "nat": "CAN",
    "no": 27,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Harvey White",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 56,
    "pot": 56,
    "age": 25
   },
   {
    "name": "Alex Mitchell (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 62,
    "pot": 64,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Murphy Cooper",
    "James Storer"
   ],
   "DEF": [
    "Mathias Ross",
    "Julio Pleguezuelo",
    "Wes Harding",
    "Joe Edwards",
    "Alex Hartridge",
    "Jack MacKenzie",
    "Matthew Sorinola",
    "Alex Mitchell (English footballer)"
   ],
   "MID": [
    "Tyreeq Bakinson",
    "Caleb Roberts",
    "Caleb Watts",
    "Malachi Boateng",
    "Michael Baidoo",
    "Bradley Ibrahim",
    "Seb Campbell",
    "Xavier Amaechi",
    "Harvey White"
   ],
   "FWD": [
    "Ronan Curtis",
    "Freddie Issaka",
    "Will Evans",
    "Oliver Irow",
    "Tegan Finn",
    "Owen Oseni",
    "Aribim Pepple"
   ]
  },
  "a": 70,
  "m": 71,
  "d": 75
 },
 "PORT": {
  "n": "Portsmouth",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/3/38/Portsmouth_FC_logo.svg",
  "wiki": "Portsmouth F.C.",
  "players": [
   {
    "name": "Regan Poole",
    "pos": "DEF",
    "nat": "WAL",
    "no": 5,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "John Swift",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Zak Swanson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Abu Kamara",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Chinedu Agu",
    "pos": "MID",
    "nat": "ENG",
    "no": 45,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Tyrese Shade",
    "pos": "FWD",
    "nat": "SKN",
    "no": 17,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Marko Milovanović",
    "pos": "FWD",
    "nat": "SER",
    "no": 29,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Nathaniel Chioma",
    "pos": "FWD",
    "nat": "ENG",
    "no": 48,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Madiodio Dia",
    "pos": "DEF",
    "nat": "SEN",
    "no": 55,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Eoin Kenny",
    "pos": "FWD",
    "nat": "NIR",
    "no": 32,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Jacob Farrell",
    "pos": "DEF",
    "nat": "AUS",
    "no": 33,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Colby Bishop",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Josh Murphy",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Iyad Mohamed",
    "pos": "MID",
    "nat": "COM",
    "no": 37,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Franco Umeh",
    "pos": "FWD",
    "nat": "IRL",
    "no": 15,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Odin Bailey",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Connor Ogilvie",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Márk Kosznovszky",
    "pos": "MID",
    "nat": "HUN",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Nicolas Schmid",
    "pos": "GK",
    "nat": "AUT",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Marlon Pack",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Keshi Anderson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ben Killip",
    "pos": "GK",
    "nat": "ENG",
    "no": 30,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Daniel Bielica",
    "pos": "GK",
    "nat": "POL",
    "no": 31,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Adrian Segečić",
    "pos": "FWD",
    "nat": "CRO",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Terry Devlin",
    "pos": "DEF",
    "nat": "NIR",
    "no": 24,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Ebou Adams",
    "pos": "MID",
    "nat": "GAM",
    "no": 38,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Luke Brooke-Smith",
    "pos": "FWD",
    "nat": "NZL",
    "no": 28,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Michael Ani",
    "pos": "DEF",
    "nat": "ENG",
    "no": 49,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Harvey Blair",
    "pos": "FWD",
    "nat": "ENG",
    "no": 34,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "{{nowrap",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 69,
    "pot": 71,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Nicolas Schmid",
    "Ben Killip",
    "Daniel Bielica"
   ],
   "DEF": [
    "Regan Poole",
    "Zak Swanson",
    "Madiodio Dia",
    "Jacob Farrell",
    "Connor Ogilvie",
    "Terry Devlin",
    "Michael Ani",
    "{{nowrap"
   ],
   "MID": [
    "John Swift",
    "Chinedu Agu",
    "Iyad Mohamed",
    "Odin Bailey",
    "Márk Kosznovszky",
    "Marlon Pack",
    "Ebou Adams"
   ],
   "FWD": [
    "Abu Kamara",
    "Tyrese Shade",
    "Marko Milovanović",
    "Nathaniel Chioma",
    "Eoin Kenny",
    "Colby Bishop",
    "Josh Murphy",
    "Franco Umeh",
    "Keshi Anderson",
    "Adrian Segečić",
    "Luke Brooke-Smith",
    "Harvey Blair"
   ]
  },
  "a": 70,
  "m": 69,
  "d": 71
 },
 "PRES": {
  "n": "Preston",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/8/82/Preston_North_End_FC.svg",
  "wiki": "Preston North End F.C.",
  "players": [
   {
    "name": "Léo Leroy",
    "pos": "MID",
    "nat": "FRA",
    "no": 27,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Andrew Hughes",
    "pos": "DEF",
    "nat": "WAL",
    "no": 16,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Stanley Mills",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Andrew Moran",
    "pos": "MID",
    "nat": "IRL",
    "no": 23,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Thierry Small",
    "pos": "DEF",
    "nat": "ENG",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Harry Clarke",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ali McCann",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 70,
    "pot": 70,
    "age": 26
   },
   {
    "name": "Johnny Kenny",
    "pos": "FWD",
    "nat": "IRL",
    "no": 38,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Liam Lindsay",
    "pos": "DEF",
    "nat": "SCO",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Lang",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Lewis Gibson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 19,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jusef Erabi",
    "pos": "FWD",
    "nat": "SWE",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Jordan Thompson",
    "pos": "MID",
    "nat": "NIR",
    "no": 15,
    "ovr": 68,
    "pot": 68,
    "age": 29
   },
   {
    "name": "Pol Valentín",
    "pos": "DEF",
    "nat": "ESP",
    "no": 2,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Caleb Wiley",
    "pos": "DEF",
    "nat": "USA",
    "no": 12,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "George Gryba",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Andrija Vukčević",
    "pos": "DEF",
    "nat": "MNE",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Brad Potts",
    "pos": "MID",
    "nat": "ENG",
    "no": 44,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Daniel Iversen",
    "pos": "GK",
    "nat": "DEN",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Alfie Devine",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Liam Gibbs",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Lee Nicholls",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Odel Offiah",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jordan Storey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Delano Burgzorg",
    "pos": "FWD",
    "nat": "NED",
    "no": 37,
    "ovr": 63,
    "pot": 67,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Daniel Iversen",
    "Lee Nicholls"
   ],
   "DEF": [
    "Andrew Hughes",
    "Thierry Small",
    "Harry Clarke",
    "Liam Lindsay",
    "Lewis Gibson",
    "Pol Valentín",
    "Caleb Wiley",
    "Andrija Vukčević",
    "Odel Offiah",
    "Jordan Storey"
   ],
   "MID": [
    "Léo Leroy",
    "Stanley Mills",
    "Andrew Moran",
    "Ali McCann",
    "Jordan Thompson",
    "Brad Potts",
    "Alfie Devine",
    "Liam Gibbs"
   ],
   "FWD": [
    "Johnny Kenny",
    "Callum Lang",
    "Jusef Erabi",
    "George Gryba",
    "Delano Burgzorg"
   ]
  },
  "a": 69,
  "m": 73,
  "d": 70
 },
 "QPR": {
  "n": "QPR",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Queens_Park_Rangers_crest.svg/1280px-Queens_Park_Rangers_crest.svg.png",
  "wiki": "Queens Park Rangers F.C.",
  "players": [
   {
    "name": "Karamoko Dembélé",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Tariq Lamptey",
    "pos": "DEF",
    "nat": "GHA",
    "no": 48,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Glen Kamara",
    "pos": "MID",
    "nat": "FIN",
    "no": 18,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Liam Morrison",
    "pos": "DEF",
    "nat": "SCO",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Kwame Poku",
    "pos": "MID",
    "nat": "GHA",
    "no": 17,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jonathan Varane",
    "pos": "MID",
    "nat": "MTQ",
    "no": 40,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Boy Kemper",
    "pos": "DEF",
    "nat": "NED",
    "no": 12,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Nicolas Madsen",
    "pos": "MID",
    "nat": "DEN",
    "no": 24,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Kealey Adamson",
    "pos": "DEF",
    "nat": "AUS",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Alfie Lloyd",
    "pos": "FWD",
    "nat": "ENG",
    "no": 15,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Amadou Mbengue",
    "pos": "DEF",
    "nat": "SEN",
    "no": 27,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ronnie Edwards",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ilias Chair",
    "pos": "MID",
    "nat": "MAR",
    "no": 10,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Paul Smyth",
    "pos": "MID",
    "nat": "NIR",
    "no": 11,
    "ovr": 68,
    "pot": 68,
    "age": 28
   },
   {
    "name": "Justin Obikwu",
    "pos": "FWD",
    "nat": "TRI",
    "no": 25,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Jimmy Dunne",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Rumarn Burrell",
    "pos": "FWD",
    "nat": "JAM",
    "no": 16,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Pierce Charles",
    "pos": "GK",
    "nat": "NIR",
    "no": 1,
    "ovr": 65,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Jake Clarke-Salter",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Calum Ward",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Dennis Cirkin",
    "pos": "DEF",
    "nat": "LVA",
    "no": 19,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Matteo Salamon",
    "pos": "GK",
    "nat": "ENG",
    "no": 32,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Isak Alemayehu",
    "pos": "MID",
    "nat": "SWE",
    "no": 23,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Kōki Saitō",
    "pos": "MID",
    "nat": "JPN",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Rayan Kolli",
    "pos": "FWD",
    "nat": "ALG",
    "no": 26,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Richard Kone",
    "pos": "FWD",
    "nat": "CIV",
    "no": 22,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Harvey Vale",
    "pos": "MID",
    "nat": "IRL",
    "no": 20,
    "ovr": 56,
    "pot": 56,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Pierce Charles",
    "Calum Ward",
    "Matteo Salamon"
   ],
   "DEF": [
    "Tariq Lamptey",
    "Liam Morrison",
    "Boy Kemper",
    "Kealey Adamson",
    "Amadou Mbengue",
    "Ronnie Edwards",
    "Jimmy Dunne",
    "Jake Clarke-Salter",
    "Dennis Cirkin"
   ],
   "MID": [
    "Karamoko Dembélé",
    "Glen Kamara",
    "Kwame Poku",
    "Jonathan Varane",
    "Nicolas Madsen",
    "Ilias Chair",
    "Paul Smyth",
    "Isak Alemayehu",
    "Kōki Saitō",
    "Harvey Vale"
   ],
   "FWD": [
    "Alfie Lloyd",
    "Justin Obikwu",
    "Rumarn Burrell",
    "Rayan Kolli",
    "Richard Kone"
   ]
  },
  "a": 67,
  "m": 76,
  "d": 72
 },
 "SHU": {
  "n": "Sheffield Utd",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/9/9c/Sheffield_United_FC_logo.svg/1280px-Sheffield_United_FC_logo.svg.png",
  "wiki": "Sheffield United F.C.",
  "players": [
   {
    "name": "Jamal Baptiste",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 87,
    "pot": 91,
    "age": 20
   },
   {
    "name": "Ollie Arblaster",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Billy Blacker",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Jordan Ayew",
    "pos": "FWD",
    "nat": "GHA",
    "no": 10,
    "ovr": 77,
    "pot": 77,
    "age": 35
   },
   {
    "name": "Matt Doherty",
    "pos": "DEF",
    "nat": "IRL",
    "no": 2,
    "ovr": 74,
    "pot": 74,
    "age": 34
   },
   {
    "name": "Tahith Chong",
    "pos": "FWD",
    "nat": "CUW",
    "no": 19,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Ben Brereton Díaz",
    "pos": "FWD",
    "nat": "CHI",
    "no": 22,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jaïro Riedewald",
    "pos": "MID",
    "nat": "NED",
    "no": 44,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Mark McGuinness",
    "pos": "DEF",
    "nat": "IRL",
    "no": 25,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Romelle Donovan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Rhys Norrington-Davies",
    "pos": "DEF",
    "nat": "WAL",
    "no": 30,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Jamie Shackleton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Femi Seriki",
    "pos": "DEF",
    "nat": "ENG",
    "no": 38,
    "ovr": 70,
    "pot": 74,
    "age": 20
   },
   {
    "name": "Japhet Tanganga",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Patrick Bamford",
    "pos": "FWD",
    "nat": "ENG",
    "no": 45,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Tom Cannon",
    "pos": "FWD",
    "nat": "IRL",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Ryan Oné",
    "pos": "FWD",
    "nat": "SCO",
    "no": 26,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Dovydas Sasnauskas",
    "pos": "DEF",
    "nat": "LTU",
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Harrison Burrows",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Sam McCallum",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Sydie Peck",
    "pos": "MID",
    "nat": "ENG",
    "no": 42,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Michael Cooper",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Joe Rothwell",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Adam Davies",
    "pos": "GK",
    "nat": "WAL",
    "no": 17,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Tyrese Campbell",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Tommy Betts",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Benjamin Grainger",
    "pos": "GK",
    "nat": "ENG",
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Hamza Choudhury",
    "pos": "MID",
    "nat": "BAN",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Liam Kitching",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Michael Cooper",
    "Adam Davies",
    "Tommy Betts",
    "Benjamin Grainger"
   ],
   "DEF": [
    "Jamal Baptiste",
    "Matt Doherty",
    "Mark McGuinness",
    "Rhys Norrington-Davies",
    "Jamie Shackleton",
    "Femi Seriki",
    "Japhet Tanganga",
    "Dovydas Sasnauskas",
    "Harrison Burrows",
    "Sam McCallum",
    "Liam Kitching"
   ],
   "MID": [
    "Ollie Arblaster",
    "Billy Blacker",
    "Jaïro Riedewald",
    "Sydie Peck",
    "Joe Rothwell",
    "Hamza Choudhury"
   ],
   "FWD": [
    "Jordan Ayew",
    "Tahith Chong",
    "Ben Brereton Díaz",
    "Romelle Donovan",
    "Patrick Bamford",
    "Tom Cannon",
    "Ryan Oné",
    "Tyrese Campbell"
   ]
  },
  "a": 74,
  "m": 73,
  "d": 75
 },
 "SWF": {
  "n": "Sheffield Wed",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/b/b8/Sheffield_Wednesday_FC_2026_crest.svg",
  "wiki": "Sheffield Wednesday F.C.",
  "players": [
   {
    "name": "Jamal Lowe",
    "pos": "FWD",
    "nat": "JAM",
    "no": 9,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Kieran Morrison",
    "pos": "FWD",
    "nat": "NIR",
    "no": 20,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Billy Mitchell",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Ricardo Santos",
    "pos": "DEF",
    "nat": "CPV",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "George Brown",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Yan Valery",
    "pos": "DEF",
    "nat": "TUN",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Jordi Liongola",
    "pos": "MID",
    "nat": "BDI",
    "no": 23,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Mason Burstow",
    "pos": "FWD",
    "nat": "ENG",
    "no": 48,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Liam Palmer",
    "pos": "DEF",
    "nat": "SCO",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Di'Shon Bernard",
    "pos": "DEF",
    "nat": "JAM",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Slattery",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jaden Heskey",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ernie Weaver",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Tyler Onyango",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Harry Gray",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Davis Keillor-Dunn",
    "pos": "FWD",
    "nat": "ENG",
    "no": 50,
    "ovr": 67,
    "pot": 71,
    "age": 20
   },
   {
    "name": "Max Lowe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Sean Fusire",
    "pos": "MID",
    "nat": "ZIM",
    "no": 14,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Cole McGhee",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Joe Lumley",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Liam Cooper",
    "pos": "DEF",
    "nat": "SCO",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ashley Maynard-Brewer",
    "pos": "GK",
    "nat": "AUS",
    "no": 13,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Connal Trueman",
    "pos": "GK",
    "nat": "ENG",
    "no": 27,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Joe Emery",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Jack Phillips",
    "pos": "GK",
    "nat": "ENG",
    "no": 35,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Barry Bannan",
    "pos": "MID",
    "nat": "SCO",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Louie Barry",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Gabriel Otegbayo",
    "pos": "DEF",
    "nat": "IRL",
    "no": 22,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jarvis Thornton",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 64,
    "pot": 68,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Joe Lumley",
    "Ashley Maynard-Brewer",
    "Connal Trueman",
    "Jack Phillips"
   ],
   "DEF": [
    "Ricardo Santos",
    "Yan Valery",
    "Liam Palmer",
    "Di'Shon Bernard",
    "Ernie Weaver",
    "Max Lowe",
    "Cole McGhee",
    "Liam Cooper",
    "Joe Emery",
    "Gabriel Otegbayo"
   ],
   "MID": [
    "Billy Mitchell",
    "Jordi Liongola",
    "Callum Slattery",
    "Jaden Heskey",
    "Tyler Onyango",
    "Sean Fusire",
    "Barry Bannan",
    "Jarvis Thornton"
   ],
   "FWD": [
    "Jamal Lowe",
    "Kieran Morrison",
    "George Brown",
    "Mason Burstow",
    "Harry Gray",
    "Davis Keillor-Dunn",
    "Louie Barry"
   ]
  },
  "a": 78,
  "m": 71,
  "d": 71
 },
 "STO": {
  "n": "Stoke City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/Stoke_City_FC_crest_2026.svg/1280px-Stoke_City_FC_crest_2026.svg.png",
  "wiki": "Stoke City F.C.",
  "players": [
   {
    "name": "Ben Johnson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Djibril Soumaré",
    "pos": "MID",
    "nat": "SEN",
    "no": 27,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Viktor Johansson",
    "pos": "GK",
    "nat": "SWE",
    "no": 1,
    "ovr": 74,
    "pot": 74,
    "age": 29
   },
   {
    "name": "Ben Pearson",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Ben Wilmot",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Maksym Talovierov",
    "pos": "DEF",
    "nat": "UKR",
    "no": 40,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Jack McGlynn",
    "pos": "MID",
    "nat": "USA",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Róbert Boženík",
    "pos": "FWD",
    "nat": "SVK",
    "no": 9,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Tomáš Rigo",
    "pos": "MID",
    "nat": "SVK",
    "no": 19,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Frank Fielding",
    "pos": "GK",
    "nat": "ENG",
    "no": 34,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Bae Jun-ho",
    "pos": "MID",
    "nat": "KOR",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Junior Tchamadeu",
    "pos": "DEF",
    "nat": "CMR",
    "no": 22,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Ato Ampah",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "George Hirst",
    "pos": "FWD",
    "nat": "SCO",
    "no": 15,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Luke Graham",
    "pos": "DEF",
    "nat": "SCO",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Eric Bocat",
    "pos": "DEF",
    "nat": "FRA",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Million Manhoef",
    "pos": "FWD",
    "nat": "NED",
    "no": 42,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Ethan Galbraith",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Sam Gallagher",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Lamine Cissé",
    "pos": "FWD",
    "nat": "FRA",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Ben Gibson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Aaron Cresswell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Svante Ingelsson",
    "pos": "MID",
    "nat": "SWE",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Bosun Lawal",
    "pos": "MID",
    "nat": "IRL",
    "no": 18,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Josh Griffiths",
    "pos": "GK",
    "nat": "ENG",
    "no": 24,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Luca Bombino",
    "pos": "DEF",
    "nat": "USA",
    "no": 21,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Justin Devenny",
    "pos": "MID",
    "nat": "NIR",
    "no": 13,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Viktor Johansson",
    "Frank Fielding",
    "Josh Griffiths"
   ],
   "DEF": [
    "Ben Johnson",
    "Ben Wilmot",
    "Maksym Talovierov",
    "Junior Tchamadeu",
    "Luke Graham",
    "Eric Bocat",
    "Ben Gibson",
    "Aaron Cresswell",
    "Luca Bombino"
   ],
   "MID": [
    "Djibril Soumaré",
    "Ben Pearson",
    "Jack McGlynn",
    "Tomáš Rigo",
    "Bae Jun-ho",
    "Ethan Galbraith",
    "Svante Ingelsson",
    "Bosun Lawal",
    "Justin Devenny"
   ],
   "FWD": [
    "Róbert Boženík",
    "Ato Ampah",
    "George Hirst",
    "Million Manhoef",
    "Sam Gallagher",
    "Lamine Cissé"
   ]
  },
  "a": 70,
  "m": 73,
  "d": 73
 },
 "SUN": {
  "n": "Sunderland",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/7/77/Logo_Sunderland.svg/1280px-Logo_Sunderland.svg.png",
  "wiki": "Sunderland A.F.C.",
  "players": [
   {
    "name": "Jules Ahoka",
    "pos": "MID",
    "nat": "COD",
    "no": 29,
    "ovr": 84,
    "pot": 84,
    "age": 25
   },
   {
    "name": "Granit Xhaka",
    "pos": "MID",
    "nat": "SUI",
    "no": 34,
    "ovr": 84,
    "pot": 84,
    "age": 34
   },
   {
    "name": "Kevin Danso",
    "pos": "DEF",
    "nat": "AUT",
    "no": 4,
    "ovr": 79,
    "pot": 79,
    "age": 28
   },
   {
    "name": "Omar Alderete",
    "pos": "DEF",
    "nat": "PAR",
    "no": 15,
    "ovr": 77,
    "pot": 77,
    "age": 30
   },
   {
    "name": "Chemsdine Talbi",
    "pos": "FWD",
    "nat": "MAR",
    "no": 7,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Trai Hume",
    "pos": "DEF",
    "nat": "NIR",
    "no": 32,
    "ovr": 74,
    "pot": 74,
    "age": 24
   },
   {
    "name": "Daniel Ballard",
    "pos": "DEF",
    "nat": "NIR",
    "no": 5,
    "ovr": 73,
    "pot": 73,
    "age": 26
   },
   {
    "name": "Wilson Isidor",
    "pos": "FWD",
    "nat": "HAI",
    "no": 18,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Habib Diarra",
    "pos": "MID",
    "nat": "SEN",
    "no": 19,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Malick Fofana",
    "pos": "FWD",
    "nat": "BEL",
    "no": 39,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Nilson Angulo",
    "pos": "FWD",
    "nat": "ECU",
    "no": 10,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Simon Moore",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 72,
    "pot": 72,
    "age": 29
   },
   {
    "name": "Juan Riquelme Angulo",
    "pos": "FWD",
    "nat": "ECU",
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Luke O'Nien",
    "pos": "MID",
    "nat": "ENG",
    "no": 13,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Alan Browne",
    "pos": "MID",
    "nat": "IRL",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Nordi Mukiele",
    "pos": "DEF",
    "nat": "FRA",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Aji Alese",
    "pos": "DEF",
    "nat": "ENG",
    "no": 42,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Chris Rigg",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Noah Sadiki",
    "pos": "MID",
    "nat": "COD",
    "no": 27,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Brian Brobbey",
    "pos": "FWD",
    "nat": "NED",
    "no": 9,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Romaine Mundle",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Dayann Methalie",
    "pos": "DEF",
    "nat": "FRA",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jocelin Ta Bi",
    "pos": "FWD",
    "nat": "CIV",
    "no": 37,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Robin Roefs",
    "pos": "GK",
    "nat": "NED",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Melker Ellborg",
    "pos": "GK",
    "nat": "SWE",
    "no": 31,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Abdoullah Ba",
    "pos": "MID",
    "nat": "FRA",
    "no": 46,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Thomas Meunier",
    "pos": "DEF",
    "nat": "BEL",
    "no": 12,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Enzo Le Fée",
    "pos": "MID",
    "nat": "FRA",
    "no": 28,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Reinildo Mandava",
    "pos": "DEF",
    "nat": "MOZ",
    "no": 17,
    "ovr": 62,
    "pot": 64,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Simon Moore",
    "Robin Roefs",
    "Melker Ellborg"
   ],
   "DEF": [
    "Kevin Danso",
    "Omar Alderete",
    "Trai Hume",
    "Daniel Ballard",
    "Nordi Mukiele",
    "Aji Alese",
    "Dayann Methalie",
    "Thomas Meunier",
    "Reinildo Mandava"
   ],
   "MID": [
    "Jules Ahoka",
    "Granit Xhaka",
    "Habib Diarra",
    "Luke O'Nien",
    "Alan Browne",
    "Chris Rigg",
    "Noah Sadiki",
    "Abdoullah Ba",
    "Enzo Le Fée"
   ],
   "FWD": [
    "Chemsdine Talbi",
    "Wilson Isidor",
    "Malick Fofana",
    "Nilson Angulo",
    "Juan Riquelme Angulo",
    "Brian Brobbey",
    "Romaine Mundle",
    "Jocelin Ta Bi"
   ]
  },
  "a": 73,
  "m": 76,
  "d": 74
 },
 "SWAN": {
  "n": "Swansea City",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/f/f9/Swansea_City_AFC_logo.svg",
  "wiki": "Swansea City A.F.C.",
  "players": [
   {
    "name": "Joshua Key",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Ronald",
    "pos": "FWD",
    "nat": "BRA",
    "no": 35,
    "ovr": 85,
    "pot": 89,
    "age": 20
   },
   {
    "name": "Stephen Eustáquio",
    "pos": "MID",
    "nat": "CAN",
    "no": 46,
    "ovr": 79,
    "pot": 79,
    "age": 30
   },
   {
    "name": "Joseph Opoku",
    "pos": "FWD",
    "nat": "GHA",
    "no": 30,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Adam Idah",
    "pos": "FWD",
    "nat": "IRL",
    "no": 33,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Jay Fulton",
    "pos": "MID",
    "nat": "SCO",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Marko Stamenić",
    "pos": "MID",
    "nat": "NZL",
    "no": 6,
    "ovr": 73,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Gonçalo Franco",
    "pos": "MID",
    "nat": "POR",
    "no": 17,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Melker Widell",
    "pos": "MID",
    "nat": "SWE",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Stephen Welsh",
    "pos": "DEF",
    "nat": "SCO",
    "no": 23,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Eom Ji-sung",
    "pos": "FWD",
    "nat": "KOR",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Cameron Burgess",
    "pos": "DEF",
    "nat": "AUS",
    "no": 15,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ben Cabango",
    "pos": "DEF",
    "nat": "WAL",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Tiago Parente",
    "pos": "DEF",
    "nat": "POR",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Moussa Yeo",
    "pos": "MID",
    "nat": "MLI",
    "no": 49,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Elijah Just",
    "pos": "MID",
    "nat": "NZL",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Filip Lissah",
    "pos": "DEF",
    "nat": "CZE",
    "no": 26,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Jenson Seelt",
    "pos": "DEF",
    "nat": "NED",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Tom Iorpenda",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Andy Fisher",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Lawrence Vigouroux",
    "pos": "GK",
    "nat": "CHI",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Paul Farman",
    "pos": "GK",
    "nat": "ENG",
    "no": 29,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Žan Vipotnik",
    "pos": "FWD",
    "nat": "SVN",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Zeidane Inoussa",
    "pos": "FWD",
    "nat": "SWE",
    "no": 27,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Josh Tymon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ross Stewart",
    "pos": "FWD",
    "nat": "SCO",
    "no": 31,
    "ovr": 63,
    "pot": 67,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Andy Fisher",
    "Lawrence Vigouroux",
    "Paul Farman"
   ],
   "DEF": [
    "Joshua Key",
    "Stephen Welsh",
    "Cameron Burgess",
    "Ben Cabango",
    "Tiago Parente",
    "Filip Lissah",
    "Jenson Seelt",
    "Josh Tymon"
   ],
   "MID": [
    "Stephen Eustáquio",
    "Jay Fulton",
    "Marko Stamenić",
    "Gonçalo Franco",
    "Melker Widell",
    "Moussa Yeo",
    "Elijah Just",
    "Tom Iorpenda"
   ],
   "FWD": [
    "Ronald",
    "Joseph Opoku",
    "Adam Idah",
    "Eom Ji-sung",
    "Žan Vipotnik",
    "Zeidane Inoussa",
    "Ross Stewart"
   ]
  },
  "a": 76,
  "m": 74,
  "d": 73
 },
 "WAT": {
  "n": "Watford",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/e/e2/Watford.svg/1280px-Watford.svg.png",
  "wiki": "Watford F.C.",
  "players": [
   {
    "name": "Jeremy Ngakia",
    "pos": "DEF",
    "nat": "COD",
    "no": 2,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Stephy Mavididi",
    "pos": "FWD",
    "nat": "ENG",
    "no": 45,
    "ovr": 75,
    "pot": 79,
    "age": 20
   },
   {
    "name": "Kévin Keben",
    "pos": "DEF",
    "nat": "CMR",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Nikoloz Chikovani",
    "pos": "FWD",
    "nat": "GEO",
    "no": 19,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mamadou Doumbia",
    "pos": "FWD",
    "nat": "MLI",
    "no": 20,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Othmane Maamma",
    "pos": "FWD",
    "nat": "MAR",
    "no": 7,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Martín Payero",
    "pos": "MID",
    "nat": "ARG",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Myron Boadu",
    "pos": "FWD",
    "nat": "NED",
    "no": 10,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Edo Kayembe",
    "pos": "MID",
    "nat": "COD",
    "no": 39,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Marc Bola",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Iker Bravo",
    "pos": "FWD",
    "nat": "ESP",
    "no": 17,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Hector Kyprianou",
    "pos": "MID",
    "nat": "CYP",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Edoardo Bove",
    "pos": "MID",
    "nat": "ITA",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Jordan Zemura",
    "pos": "DEF",
    "nat": "ZIM",
    "no": 33,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Rocco Vata",
    "pos": "FWD",
    "nat": "IRL",
    "no": 11,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Branimir Mlačić",
    "pos": "DEF",
    "nat": "CRO",
    "no": 29,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Soumaïla Coulibaly",
    "pos": "DEF",
    "nat": "FRA",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jack Grieves",
    "pos": "MID",
    "nat": "ENG",
    "no": 43,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Federico Ravaglia",
    "pos": "GK",
    "nat": "ITA",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Mattie Pollock",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Amin Nabizada",
    "pos": "FWD",
    "nat": "AFG",
    "no": 21,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Sam Walker",
    "pos": "GK",
    "nat": "ENG",
    "no": 24,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Daniel Bachmann",
    "pos": "GK",
    "nat": "AUT",
    "no": 26,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Luca Kjerrumgaard",
    "pos": "FWD",
    "nat": "DEN",
    "no": 9,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Kwadwo Baah",
    "pos": "FWD",
    "nat": "GER",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Omar Haktab Traoré",
    "pos": "DEF",
    "nat": "GER",
    "no": 23,
    "ovr": 62,
    "pot": 64,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Federico Ravaglia",
    "Sam Walker",
    "Daniel Bachmann"
   ],
   "DEF": [
    "Jeremy Ngakia",
    "Kévin Keben",
    "Marc Bola",
    "Jordan Zemura",
    "Branimir Mlačić",
    "Soumaïla Coulibaly",
    "Mattie Pollock",
    "Omar Haktab Traoré"
   ],
   "MID": [
    "Martín Payero",
    "Edo Kayembe",
    "Hector Kyprianou",
    "Edoardo Bove",
    "Jack Grieves"
   ],
   "FWD": [
    "Stephy Mavididi",
    "Nikoloz Chikovani",
    "Mamadou Doumbia",
    "Othmane Maamma",
    "Myron Boadu",
    "Iker Bravo",
    "Rocco Vata",
    "Amin Nabizada",
    "Luca Kjerrumgaard",
    "Kwadwo Baah"
   ]
  },
  "a": 73,
  "m": 69,
  "d": 72
 },
 "WBA": {
  "n": "West Brom",
  "league": "CHAMPIONSHIP",
  "crest": "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/West_Bromwich_Albion.svg/1280px-West_Bromwich_Albion.svg.png",
  "wiki": "West Bromwich Albion F.C.",
  "players": [
   {
    "name": "Felix Horn Myhre",
    "pos": "MID",
    "nat": "NOR",
    "no": 7,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Aune Heggebø",
    "pos": "FWD",
    "nat": "NOR",
    "no": 19,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Mikey Johnston",
    "pos": "FWD",
    "nat": "IRL",
    "no": 10,
    "ovr": 72,
    "pot": 72,
    "age": 27
   },
   {
    "name": "Conor Townsend",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Chris Mepham",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jimmy-Jay Morgan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Kareem Tunde",
    "pos": "FWD",
    "nat": "ESP",
    "no": 26,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jayson Molumby",
    "pos": "MID",
    "nat": "IRL",
    "no": 8,
    "ovr": 70,
    "pot": 70,
    "age": 26
   },
   {
    "name": "Ousmane Diakité",
    "pos": "MID",
    "nat": "MLI",
    "no": 17,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Callum Styles",
    "pos": "DEF",
    "nat": "HUN",
    "no": 4,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "George Campbell",
    "pos": "DEF",
    "nat": "USA",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Rabby Nzingoula",
    "pos": "MID",
    "nat": "FRA",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Isaac Price",
    "pos": "MID",
    "nat": "NIR",
    "no": 21,
    "ovr": 69,
    "pot": 81,
    "age": 22
   },
   {
    "name": "Barney Stewart",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Tammer Bany",
    "pos": "FWD",
    "nat": "JOR",
    "no": 23,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Harry Whitwell",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Nat Phillips",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Brayann Pereira",
    "pos": "DEF",
    "nat": "FRA",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Max O'Leary",
    "pos": "GK",
    "nat": "IRL",
    "no": 1,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Matt Ingram",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 65,
    "pot": 65,
    "age": 29
   },
   {
    "name": "Nolan Galves",
    "pos": "DEF",
    "nat": "FRA",
    "no": 25,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Toby Collyer",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Max O'Leary",
    "Matt Ingram"
   ],
   "DEF": [
    "Conor Townsend",
    "Chris Mepham",
    "Callum Styles",
    "George Campbell",
    "Nat Phillips",
    "Brayann Pereira",
    "Nolan Galves"
   ],
   "MID": [
    "Felix Horn Myhre",
    "Jayson Molumby",
    "Ousmane Diakité",
    "Rabby Nzingoula",
    "Isaac Price",
    "Harry Whitwell",
    "Toby Collyer"
   ],
   "FWD": [
    "Aune Heggebø",
    "Mikey Johnston",
    "Jimmy-Jay Morgan",
    "Kareem Tunde",
    "Barney Stewart",
    "Tammer Bany"
   ]
  },
  "a": 72,
  "m": 72,
  "d": 69
 },
 "BA0": {
  "n": "Barnsley",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Barnsley%20FC.svg",
  "wiki": "Barnsley F.C.",
  "players": [
   {
    "name": "Amani Richards",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Ben Hamed Touré",
    "pos": "FWD",
    "nat": "CIV",
    "no": 10,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Isaac Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Clayton Taylor",
    "pos": "FWD",
    "nat": "AUS",
    "no": 13,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Connor O'Riordan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Reyes Cleary",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Patrick Kelly",
    "pos": "MID",
    "nat": "NIR",
    "no": 22,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Arley Kay",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Luke Alker",
    "pos": "FWD",
    "nat": "ENG",
    "no": 36,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Cameron McGeehan",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Ziyad Larkeche",
    "pos": "DEF",
    "nat": "FRA",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Leo Farrell",
    "pos": "FWD",
    "nat": "ENG",
    "no": 39,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Makenzie Kirk",
    "pos": "FWD",
    "nat": "NIR",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Rogan Ravenhill",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Sam Gale",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Vimal Yoganathan",
    "pos": "MID",
    "nat": "WAL",
    "no": 45,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Kieren Flavell",
    "pos": "GK",
    "nat": "ENG",
    "no": 51,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Cieran Slicker",
    "pos": "GK",
    "nat": "SCO",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Georgie Gent",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Jack Shepherd",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Fábio Jaló",
    "pos": "FWD",
    "nat": "POR",
    "no": 18,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Luca Connell",
    "pos": "MID",
    "nat": "IRL",
    "no": 48,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Tyrese Noslin",
    "pos": "DEF",
    "nat": "CUW",
    "no": 11,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Jonathan Bland",
    "pos": "MID",
    "nat": "WAL",
    "no": 30,
    "ovr": 58,
    "pot": 62,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Rogan Ravenhill",
    "Kieren Flavell",
    "Cieran Slicker"
   ],
   "DEF": [
    "Isaac Smith",
    "Connor O'Riordan",
    "Arley Kay",
    "Ziyad Larkeche",
    "Sam Gale",
    "Georgie Gent",
    "Jack Shepherd",
    "Tyrese Noslin"
   ],
   "MID": [
    "Patrick Kelly",
    "Cameron McGeehan",
    "Vimal Yoganathan",
    "Luca Connell",
    "Jonathan Bland"
   ],
   "FWD": [
    "Amani Richards",
    "Ben Hamed Touré",
    "Clayton Taylor",
    "Reyes Cleary",
    "Luke Alker",
    "Leo Farrell",
    "Makenzie Kirk",
    "Fábio Jaló"
   ]
  },
  "a": 72,
  "m": 62,
  "d": 65
 },
 "BLP": {
  "n": "Blackpool",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Blackpool%20FC%20logo.svg",
  "wiki": "Blackpool F.C.",
  "players": [
   {
    "name": "Bailey Peacock-Farrell",
    "pos": "GK",
    "nat": "NIR",
    "no": 1,
    "ovr": 68,
    "pot": 68,
    "age": 29
   },
   {
    "name": "Jordan Brown",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Karoy Anderson",
    "pos": "MID",
    "nat": "JAM",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Dion Charles",
    "pos": "FWD",
    "nat": "NIR",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 30
   },
   {
    "name": "Josh Earl",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Josh Bowler",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "CJ Hamilton",
    "pos": "MID",
    "nat": "IRL",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Leighton Clarkson",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Dale Taylor",
    "pos": "FWD",
    "nat": "NIR",
    "no": 18,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Zac Ashworth",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jerry Yates",
    "pos": "FWD",
    "nat": "ENG",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Albie Morgan",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Oliver Casey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Tom Bloxham",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Finley Munroe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Niall Ennis",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Michael Ihiekwe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Luke Southwood",
    "pos": "GK",
    "nat": "NIR",
    "no": 23,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Fraser Horsfall",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Hayden Coulson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Jordan Williams",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "George Honeyman",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Ilmari Niskanen",
    "pos": "MID",
    "nat": "FIN",
    "no": 21,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Andy Lyons (Irish footballer)",
    "pos": "DEF",
    "nat": "IRL",
    "no": 2,
    "ovr": 63,
    "pot": 65,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Bailey Peacock-Farrell",
    "Luke Southwood"
   ],
   "DEF": [
    "Josh Earl",
    "Zac Ashworth",
    "Oliver Casey",
    "Finley Munroe",
    "Michael Ihiekwe",
    "Fraser Horsfall",
    "Hayden Coulson",
    "Jordan Williams",
    "Andy Lyons (Irish footballer)"
   ],
   "MID": [
    "Jordan Brown",
    "Karoy Anderson",
    "Josh Bowler",
    "CJ Hamilton",
    "Leighton Clarkson",
    "Albie Morgan",
    "George Honeyman",
    "Ilmari Niskanen"
   ],
   "FWD": [
    "Dion Charles",
    "Dale Taylor",
    "Jerry Yates",
    "Tom Bloxham",
    "Niall Ennis"
   ]
  },
  "a": 64,
  "m": 65,
  "d": 63
 },
 "BTN": {
  "n": "Bolton",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Bolton%20Wanderers%20FC%20logo.svg",
  "wiki": "Bolton Wanderers F.C.",
  "players": [
   {
    "name": "Rúben Rodrigues",
    "pos": "MID",
    "nat": "POR",
    "no": 20,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Gavin Bazunu",
    "pos": "GK",
    "nat": "IRL",
    "no": 31,
    "ovr": 73,
    "pot": 73,
    "age": 24
   },
   {
    "name": "Andrew Tutte",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 73,
    "pot": 73,
    "age": 23
   },
   {
    "name": "Max Conway",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Eoin Toal",
    "pos": "DEF",
    "nat": "NIR",
    "no": 18,
    "ovr": 67,
    "pot": 67,
    "age": 27
   },
   {
    "name": "Kyliane Dong",
    "pos": "FWD",
    "nat": "FRA",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Atsuki Itō",
    "pos": "MID",
    "nat": "JPN",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Ryan Hardie",
    "pos": "FWD",
    "nat": "SCO",
    "no": 39,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Harry Leigh",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 66,
    "pot": 66,
    "age": 26
   },
   {
    "name": "Chris Forino-Joseph",
    "pos": "DEF",
    "nat": "LCA",
    "no": 3,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "David Watson",
    "pos": "MID",
    "nat": "SCO",
    "no": 12,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Josh Sheehan",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "John McAtee",
    "pos": "FWD",
    "nat": "ENG",
    "no": 45,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Xavier Simons",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jayden Nelson",
    "pos": "FWD",
    "nat": "CAN",
    "no": 26,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Theo Bair",
    "pos": "FWD",
    "nat": "CAN",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Nathan Broome",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Lewis Brunt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Akin Famewo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Luca Stephenson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jack Bonham",
    "pos": "GK",
    "nat": "IRL",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Sam Dalby",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Ethan Erhahon",
    "pos": "MID",
    "nat": "SCO",
    "no": 21,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Samuel Iling-Junior",
    "pos": "FWD",
    "nat": "ENG",
    "no": 16,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Thierry Gale",
    "pos": "FWD",
    "nat": "BRB",
    "no": 11,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Gaizka Larrazabal",
    "pos": "DEF",
    "nat": "ESP",
    "no": 22,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Gavin Bazunu",
    "Nathan Broome",
    "Jack Bonham"
   ],
   "DEF": [
    "Max Conway",
    "Eoin Toal",
    "Chris Forino-Joseph",
    "Lewis Brunt",
    "Akin Famewo",
    "Luca Stephenson",
    "Gaizka Larrazabal"
   ],
   "MID": [
    "Rúben Rodrigues",
    "Andrew Tutte",
    "Atsuki Itō",
    "Harry Leigh",
    "David Watson",
    "Josh Sheehan",
    "Xavier Simons",
    "Ethan Erhahon"
   ],
   "FWD": [
    "Kyliane Dong",
    "Ryan Hardie",
    "John McAtee",
    "Jayden Nelson",
    "Theo Bair",
    "Sam Dalby",
    "Samuel Iling-Junior",
    "Thierry Gale"
   ]
  },
  "a": 65,
  "m": 71,
  "d": 65
 },
 "BRO": {
  "n": "Bristol Rovers",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Bristol%20Rovers%20F.C.%20logo.svg",
  "wiki": "Bristol Rovers F.C.",
  "players": [
   {
    "name": "Ollie Dewsbury",
    "pos": "FWD",
    "nat": "WAL",
    "no": 30,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Bobby Kamwa",
    "pos": "MID",
    "nat": "CMR",
    "no": 10,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Riley Harbottle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Clinton Mola",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Ciarán Kelly",
    "pos": "DEF",
    "nat": "IRL",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Ellis Harrison",
    "pos": "FWD",
    "nat": "WAL",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Tommy Leigh",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jack Aitchison",
    "pos": "FWD",
    "nat": "SCO",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Shaq Forde",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Ryan De Havilland",
    "pos": "MID",
    "nat": "ENG",
    "no": 33,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Jack Sparkes",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ben Purrington",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Philip Sanyaolu",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Reiss-Alexander Russell-Denny",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Keenan Gough",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Kofi Balmer",
    "pos": "DEF",
    "nat": "NIR",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Richard Smallwood",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 61,
    "pot": 61,
    "age": 26
   },
   {
    "name": "Fabrizio Cavegn",
    "pos": "FWD",
    "nat": "SUI",
    "no": 29,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Charlie Binns",
    "pos": "GK",
    "nat": "ENG",
    "no": 32,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Brad Young",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Joe Quigley",
    "pos": "FWD",
    "nat": "IRL",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Macauley Southam-Hales",
    "pos": "DEF",
    "nat": "WAL",
    "no": 23,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Alfie Kilgour",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Mees Rijks",
    "pos": "FWD",
    "nat": "NED",
    "no": 18,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Tom James (Welsh footballer)",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 63,
    "pot": 65,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Charlie Binns",
    "Brad Young"
   ],
   "DEF": [
    "Riley Harbottle",
    "Ciarán Kelly",
    "Jack Sparkes",
    "Ben Purrington",
    "Kofi Balmer",
    "Macauley Southam-Hales",
    "Alfie Kilgour",
    "Tom James (Welsh footballer)"
   ],
   "MID": [
    "Bobby Kamwa",
    "Clinton Mola",
    "Tommy Leigh",
    "Ryan De Havilland",
    "Reiss-Alexander Russell-Denny",
    "Keenan Gough",
    "Richard Smallwood"
   ],
   "FWD": [
    "Ollie Dewsbury",
    "Ellis Harrison",
    "Jack Aitchison",
    "Shaq Forde",
    "Philip Sanyaolu",
    "Fabrizio Cavegn",
    "Joe Quigley",
    "Mees Rijks"
   ]
  },
  "a": 70,
  "m": 67,
  "d": 66
 },
 "BUT": {
  "n": "Burton Albion",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Burton%20Albion%20FC%20crest.svg",
  "wiki": "Burton Albion F.C.",
  "players": [
   {
    "name": "Raphael Borges Rodrigues",
    "pos": "FWD",
    "nat": "AUS",
    "no": 17,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Jason Sraha",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Millar Matthews-Lewis",
    "pos": "FWD",
    "nat": "ENG",
    "no": 28,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Mark O'Mahony",
    "pos": "FWD",
    "nat": "IRL",
    "no": 10,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Emeka Adiele",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Zac Scutt",
    "pos": "FWD",
    "nat": "ENG",
    "no": 40,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Kegs Chauke",
    "pos": "MID",
    "nat": "RSA",
    "no": 4,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Matthew Dennis (English footballer)",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Corey Addai",
    "pos": "GK",
    "nat": "ENG",
    "no": 34,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Sulyman Krubally",
    "pos": "MID",
    "nat": "ESP",
    "no": 41,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Toby Sibbick",
    "pos": "DEF",
    "nat": "UGA",
    "no": 6,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Caylan Vickers",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Kain Adom",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Will Collar",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Ciaran Gilligan",
    "pos": "MID",
    "nat": "IRL",
    "no": 25,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Charlie Webster",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Kamil Dudek",
    "pos": "GK",
    "nat": "POL",
    "no": 27,
    "ovr": 61,
    "pot": 61,
    "age": 29
   },
   {
    "name": "Joe Lewis",
    "pos": "DEF",
    "nat": "WAL",
    "no": 31,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Kyran Lofthouse",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Finn Delap",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Gbemi Arubi",
    "pos": "FWD",
    "nat": "IRL",
    "no": 9,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Jack Armer",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Curtis Tilt",
    "pos": "DEF",
    "nat": "JAM",
    "no": 16,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Harvey Araujo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 56,
    "pot": 56,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Corey Addai",
    "Kamil Dudek"
   ],
   "DEF": [
    "Jason Sraha",
    "Emeka Adiele",
    "Toby Sibbick",
    "Joe Lewis",
    "Kyran Lofthouse",
    "Finn Delap",
    "Jack Armer",
    "Curtis Tilt",
    "Harvey Araujo"
   ],
   "MID": [
    "Kegs Chauke",
    "Sulyman Krubally",
    "Will Collar",
    "Ciaran Gilligan",
    "Charlie Webster"
   ],
   "FWD": [
    "Raphael Borges Rodrigues",
    "Millar Matthews-Lewis",
    "Mark O'Mahony",
    "Zac Scutt",
    "Matthew Dennis (English footballer)",
    "Caylan Vickers",
    "Kain Adom",
    "Gbemi Arubi"
   ]
  },
  "a": 70,
  "m": 63,
  "d": 65
 },
 "CBG": {
  "n": "Cambridge United",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Cambridge%20United%20FC%20crest.svg",
  "wiki": "Cambridge United F.C.",
  "players": [
   {
    "name": "Dominic Ball",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Ben Knight",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Callum Perry",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Isaac Heath",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Stead",
    "pos": "FWD",
    "nat": "ENG",
    "no": 12,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Kelland Watts",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Cathal Heffernan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Liam Bennett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Sullay Kaikai",
    "pos": "FWD",
    "nat": "SLE",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Zak Bradshaw",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Gabriel Breeze",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Pelly Ruddock Mpanzu",
    "pos": "MID",
    "nat": "COD",
    "no": 17,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "George Hoddle",
    "pos": "MID",
    "nat": "ENG",
    "no": 38,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Owen Moxon",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Ryan Loft",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Raees Bangura-Williams",
    "pos": "MID",
    "nat": "ENG",
    "no": 44,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Glenn McConnell",
    "pos": "FWD",
    "nat": "IRL",
    "no": 27,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "JJ Briggs",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Jake Eastwood",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Louis Appéré",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Shayne Lavery",
    "pos": "FWD",
    "nat": "NIR",
    "no": 19,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Ben Hughes",
    "pos": "GK",
    "nat": "WAL",
    "no": 25,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Patrick Bauer",
    "pos": "DEF",
    "nat": "GER",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Gassan Ahadme",
    "pos": "FWD",
    "nat": "MAR",
    "no": 14,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Sam Curtis",
    "pos": "DEF",
    "nat": "IRL",
    "no": 29,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Shane McLoughlin",
    "pos": "MID",
    "nat": "IRL",
    "no": 21,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Gabriel Breeze",
    "JJ Briggs",
    "Jake Eastwood",
    "Ben Hughes"
   ],
   "DEF": [
    "Callum Perry",
    "Kelland Watts",
    "Cathal Heffernan",
    "Liam Bennett",
    "Zak Bradshaw",
    "Patrick Bauer",
    "Sam Curtis"
   ],
   "MID": [
    "Dominic Ball",
    "Ben Knight",
    "Pelly Ruddock Mpanzu",
    "George Hoddle",
    "Owen Moxon",
    "Raees Bangura-Williams",
    "Shane McLoughlin"
   ],
   "FWD": [
    "Isaac Heath",
    "Callum Stead",
    "Sullay Kaikai",
    "Ryan Loft",
    "Glenn McConnell",
    "Louis Appéré",
    "Shayne Lavery",
    "Gassan Ahadme"
   ]
  },
  "a": 66,
  "m": 69,
  "d": 66
 },
 "CAR": {
  "n": "Carlisle United",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Carlisle%20United%20FC%20crest.svg",
  "wiki": "Carlisle United F.C.",
  "players": [
   {
    "name": "Teddy Jenks",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Luke Armstrong",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Callum Whelan",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Miguel Azeez",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Georgie Kelly",
    "pos": "FWD",
    "nat": "IRL",
    "no": 9,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Kenton Richardson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Junior Luamba",
    "pos": "FWD",
    "nat": "COD",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "David Ajiboye",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Elliot Embleton",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Leo Duru",
    "pos": "DEF",
    "nat": "USA",
    "no": 17,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Toby Mullarkey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 40,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Cameron Harper",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ryan Galvin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Archie Mair",
    "pos": "GK",
    "nat": "SCO",
    "no": 16,
    "ovr": 63,
    "pot": 63,
    "age": 29
   },
   {
    "name": "Bevis Mugabi",
    "pos": "DEF",
    "nat": "UGA",
    "no": 26,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jack Ellis",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Adam Desbois",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Micah Obiero",
    "pos": "FWD",
    "nat": "KEN",
    "no": 19,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Morgan Feeney",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Brad Nicholson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Regan Linney",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Harvey Bunker",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 56,
    "pot": 56,
    "age": 25
   },
   {
    "name": "Harvey Macadam",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Stephen Wearne (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 56,
    "pot": 58,
    "age": 30
   },
   {
    "name": "Josh Williams (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 56,
    "pot": 58,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Archie Mair",
    "Adam Desbois"
   ],
   "DEF": [
    "Kenton Richardson",
    "Leo Duru",
    "Toby Mullarkey",
    "Cameron Harper",
    "Ryan Galvin",
    "Bevis Mugabi",
    "Jack Ellis",
    "Morgan Feeney",
    "Brad Nicholson",
    "Josh Williams (English footballer)"
   ],
   "MID": [
    "Teddy Jenks",
    "Callum Whelan",
    "Miguel Azeez",
    "Elliot Embleton",
    "Harvey Bunker",
    "Harvey Macadam",
    "Stephen Wearne (English footballer)"
   ],
   "FWD": [
    "Luke Armstrong",
    "Georgie Kelly",
    "Junior Luamba",
    "David Ajiboye",
    "Micah Obiero",
    "Regan Linney"
   ]
  },
  "a": 67,
  "m": 67,
  "d": 64
 },
 "CTN": {
  "n": "Charlton",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Charlton%20Athletic%20FC%20crest.svg",
  "wiki": "Charlton Athletic F.C.",
  "players": [
   {
    "name": "Reece Burke",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Timothy Ouma",
    "pos": "MID",
    "nat": "KEN",
    "no": 16,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Arthur Okonkwo",
    "pos": "GK",
    "nat": "NGA",
    "no": 13,
    "ovr": 79,
    "pot": 79,
    "age": 29
   },
   {
    "name": "Billy Koumetio",
    "pos": "DEF",
    "nat": "FRA",
    "no": 12,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Collins Sichenje",
    "pos": "DEF",
    "nat": "KEN",
    "no": 28,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Miles Leaburn",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Danny McNamara",
    "pos": "DEF",
    "nat": "IRL",
    "no": 20,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Tyler Bindon",
    "pos": "DEF",
    "nat": "NZL",
    "no": 44,
    "ovr": 72,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Nathaniel Chalobah",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Tyreece Campbell",
    "pos": "FWD",
    "nat": "JAM",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Amari'i Bell",
    "pos": "DEF",
    "nat": "JAM",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Josh Edwards",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Charlie Kelman",
    "pos": "FWD",
    "nat": "USA",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Junior Nkeng",
    "pos": "FWD",
    "nat": "ESP",
    "no": 35,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Ivan Mesík",
    "pos": "DEF",
    "nat": "SVK",
    "no": 18,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Rob Apter",
    "pos": "MID",
    "nat": "SCO",
    "no": 30,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Sonny Carey",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Matt Godden",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Karlan Grant",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Millenic Alli",
    "pos": "FWD",
    "nat": "IRL",
    "no": 19,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Will Mannion",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Alan Mwamba",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Tiernan Brooks",
    "pos": "GK",
    "nat": "IRL",
    "no": 21,
    "ovr": 61,
    "pot": 61,
    "age": 29
   },
   {
    "name": "Micah Mbick",
    "pos": "FWD",
    "nat": "ENG",
    "no": 33,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Conor Coventry",
    "pos": "MID",
    "nat": "IRL",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Joe Rankin-Costello",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Kayne Ramsay",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Oliver Skipp",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Harvey Knibbs",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 56,
    "pot": 56,
    "age": 25
   },
   {
    "name": "Lloyd Jones (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 60,
    "pot": 62,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Arthur Okonkwo",
    "Will Mannion",
    "Tiernan Brooks"
   ],
   "DEF": [
    "Reece Burke",
    "Billy Koumetio",
    "Collins Sichenje",
    "Danny McNamara",
    "Tyler Bindon",
    "Amari'i Bell",
    "Josh Edwards",
    "Ivan Mesík",
    "Kayne Ramsay",
    "Lloyd Jones (English footballer)"
   ],
   "MID": [
    "Timothy Ouma",
    "Nathaniel Chalobah",
    "Rob Apter",
    "Sonny Carey",
    "Alan Mwamba",
    "Conor Coventry",
    "Joe Rankin-Costello",
    "Oliver Skipp",
    "Harvey Knibbs"
   ],
   "FWD": [
    "Miles Leaburn",
    "Tyreece Campbell",
    "Charlie Kelman",
    "Junior Nkeng",
    "Matt Godden",
    "Karlan Grant",
    "Millenic Alli",
    "Micah Mbick"
   ]
  },
  "a": 67,
  "m": 68,
  "d": 76
 },
 "CRA": {
  "n": "Crawley Town",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Crawley%20Town%20FC%20crest.svg",
  "wiki": "Crawley Town F.C.",
  "players": [
   {
    "name": "Jude Robertson",
    "pos": "MID",
    "nat": "ENG",
    "no": 56,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Kellan Gordon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Danilo Orsi",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 81,
    "pot": 81,
    "age": 25
   },
   {
    "name": "Lewis Richards",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Dylan Morgan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Osman Kamara",
    "pos": "FWD",
    "nat": "SLE",
    "no": 17,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Malcolm Ebiowei",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Fate Kotey",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ty Ewens-Findlay",
    "pos": "DEF",
    "nat": "ENG",
    "no": 35,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Louie Watson",
    "pos": "MID",
    "nat": "IRL",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Nicholas Michalski",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Dion Pereira",
    "pos": "FWD",
    "nat": "ATG",
    "no": 19,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Nathan Tinsdale",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Pele Arganese-McDermott",
    "pos": "DEF",
    "nat": "ESP",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Akin Odimayo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jude Arthurs",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Kai Jennings",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Jackson Izquierdo",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Charlie Barker",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Gianmarco Di Biase",
    "pos": "FWD",
    "nat": "ITA",
    "no": 14,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Klaudio Krasniqi",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Vito Mannone",
    "pos": "GK",
    "nat": "ITA",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Justin Ferizaj",
    "pos": "MID",
    "nat": "IRL",
    "no": 21,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Priestley Farquharson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Stephen Duke-McKenna",
    "pos": "MID",
    "nat": "GUY",
    "no": 10,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Jonny Russell",
    "pos": "DEF",
    "nat": "NIR",
    "no": 16,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Jay Williams",
    "pos": "DEF",
    "nat": "SKN",
    "no": 26,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Pemi Aderoju",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Ade Adeyemo",
    "pos": "FWD",
    "nat": "ENG",
    "no": 22,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Omari Mrisho",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 58,
    "pot": 62,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Nicholas Michalski",
    "Jackson Izquierdo",
    "Vito Mannone"
   ],
   "DEF": [
    "Kellan Gordon",
    "Lewis Richards",
    "Ty Ewens-Findlay",
    "Pele Arganese-McDermott",
    "Akin Odimayo",
    "Charlie Barker",
    "Priestley Farquharson",
    "Jonny Russell",
    "Jay Williams",
    "Omari Mrisho"
   ],
   "MID": [
    "Jude Robertson",
    "Louie Watson",
    "Nathan Tinsdale",
    "Jude Arthurs",
    "Kai Jennings",
    "Klaudio Krasniqi",
    "Justin Ferizaj",
    "Stephen Duke-McKenna"
   ],
   "FWD": [
    "Danilo Orsi",
    "Dylan Morgan",
    "Osman Kamara",
    "Malcolm Ebiowei",
    "Fate Kotey",
    "Dion Pereira",
    "Gianmarco Di Biase",
    "Pemi Aderoju",
    "Ade Adeyemo"
   ]
  },
  "a": 73,
  "m": 67,
  "d": 70
 },
 "EXE": {
  "n": "Exeter City",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Exeter%20City%20FC.svg",
  "wiki": "Exeter City F.C.",
  "players": [
   {
    "name": "Reece Cole",
    "pos": "MID",
    "nat": "ENG",
    "no": 12,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Josh Gordon",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Vincent Harper",
    "pos": "DEF",
    "nat": "KEN",
    "no": 24,
    "ovr": 77,
    "pot": 77,
    "age": 25
   },
   {
    "name": "Andrew Oluwabori",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Danny Rose",
    "pos": "FWD",
    "nat": "ENG",
    "no": 32,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Liam Oakes",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Pedro Borges",
    "pos": "MID",
    "nat": "POR",
    "no": 41,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Lakyle Samuel",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Gwion Edwards",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Sonny Cox",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Frankie Phillips",
    "pos": "GK",
    "nat": "ENG",
    "no": 22,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Louie Cayless",
    "pos": "MID",
    "nat": "ENG",
    "no": 46,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Luca Woodhouse",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ajay Matthews",
    "pos": "FWD",
    "nat": "ENG",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jake Doyle-Hayes",
    "pos": "MID",
    "nat": "IRL",
    "no": 31,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Taylor Perry",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "George Birch",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Liam Cartwright",
    "pos": "DEF",
    "nat": "ENG",
    "no": 47,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Ed Turns",
    "pos": "DEF",
    "nat": "WAL",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Charlie Cummins",
    "pos": "MID",
    "nat": "IRL",
    "no": 16,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jack Bycroft",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Daniel Watts",
    "pos": "MID",
    "nat": "WAL",
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Jack Fitzwater",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Tom Dean",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ed James",
    "pos": "DEF",
    "nat": "WAL",
    "no": 40,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Ethan Sutherland",
    "pos": "DEF",
    "nat": "SCO",
    "no": 23,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Frankie Phillips",
    "Jack Bycroft"
   ],
   "DEF": [
    "Vincent Harper",
    "Lakyle Samuel",
    "Luca Woodhouse",
    "Liam Cartwright",
    "Ed Turns",
    "Jack Fitzwater",
    "Ed James",
    "Ethan Sutherland"
   ],
   "MID": [
    "Reece Cole",
    "Liam Oakes",
    "Pedro Borges",
    "Gwion Edwards",
    "Louie Cayless",
    "Jake Doyle-Hayes",
    "Taylor Perry",
    "George Birch",
    "Charlie Cummins",
    "Daniel Watts",
    "Tom Dean"
   ],
   "FWD": [
    "Josh Gordon",
    "Andrew Oluwabori",
    "Danny Rose",
    "Sonny Cox",
    "Ajay Matthews"
   ]
  },
  "a": 73,
  "m": 69,
  "d": 66
 },
 "HUD": {
  "n": "Huddersfield",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Huddersfield%20Town%20AFC%20crest.svg",
  "wiki": "Huddersfield Town A.F.C.",
  "players": [
   {
    "name": "Archie Collins",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Bojan Radulović",
    "pos": "FWD",
    "nat": "SRB",
    "no": 25,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Jack Whatmough",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Herbie Kane",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "George Sebine",
    "pos": "FWD",
    "nat": "ENG",
    "no": 26,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Lasse Sørensen",
    "pos": "DEF",
    "nat": "DEN",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ashley Fletcher",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ilias Bronkhorst",
    "pos": "DEF",
    "nat": "NED",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Lynden Gooch",
    "pos": "DEF",
    "nat": "USA",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Marcus McGuane",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jay Smith-Sway",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Murray Wallace",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Radinio Balker",
    "pos": "DEF",
    "nat": "SUR",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Sean Roughan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 23,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Nik Tzanev",
    "pos": "GK",
    "nat": "NZL",
    "no": 33,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "David Kasumu",
    "pos": "MID",
    "nat": "NGA",
    "no": 18,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Daniel Vost",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Ryan Ledson",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Ethan Brierley",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Cameron Ashia",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jak Alnwick",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Samson Tovide",
    "pos": "FWD",
    "nat": "ENG",
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Matty Young",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Joe Taylor",
    "pos": "FWD",
    "nat": "WAL",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Bali Mumba",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Max Murray",
    "pos": "DEF",
    "nat": "IRL",
    "no": 29,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Joe Low",
    "pos": "DEF",
    "nat": "WAL",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ibane Bowat",
    "pos": "DEF",
    "nat": "SCO",
    "no": 15,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Marcus Harness",
    "pos": "MID",
    "nat": "IRL",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Cameron Humphreys",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Nik Tzanev",
    "Jak Alnwick",
    "Matty Young"
   ],
   "DEF": [
    "Jack Whatmough",
    "Lasse Sørensen",
    "Ilias Bronkhorst",
    "Lynden Gooch",
    "Jay Smith-Sway",
    "Murray Wallace",
    "Radinio Balker",
    "Sean Roughan",
    "Max Murray",
    "Joe Low",
    "Ibane Bowat"
   ],
   "MID": [
    "Archie Collins",
    "Herbie Kane",
    "Marcus McGuane",
    "David Kasumu",
    "Daniel Vost",
    "Ryan Ledson",
    "Ethan Brierley",
    "Cameron Ashia",
    "Bali Mumba",
    "Marcus Harness",
    "Cameron Humphreys"
   ],
   "FWD": [
    "Bojan Radulović",
    "George Sebine",
    "Ashley Fletcher",
    "Samson Tovide",
    "Joe Taylor"
   ]
  },
  "a": 67,
  "m": 66,
  "d": 65
 },
 "LEY": {
  "n": "Leyton Orient",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Leyton%20Orient%20F.C.%20logo.svg",
  "wiki": "Leyton Orient F.C.",
  "players": [
   {
    "name": "Ollie O'Neill",
    "pos": "FWD",
    "nat": "IRL",
    "no": 7,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Somto Boniface",
    "pos": "DEF",
    "nat": "ENG",
    "no": 19,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Lemar Gordon",
    "pos": "FWD",
    "nat": "ENG",
    "no": 42,
    "ovr": 82,
    "pot": 86,
    "age": 20
   },
   {
    "name": "Joseph Olowu",
    "pos": "DEF",
    "nat": "NGA",
    "no": 5,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Isaac Hayden",
    "pos": "MID",
    "nat": "JAM",
    "no": 14,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Will Forrester",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Armando Dobra",
    "pos": "MID",
    "nat": "ALB",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Alfie Wellens",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Cristian Păscăluță",
    "pos": "MID",
    "nat": "MDA",
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Fin Stevens",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Demetri Mitchell",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Tariq Al-Sadi",
    "pos": "FWD",
    "nat": "OMN",
    "no": 35,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Noah Phillips",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Dane Scarlett",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Zak O’Keefe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 31,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Nicholas Oyekunle",
    "pos": "FWD",
    "nat": "ENG",
    "no": 49,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "James Morris",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Alfie Gilchrist",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Oliver Dovin",
    "pos": "GK",
    "nat": "SWE",
    "no": 23,
    "ovr": 63,
    "pot": 63,
    "age": 29
   },
   {
    "name": "Charlie Wellens",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Idris El Mizouni",
    "pos": "MID",
    "nat": "TUN",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Zac Hambury",
    "pos": "FWD",
    "nat": "ENG",
    "no": 32,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Killian Cahill",
    "pos": "GK",
    "nat": "IRL",
    "no": 33,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Rarmani Edmonds-Green",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Tony Springett",
    "pos": "FWD",
    "nat": "IRL",
    "no": 27,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Theo Archibald",
    "pos": "FWD",
    "nat": "SCO",
    "no": 44,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Nathan Baxter",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Jaze Kabia",
    "pos": "FWD",
    "nat": "IRL",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Alex Gilbert",
    "pos": "MID",
    "nat": "IRL",
    "no": 20,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Sean Clare",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 59,
    "pot": 59,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Noah Phillips",
    "Oliver Dovin",
    "Killian Cahill",
    "Nathan Baxter"
   ],
   "DEF": [
    "Somto Boniface",
    "Joseph Olowu",
    "Will Forrester",
    "Fin Stevens",
    "Zak O’Keefe",
    "James Morris",
    "Alfie Gilchrist",
    "Rarmani Edmonds-Green",
    "Sean Clare"
   ],
   "MID": [
    "Isaac Hayden",
    "Armando Dobra",
    "Alfie Wellens",
    "Cristian Păscăluță",
    "Demetri Mitchell",
    "Charlie Wellens",
    "Idris El Mizouni",
    "Alex Gilbert"
   ],
   "FWD": [
    "Ollie O'Neill",
    "Lemar Gordon",
    "Tariq Al-Sadi",
    "Dane Scarlett",
    "Nicholas Oyekunle",
    "Zac Hambury",
    "Tony Springett",
    "Theo Archibald",
    "Jaze Kabia"
   ]
  },
  "a": 74,
  "m": 66,
  "d": 70
 },
 "LIN": {
  "n": "Lincoln City",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Lincoln%20City%20FC%202024%20crest.svg",
  "wiki": "Lincoln City F.C.",
  "players": [
   {
    "name": "Yunus Emre Konak",
    "pos": "MID",
    "nat": "TUR",
    "no": 26,
    "ovr": 79,
    "pot": 79,
    "age": 24
   },
   {
    "name": "Chiedozie Ogbene",
    "pos": "FWD",
    "nat": "IRL",
    "no": 27,
    "ovr": 74,
    "pot": 74,
    "age": 29
   },
   {
    "name": "Andrei Coubiș",
    "pos": "DEF",
    "nat": "ROU",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Callum Elder",
    "pos": "DEF",
    "nat": "AUS",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Tanto Olaofe",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Ethan Wheatley",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Tendayi Darikwa",
    "pos": "DEF",
    "nat": "ZIM",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Sonny Bradley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Tom Bayliss",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Daniel Oyegoke",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Joe Gauci",
    "pos": "GK",
    "nat": "AUS",
    "no": 46,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Adam Reach",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Dom Jefferies",
    "pos": "MID",
    "nat": "WAL",
    "no": 16,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Deji Elerewe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Mason Melia",
    "pos": "FWD",
    "nat": "IRL",
    "no": 10,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Jamie Pardington",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Freddie Draper",
    "pos": "FWD",
    "nat": "ENG",
    "no": 34,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Rob Street",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Mikkel Ladefoged",
    "pos": "FWD",
    "nat": "DEN",
    "no": 11,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Tom Hamer",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Charlie Parks",
    "pos": "DEF",
    "nat": "ENG",
    "no": 39,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Ryley Towler",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ben House",
    "pos": "FWD",
    "nat": "SCO",
    "no": 18,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Conor McGrandles",
    "pos": "MID",
    "nat": "SCO",
    "no": 14,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Josh Honohan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 23,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "George Wickens (English footballer)",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 64,
    "pot": 66,
    "age": 33
   },
   {
    "name": "Reeco Hackett-Fairchild",
    "pos": "MID",
    "nat": "LCA",
    "no": 7,
    "ovr": 57,
    "pot": 59,
    "age": 26
   },
   {
    "name": "Ivan Varfolomeyev",
    "pos": "MID",
    "nat": "UKR",
    "no": 24,
    "ovr": 56,
    "pot": 58,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Joe Gauci",
    "Jamie Pardington",
    "George Wickens (English footballer)"
   ],
   "DEF": [
    "Andrei Coubiș",
    "Callum Elder",
    "Tendayi Darikwa",
    "Sonny Bradley",
    "Daniel Oyegoke",
    "Adam Reach",
    "Deji Elerewe",
    "Tom Hamer",
    "Charlie Parks",
    "Ryley Towler",
    "Josh Honohan"
   ],
   "MID": [
    "Yunus Emre Konak",
    "Tom Bayliss",
    "Dom Jefferies",
    "Conor McGrandles",
    "Reeco Hackett-Fairchild",
    "Ivan Varfolomeyev"
   ],
   "FWD": [
    "Chiedozie Ogbene",
    "Tanto Olaofe",
    "Ethan Wheatley",
    "Mason Melia",
    "Freddie Draper",
    "Rob Street",
    "Mikkel Ladefoged",
    "Ben House"
   ]
  },
  "a": 67,
  "m": 64,
  "d": 67
 },
 "MAN": {
  "n": "Mansfield Town",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Mansfield%20Town%20FC.svg",
  "wiki": "Mansfield Town F.C.",
  "players": [
   {
    "name": "Ollie Taylor",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Regan Hendry",
    "pos": "MID",
    "nat": "SCO",
    "no": 24,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Liam Roberts",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 73,
    "pot": 73,
    "age": 29
   },
   {
    "name": "Tyler Roberts",
    "pos": "FWD",
    "nat": "WAL",
    "no": 19,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Liam Thompson",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Baily Cargill",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Rhys Oates",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Owen Dodgson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 39,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Kyle Knoyle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Jon Russell",
    "pos": "MID",
    "nat": "JAM",
    "no": 13,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Deji Oshilaja",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Lucas Akins",
    "pos": "FWD",
    "nat": "GRN",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Harry Lewis",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "George Abbott",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Stephen McLaughlin",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Luke Bolton",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Michael Smith",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Frazer Blake-Tracy",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Elliott Hewitt",
    "pos": "DEF",
    "nat": "WAL",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Louis Reed",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jordan Bowery",
    "pos": "FWD",
    "nat": "SKN",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Ryan Sweeney",
    "pos": "DEF",
    "nat": "IRL",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "David McGoldrick",
    "pos": "FWD",
    "nat": "IRL",
    "no": 17,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "George Maris",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Nathan Moriah-Welsh",
    "pos": "MID",
    "nat": "GUY",
    "no": 22,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Liam Roberts",
    "Harry Lewis"
   ],
   "DEF": [
    "Baily Cargill",
    "Owen Dodgson",
    "Kyle Knoyle",
    "Deji Oshilaja",
    "Stephen McLaughlin",
    "Frazer Blake-Tracy",
    "Elliott Hewitt",
    "Ryan Sweeney"
   ],
   "MID": [
    "Ollie Taylor",
    "Regan Hendry",
    "Liam Thompson",
    "Jon Russell",
    "George Abbott",
    "Luke Bolton",
    "Louis Reed",
    "George Maris",
    "Nathan Moriah-Welsh"
   ],
   "FWD": [
    "Tyler Roberts",
    "Rhys Oates",
    "Lucas Akins",
    "Michael Smith",
    "Jordan Bowery",
    "David McGoldrick"
   ]
  },
  "a": 66,
  "m": 71,
  "d": 65
 },
 "NHT": {
  "n": "Northampton Town",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Northampton%20Town%20F.C.%20logo.svg",
  "wiki": "Northampton Town F.C.",
  "players": [
   {
    "name": "Elliott Moore",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Nathan Opoku",
    "pos": "FWD",
    "nat": "GHA",
    "no": 17,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Lee Evans",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Connor Evans",
    "pos": "MID",
    "nat": "WAL",
    "no": 24,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Sam Hoskins",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Owen Dale",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "James Maxwell",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Tyrese Fornah",
    "pos": "MID",
    "nat": "SLE",
    "no": 14,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Sam Chambers",
    "pos": "MID",
    "nat": "SCO",
    "no": 26,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Logan Briggs",
    "pos": "MID",
    "nat": "WAL",
    "no": 20,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "James Dadge",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Joe O'Brien-Whitmarsh",
    "pos": "MID",
    "nat": "IRL",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Conor McCarthy",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Liam Shaw",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ross Fitzsimons",
    "pos": "GK",
    "nat": "ENG",
    "no": 34,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Matty Warhurst",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Max Dyche",
    "pos": "DEF",
    "nat": "ENG",
    "no": 35,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Jon Guthrie",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Joe Wormleighton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jack Burroughs",
    "pos": "DEF",
    "nat": "SCO",
    "no": 30,
    "ovr": 61,
    "pot": 65,
    "age": 20
   },
   {
    "name": "Zach Jeacock",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Elliott List",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Josh Powell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Janoi Donacien",
    "pos": "DEF",
    "nat": "LCA",
    "no": 44,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Kamarai Swyer",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Harvey Saunders",
    "pos": "FWD",
    "nat": "ENG",
    "no": 32,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Jack Perkins (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 56,
    "pot": 58,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "James Dadge",
    "Ross Fitzsimons",
    "Zach Jeacock"
   ],
   "DEF": [
    "Elliott Moore",
    "James Maxwell",
    "Conor McCarthy",
    "Max Dyche",
    "Jon Guthrie",
    "Joe Wormleighton",
    "Jack Burroughs",
    "Josh Powell",
    "Janoi Donacien"
   ],
   "MID": [
    "Lee Evans",
    "Connor Evans",
    "Sam Hoskins",
    "Tyrese Fornah",
    "Sam Chambers",
    "Logan Briggs",
    "Joe O'Brien-Whitmarsh",
    "Liam Shaw",
    "Elliott List",
    "Kamarai Swyer",
    "Jack Perkins (English footballer)"
   ],
   "FWD": [
    "Nathan Opoku",
    "Owen Dale",
    "Matty Warhurst",
    "Harvey Saunders"
   ]
  },
  "a": 64,
  "m": 67,
  "d": 65
 },
 "PET": {
  "n": "Peterborough",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Peterborough_United's_new_badge.svg",
  "wiki": "Peterborough United F.C.",
  "players": [
   {
    "name": "Declan Frith",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Carl Johnston",
    "pos": "DEF",
    "nat": "NIR",
    "no": 2,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Danny Ormerod",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Matt Garbett",
    "pos": "MID",
    "nat": "NZL",
    "no": 28,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Liam Kelly",
    "pos": "MID",
    "nat": "IRL",
    "no": 4,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Vernon Masara",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Owura Edwards",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Harry Ashfield",
    "pos": "MID",
    "nat": "WAL",
    "no": 45,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Lucca Mendonça",
    "pos": "DEF",
    "nat": "BRA",
    "no": 18,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Evan Weir",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Josh Feeney",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Collin Andeng-Ndi",
    "pos": "GK",
    "nat": "ITA",
    "no": 23,
    "ovr": 63,
    "pot": 63,
    "age": 29
   },
   {
    "name": "Rio Adebisi",
    "pos": "DEF",
    "nat": "ENG",
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Bolu Shofowoke",
    "pos": "FWD",
    "nat": "NGA",
    "no": 19,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Bastian Smith",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "James Dornelly",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Brandon Khela",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Harley Mills",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "David Okagbue",
    "pos": "DEF",
    "nat": "IRL",
    "no": 26,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Donay O'Brien-Brady",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Alex Bass",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Harry Leonard",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Chris Conn-Clarke",
    "pos": "MID",
    "nat": "NIR",
    "no": 20,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Ejiro Abbey",
    "pos": "FWD",
    "nat": "ENG",
    "no": 34,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Sam Hughes",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ben Woods",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ethan Williams",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Patryk Sykut",
    "pos": "MID",
    "nat": "UKR",
    "no": 21,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Eddie Fox",
    "pos": "MID",
    "nat": "SUI",
    "no": 35,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Thomas O'Connor",
    "pos": "DEF",
    "nat": "IRL",
    "no": 6,
    "ovr": 57,
    "pot": 59,
    "age": 33
   }
  ],
  "s": {
   "GK": [
    "Collin Andeng-Ndi",
    "Bastian Smith",
    "Alex Bass"
   ],
   "DEF": [
    "Carl Johnston",
    "Lucca Mendonça",
    "Evan Weir",
    "Josh Feeney",
    "Rio Adebisi",
    "James Dornelly",
    "Harley Mills",
    "David Okagbue",
    "Sam Hughes",
    "Thomas O'Connor"
   ],
   "MID": [
    "Matt Garbett",
    "Liam Kelly",
    "Harry Ashfield",
    "Brandon Khela",
    "Donay O'Brien-Brady",
    "Chris Conn-Clarke",
    "Ben Woods",
    "Patryk Sykut",
    "Eddie Fox"
   ],
   "FWD": [
    "Declan Frith",
    "Danny Ormerod",
    "Vernon Masara",
    "Owura Edwards",
    "Bolu Shofowoke",
    "Harry Leonard",
    "Ejiro Abbey",
    "Ethan Williams"
   ]
  },
  "a": 73,
  "m": 65,
  "d": 66
 },
 "REA": {
  "n": "Reading",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Reading%20FC.svg",
  "wiki": "Reading F.C.",
  "players": [
   {
    "name": "Haydon Roberts",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Paddy Lane",
    "pos": "MID",
    "nat": "NIR",
    "no": 32,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Josh Knight",
    "pos": "DEF",
    "nat": "ENG",
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jacob Brown",
    "pos": "FWD",
    "nat": "SCO",
    "no": 18,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Andy Rinomhota",
    "pos": "MID",
    "nat": "ZIM",
    "no": 4,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Liam Fraser",
    "pos": "MID",
    "nat": "CAN",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jamie Reid",
    "pos": "FWD",
    "nat": "NIR",
    "no": 9,
    "ovr": 66,
    "pot": 66,
    "age": 31
   },
   {
    "name": "George Earthy",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Boyd Beacroft",
    "pos": "DEF",
    "nat": "ENG",
    "no": 42,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Udoka Godwin-Malife",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Daniel Kyerewaa",
    "pos": "MID",
    "nat": "GER",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Jack Marriott",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Matthew Rowley",
    "pos": "GK",
    "nat": "ENG",
    "no": 48,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Jeriel Dorsett",
    "pos": "DEF",
    "nat": "MSR",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Randell Williams",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jack Stevens",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 63,
    "pot": 63,
    "age": 29
   },
   {
    "name": "Josh Stokes",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Charlie Savage",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Kyreece Lisbie",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Emmanuel Osho",
    "pos": "MID",
    "nat": "ENG",
    "no": 49,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Paudie O'Connor",
    "pos": "DEF",
    "nat": "IRL",
    "no": 15,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Sean Patton",
    "pos": "FWD",
    "nat": "IRL",
    "no": 22,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Benn Ward",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ashqar Ahmed",
    "pos": "DEF",
    "nat": "ENG",
    "no": 39,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Lewis Wing",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Conor Masterson",
    "pos": "DEF",
    "nat": "IRL",
    "no": 23,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Joel Castro Pereira",
    "pos": "GK",
    "nat": "POR",
    "no": 1,
    "ovr": 64,
    "pot": 66,
    "age": 29
   }
  ],
  "s": {
   "GK": [
    "Matthew Rowley",
    "Jack Stevens",
    "Joel Castro Pereira"
   ],
   "DEF": [
    "Haydon Roberts",
    "Josh Knight",
    "Boyd Beacroft",
    "Udoka Godwin-Malife",
    "Jeriel Dorsett",
    "Paudie O'Connor",
    "Benn Ward",
    "Ashqar Ahmed",
    "Conor Masterson"
   ],
   "MID": [
    "Paddy Lane",
    "Andy Rinomhota",
    "Liam Fraser",
    "George Earthy",
    "Daniel Kyerewaa",
    "Randell Williams",
    "Josh Stokes",
    "Charlie Savage",
    "Emmanuel Osho",
    "Lewis Wing"
   ],
   "FWD": [
    "Jacob Brown",
    "Jamie Reid",
    "Jack Marriott",
    "Kyreece Lisbie",
    "Sean Patton"
   ]
  },
  "a": 65,
  "m": 68,
  "d": 68
 },
 "ROT": {
  "n": "Rotherham",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Rotherham%20United%20F.C.%20svg.svg",
  "wiki": "Rotherham United F.C.",
  "players": [
   {
    "name": "Reece Wilson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Denzel Hall",
    "pos": "DEF",
    "nat": "NED",
    "no": 12,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Kieran Ngwenya",
    "pos": "DEF",
    "nat": "TRI",
    "no": 5,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Ossama Ashley",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jayce Fitzgerald",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Joe Rafferty",
    "pos": "DEF",
    "nat": "IRL",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Ar'jany Martha",
    "pos": "DEF",
    "nat": "CUW",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Aaron Nemane",
    "pos": "MID",
    "nat": "FRA",
    "no": 23,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Kane Richardson",
    "pos": "MID",
    "nat": "ENG",
    "no": 38,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Fábio Tavares",
    "pos": "FWD",
    "nat": "POR",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Julian Eyestone",
    "pos": "GK",
    "nat": "USA",
    "no": 13,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Emmanuel Adegboyega",
    "pos": "DEF",
    "nat": "IRL",
    "no": 16,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Lewis Clarke",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Ewan Otoo",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Jili Buyabu",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Dean Gardner",
    "pos": "MID",
    "nat": "ENG",
    "no": 39,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Kian Spence",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Marvin Kaleta",
    "pos": "DEF",
    "nat": "COD",
    "no": 17,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Cohen Lee",
    "pos": "MID",
    "nat": "ENG",
    "no": 35,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "Josh Austerfield",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Hamish Douglas",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Brandon Cover",
    "pos": "DEF",
    "nat": "JAM",
    "no": 28,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Klaidi Lolos",
    "pos": "MID",
    "nat": "GRE",
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Ted Cann",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Tom Bradshaw",
    "pos": "FWD",
    "nat": "WAL",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Lenny Agbaire",
    "pos": "DEF",
    "nat": "SCO",
    "no": 18,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Harrison Duncan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 36,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Sonny Aljofree",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Paul Mullin",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Jamie Jellis",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Julian Eyestone",
    "Ted Cann"
   ],
   "DEF": [
    "Denzel Hall",
    "Kieran Ngwenya",
    "Joe Rafferty",
    "Ar'jany Martha",
    "Emmanuel Adegboyega",
    "Ewan Otoo",
    "Jili Buyabu",
    "Marvin Kaleta",
    "Hamish Douglas",
    "Brandon Cover",
    "Lenny Agbaire",
    "Harrison Duncan",
    "Sonny Aljofree"
   ],
   "MID": [
    "Ossama Ashley",
    "Jayce Fitzgerald",
    "Aaron Nemane",
    "Kane Richardson",
    "Lewis Clarke",
    "Dean Gardner",
    "Kian Spence",
    "Cohen Lee",
    "Josh Austerfield",
    "Klaidi Lolos",
    "Jamie Jellis"
   ],
   "FWD": [
    "Reece Wilson",
    "Fábio Tavares",
    "Tom Bradshaw",
    "Paul Mullin"
   ]
  },
  "a": 66,
  "m": 65,
  "d": 71
 },
 "SHR": {
  "n": "Shrewsbury Town",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Shrewsbury%20Town%20F.C.%20logo.svg",
  "wiki": "Shrewsbury Town F.C.",
  "players": [
   {
    "name": "Isaac England",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Isaac Fletcher",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jack Price",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Isaac Lee",
    "pos": "DEF",
    "nat": "KOR",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Sam Stubbs",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Kian McMahon-Brown",
    "pos": "FWD",
    "nat": "IRL",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jeval Thompson-McKenzie",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Luca Hoole",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Kevin Berkoe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Jay Turner-Cooke",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Josh Ruffels",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Lino Sousa",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Sam Proctor",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Michael Golding",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Josh Davison",
    "pos": "FWD",
    "nat": "ENG",
    "no": 13,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Tom Anderson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Will Brook",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "George Lloyd",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Will Gray",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Will Boyle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Arkell Jude-Boyd",
    "pos": "DEF",
    "nat": "LCA",
    "no": 17,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Joe Gbodé",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Tom Sang",
    "pos": "DEF",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Byron Pendleton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Sam Proctor",
    "Will Brook"
   ],
   "DEF": [
    "Isaac Lee",
    "Sam Stubbs",
    "Luca Hoole",
    "Kevin Berkoe",
    "Josh Ruffels",
    "Lino Sousa",
    "Tom Anderson",
    "Will Boyle",
    "Arkell Jude-Boyd",
    "Tom Sang",
    "Byron Pendleton"
   ],
   "MID": [
    "Isaac England",
    "Isaac Fletcher",
    "Jack Price",
    "Jeval Thompson-McKenzie",
    "Jay Turner-Cooke",
    "Michael Golding",
    "Will Gray"
   ],
   "FWD": [
    "Kian McMahon-Brown",
    "Josh Davison",
    "George Lloyd",
    "Joe Gbodé"
   ]
  },
  "a": 62,
  "m": 67,
  "d": 66
 },
 "STE": {
  "n": "Stevenage",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Stevenage%20FC%20crest.svg",
  "wiki": "Stevenage F.C.",
  "players": [
   {
    "name": "Jordan Roberts",
    "pos": "MID",
    "nat": "ENGLAND",
    "no": 11,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Tommy Setford",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Phoenix Patterson",
    "pos": "FWD",
    "nat": "SCO",
    "no": 44,
    "ovr": 71,
    "pot": 75,
    "age": 20
   },
   {
    "name": "Louis Thompson",
    "pos": "MID",
    "nat": "WALES",
    "no": 23,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Terry Taylor",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Jasper Pattenden",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Tuğra Turhan",
    "pos": "FWD",
    "nat": "TUR",
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Luther James-Wildin",
    "pos": "DEF",
    "nat": "ANTIGUA AND BARBUDA",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Terence Vancooten",
    "pos": "DEF",
    "nat": "GUY",
    "no": 15,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Michael Mellon",
    "pos": "FWD",
    "nat": "SCO",
    "no": 28,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Olly Sanderson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jordan Houghton",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Saxon Earley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Josh Magennis",
    "pos": "FWD",
    "nat": "NIR",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Chem Campbell",
    "pos": "FWD",
    "nat": "WAL",
    "no": 20,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Matt Smith",
    "pos": "MID",
    "nat": "ENG",
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Carl Piergianni",
    "pos": "DEF",
    "nat": "ENGLAND",
    "no": 5,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Dan Kemp",
    "pos": "MID",
    "nat": "ENGLAND",
    "no": 10,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Daniel Barden",
    "pos": "GK",
    "nat": "WAL",
    "no": 12,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Max Woodford",
    "pos": "GK",
    "nat": "ENG",
    "no": 36,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Lewis Freestone",
    "pos": "DEF",
    "nat": "ENGLAND",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Kaelan Casey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ben Broggio",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Daniel Phillips",
    "pos": "MID",
    "nat": "TRINIDAD AND TOBAGO",
    "no": 8,
    "ovr": 56,
    "pot": 58,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Tommy Setford",
    "Daniel Barden",
    "Max Woodford"
   ],
   "DEF": [
    "Jasper Pattenden",
    "Luther James-Wildin",
    "Terence Vancooten",
    "Saxon Earley",
    "Carl Piergianni",
    "Lewis Freestone",
    "Kaelan Casey"
   ],
   "MID": [
    "Jordan Roberts",
    "Louis Thompson",
    "Terry Taylor",
    "Jordan Houghton",
    "Matt Smith",
    "Dan Kemp",
    "Daniel Phillips"
   ],
   "FWD": [
    "Phoenix Patterson",
    "Tuğra Turhan",
    "Michael Mellon",
    "Olly Sanderson",
    "Josh Magennis",
    "Chem Campbell",
    "Ben Broggio"
   ]
  },
  "a": 67,
  "m": 66,
  "d": 64
 },
 "SPT": {
  "n": "Stockport County",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Stockport%20County%20FC%20logo%202020.svg",
  "wiki": "Stockport County F.C.",
  "players": [
   {
    "name": "Kyron Gordon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Jason Adigun",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Andrew Wogan",
    "pos": "GK",
    "nat": "IRL",
    "no": 32,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Callum Camps",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jack Diamond",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Lewis Fiorini",
    "pos": "MID",
    "nat": "SCO",
    "no": 18,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Adama Sidibeh",
    "pos": "FWD",
    "nat": "GAM",
    "no": 29,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Josh Dacres-Cogley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Tayo Edun",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Mikael Mandron",
    "pos": "FWD",
    "nat": "FRA",
    "no": 22,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Kyle Wootton",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Ethan Ennis",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Lewis Bate",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Ryan Glover",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Mamadou Jobe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Benoný Breki Andrésson",
    "pos": "FWD",
    "nat": "ISL",
    "no": 9,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Luca Ashby-Hammond",
    "pos": "GK",
    "nat": "ENG",
    "no": 26,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Ethan Pye",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Harry Wood",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Oliver Whatmuff",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Oliver Norwood",
    "pos": "MID",
    "nat": "NIR",
    "no": 10,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Brad Hills",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Eoghan O'Connell",
    "pos": "DEF",
    "nat": "IRL",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ryan Rydel",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Che Gardner",
    "pos": "FWD",
    "nat": "JAM",
    "no": 28,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Tom Wilson-Brown",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Ben Osborn",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Jay Mingi",
    "pos": "DEF",
    "nat": "ENG",
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Andrew Wogan",
    "Luca Ashby-Hammond",
    "Oliver Whatmuff"
   ],
   "DEF": [
    "Kyron Gordon",
    "Josh Dacres-Cogley",
    "Tayo Edun",
    "Mamadou Jobe",
    "Ethan Pye",
    "Brad Hills",
    "Eoghan O'Connell",
    "Tom Wilson-Brown",
    "Jay Mingi"
   ],
   "MID": [
    "Jason Adigun",
    "Callum Camps",
    "Lewis Fiorini",
    "Ethan Ennis",
    "Lewis Bate",
    "Ryan Glover",
    "Harry Wood",
    "Oliver Norwood",
    "Ryan Rydel",
    "Ben Osborn"
   ],
   "FWD": [
    "Jack Diamond",
    "Adama Sidibeh",
    "Mikael Mandron",
    "Kyle Wootton",
    "Benoný Breki Andrésson",
    "Che Gardner"
   ]
  },
  "a": 65,
  "m": 67,
  "d": 67
 },
 "WIG": {
  "n": "Wigan",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Wigan%20Athletic.svg",
  "wiki": "Wigan Athletic F.C.",
  "players": [
   {
    "name": "Reece Greenhalgh",
    "pos": "FWD",
    "nat": "ENG",
    "no": 55,
    "ovr": 83,
    "pot": 83,
    "age": 27
   },
   {
    "name": "Callum McManaman",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jensen Weir",
    "pos": "MID",
    "nat": "SCO",
    "no": 6,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Llyton Chapman",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Adam Moseley",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Connor Barrett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Dara Costelloe",
    "pos": "FWD",
    "nat": "IRL",
    "no": 11,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Christian Saydee",
    "pos": "FWD",
    "nat": "ENG",
    "no": 38,
    "ovr": 65,
    "pot": 69,
    "age": 20
   },
   {
    "name": "Fraser Murray",
    "pos": "MID",
    "nat": "SCO",
    "no": 7,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Archie Harris",
    "pos": "DEF",
    "nat": "WAL",
    "no": 16,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Joe Adams",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Matteo Spinelli",
    "pos": "GK",
    "nat": "ENG",
    "no": 30,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Morgan Fox",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "K'Marni Miller",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Joe Whitworth",
    "pos": "GK",
    "nat": "ENG",
    "no": 41,
    "ovr": 63,
    "pot": 67,
    "age": 20
   },
   {
    "name": "Max Power",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Tom Watson",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Akeel Higgins",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Bradley Burrowes",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Jeremiah Chilokoa-Mullen",
    "pos": "DEF",
    "nat": "SCO",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Luke Harris",
    "pos": "MID",
    "nat": "WAL",
    "no": 13,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jon Mellish",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Joe Walsh",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Sonny Perkins",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Charlie Gray",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Charley McKee",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Finley Burns",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ryan Trevitt",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "James Carragher",
    "pos": "DEF",
    "nat": "MLT",
    "no": 23,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Reggie Walsh",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 58,
    "pot": 58,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Matteo Spinelli",
    "Joe Whitworth",
    "Tom Watson",
    "Joe Walsh"
   ],
   "DEF": [
    "Llyton Chapman",
    "Connor Barrett",
    "Archie Harris",
    "Morgan Fox",
    "K'Marni Miller",
    "Jeremiah Chilokoa-Mullen",
    "Jon Mellish",
    "Finley Burns",
    "James Carragher"
   ],
   "MID": [
    "Callum McManaman",
    "Jensen Weir",
    "Fraser Murray",
    "Joe Adams",
    "Max Power",
    "Akeel Higgins",
    "Bradley Burrowes",
    "Luke Harris",
    "Charlie Gray",
    "Charley McKee",
    "Ryan Trevitt",
    "Reggie Walsh"
   ],
   "FWD": [
    "Reece Greenhalgh",
    "Adam Moseley",
    "Dara Costelloe",
    "Christian Saydee",
    "Sonny Perkins"
   ]
  },
  "a": 70,
  "m": 65,
  "d": 64
 },
 "WRE": {
  "n": "Wrexham",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Wrexham%20A.F.C.%20Logo.svg",
  "wiki": "Wrexham A.F.C.",
  "players": [
   {
    "name": "Ollie Rathbone",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Dominic Hyam",
    "pos": "DEF",
    "nat": "SCO",
    "no": 5,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Lewis O'Brien",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Liberato Cacace",
    "pos": "DEF",
    "nat": "NZL",
    "no": 13,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Issa Kaboré",
    "pos": "DEF",
    "nat": "BFA",
    "no": 12,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Kieffer Moore",
    "pos": "FWD",
    "nat": "WAL",
    "no": 19,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Danny Ward (Welsh footballer)",
    "pos": "GK",
    "nat": "WAL",
    "no": 21,
    "ovr": 72,
    "pot": 72,
    "age": 29
   },
   {
    "name": "Danny Imray",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Nathan Broadhead",
    "pos": "FWD",
    "nat": "WAL",
    "no": 33,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Anthony Patterson",
    "pos": "GK",
    "nat": "ENG",
    "no": 22,
    "ovr": 71,
    "pot": 71,
    "age": 29
   },
   {
    "name": "Jacques Ekomié",
    "pos": "DEF",
    "nat": "GAB",
    "no": 3,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Callum Doyle",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum O'Hare",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Burton",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 69,
    "pot": 69,
    "age": 29
   },
   {
    "name": "Ben Whiteman",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "George Thomason",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Josh Windass",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Max Cleworth",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "George Dobson",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Zak Vyner",
    "pos": "DEF",
    "nat": "KEN",
    "no": 26,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Bailey Cadamarteri",
    "pos": "FWD",
    "nat": "JAM",
    "no": 11,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Sebastian Revan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Sam Smith",
    "pos": "FWD",
    "nat": "ENG",
    "no": 28,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Matty James",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 60,
    "pot": 64,
    "age": 20
   },
   {
    "name": "Joe Worrall",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ben Sheaf",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Ryan Longman",
    "pos": "MID",
    "nat": "ENG",
    "no": 47,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Aaron James (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 34,
    "ovr": 56,
    "pot": 58,
    "age": 29
   }
  ],
  "s": {
   "GK": [
    "Danny Ward (Welsh footballer)",
    "Anthony Patterson",
    "Callum Burton"
   ],
   "DEF": [
    "Dominic Hyam",
    "Liberato Cacace",
    "Issa Kaboré",
    "Danny Imray",
    "Jacques Ekomié",
    "Callum Doyle",
    "Max Cleworth",
    "Zak Vyner",
    "Sebastian Revan",
    "Joe Worrall",
    "Aaron James (English footballer)"
   ],
   "MID": [
    "Ollie Rathbone",
    "Lewis O'Brien",
    "Callum O'Hare",
    "Ben Whiteman",
    "George Thomason",
    "Josh Windass",
    "George Dobson",
    "Matty James",
    "Ben Sheaf",
    "Ryan Longman"
   ],
   "FWD": [
    "Kieffer Moore",
    "Nathan Broadhead",
    "Bailey Cadamarteri",
    "Sam Smith"
   ]
  },
  "a": 67,
  "m": 72,
  "d": 74
 },
 "WYC": {
  "n": "Wycombe",
  "league": "LEAGUE ONE",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Wycombe%20Wanderers%20FC%20logo.svg",
  "wiki": "Wycombe Wanderers F.C.",
  "players": [
   {
    "name": "Ewan Henderson",
    "pos": "MID",
    "nat": "SCO",
    "no": 20,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Steve Cook",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Joseph McCallum",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Stuart Moore",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 73,
    "pot": 77,
    "age": 20
   },
   {
    "name": "Conor Hazard",
    "pos": "GK",
    "nat": "NIR",
    "no": 23,
    "ovr": 69,
    "pot": 69,
    "age": 28
   },
   {
    "name": "Jamie Mullins",
    "pos": "MID",
    "nat": "IRL",
    "no": 21,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Fred Onyedinma",
    "pos": "FWD",
    "nat": "NGA",
    "no": 44,
    "ovr": 66,
    "pot": 70,
    "age": 20
   },
   {
    "name": "Jack Grimmer",
    "pos": "DEF",
    "nat": "SCO",
    "no": 2,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Jayden Wareham",
    "pos": "FWD",
    "nat": "ENG",
    "no": 15,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Caolan Boyd-Munce",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Sam Parker",
    "pos": "DEF",
    "nat": "WAL",
    "no": 22,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Matt Macey",
    "pos": "GK",
    "nat": "ENG",
    "no": 24,
    "ovr": 64,
    "pot": 64,
    "age": 29
   },
   {
    "name": "Anders Hagelskjær",
    "pos": "DEF",
    "nat": "DEN",
    "no": 45,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Daniel Harvie",
    "pos": "DEF",
    "nat": "SCO",
    "no": 3,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Dan Casey",
    "pos": "DEF",
    "nat": "IRL",
    "no": 17,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Malik Mothersille",
    "pos": "FWD",
    "nat": "JAM",
    "no": 29,
    "ovr": 63,
    "pot": 63,
    "age": 25
   },
   {
    "name": "Luke Leahy",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Josh Scowen",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Emre Tezgel",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Mikki van Sas",
    "pos": "GK",
    "nat": "NED",
    "no": 1,
    "ovr": 60,
    "pot": 60,
    "age": 29
   },
   {
    "name": "Silko Thomas",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 60,
    "pot": 60,
    "age": 25
   },
   {
    "name": "Aaron Morley",
    "pos": "MID",
    "nat": "ENG",
    "no": 5,
    "ovr": 59,
    "pot": 59,
    "age": 25
   },
   {
    "name": "Cauley Woodrow",
    "pos": "FWD",
    "nat": "ENG",
    "no": 12,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Connor Taylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 58,
    "pot": 58,
    "age": 25
   },
   {
    "name": "Junior Quitirna",
    "pos": "MID",
    "nat": "GNB",
    "no": 7,
    "ovr": 57,
    "pot": 59,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Stuart Moore",
    "Conor Hazard",
    "Matt Macey",
    "Mikki van Sas"
   ],
   "DEF": [
    "Steve Cook",
    "Jack Grimmer",
    "Sam Parker",
    "Anders Hagelskjær",
    "Daniel Harvie",
    "Dan Casey",
    "Connor Taylor"
   ],
   "MID": [
    "Ewan Henderson",
    "Joseph McCallum",
    "Jamie Mullins",
    "Caolan Boyd-Munce",
    "Luke Leahy",
    "Josh Scowen",
    "Aaron Morley",
    "Junior Quitirna"
   ],
   "FWD": [
    "Fred Onyedinma",
    "Jayden Wareham",
    "Malik Mothersille",
    "Emre Tezgel",
    "Silko Thomas",
    "Cauley Woodrow"
   ]
  },
  "a": 64,
  "m": 69,
  "d": 66
 },
 "ACC": {
  "n": "Accrington Stanley",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Accrington%20Stanley%20F.C.%20logo.svg",
  "wiki": "Accrington Stanley F.C.",
  "players": [
   {
    "name": "Alex Henderson",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 80,
    "pot": 80,
    "age": 25
   },
   {
    "name": "Charlie Warren",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Connor O'Brien",
    "pos": "DEF",
    "nat": "IRL",
    "no": 38,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Tom Moore",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Seamus Conneely",
    "pos": "MID",
    "nat": "IRL",
    "no": 28,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Isaac Sinclair",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "James Rogerson",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Josh Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Oliver Smith",
    "pos": "DEF",
    "nat": "ENG",
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Louie Moulden",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Donald Love",
    "pos": "DEF",
    "nat": "SCO",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Farrend Rawson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Liam Coyle",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Shaun Whalley",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Conor Grant",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kelsey Mooney",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cole Stockton",
    "pos": "FWD",
    "nat": "ENG",
    "no": 13,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Stefan Mols",
    "pos": "MID",
    "nat": "ESP",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aidan Borland",
    "pos": "MID",
    "nat": "SCO",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Devon Matthews",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Caton",
    "pos": "FWD",
    "nat": "WAL",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Brown",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Anderson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tyler Walton",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joel Catesby",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "David Tutonda",
    "pos": "DEF",
    "nat": "COD",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Josh Woods",
    "pos": "FWD",
    "nat": "ENG",
    "no": 39,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "James Rogerson",
    "Louie Moulden"
   ],
   "DEF": [
    "Connor O'Brien",
    "Tom Moore",
    "Josh Smith",
    "Oliver Smith",
    "Donald Love",
    "Farrend Rawson",
    "Devon Matthews",
    "Joe Anderson",
    "David Tutonda"
   ],
   "MID": [
    "Alex Henderson",
    "Seamus Conneely",
    "Isaac Sinclair",
    "Liam Coyle",
    "Shaun Whalley",
    "Conor Grant",
    "Stefan Mols",
    "Aidan Borland",
    "Tyler Walton"
   ],
   "FWD": [
    "Charlie Warren",
    "Kelsey Mooney",
    "Cole Stockton",
    "Charlie Caton",
    "Charlie Brown",
    "Joel Catesby",
    "Josh Woods"
   ]
  },
  "a": 60,
  "m": 65,
  "d": 65
 },
 "ARO": {
  "n": "AFC Rochdale",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Rochdale%20AFC%20crest.svg",
  "wiki": "Rochdale A.F.C.",
  "players": [
   {
    "name": "Ian Henderson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 40,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "Kaiden Wilson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Jonny Smith",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Jake Spaven",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Harvey Gilmour",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 56,
    "pot": 56,
    "age": 25
   },
   {
    "name": "Sam Waller",
    "pos": "GK",
    "nat": "ENG",
    "no": 20,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "Nils Ramming",
    "pos": "GK",
    "nat": "SWE",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Charlie Tasker",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan East",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Laurence Maguire",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ethan Ebanks-Landell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cian Hayes",
    "pos": "FWD",
    "nat": "IRL",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Emmanuel Dieseruvwe",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Devante Rodney",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Zain Silcott-Duberry",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tobi Adebayo-Rowling",
    "pos": "DEF",
    "nat": "ENG",
    "no": 13,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Casey Pettit",
    "pos": "MID",
    "nat": "ENG",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Baba Adeeko",
    "pos": "MID",
    "nat": "IRL",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Luke Hannant",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kane Taylor",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dan Moss",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Sherring",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Bryant Bilongo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Jenkins",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Beckwith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Dajaune Brown",
    "pos": "FWD",
    "nat": "JAM",
    "no": 39,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Glenn Middleton",
    "pos": "FWD",
    "nat": "SCO",
    "no": 45,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Edward Francis",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 51,
    "pot": 53,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Jake Spaven",
    "Sam Waller",
    "Nils Ramming"
   ],
   "DEF": [
    "Kaiden Wilson",
    "Charlie Tasker",
    "Laurence Maguire",
    "Ethan Ebanks-Landell",
    "Tobi Adebayo-Rowling",
    "Dan Moss",
    "Sam Sherring",
    "Bryant Bilongo",
    "Sam Beckwith"
   ],
   "MID": [
    "Harvey Gilmour",
    "Ryan East",
    "Casey Pettit",
    "Baba Adeeko",
    "Luke Hannant",
    "Kane Taylor",
    "Will Jenkins",
    "Edward Francis"
   ],
   "FWD": [
    "Ian Henderson",
    "Jonny Smith",
    "Cian Hayes",
    "Emmanuel Dieseruvwe",
    "Devante Rodney",
    "Zain Silcott-Duberry",
    "Dajaune Brown",
    "Glenn Middleton"
   ]
  },
  "a": 63,
  "m": 54,
  "d": 58
 },
 "WIM": {
  "n": "AFC Wimbledon",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/AFC_Wimbledon_(2020)_logo.svg",
  "wiki": "AFC Wimbledon",
  "players": [
   {
    "name": "Ollie Harrison",
    "pos": "MID",
    "nat": "ENG",
    "no": 5,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Dujuan Richards",
    "pos": "FWD",
    "nat": "JAM",
    "no": 31,
    "ovr": 79,
    "pot": 83,
    "age": 20
   },
   {
    "name": "Ryan Johnson",
    "pos": "DEF",
    "nat": "NIR",
    "no": 6,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Alistair Smith (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 12,
    "ovr": 78,
    "pot": 78,
    "age": 28
   },
   {
    "name": "Steve Seddon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 76,
    "pot": 76,
    "age": 25
   },
   {
    "name": "Riley Horan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Josef Bursik",
    "pos": "GK",
    "nat": "ENG",
    "no": 39,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Steven Sessegnon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Maycock",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Isaac Ogundere",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Joe McDonnell",
    "pos": "GK",
    "nat": "ENG",
    "no": 20,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Nathan Bishop",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "James Tilley",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jayden Stockley",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Zack Nelson",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Marcus Browne",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matty Stevens",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Freddie Simmonds",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Andy Yiadom",
    "pos": "DEF",
    "nat": "GHA",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Delano McCoy-Splatt",
    "pos": "MID",
    "nat": "JAM",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Donnell McNeilly",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Myles Hippolyte",
    "pos": "MID",
    "nat": "GRN",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Cornick",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Goma",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dan Sweeney",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ed Leach",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Kirby",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aron Sasu",
    "pos": "MID",
    "nat": "NOR",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Hedges",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Josef Bursik",
    "Joe McDonnell",
    "Nathan Bishop"
   ],
   "DEF": [
    "Ryan Johnson",
    "Steve Seddon",
    "Riley Horan",
    "Steven Sessegnon",
    "Isaac Ogundere",
    "Freddie Simmonds",
    "Andy Yiadom",
    "Sam Goma",
    "Dan Sweeney"
   ],
   "MID": [
    "Ollie Harrison",
    "Alistair Smith (English footballer)",
    "Callum Maycock",
    "Zack Nelson",
    "Marcus Browne",
    "Delano McCoy-Splatt",
    "Myles Hippolyte",
    "Joe Kirby",
    "Aron Sasu",
    "Harry Hedges"
   ],
   "FWD": [
    "Dujuan Richards",
    "James Tilley",
    "Jayden Stockley",
    "Matty Stevens",
    "Donnell McNeilly",
    "Harry Cornick",
    "Ed Leach"
   ]
  },
  "a": 60,
  "m": 68,
  "d": 73
 },
 "BRW": {
  "n": "Barrow",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Barrow%20AFC%20logo.svg",
  "wiki": "Barrow A.F.C.",
  "players": [
   {
    "name": "Ollie Crankshaw",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Scott Smith",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Marcel Oakley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Danny Amos",
    "pos": "DEF",
    "nat": "NIR",
    "no": 22,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Isaac Marriott",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Killian Barrett",
    "pos": "GK",
    "nat": "IRL",
    "no": 40,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Ben Winterbottom",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "MJ Williams",
    "pos": "DEF",
    "nat": "WAL",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Raglan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kennedy Digie",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alex Reid",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Keaton Ward",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Walker",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Katia Kouyaté",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Innes Cameron",
    "pos": "FWD",
    "nat": "SCO",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Earing",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Paul Kalambayi",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rekeem Harper",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Barkhuizen",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Jackson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Xavier Benjamin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Ben Whitfield",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Thierry Latty-Fairweather",
    "pos": "DEF",
    "nat": "ENG",
    "no": 36,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Killian Barrett",
    "Ben Winterbottom"
   ],
   "DEF": [
    "Marcel Oakley",
    "Danny Amos",
    "MJ Williams",
    "Charlie Raglan",
    "Paul Kalambayi",
    "Ben Jackson",
    "Xavier Benjamin",
    "Thierry Latty-Fairweather"
   ],
   "MID": [
    "Scott Smith",
    "Isaac Marriott",
    "Kennedy Digie",
    "Keaton Ward",
    "Jack Earing",
    "Rekeem Harper",
    "Ben Whitfield"
   ],
   "FWD": [
    "Ollie Crankshaw",
    "Alex Reid",
    "George Walker",
    "Katia Kouyaté",
    "Innes Cameron",
    "Tom Barkhuizen"
   ]
  },
  "a": 61,
  "m": 63,
  "d": 63
 },
 "BFD": {
  "n": "Bradford City",
  "league": "LEAGUE TWO",
  "crest": "https://football-logos.cc/logos/england/1500x1500/bradford.78da3f9b.png",
  "wiki": "Bradford City A.F.C.",
  "players": [
   {
    "name": "Reece Welch",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Kieran Morgan",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Bobby Pointon",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Tyreik Wright",
    "pos": "MID",
    "nat": "IRL",
    "no": 17,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Callum Connolly",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ibou Touray",
    "pos": "DEF",
    "nat": "GAM",
    "no": 3,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Matthew Pennington",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Jon McCracken",
    "pos": "GK",
    "nat": "SCO",
    "no": 21,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Cameron Dawson",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Macaulay Gillesphey",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Neufville",
    "pos": "DEF",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Adam Phillips",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jake Beesley",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Antoni Sarcevic",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Stephen Humphrys",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Hayden Matthews",
    "pos": "DEF",
    "nat": "AUS",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aden Baldwin",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Pratt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kayden Jackson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Henry Cartwright",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Swan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Nick Powell",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Corey O'Keeffe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Ibbitson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Oscar Lunn",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "George Lapslie",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Jon McCracken",
    "Cameron Dawson"
   ],
   "DEF": [
    "Reece Welch",
    "Ibou Touray",
    "Matthew Pennington",
    "Macaulay Gillesphey",
    "Josh Neufville",
    "Hayden Matthews",
    "Aden Baldwin",
    "George Pratt",
    "Corey O'Keeffe",
    "Oscar Lunn"
   ],
   "MID": [
    "Kieran Morgan",
    "Bobby Pointon",
    "Tyreik Wright",
    "Callum Connolly",
    "Adam Phillips",
    "Antoni Sarcevic",
    "Henry Cartwright",
    "Nick Powell",
    "George Lapslie"
   ],
   "FWD": [
    "Jake Beesley",
    "Stephen Humphrys",
    "Kayden Jackson",
    "Will Swan",
    "Harry Ibbitson"
   ]
  },
  "a": 54,
  "m": 70,
  "d": 64
 },
 "BRM": {
  "n": "Bromley",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Bromley%20FC%20crest.svg",
  "wiki": "Bromley F.C.",
  "players": [
   {
    "name": "Mitch Pinnock",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "George Saville",
    "pos": "MID",
    "nat": "NIR",
    "no": 6,
    "ovr": 72,
    "pot": 72,
    "age": 33
   },
   {
    "name": "Jacob Mendy",
    "pos": "DEF",
    "nat": "GAM",
    "no": 17,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Ben Thompson",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Jodi Jones",
    "pos": "FWD",
    "nat": "MLT",
    "no": 10,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Grant Smith",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Richard Taylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Shamal George",
    "pos": "GK",
    "nat": "ENG",
    "no": 30,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Owen Mason",
    "pos": "GK",
    "nat": "IRL",
    "no": 31,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Dillon Addai",
    "pos": "GK",
    "nat": "ENG",
    "no": 23,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Chanse Headman",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ashley Charles",
    "pos": "MID",
    "nat": "GRD",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Omar Sowunmi",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ethon Archer",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Michael Cheek",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Marcus Ifill",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Nicke Kabamba",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Deon Woodman",
    "pos": "DEF",
    "nat": "KEN",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Hondermarck",
    "pos": "MID",
    "nat": "CGO",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Corey Whitely",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Victor Adeboyejo",
    "pos": "FWD",
    "nat": "NGA",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kamarl Grant",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kamil Conteh",
    "pos": "MID",
    "nat": "SLE",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Soul Kader",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Tobin",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alex Stepien-Iwumene",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tobias Brenan",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "JJ McKiernan",
    "pos": "MID",
    "nat": "NIR",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Freddie Taylor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Grant Smith",
    "Shamal George",
    "Owen Mason",
    "Dillon Addai"
   ],
   "DEF": [
    "Jacob Mendy",
    "Richard Taylor",
    "Chanse Headman",
    "Omar Sowunmi",
    "Marcus Ifill",
    "Deon Woodman",
    "Kamarl Grant",
    "Freddie Taylor"
   ],
   "MID": [
    "Mitch Pinnock",
    "George Saville",
    "Ben Thompson",
    "Ashley Charles",
    "Will Hondermarck",
    "Kamil Conteh",
    "Josh Tobin",
    "Alex Stepien-Iwumene",
    "Tobias Brenan",
    "JJ McKiernan"
   ],
   "FWD": [
    "Jodi Jones",
    "Ethon Archer",
    "Michael Cheek",
    "Nicke Kabamba",
    "Corey Whitely",
    "Victor Adeboyejo",
    "Soul Kader"
   ]
  },
  "a": 58,
  "m": 65,
  "d": 58
 },
 "CHL": {
  "n": "Cheltenham",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Cheltenham%20Town%20F.C.%20logo.svg",
  "wiki": "Cheltenham Town F.C.",
  "players": [
   {
    "name": "James Wilson",
    "pos": "DEF",
    "nat": "WAL",
    "no": 6,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Charlie McCann",
    "pos": "MID",
    "nat": "NIR",
    "no": 8,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jake Evans",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Robbie Cundy",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Pierce Sweeney",
    "pos": "DEF",
    "nat": "IRL",
    "no": 25,
    "ovr": 65,
    "pot": 65,
    "age": 25
   },
   {
    "name": "Wyll Stanway",
    "pos": "GK",
    "nat": "ENG",
    "no": 23,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Joe Day",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Jonathan Tomkinson",
    "pos": "DEF",
    "nat": "USA",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Tomlinson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Stevenson",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kirsten Otchere",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Miller",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jake Bickerstaff",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Broom",
    "pos": "MID",
    "nat": "WAL",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Shaun McWilliams",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Andreas Weimann",
    "pos": "FWD",
    "nat": "AUT",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Favour Onukwuli",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Nurse",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jordan Shipley",
    "pos": "MID",
    "nat": "IRL",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Freddy Willcox",
    "pos": "MID",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Mark Barber",
    "pos": "DEF",
    "nat": "ENG",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Wyll Stanway",
    "Joe Day"
   ],
   "DEF": [
    "James Wilson",
    "Robbie Cundy",
    "Pierce Sweeney",
    "Jonathan Tomkinson",
    "Joe Tomlinson",
    "George Nurse",
    "Mark Barber"
   ],
   "MID": [
    "Charlie McCann",
    "Ben Stevenson",
    "Ryan Broom",
    "Shaun McWilliams",
    "Jordan Shipley",
    "Freddy Willcox"
   ],
   "FWD": [
    "Jake Evans",
    "Kirsten Otchere",
    "George Miller",
    "Jake Bickerstaff",
    "Andreas Weimann",
    "Favour Onukwuli"
   ]
  },
  "a": 58,
  "m": 57,
  "d": 63
 },
 "CHF": {
  "n": "Chesterfield",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Chesterfield%20FC%20crest.svg",
  "wiki": "Chesterfield F.C.",
  "players": [
   {
    "name": "Lewis Gordon",
    "pos": "DEF",
    "nat": "SCO",
    "no": 19,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Dylan Duffy",
    "pos": "FWD",
    "nat": "IRL",
    "no": 11,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Danny Anisjko",
    "pos": "FWD",
    "nat": "LVA",
    "no": 21,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Ryan Boot",
    "pos": "GK",
    "nat": "ENG",
    "no": 23,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "Zach Hemming",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "James Sissons",
    "pos": "GK",
    "nat": "MLT",
    "no": 43,
    "ovr": 55,
    "pot": 59,
    "age": 20
   },
   {
    "name": "Malik Owolabi-Belewu",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Naylor",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kyle McFadzean",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Simpson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Liam Mandeville",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Stirk",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Fraser Bryden",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lee Bonis",
    "pos": "FWD",
    "nat": "NIR",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alfie Pond",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Luke Butterfield",
    "pos": "MID",
    "nat": "SCO",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ruel Sotiriou",
    "pos": "FWD",
    "nat": "CYP",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Louie Marsh",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George McEachran",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Chey Dunkley",
    "pos": "DEF",
    "nat": "JAM",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dilan Markanday",
    "pos": "FWD",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Dickson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Junior Eccleston",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kiano Dyer",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rafiq Lamptey",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Joel Randall",
    "pos": "MID",
    "nat": "ENG",
    "no": 31,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Remeao Hutton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Josh Koroma",
    "pos": "FWD",
    "nat": "SLE",
    "no": 37,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Connor Cook",
    "pos": "MID",
    "nat": "ENG",
    "no": 40,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Gunner Elliott",
    "pos": "FWD",
    "nat": "MLT",
    "no": 41,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Ryan Boot",
    "Zach Hemming",
    "James Sissons"
   ],
   "DEF": [
    "Lewis Gordon",
    "Malik Owolabi-Belewu",
    "Kyle McFadzean",
    "Jack Simpson",
    "Alfie Pond",
    "Chey Dunkley",
    "Junior Eccleston",
    "Remeao Hutton"
   ],
   "MID": [
    "Tom Naylor",
    "Liam Mandeville",
    "Ryan Stirk",
    "Luke Butterfield",
    "George McEachran",
    "Kiano Dyer",
    "Rafiq Lamptey",
    "Joel Randall",
    "Connor Cook"
   ],
   "FWD": [
    "Dylan Duffy",
    "Danny Anisjko",
    "Fraser Bryden",
    "Lee Bonis",
    "Ruel Sotiriou",
    "Louie Marsh",
    "Dilan Markanday",
    "Will Dickson",
    "Josh Koroma",
    "Gunner Elliott"
   ]
  },
  "a": 64,
  "m": 54,
  "d": 60
 },
 "CCH": {
  "n": "Colchester United",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Colchester%20United%20FC%20crest.svg",
  "wiki": "Colchester United F.C.",
  "players": [
   {
    "name": "Kylian Kouassi",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 91,
    "pot": 91,
    "age": 25
   },
   {
    "name": "Teddy Bishop",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Tom Smith",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Thimothée Lo-Tutala",
    "pos": "GK",
    "nat": "FRA",
    "no": 22,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Ronnie Harvey",
    "pos": "MID",
    "nat": "ENG",
    "no": 47,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Rob Hunt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ellis Iandolo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Perry",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Tucker",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Paul Digby",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Bradley Ihionvien",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Payne",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Leon Chiwome",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Moses Sesay",
    "pos": "MID",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jaden Williams",
    "pos": "FWD",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sean Raggett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jake Leake",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Adrian Akande",
    "pos": "MID",
    "nat": "NGA",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Frankie Terry",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Oscar Thorn",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kane Vincent-Young",
    "pos": "DEF",
    "nat": "GRN",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Kaion Lisbie",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Max Jolliffe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 41,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Milton Oni",
    "pos": "MID",
    "nat": "ENG",
    "no": 42,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Sam Kuffour Jr.",
    "pos": "DEF",
    "nat": "GHA",
    "no": 44,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Harry Anderson (English footballer)",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 51,
    "pot": 53,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Tom Smith",
    "Thimothée Lo-Tutala"
   ],
   "DEF": [
    "Rob Hunt",
    "Ellis Iandolo",
    "Jack Tucker",
    "Sean Raggett",
    "Jake Leake",
    "Frankie Terry",
    "Kane Vincent-Young",
    "Max Jolliffe",
    "Sam Kuffour Jr."
   ],
   "MID": [
    "Teddy Bishop",
    "Ronnie Harvey",
    "Ben Perry",
    "Paul Digby",
    "Jack Payne",
    "Moses Sesay",
    "Adrian Akande",
    "Kaion Lisbie",
    "Milton Oni",
    "Harry Anderson (English footballer)"
   ],
   "FWD": [
    "Kylian Kouassi",
    "Bradley Ihionvien",
    "Leon Chiwome",
    "Jaden Williams",
    "Oscar Thorn"
   ]
  },
  "a": 63,
  "m": 59,
  "d": 54
 },
 "CRE": {
  "n": "Crewe Alexandra",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Crewe%20Alexandra.svg",
  "wiki": "Crewe Alexandra F.C.",
  "players": [
   {
    "name": "Adrien Thibaut",
    "pos": "FWD",
    "nat": "IRL",
    "no": 29,
    "ovr": 89,
    "pot": 89,
    "age": 25
   },
   {
    "name": "Reece Hutchinson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Luca Moore",
    "pos": "MID",
    "nat": "ENG",
    "no": 32,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Ian Lawlor",
    "pos": "GK",
    "nat": "IRL",
    "no": 13,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Luke Unsworth",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Tom Booth",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Lewis Billington",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kyle Ure",
    "pos": "MID",
    "nat": "SCO",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mickey Demetriou",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Luke Offord",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Lankester",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Conor Thomas",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh March",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joel Tabiner",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Stephenson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jordan Gibson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matúš Holíček",
    "pos": "MID",
    "nat": "SVK",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Owen Lunt",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Calum Agius",
    "pos": "MID",
    "nat": "WAL",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Phil Croker",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie McNeill",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Patrick Mlynarski",
    "pos": "FWD",
    "nat": "WAL",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Stan Dancey",
    "pos": "DEF",
    "nat": "WAL",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Owen Hayden-Taylor",
    "pos": "MID",
    "nat": "WAL",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Noah Bell",
    "pos": "FWD",
    "nat": "ENG",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Joel Ewusi",
    "pos": "MID",
    "nat": "ENG",
    "no": 36,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Joe White (midfielder, born 2002)",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 51,
    "pot": 53,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Ian Lawlor",
    "Luke Unsworth",
    "Tom Booth"
   ],
   "DEF": [
    "Reece Hutchinson",
    "Lewis Billington",
    "Mickey Demetriou",
    "Luke Offord",
    "Josh Stephenson",
    "Phil Croker",
    "Stan Dancey"
   ],
   "MID": [
    "Luca Moore",
    "Kyle Ure",
    "Jack Lankester",
    "Conor Thomas",
    "Joel Tabiner",
    "Matúš Holíček",
    "Owen Lunt",
    "Calum Agius",
    "Owen Hayden-Taylor",
    "Joel Ewusi",
    "Joe White (midfielder, born 2002)"
   ],
   "FWD": [
    "Adrien Thibaut",
    "Josh March",
    "Jordan Gibson",
    "Charlie McNeill",
    "Patrick Mlynarski",
    "Noah Bell"
   ]
  },
  "a": 63,
  "m": 58,
  "d": 60
 },
 "DON": {
  "n": "Doncaster Rovers",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Doncaster%20Rovers%20F.C.%20logo.svg",
  "wiki": "Doncaster Rovers F.C.",
  "players": [
   {
    "name": "Kasper Williams",
    "pos": "DEF",
    "nat": "ENG",
    "no": 40,
    "ovr": 80,
    "pot": 84,
    "age": 20
   },
   {
    "name": "James Collins",
    "pos": "FWD",
    "nat": "IRL",
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Bayley McCann",
    "pos": "DEF",
    "nat": "NIR",
    "no": 25,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Isaac Hutchinson",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Robbie Gotts",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jacob Bryant",
    "pos": "GK",
    "nat": "ENG",
    "no": 41,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Brandon Hanlan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Jake Oram",
    "pos": "GK",
    "nat": "ENG",
    "no": 32,
    "ovr": 59,
    "pot": 63,
    "age": 20
   },
   {
    "name": "Josh Clarke",
    "pos": "GK",
    "nat": "NIR",
    "no": 42,
    "ovr": 57,
    "pot": 61,
    "age": 20
   },
   {
    "name": "Tommy Simkin",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Jamie Sterry",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Husband",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Owen Bailey",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matty Pearson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jay McGrath",
    "pos": "DEF",
    "nat": "IRL",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tommi O'Reilly",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Broadbent",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alfie May",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Leon Ayinde",
    "pos": "FWD",
    "nat": "IRL",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Neill Byrne",
    "pos": "DEF",
    "nat": "IRL",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Francis Okoronkwo",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Clifton",
    "pos": "MID",
    "nat": "WAL",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Nixon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jordan Thomas",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Darren Robinson",
    "pos": "MID",
    "nat": "NIR",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Senior",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Seán Grehan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Straughan-Brown",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Hakeeb Adelakun",
    "pos": "FWD",
    "nat": "ENG",
    "no": 47,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Jacob Bryant",
    "Jake Oram",
    "Josh Clarke",
    "Tommy Simkin"
   ],
   "DEF": [
    "Kasper Williams",
    "Bayley McCann",
    "Jamie Sterry",
    "James Husband",
    "Matty Pearson",
    "Jay McGrath",
    "Neill Byrne",
    "Tom Nixon",
    "Jack Senior",
    "Seán Grehan"
   ],
   "MID": [
    "Isaac Hutchinson",
    "Robbie Gotts",
    "Owen Bailey",
    "Tommi O'Reilly",
    "George Broadbent",
    "Harry Clifton",
    "Darren Robinson",
    "Sam Straughan-Brown"
   ],
   "FWD": [
    "James Collins",
    "Brandon Hanlan",
    "Alfie May",
    "Leon Ayinde",
    "Francis Okoronkwo",
    "Jordan Thomas",
    "Hakeeb Adelakun"
   ]
  },
  "a": 61,
  "m": 60,
  "d": 62
 },
 "FLE": {
  "n": "Fleetwood Town",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Fleetwood%20Town%20F.C.%20logo.svg",
  "wiki": "Fleetwood Town F.C.",
  "players": [
   {
    "name": "Josh Robertson",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Ollie Bellizia",
    "pos": "GK",
    "nat": "ENG",
    "no": 34,
    "ovr": 83,
    "pot": 87,
    "age": 20
   },
   {
    "name": "Danny Andrew",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Mikey Lane",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 72,
    "pot": 76,
    "age": 20
   },
   {
    "name": "Lewis McCann",
    "pos": "FWD",
    "nat": "NIR",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ched Evans",
    "pos": "FWD",
    "nat": "WAL",
    "no": 17,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Pele Smith",
    "pos": "MID",
    "nat": "ENG",
    "no": 31,
    "ovr": 62,
    "pot": 66,
    "age": 20
   },
   {
    "name": "James Pradic",
    "pos": "GK",
    "nat": "WAL",
    "no": 22,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Jay Lynch",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Harrison Neal",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Finley Potter",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rhys Bennett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Andy Cannon",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kane Thompson-Sommers",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Davies",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mark Helm",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Thomas",
    "pos": "FWD",
    "nat": "WAL",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Adam Murphy",
    "pos": "MID",
    "nat": "IRL",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Conor Haughey",
    "pos": "DEF",
    "nat": "NIR",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ronan Coughlan",
    "pos": "FWD",
    "nat": "IRL",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aaron Loupalo-Bi",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jake Batty",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Shaun Rooney",
    "pos": "DEF",
    "nat": "SCO",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Crispin McLean",
    "pos": "MID",
    "nat": "SCO",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Raff Cirino",
    "pos": "DEF",
    "nat": "MSR",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kayden Hughes",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Sean Costelloe",
    "pos": "MID",
    "nat": "IRL",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Jesse Dempsey",
    "pos": "DEF",
    "nat": "IRL",
    "no": 36,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Ollie Bellizia",
    "James Pradic",
    "Jay Lynch"
   ],
   "DEF": [
    "Danny Andrew",
    "Finley Potter",
    "Rhys Bennett",
    "Conor Haughey",
    "Jake Batty",
    "Shaun Rooney",
    "Raff Cirino",
    "Kayden Hughes",
    "Jesse Dempsey"
   ],
   "MID": [
    "Josh Robertson",
    "Pele Smith",
    "Harrison Neal",
    "Andy Cannon",
    "Kane Thompson-Sommers",
    "Mark Helm",
    "Adam Murphy",
    "Crispin McLean",
    "Sean Costelloe"
   ],
   "FWD": [
    "Mikey Lane",
    "Lewis McCann",
    "Ched Evans",
    "Will Davies",
    "Josh Thomas",
    "Ronan Coughlan",
    "Aaron Loupalo-Bi"
   ]
  },
  "a": 67,
  "m": 61,
  "d": 58
 },
 "GIL": {
  "n": "Gillingham",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/FC%20Gillingham%20Logo.svg",
  "wiki": "Gillingham F.C.",
  "players": [
   {
    "name": "Ollie Wright",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 83,
    "pot": 83,
    "age": 29
   },
   {
    "name": "Liam Gordon",
    "pos": "DEF",
    "nat": "SCO",
    "no": 4,
    "ovr": 82,
    "pot": 82,
    "age": 25
   },
   {
    "name": "Ethan Coleman",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Robbie McKenzie",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Andy Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Taite Holtam",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Lennon MacLorg",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "Sam Tabares",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Conor McManus",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kadeem Harris",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Armani Little",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Goodwin",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ronan Hale",
    "pos": "FWD",
    "nat": "NIR",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lamin Sillah",
    "pos": "FWD",
    "nat": "GAM",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Garath McCleary",
    "pos": "FWD",
    "nat": "JAM",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Zane Albarus",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Brophy",
    "pos": "FWD",
    "nat": "ENG",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cameron Antwi",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sheldon Kendall",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Omar Beckles",
    "pos": "DEF",
    "nat": "GRN",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Daley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Nick Freeman",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Bradley Dack",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Waldock",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Logan Dobbs",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Damien Theodore",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Webster",
    "pos": "DEF",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Eli King",
    "pos": "MID",
    "nat": "WAL",
    "no": 34,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Zech Obiero",
    "pos": "MID",
    "nat": "KEN",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Ollie Wright",
    "Taite Holtam",
    "Lennon MacLorg"
   ],
   "DEF": [
    "Liam Gordon",
    "Andy Smith",
    "Sam Tabares",
    "Conor McManus",
    "Omar Beckles",
    "Jack Daley",
    "Logan Dobbs",
    "Harry Webster"
   ],
   "MID": [
    "Ethan Coleman",
    "Robbie McKenzie",
    "Kadeem Harris",
    "Armani Little",
    "Zane Albarus",
    "Cameron Antwi",
    "Nick Freeman",
    "Bradley Dack",
    "Harry Waldock",
    "Damien Theodore",
    "Eli King",
    "Zech Obiero"
   ],
   "FWD": [
    "Will Goodwin",
    "Ronan Hale",
    "Lamin Sillah",
    "Garath McCleary",
    "James Brophy",
    "Sheldon Kendall"
   ]
  },
  "a": 54,
  "m": 60,
  "d": 61
 },
 "GRI": {
  "n": "Grimsby Town",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Grimsby%20Town%20F.C.%20logo.svg",
  "wiki": "Grimsby Town F.C.",
  "players": [
   {
    "name": "Reece Staunton",
    "pos": "DEF",
    "nat": "IRL",
    "no": 16,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Kieran Green",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "David Harrington",
    "pos": "GK",
    "nat": "IRL",
    "no": 42,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Harvey Cartwright",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "Harvey Rodgers",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 56,
    "pot": 56,
    "age": 25
   },
   {
    "name": "Seb Auton",
    "pos": "GK",
    "nat": "ENG",
    "no": 41,
    "ovr": 56,
    "pot": 60,
    "age": 20
   },
   {
    "name": "Christy Pym",
    "pos": "GK",
    "nat": "NIR",
    "no": 31,
    "ovr": 55,
    "pot": 59,
    "age": 20
   },
   {
    "name": "Maldini Kacurri",
    "pos": "DEF",
    "nat": "ALB",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jayden Sweeney",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Samuel Lavelle",
    "pos": "DEF",
    "nat": "SCO",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jamie Walker",
    "pos": "MID",
    "nat": "SCO",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cian Doyle",
    "pos": "MID",
    "nat": "IRL",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Iwan Morgan",
    "pos": "FWD",
    "nat": "WAL",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sonny Finch",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryley Reynolds",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Foulkes",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Justin Amaluzor",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Géza Dávid Turi",
    "pos": "MID",
    "nat": "FRO",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cameron McJannet",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kristian Catchpole",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Andrews",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cameron Gardner",
    "pos": "FWD",
    "nat": "SCO",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Henry Brown",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Doug Tharme",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Edon Pruti",
    "pos": "DEF",
    "nat": "ALB",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Fin Cartwright",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mark Shelton",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charles Vernam",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Alex Graham",
    "pos": "DEF",
    "nat": "ENG",
    "no": 36,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Andy Cook",
    "pos": "FWD",
    "nat": "ENG",
    "no": 39,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "David Harrington",
    "Harvey Cartwright",
    "Seb Auton",
    "Christy Pym"
   ],
   "DEF": [
    "Reece Staunton",
    "Harvey Rodgers",
    "Maldini Kacurri",
    "Jayden Sweeney",
    "Samuel Lavelle",
    "Joe Foulkes",
    "Cameron McJannet",
    "Doug Tharme",
    "Edon Pruti",
    "Alex Graham"
   ],
   "MID": [
    "Kieran Green",
    "Jamie Walker",
    "Cian Doyle",
    "Ryley Reynolds",
    "Justin Amaluzor",
    "Géza Dávid Turi",
    "Kristian Catchpole",
    "Henry Brown",
    "Fin Cartwright",
    "Mark Shelton",
    "Charles Vernam"
   ],
   "FWD": [
    "Iwan Morgan",
    "Sonny Finch",
    "Josh Andrews",
    "Cameron Gardner",
    "Andy Cook"
   ]
  },
  "a": 54,
  "m": 59,
  "d": 60
 },
 "HAR": {
  "n": "Harrogate Town",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Harrogate%20Town%20AFC.svg",
  "wiki": "Harrogate Town A.F.C.",
  "players": [
   {
    "name": "Warren Burrell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 79,
    "pot": 79,
    "age": 25
   },
   {
    "name": "Mark Oxley",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Rory Watson",
    "pos": "GK",
    "nat": "ENG",
    "no": 30,
    "ovr": 55,
    "pot": 59,
    "age": 20
   },
   {
    "name": "Lewis Payne",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ethan Bristow",
    "pos": "DEF",
    "nat": "SKN",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Archie Baptiste",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Bradbury",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Thomson",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Bryn Morris",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Shawn McCoulsky",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mason Bennett",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will McGowan",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Lees",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Morgan Williams",
    "pos": "MID",
    "nat": "WAL",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Bailey Hobson",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Josh Hmami",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Muldoon",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Michael Craig",
    "pos": "DEF",
    "nat": "SCO",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rohan Vaughan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ellis Taylor",
    "pos": "MID",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Brad Dolaghan",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Cass",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Grant Horton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Fox",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Marcus Etherington",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lucas Barnes",
    "pos": "MID",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ciaran McGuckin",
    "pos": "FWD",
    "nat": "NIR",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Mark Oxley",
    "Rory Watson"
   ],
   "DEF": [
    "Warren Burrell",
    "Lewis Payne",
    "Ethan Bristow",
    "Archie Baptiste",
    "Tom Bradbury",
    "Tom Lees",
    "Michael Craig",
    "Grant Horton",
    "Marcus Etherington"
   ],
   "MID": [
    "George Thomson",
    "Bryn Morris",
    "Mason Bennett",
    "Will McGowan",
    "Morgan Williams",
    "Bailey Hobson",
    "Josh Hmami",
    "Ellis Taylor",
    "Lewis Cass",
    "Ben Fox",
    "Lucas Barnes"
   ],
   "FWD": [
    "Shawn McCoulsky",
    "Jack Muldoon",
    "Rohan Vaughan",
    "Brad Dolaghan",
    "Ciaran McGuckin"
   ]
  },
  "a": 54,
  "m": 54,
  "d": 59
 },
 "MKN": {
  "n": "MK Dons",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Milton%20Keynes%20Dons%20FC%202025%20crest.svg",
  "wiki": "Milton Keynes Dons F.C.",
  "players": [
   {
    "name": "Aaron Collins",
    "pos": "FWD",
    "nat": "WAL",
    "no": 10,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Kane Wilson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Nathaniel Mendez-Laing",
    "pos": "FWD",
    "nat": "GUA",
    "no": 11,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Callum Paterson",
    "pos": "FWD",
    "nat": "SCO",
    "no": 13,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Callum Tripp",
    "pos": "MID",
    "nat": "WAL",
    "no": 34,
    "ovr": 69,
    "pot": 73,
    "age": 20
   },
   {
    "name": "Seb Stacey",
    "pos": "GK",
    "nat": "ENG",
    "no": 51,
    "ovr": 57,
    "pot": 61,
    "age": 20
   },
   {
    "name": "Will Dennis",
    "pos": "GK",
    "nat": "ENG",
    "no": 23,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "Craig MacGillivray",
    "pos": "GK",
    "nat": "SCO",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Gethin Jones",
    "pos": "DEF",
    "nat": "AUS",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Daniel Barlaser",
    "pos": "MID",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Goode",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Daniel Crowley",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alex Gilbey",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Nombe",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cohen Bramall",
    "pos": "DEF",
    "nat": "ENG",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Silvera",
    "pos": "FWD",
    "nat": "AUS",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Waller",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Barnett",
    "pos": "DEF",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Eli Campbell",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Marvin Ekpiteta",
    "pos": "DEF",
    "nat": "ENG",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ibrahim Fullah",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Wintle",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Wiles",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jay Matete",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rushian Hepburn-Murphy",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Curtis Nelson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 35,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Jack Sanders (English footballer)",
    "pos": "DEF",
    "nat": "ENG",
    "no": 32,
    "ovr": 51,
    "pot": 53,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Seb Stacey",
    "Will Dennis",
    "Craig MacGillivray"
   ],
   "DEF": [
    "Kane Wilson",
    "Gethin Jones",
    "Charlie Goode",
    "Cohen Bramall",
    "Charlie Waller",
    "Ryan Barnett",
    "Eli Campbell",
    "Marvin Ekpiteta",
    "Curtis Nelson",
    "Jack Sanders (English footballer)"
   ],
   "MID": [
    "Callum Tripp",
    "Daniel Barlaser",
    "Daniel Crowley",
    "Alex Gilbey",
    "Ibrahim Fullah",
    "Ryan Wintle",
    "Ben Wiles",
    "Jay Matete"
   ],
   "FWD": [
    "Aaron Collins",
    "Nathaniel Mendez-Laing",
    "Callum Paterson",
    "Sam Nombe",
    "Sam Silvera",
    "Rushian Hepburn-Murphy"
   ]
  },
  "a": 67,
  "m": 57,
  "d": 58
 },
 "MOR": {
  "n": "Morecambe",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Morecambe%20FC%20crest.svg",
  "wiki": "Morecambe F.C.",
  "players": [
   {
    "name": "Ruben Curley",
    "pos": "MID",
    "nat": "ENG",
    "no": 22,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Teddy Collis",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Alfie Scales",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 74,
    "pot": 78,
    "age": 20
   },
   {
    "name": "Oscar Wright",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Isaac Buckley-Ricketts",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Lewis Leigh",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Elliot Newby",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Will Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Myles Boney",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Joe Young",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Cameron Coxe",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Williams",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Liam Hogan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Baines",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Garner",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matty Daly",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Paul Lewis",
    "pos": "MID",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Taelor O'Kane",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ronnie Blois",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jake Cain",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lennon Dobson",
    "pos": "MID",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Adam Fairclough",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Elijah Vilchez",
    "pos": "MID",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Corey Goodyear",
    "pos": "MID",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Alfie Scales",
    "Myles Boney",
    "Joe Young"
   ],
   "DEF": [
    "Will Smith",
    "Cameron Coxe",
    "Ben Williams",
    "Liam Hogan",
    "Lewis Baines"
   ],
   "MID": [
    "Ruben Curley",
    "Lewis Leigh",
    "Elliot Newby",
    "Matty Daly",
    "Paul Lewis",
    "Taelor O'Kane",
    "Jake Cain",
    "Lennon Dobson",
    "Adam Fairclough",
    "Elijah Vilchez",
    "Corey Goodyear"
   ],
   "FWD": [
    "Teddy Collis",
    "Oscar Wright",
    "Isaac Buckley-Ricketts",
    "Joe Garner",
    "Ronnie Blois"
   ]
  },
  "a": 69,
  "m": 65,
  "d": 56
 },
 "NPC": {
  "n": "Newport County",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Newport%20County%20AFC%20crest.svg",
  "wiki": "Newport County A.F.C.",
  "players": [
   {
    "name": "Ciaran Brennan",
    "pos": "DEF",
    "nat": "IRL",
    "no": 6,
    "ovr": 78,
    "pot": 78,
    "age": 25
   },
   {
    "name": "Jake Turner",
    "pos": "GK",
    "nat": "ENG",
    "no": 25,
    "ovr": 78,
    "pot": 78,
    "age": 29
   },
   {
    "name": "Jordan Wright",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 73,
    "pot": 73,
    "age": 29
   },
   {
    "name": "Cameron Evans",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Kieron Evans",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Matty Jacob",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Shaquille Gwengwe",
    "pos": "FWD",
    "nat": "MWI",
    "no": 9,
    "ovr": 67,
    "pot": 67,
    "age": 25
   },
   {
    "name": "Matthew Smith",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Shaun MacDonald",
    "pos": "GK",
    "nat": "ENG",
    "no": 33,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Kyle Cameron",
    "pos": "DEF",
    "nat": "SCO",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lee Jenkins",
    "pos": "DEF",
    "nat": "WAL",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harrison Biggins",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Crole",
    "pos": "FWD",
    "nat": "WAL",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Thomas",
    "pos": "DEF",
    "nat": "WAL",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Moses Alexander-Walker",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alfie Merritt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Yahya Bamba",
    "pos": "FWD",
    "nat": "FRA",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tanatswa Nyakuhwa",
    "pos": "FWD",
    "nat": "WAL",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Cameron Norman",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Michael Adu-Poku",
    "pos": "FWD",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matt Dibley-Dias",
    "pos": "MID",
    "nat": "NZL",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Christian Doidge",
    "pos": "FWD",
    "nat": "WAL",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Keenan Patten",
    "pos": "MID",
    "nat": "WAL",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dan Sassi",
    "pos": "DEF",
    "nat": "ENG",
    "no": 34,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Cole Jarvis",
    "pos": "MID",
    "nat": "WAL",
    "no": 40,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Kion Etete",
    "pos": "FWD",
    "nat": "ENG",
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Thomas Davies",
    "pos": "DEF",
    "nat": "WAL",
    "no": 3,
    "ovr": 56,
    "pot": 58,
    "age": 33
   },
   {
    "name": "Gerard Garner",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 51,
    "pot": 53,
    "age": 25
   }
  ],
  "s": {
   "GK": [
    "Jake Turner",
    "Jordan Wright",
    "Shaun MacDonald"
   ],
   "DEF": [
    "Ciaran Brennan",
    "Cameron Evans",
    "Matty Jacob",
    "Kyle Cameron",
    "Lee Jenkins",
    "Joe Thomas",
    "Alfie Merritt",
    "Cameron Norman",
    "Dan Sassi",
    "Thomas Davies"
   ],
   "MID": [
    "Kieron Evans",
    "Matthew Smith",
    "Harrison Biggins",
    "Matt Dibley-Dias",
    "Keenan Patten",
    "Cole Jarvis"
   ],
   "FWD": [
    "Shaquille Gwengwe",
    "James Crole",
    "Moses Alexander-Walker",
    "Yahya Bamba",
    "Tanatswa Nyakuhwa",
    "Michael Adu-Poku",
    "Christian Doidge",
    "Kion Etete",
    "Gerard Garner"
   ]
  },
  "a": 57,
  "m": 59,
  "d": 65
 },
 "NCT": {
  "n": "Notts County",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Notts%20County%20Logo.svg",
  "wiki": "Notts County F.C.",
  "players": [
   {
    "name": "Ollie Cooper",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Scott Robertson",
    "pos": "MID",
    "nat": "SCO",
    "no": 20,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Callum Roberts",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Jack Evans",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Jacob Bedeau",
    "pos": "DEF",
    "nat": "GRN",
    "no": 4,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Luka Smyth",
    "pos": "FWD",
    "nat": "AUS",
    "no": 19,
    "ovr": 68,
    "pot": 68,
    "age": 25
   },
   {
    "name": "Hindolo Mustapha",
    "pos": "MID",
    "nat": "SLE",
    "no": 42,
    "ovr": 68,
    "pot": 72,
    "age": 20
   },
   {
    "name": "Harry Griffiths",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 56,
    "pot": 56,
    "age": 29
   },
   {
    "name": "James Belshaw",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "James Gibbons",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rod McDonald",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matty Platt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Max Sanders",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Daniel Kanu",
    "pos": "FWD",
    "nat": "SLE",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lucas Ness",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Darius Lipsiuc",
    "pos": "MID",
    "nat": "IRL",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dean Campbell",
    "pos": "MID",
    "nat": "SCO",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Maziar Kouhyar",
    "pos": "MID",
    "nat": "AFG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matt Palmer",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Beck-Ray Enoru",
    "pos": "MID",
    "nat": "CMR",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Luke Browne",
    "pos": "DEF",
    "nat": "IRL",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Nick Tsaroulla",
    "pos": "DEF",
    "nat": "CYP",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ishé Samuels-Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Rory Finneran",
    "pos": "MID",
    "nat": "IRL",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Macari",
    "pos": "DEF",
    "nat": "SCO",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Emile Acquah",
    "pos": "FWD",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Lee Ndlovu",
    "pos": "FWD",
    "nat": "ZIM",
    "no": 39,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Matt Baker",
    "pos": "DEF",
    "nat": "WAL",
    "no": 44,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Kameron Muir",
    "pos": "MID",
    "nat": "ENG",
    "no": 49,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Harry Griffiths",
    "James Belshaw"
   ],
   "DEF": [
    "Jacob Bedeau",
    "James Gibbons",
    "Rod McDonald",
    "Matty Platt",
    "Lucas Ness",
    "Luke Browne",
    "Nick Tsaroulla",
    "Ishé Samuels-Smith",
    "Lewis Macari",
    "Matt Baker"
   ],
   "MID": [
    "Ollie Cooper",
    "Scott Robertson",
    "Callum Roberts",
    "Jack Evans",
    "Hindolo Mustapha",
    "Max Sanders",
    "Darius Lipsiuc",
    "Dean Campbell",
    "Maziar Kouhyar",
    "Matt Palmer",
    "Beck-Ray Enoru",
    "Rory Finneran",
    "Kameron Muir"
   ],
   "FWD": [
    "Luka Smyth",
    "Daniel Kanu",
    "Emile Acquah",
    "Lee Ndlovu"
   ]
  },
  "a": 58,
  "m": 75,
  "d": 57
 },
 "PVA": {
  "n": "Port Vale",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Port%20Vale%20logo.svg",
  "wiki": "Port Vale F.C.",
  "players": [
   {
    "name": "Onel Hernández",
    "pos": "FWD",
    "nat": "CUB",
    "no": 11,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Ben Waine",
    "pos": "FWD",
    "nat": "NZL",
    "no": 19,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Matthew Craig",
    "pos": "MID",
    "nat": "SCO",
    "no": 37,
    "ovr": 64,
    "pot": 68,
    "age": 20
   },
   {
    "name": "Jackson Smith",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 62,
    "pot": 62,
    "age": 29
   },
   {
    "name": "Marko Maroši",
    "pos": "GK",
    "nat": "SVK",
    "no": 20,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Kyle John",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jaheim Headley",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jasper Moon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Connor Hall",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Byers",
    "pos": "MID",
    "nat": "SCO",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Garrity",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mo Faal",
    "pos": "FWD",
    "nat": "GAM",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kyle Dempsey",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aaron McGowan",
    "pos": "DEF",
    "nat": "ENG",
    "no": 12,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Oli Lynch",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tyreece Simpson",
    "pos": "FWD",
    "nat": "SKN",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Croasdale",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Montsma",
    "pos": "DEF",
    "nat": "NED",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Keyrol Figueroa",
    "pos": "FWD",
    "nat": "HON",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Maleace Asamoah",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Hall",
    "pos": "MID",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Max Watters",
    "pos": "FWD",
    "nat": "ENG",
    "no": 36,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Rhys Walters",
    "pos": "MID",
    "nat": "ENG",
    "no": 38,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Charlie Bussell",
    "pos": "MID",
    "nat": "ENG",
    "no": 42,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Jordan Lawrence-Gabriel",
    "pos": "DEF",
    "nat": "ENG",
    "no": 6,
    "ovr": 52,
    "pot": 54,
    "age": 26
   }
  ],
  "s": {
   "GK": [
    "Jackson Smith",
    "Marko Maroši"
   ],
   "DEF": [
    "Kyle John",
    "Jaheim Headley",
    "Jasper Moon",
    "Connor Hall",
    "Aaron McGowan",
    "Lewis Montsma",
    "Jordan Lawrence-Gabriel"
   ],
   "MID": [
    "Matthew Craig",
    "George Byers",
    "Ben Garrity",
    "Kyle Dempsey",
    "Ryan Croasdale",
    "George Hall",
    "Rhys Walters",
    "Charlie Bussell"
   ],
   "FWD": [
    "Onel Hernández",
    "Ben Waine",
    "Mo Faal",
    "Oli Lynch",
    "Tyreece Simpson",
    "Keyrol Figueroa",
    "Maleace Asamoah",
    "Max Watters"
   ]
  },
  "a": 61,
  "m": 56,
  "d": 54
 },
 "SAL": {
  "n": "Salford City",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Salford_City_F.C._new_logo.svg",
  "wiki": "Salford City F.C.",
  "players": [
   {
    "name": "Ruben Butt",
    "pos": "MID",
    "nat": "ENG",
    "no": 34,
    "ovr": 87,
    "pot": 91,
    "age": 20
   },
   {
    "name": "Ollie Turton",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Marshall Heys",
    "pos": "MID",
    "nat": "ENG",
    "no": 37,
    "ovr": 76,
    "pot": 80,
    "age": 20
   },
   {
    "name": "Kelly N'Mai",
    "pos": "MID",
    "nat": "NED",
    "no": 10,
    "ovr": 66,
    "pot": 66,
    "age": 25
   },
   {
    "name": "Elliot Bonds",
    "pos": "MID",
    "nat": "GUY",
    "no": 16,
    "ovr": 64,
    "pot": 64,
    "age": 25
   },
   {
    "name": "Brandon Cooper",
    "pos": "DEF",
    "nat": "WAL",
    "no": 15,
    "ovr": 61,
    "pot": 61,
    "age": 25
   },
   {
    "name": "Tom Myles",
    "pos": "GK",
    "nat": "ENG",
    "no": 13,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Will Norris",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Nathan Asiimwe",
    "pos": "DEF",
    "nat": "UGA",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Zach Awe",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Aimson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Michael Rose",
    "pos": "DEF",
    "nat": "SCO",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Powell",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Woodburn",
    "pos": "MID",
    "nat": "WAL",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jorge Grant",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Macaulay Langstaff",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jay Bird",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Abraham Odoh",
    "pos": "FWD",
    "nat": "ENG",
    "no": 14,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dan Scarr",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matt Butcher",
    "pos": "MID",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Graydon",
    "pos": "FWD",
    "nat": "IRL",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kallum Cesay",
    "pos": "MID",
    "nat": "SLE",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Adebola Oluwo",
    "pos": "DEF",
    "nat": "NGA",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Daniel Udoh",
    "pos": "FWD",
    "nat": "NGA",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Taylor Allen",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Luke Garbutt",
    "pos": "DEF",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kyrell Malcolm",
    "pos": "FWD",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Bruno Padovani",
    "pos": "MID",
    "nat": "ESP",
    "no": 31,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Hayden Carson",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Tom Myles",
    "Will Norris"
   ],
   "DEF": [
    "Ollie Turton",
    "Brandon Cooper",
    "Nathan Asiimwe",
    "Zach Awe",
    "Will Aimson",
    "Michael Rose",
    "Dan Scarr",
    "Adebola Oluwo",
    "Taylor Allen",
    "Luke Garbutt",
    "Hayden Carson"
   ],
   "MID": [
    "Ruben Butt",
    "Marshall Heys",
    "Kelly N'Mai",
    "Elliot Bonds",
    "Joe Powell",
    "Ben Woodburn",
    "Jorge Grant",
    "Matt Butcher",
    "Kallum Cesay",
    "Bruno Padovani"
   ],
   "FWD": [
    "Macaulay Langstaff",
    "Jay Bird",
    "Abraham Odoh",
    "Ryan Graydon",
    "Daniel Udoh",
    "Kyrell Malcolm"
   ]
  },
  "a": 54,
  "m": 69,
  "d": 61
 },
 "SWI": {
  "n": "Swindon Town",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Swindon%20Town%20FC.svg",
  "wiki": "Swindon Town F.C.",
  "players": [
   {
    "name": "Ollie Clarke",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Ollie Palmer",
    "pos": "FWD",
    "nat": "ENG",
    "no": 28,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Billy Kirkman",
    "pos": "DEF",
    "nat": "ENG",
    "no": 34,
    "ovr": 78,
    "pot": 82,
    "age": 20
   },
   {
    "name": "Joseph Hungbo",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Gavin Kilkenny",
    "pos": "MID",
    "nat": "IRL",
    "no": 4,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Danny Butterworth",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 72,
    "pot": 72,
    "age": 25
   },
   {
    "name": "Harry Smith",
    "pos": "FWD",
    "nat": "ENG",
    "no": 10,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Charlie Summers",
    "pos": "GK",
    "nat": "ENG",
    "no": 37,
    "ovr": 58,
    "pot": 62,
    "age": 20
   },
   {
    "name": "Connor Ripley",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Lewis Ward",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Mitch Clark",
    "pos": "DEF",
    "nat": "WAL",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Stephan Negru",
    "pos": "DEF",
    "nat": "MDA",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Ball",
    "pos": "MID",
    "nat": "ENG",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Nichols",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Paul Glatzel",
    "pos": "FWD",
    "nat": "GER",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Fletcher Holman",
    "pos": "FWD",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Inwood",
    "pos": "DEF",
    "nat": "NIR",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Tafazolli",
    "pos": "DEF",
    "nat": "ENG",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Debayo",
    "pos": "DEF",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Snowdon",
    "pos": "MID",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ben Middlemas",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Kaelan Majekodunmi",
    "pos": "DEF",
    "nat": "AUS",
    "no": 21,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jaylan Pearman",
    "pos": "MID",
    "nat": "AUS",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aaron Drinan",
    "pos": "FWD",
    "nat": "IRL",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Matty Virtue",
    "pos": "MID",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack Thomson",
    "pos": "MID",
    "nat": "SCO",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Dan Butler",
    "pos": "DEF",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Anthony Munda",
    "pos": "MID",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Antwoine Hackford",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joel McGregor",
    "pos": "DEF",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Charlie Summers",
    "Connor Ripley",
    "Lewis Ward"
   ],
   "DEF": [
    "Billy Kirkman",
    "Mitch Clark",
    "Stephan Negru",
    "Sam Inwood",
    "Ryan Tafazolli",
    "James Debayo",
    "Kaelan Majekodunmi",
    "Dan Butler",
    "Joel McGregor"
   ],
   "MID": [
    "Ollie Clarke",
    "Joseph Hungbo",
    "Gavin Kilkenny",
    "Danny Butterworth",
    "James Ball",
    "Joe Snowdon",
    "Ben Middlemas",
    "Jaylan Pearman",
    "Matty Virtue",
    "Jack Thomson",
    "Anthony Munda"
   ],
   "FWD": [
    "Ollie Palmer",
    "Harry Smith",
    "Tom Nichols",
    "Paul Glatzel",
    "Fletcher Holman",
    "Aaron Drinan",
    "Antwoine Hackford"
   ]
  },
  "a": 63,
  "m": 71,
  "d": 59
 },
 "TRA": {
  "n": "Tranmere Rovers",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Tranmere%20Rovers%20FC%20crest.svg",
  "wiki": "Tranmere Rovers F.C.",
  "players": [
   {
    "name": "Olly Scott",
    "pos": "DEF",
    "nat": "ENG",
    "no": 14,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Bobby Faulkner",
    "pos": "DEF",
    "nat": "ENG",
    "no": 16,
    "ovr": 75,
    "pot": 75,
    "age": 25
   },
   {
    "name": "Dylan Jones",
    "pos": "FWD",
    "nat": "ENG",
    "no": 29,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Jordan Turnbull",
    "pos": "DEF",
    "nat": "ENG",
    "no": 4,
    "ovr": 71,
    "pot": 71,
    "age": 25
   },
   {
    "name": "Jacob Slater",
    "pos": "DEF",
    "nat": "IRL",
    "no": 3,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Nathan Smith",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 62,
    "pot": 62,
    "age": 25
   },
   {
    "name": "Coniah Boyce-Clarke",
    "pos": "GK",
    "nat": "JAM",
    "no": 13,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Harrison Male",
    "pos": "GK",
    "nat": "ENG",
    "no": 12,
    "ovr": 57,
    "pot": 57,
    "age": 29
   },
   {
    "name": "Luke McGee",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Joel Senior",
    "pos": "DEF",
    "nat": "ENG",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Will Vaulks",
    "pos": "MID",
    "nat": "WAL",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Whitaker",
    "pos": "MID",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Finley",
    "pos": "MID",
    "nat": "ENG",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Joe Ironside",
    "pos": "FWD",
    "nat": "ENG",
    "no": 9,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Ince",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tom Conlon",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jordan Davies",
    "pos": "MID",
    "nat": "WAL",
    "no": 15,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Zane Okoro",
    "pos": "FWD",
    "nat": "USA",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Connor Jennings",
    "pos": "FWD",
    "nat": "ENG",
    "no": 18,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Courtney Baker-Richardson",
    "pos": "FWD",
    "nat": "ENG",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Veevers",
    "pos": "MID",
    "nat": "ENG",
    "no": 20,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lee O'Connor",
    "pos": "MID",
    "nat": "IRL",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Patrick Brough",
    "pos": "DEF",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "David Kamara",
    "pos": "FWD",
    "nat": "SLE",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Warrington",
    "pos": "MID",
    "nat": "ENG",
    "no": 25,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Plant",
    "pos": "FWD",
    "nat": "ENG",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sam Mann",
    "pos": "FWD",
    "nat": "ENG",
    "no": 27,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Jack McEvilly",
    "pos": "DEF",
    "nat": "ENG",
    "no": 28,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "George Nevett",
    "pos": "DEF",
    "nat": "WAL",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Coniah Boyce-Clarke",
    "Harrison Male",
    "Luke McGee"
   ],
   "DEF": [
    "Olly Scott",
    "Bobby Faulkner",
    "Jordan Turnbull",
    "Jacob Slater",
    "Nathan Smith",
    "Joel Senior",
    "Patrick Brough",
    "Jack McEvilly",
    "George Nevett"
   ],
   "MID": [
    "Will Vaulks",
    "Charlie Whitaker",
    "Sam Finley",
    "Tom Ince",
    "Tom Conlon",
    "Jordan Davies",
    "Charlie Veevers",
    "Lee O'Connor",
    "Lewis Warrington"
   ],
   "FWD": [
    "Dylan Jones",
    "Joe Ironside",
    "Zane Okoro",
    "Connor Jennings",
    "Courtney Baker-Richardson",
    "David Kamara",
    "James Plant",
    "Sam Mann"
   ]
  },
  "a": 59,
  "m": 54,
  "d": 72
 },
 "WSL": {
  "n": "Walsall",
  "league": "LEAGUE TWO",
  "crest": "https://en.wikipedia.org/wiki/Special:FilePath/Walsall%20FC.svg",
  "wiki": "Walsall F.C.",
  "players": [
   {
    "name": "Declan Skura",
    "pos": "DEF",
    "nat": "ENG",
    "no": 25,
    "ovr": 87,
    "pot": 87,
    "age": 25
   },
   {
    "name": "Reece Smith",
    "pos": "MID",
    "nat": "ENG",
    "no": 11,
    "ovr": 83,
    "pot": 83,
    "age": 25
   },
   {
    "name": "Roman Dixon",
    "pos": "DEF",
    "nat": "ENG",
    "no": 20,
    "ovr": 74,
    "pot": 74,
    "age": 25
   },
   {
    "name": "Andrew Dallas",
    "pos": "FWD",
    "nat": "SCO",
    "no": 9,
    "ovr": 73,
    "pot": 73,
    "age": 25
   },
   {
    "name": "Antony Evans",
    "pos": "MID",
    "nat": "ENG",
    "no": 14,
    "ovr": 70,
    "pot": 70,
    "age": 25
   },
   {
    "name": "Isaac Moore",
    "pos": "MID",
    "nat": "ENG",
    "no": 15,
    "ovr": 69,
    "pot": 69,
    "age": 25
   },
   {
    "name": "Jenson Kilroy",
    "pos": "GK",
    "nat": "ENG",
    "no": 21,
    "ovr": 59,
    "pot": 59,
    "age": 29
   },
   {
    "name": "Jed Ward",
    "pos": "GK",
    "nat": "ENG",
    "no": 1,
    "ovr": 55,
    "pot": 55,
    "age": 29
   },
   {
    "name": "Tom Wooster",
    "pos": "GK",
    "nat": "ENG",
    "no": 31,
    "ovr": 55,
    "pot": 59,
    "age": 20
   },
   {
    "name": "Rico Browne",
    "pos": "DEF",
    "nat": "SKN",
    "no": 2,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Mason Hancock",
    "pos": "DEF",
    "nat": "ENG",
    "no": 3,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Connolly",
    "pos": "DEF",
    "nat": "WAL",
    "no": 4,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harrison Burke",
    "pos": "DEF",
    "nat": "ENG",
    "no": 5,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Sven Sprangler",
    "pos": "MID",
    "nat": "AUT",
    "no": 6,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Tai Sodje",
    "pos": "FWD",
    "nat": "ENG",
    "no": 7,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Charlie Crew",
    "pos": "MID",
    "nat": "WAL",
    "no": 8,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Lewis Simper",
    "pos": "MID",
    "nat": "ENG",
    "no": 10,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ronan Maher",
    "pos": "MID",
    "nat": "IRL",
    "no": 16,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Courtney Clarke",
    "pos": "MID",
    "nat": "JAM",
    "no": 17,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Aaron Pressley",
    "pos": "FWD",
    "nat": "SCO",
    "no": 19,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Elicha Ahui",
    "pos": "DEF",
    "nat": "ENG",
    "no": 22,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Alex Pattison",
    "pos": "MID",
    "nat": "ENG",
    "no": 23,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Harry Williams",
    "pos": "DEF",
    "nat": "ENG",
    "no": 24,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Ryan Leak",
    "pos": "DEF",
    "nat": "WAL",
    "no": 26,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "James Furlong",
    "pos": "DEF",
    "nat": "IRL",
    "no": 29,
    "ovr": 54,
    "pot": 54,
    "age": 25
   },
   {
    "name": "Stan Straw",
    "pos": "DEF",
    "nat": "ENG",
    "no": 30,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Will Etheridge",
    "pos": "MID",
    "nat": "ENG",
    "no": 33,
    "ovr": 54,
    "pot": 58,
    "age": 20
   },
   {
    "name": "Albert Adomah",
    "pos": "MID",
    "nat": "GHA",
    "no": 37,
    "ovr": 54,
    "pot": 58,
    "age": 20
   }
  ],
  "s": {
   "GK": [
    "Jenson Kilroy",
    "Jed Ward",
    "Tom Wooster"
   ],
   "DEF": [
    "Declan Skura",
    "Roman Dixon",
    "Rico Browne",
    "Mason Hancock",
    "James Connolly",
    "Harrison Burke",
    "Elicha Ahui",
    "Harry Williams",
    "Ryan Leak",
    "James Furlong",
    "Stan Straw"
   ],
   "MID": [
    "Reece Smith",
    "Antony Evans",
    "Isaac Moore",
    "Sven Sprangler",
    "Charlie Crew",
    "Lewis Simper",
    "Ronan Maher",
    "Courtney Clarke",
    "Alex Pattison",
    "Will Etheridge",
    "Albert Adomah"
   ],
   "FWD": [
    "Andrew Dallas",
    "Tai Sodje",
    "Aaron Pressley"
   ]
  },
  "a": 60,
  "m": 66,
  "d": 65
 }
};
if(typeof window!=='undefined'){window.DOMESTIC_SQUADS=DOMESTIC_SQUADS;}
