/* =====================================================================
   FIFA WORLD CUP 2026 — ACTUAL TOURNAMENT DATA
   Source: en.wikipedia.org "2026 FIFA World Cup" and the twelve
   "2026 FIFA World Cup Group X" articles, retrieved 28 July 2026.
   All 72 group matches and 32 knockout matches are the real results.
   Standings are computed from the results in app.js.
   ===================================================================== */

/* iso = flagcdn code · rank = final tournament ranking (1–48)
   c1/c2 = colours used for accents */
const TEAMS = {
  /* GROUP A */
  MEX:{n:"Mexico",        iso:"mx",     g:"A", cf:"CONCACAF", r:9,  c1:"#0B6B3A", c2:"#C8102E"},
  RSA:{n:"South Africa",  iso:"za",     g:"A", cf:"CAF",      r:25, c1:"#007749", c2:"#FFB612"},
  KOR:{n:"South Korea",   iso:"kr",     g:"A", cf:"AFC",      r:34, c1:"#CD2E3A", c2:"#0047A0"},
  CZE:{n:"Czech Republic",iso:"cz",     g:"A", cf:"UEFA",     r:39, c1:"#D7141A", c2:"#11457E"},
  /* GROUP B */
  SUI:{n:"Switzerland",   iso:"ch",     g:"B", cf:"UEFA",     r:7,  c1:"#D52B1E", c2:"#FFFFFF"},
  CAN:{n:"Canada",        iso:"ca",     g:"B", cf:"CONCACAF", r:14, c1:"#D80621", c2:"#2B2B2B"},
  BIH:{n:"Bosnia & Herz.",iso:"ba",     g:"B", cf:"UEFA",     r:29, c1:"#002F6C", c2:"#FECB00"},
  QAT:{n:"Qatar",         iso:"qa",     g:"B", cf:"AFC",      r:41, c1:"#8A1538", c2:"#FFFFFF"},
  /* GROUP C */
  MAR:{n:"Morocco",       iso:"ma",     g:"C", cf:"CAF",      r:7,  c1:"#C1272D", c2:"#006233"},
  BRA:{n:"Brazil",        iso:"br",     g:"C", cf:"CONMEBOL", r:11, c1:"#009C3B", c2:"#FFDF00"},
  SCO:{n:"Scotland",      iso:"gb-sct", g:"C", cf:"UEFA",     r:36, c1:"#0065BD", c2:"#FFFFFF"},
  HAI:{n:"Haiti",         iso:"ht",     g:"C", cf:"CONCACAF", r:45, c1:"#00209F", c2:"#D21034"},
  /* GROUP D */
  USA:{n:"United States", iso:"us",     g:"D", cf:"CONCACAF", r:12, c1:"#0A3161", c2:"#B31942"},
  PAR:{n:"Paraguay",      iso:"py",     g:"D", cf:"CONMEBOL", r:16, c1:"#D52B1E", c2:"#0038A8"},
  AUS:{n:"Australia",     iso:"au",     g:"D", cf:"AFC",      r:22, c1:"#00843D", c2:"#FFCD00"},
  TUR:{n:"Türkiye",       iso:"tr",     g:"D", cf:"UEFA",     r:35, c1:"#E30A17", c2:"#FFFFFF"},
  /* GROUP E */
  GER:{n:"Germany",       iso:"de",     g:"E", cf:"UEFA",     r:18, c1:"#1A1A1A", c2:"#DD0000"},
  CIV:{n:"Ivory Coast",   iso:"ci",     g:"E", cf:"CAF",      r:19, c1:"#F77F00", c2:"#009E60"},
  ECU:{n:"Ecuador",       iso:"ec",     g:"E", cf:"CONMEBOL", r:25, c1:"#FFDD00", c2:"#034EA2"},
  CUR:{n:"Curaçao",       iso:"cw",     g:"E", cf:"CONCACAF", r:42, c1:"#002B7F", c2:"#F9E814"},
  /* GROUP F */
  NED:{n:"Netherlands",   iso:"nl",     g:"F", cf:"UEFA",     r:17, c1:"#F36C21", c2:"#21468B"},
  JPN:{n:"Japan",         iso:"jp",     g:"F", cf:"AFC",      r:21, c1:"#0B1F5C", c2:"#BC002D"},
  SWE:{n:"Sweden",        iso:"se",     g:"F", cf:"UEFA",     r:27, c1:"#006AA7", c2:"#FECC00"},
  TUN:{n:"Tunisia",       iso:"tn",     g:"F", cf:"CAF",      r:47, c1:"#E70013", c2:"#FFFFFF"},
  /* GROUP G */
  BEL:{n:"Belgium",       iso:"be",     g:"G", cf:"UEFA",     r:6,  c1:"#ED2939", c2:"#FDDA24"},
  EGY:{n:"Egypt",         iso:"eg",     g:"G", cf:"CAF",      r:15, c1:"#CE1126", c2:"#1A1A1A"},
  IRN:{n:"Iran",          iso:"ir",     g:"G", cf:"AFC",      r:33, c1:"#239F40", c2:"#DA0000"},
  NZL:{n:"New Zealand",   iso:"nz",     g:"G", cf:"OFC",      r:40, c1:"#1A1A1A", c2:"#FFFFFF"},
  /* GROUP H */
  ESP:{n:"Spain",         iso:"es",     g:"H", cf:"UEFA",     r:1,  c1:"#AA151B", c2:"#F1BF00"},
  URU:{n:"Uruguay",       iso:"uy",     g:"H", cf:"CONMEBOL", r:37, c1:"#0038A8", c2:"#F5D000"},
  KSA:{n:"Saudi Arabia",  iso:"sa",     g:"H", cf:"AFC",      r:38, c1:"#006C35", c2:"#FFFFFF"},
  CPV:{n:"Cape Verde",    iso:"cv",     g:"H", cf:"CAF",      r:32, c1:"#003893", c2:"#CF2027"},
  /* GROUP I */
  FRA:{n:"France",        iso:"fr",     g:"I", cf:"UEFA",     r:4,  c1:"#002395", c2:"#ED2939"},
  NOR:{n:"Norway",        iso:"no",     g:"I", cf:"UEFA",     r:5,  c1:"#BA0C2F", c2:"#00205B"},
  SEN:{n:"Senegal",       iso:"sn",     g:"I", cf:"CAF",      r:31, c1:"#00853F", c2:"#FDEF42"},
  IRQ:{n:"Iraq",          iso:"iq",     g:"I", cf:"AFC",      r:48, c1:"#CE1126", c2:"#007A3D"},
  /* GROUP J */
  ARG:{n:"Argentina",     iso:"ar",     g:"J", cf:"CONMEBOL", r:2,  c1:"#6CACE4", c2:"#F6B40E"},
  AUT:{n:"Austria",       iso:"at",     g:"J", cf:"UEFA",     r:28, c1:"#ED2939", c2:"#FFFFFF"},
  ALG:{n:"Algeria",       iso:"dz",     g:"J", cf:"CAF",      r:30, c1:"#006233", c2:"#D21034"},
  JOR:{n:"Jordan",        iso:"jo",     g:"J", cf:"AFC",      r:44, c1:"#007A3D", c2:"#CE1126"},
  /* GROUP K */
  COL:{n:"Colombia",      iso:"co",     g:"K", cf:"CONMEBOL", r:10, c1:"#FCD116", c2:"#003893"},
  POR:{n:"Portugal",      iso:"pt",     g:"K", cf:"UEFA",     r:13, c1:"#006600", c2:"#FF0000"},
  COD:{n:"DR Congo",      iso:"cd",     g:"K", cf:"CAF",      r:23, c1:"#007FFF", c2:"#F7D618"},
  UZB:{n:"Uzbekistan",    iso:"uz",     g:"K", cf:"AFC",      r:46, c1:"#0099B5", c2:"#1EB53A"},
  /* GROUP L */
  ENG:{n:"England",       iso:"gb-eng", g:"L", cf:"UEFA",     r:3,  c1:"#CE1124", c2:"#001489"},
  CRO:{n:"Croatia",       iso:"hr",     g:"L", cf:"UEFA",     r:20, c1:"#C8102E", c2:"#12137A"},
  GHA:{n:"Ghana",         iso:"gh",     g:"L", cf:"CAF",      r:24, c1:"#006B3F", c2:"#FCD116"},
  PAN:{n:"Panama",        iso:"pa",     g:"L", cf:"CONCACAF", r:43, c1:"#005293", c2:"#DA121A"}
};

const VENUES = {
  NYC:["MetLife Stadium","New York / New Jersey"], DAL:["AT&T Stadium","Dallas"],
  ATL:["Mercedes-Benz Stadium","Atlanta"],         LA:["SoFi Stadium","Los Angeles"],
  MIA:["Hard Rock Stadium","Miami"],               KC:["Arrowhead Stadium","Kansas City"],
  HOU:["NRG Stadium","Houston"],                   PHI:["Lincoln Financial Field","Philadelphia"],
  SEA:["Lumen Field","Seattle"],                   SF:["Levi's Stadium","San Francisco Bay Area"],
  BOS:["Gillette Stadium","Boston"],               MEX:["Estadio Azteca","Mexico City"],
  GDL:["Estadio Akron","Guadalajara"],             MTY:["Estadio BBVA","Monterrey"],
  TOR:["BMO Field","Toronto"],                     VAN:["BC Place","Vancouver"]
};

/* ---------------------------------------------------------------------
   GROUP STAGE — all 72 matches
   [matchday, home, homeGoals, away, awayGoals, venue, date]
   --------------------------------------------------------------------- */
const GROUP_MATCHES = {
  A:[[1,"MEX",2,"RSA",0,"MEX","11 JUN"],
     [1,"KOR",2,"CZE",1,"GDL","11 JUN"],
     [2,"CZE",1,"RSA",1,"ATL","18 JUN"],
     [2,"MEX",1,"KOR",0,"GDL","18 JUN"],
     [3,"CZE",0,"MEX",3,"MEX","24 JUN"],
     [3,"RSA",1,"KOR",0,"MTY","24 JUN"]],
  B:[[1,"CAN",1,"BIH",1,"TOR","12 JUN"],
     [1,"QAT",1,"SUI",1,"SF","13 JUN"],
     [2,"SUI",4,"BIH",1,"LA","18 JUN"],
     [2,"CAN",6,"QAT",0,"VAN","18 JUN"],
     [3,"SUI",2,"CAN",1,"VAN","24 JUN"],
     [3,"BIH",3,"QAT",1,"SEA","24 JUN"]],
  C:[[1,"BRA",1,"MAR",1,"NYC","13 JUN"],
     [1,"HAI",0,"SCO",1,"BOS","13 JUN"],
     [2,"SCO",0,"MAR",1,"BOS","19 JUN"],
     [2,"BRA",3,"HAI",0,"PHI","19 JUN"],
     [3,"SCO",0,"BRA",3,"MIA","24 JUN"],
     [3,"MAR",4,"HAI",2,"ATL","24 JUN"]],
  D:[[1,"USA",4,"PAR",1,"LA","12 JUN"],
     [1,"AUS",2,"TUR",0,"VAN","13 JUN"],
     [2,"USA",2,"AUS",0,"SEA","19 JUN"],
     [2,"TUR",0,"PAR",1,"SF","19 JUN"],
     [3,"TUR",3,"USA",2,"LA","25 JUN"],
     [3,"PAR",0,"AUS",0,"SF","25 JUN"]],
  E:[[1,"GER",7,"CUR",1,"HOU","14 JUN"],
     [1,"CIV",1,"ECU",0,"PHI","14 JUN"],
     [2,"GER",2,"CIV",1,"TOR","20 JUN"],
     [2,"ECU",0,"CUR",0,"KC","20 JUN"],
     [3,"CUR",0,"CIV",2,"PHI","25 JUN"],
     [3,"ECU",2,"GER",1,"NYC","25 JUN"]],
  F:[[1,"NED",2,"JPN",2,"DAL","14 JUN"],
     [1,"SWE",5,"TUN",1,"MTY","14 JUN"],
     [2,"NED",5,"SWE",1,"HOU","20 JUN"],
     [2,"TUN",0,"JPN",4,"MTY","20 JUN"],
     [3,"JPN",1,"SWE",1,"DAL","25 JUN"],
     [3,"TUN",1,"NED",3,"KC","25 JUN"]],
  G:[[1,"BEL",1,"EGY",1,"SEA","15 JUN"],
     [1,"IRN",2,"NZL",2,"LA","15 JUN"],
     [2,"BEL",0,"IRN",0,"LA","21 JUN"],
     [2,"NZL",1,"EGY",3,"VAN","21 JUN"],
     [3,"EGY",1,"IRN",1,"SEA","26 JUN"],
     [3,"NZL",1,"BEL",5,"VAN","26 JUN"]],
  H:[[1,"ESP",0,"CPV",0,"ATL","15 JUN"],
     [1,"KSA",1,"URU",1,"MIA","15 JUN"],
     [2,"ESP",4,"KSA",0,"ATL","21 JUN"],
     [2,"URU",2,"CPV",2,"MIA","21 JUN"],
     [3,"CPV",0,"KSA",0,"HOU","26 JUN"],
     [3,"URU",0,"ESP",1,"GDL","26 JUN"]],
  I:[[1,"FRA",3,"SEN",1,"NYC","16 JUN"],
     [1,"IRQ",1,"NOR",4,"BOS","16 JUN"],
     [2,"FRA",3,"IRQ",0,"PHI","22 JUN"],
     [2,"NOR",3,"SEN",2,"NYC","22 JUN"],
     [3,"NOR",1,"FRA",4,"BOS","26 JUN"],
     [3,"SEN",5,"IRQ",0,"TOR","26 JUN"]],
  J:[[1,"ARG",3,"ALG",0,"KC","16 JUN"],
     [1,"AUT",3,"JOR",1,"SF","16 JUN"],
     [2,"ARG",2,"AUT",0,"DAL","22 JUN"],
     [2,"JOR",1,"ALG",2,"SF","22 JUN"],
     [3,"ALG",3,"AUT",3,"KC","27 JUN"],
     [3,"JOR",1,"ARG",3,"DAL","27 JUN"]],
  K:[[1,"POR",1,"COD",1,"HOU","17 JUN"],
     [1,"UZB",1,"COL",3,"MEX","17 JUN"],
     [2,"POR",5,"UZB",0,"HOU","23 JUN"],
     [2,"COL",1,"COD",0,"GDL","23 JUN"],
     [3,"COL",0,"POR",0,"MIA","27 JUN"],
     [3,"COD",3,"UZB",1,"ATL","27 JUN"]],
  L:[[1,"ENG",4,"CRO",2,"DAL","17 JUN"],
     [1,"GHA",1,"PAN",0,"TOR","17 JUN"],
     [2,"ENG",0,"GHA",0,"BOS","23 JUN"],
     [2,"PAN",0,"CRO",1,"TOR","23 JUN"],
     [3,"PAN",0,"ENG",2,"NYC","27 JUN"],
     [3,"CRO",2,"GHA",1,"PHI","27 JUN"]]
};

/* ---------------------------------------------------------------------
   KNOCKOUT STAGE — [id, home, hg, away, ag, venue, date, note]
   Rounds are ordered so that matches 2n-1 and 2n feed the next round.
   The first half of each round is Spain's side of the draw.
   --------------------------------------------------------------------- */
const BRACKET = {
  R32:[
    ["r32-1","GER",1,"PAR",1,"BOS","29 JUN","3–4 pens"],
    ["r32-2","FRA",3,"SWE",0,"NYC","30 JUN"],
    ["r32-3","RSA",0,"CAN",1,"LA","28 JUN"],
    ["r32-4","NED",1,"MAR",1,"MTY","29 JUN","2–3 pens"],
    ["r32-5","POR",2,"CRO",1,"TOR","2 JUL"],
    ["r32-6","ESP",3,"AUT",0,"LA","2 JUL"],
    ["r32-7","USA",2,"BIH",0,"SF","1 JUL"],
    ["r32-8","BEL",3,"SEN",2,"SEA","1 JUL","AET"],
    ["r32-9","BRA",2,"JPN",1,"HOU","29 JUN"],
    ["r32-10","CIV",1,"NOR",2,"DAL","30 JUN"],
    ["r32-11","MEX",2,"ECU",0,"MEX","30 JUN"],
    ["r32-12","ENG",2,"COD",1,"ATL","1 JUL"],
    ["r32-13","ARG",3,"CPV",2,"MIA","3 JUL","AET"],
    ["r32-14","AUS",1,"EGY",1,"DAL","3 JUL","2–4 pens"],
    ["r32-15","SUI",2,"ALG",0,"VAN","2 JUL"],
    ["r32-16","COL",1,"GHA",0,"KC","3 JUL"]
  ],
  R16:[
    ["r16-1","PAR",0,"FRA",1,"PHI","4 JUL"],
    ["r16-2","CAN",0,"MAR",3,"HOU","4 JUL"],
    ["r16-3","POR",0,"ESP",1,"DAL","6 JUL"],
    ["r16-4","USA",1,"BEL",4,"SEA","6 JUL"],
    ["r16-5","BRA",1,"NOR",2,"NYC","5 JUL"],
    ["r16-6","MEX",2,"ENG",3,"MEX","5 JUL"],
    ["r16-7","ARG",3,"EGY",2,"ATL","7 JUL"],
    ["r16-8","SUI",0,"COL",0,"VAN","7 JUL","4–3 pens"]
  ],
  QF:[
    ["qf-1","FRA",2,"MAR",0,"BOS","9 JUL"],
    ["qf-2","ESP",2,"BEL",1,"LA","10 JUL"],
    ["qf-3","NOR",1,"ENG",2,"MIA","11 JUL","AET"],
    ["qf-4","ARG",3,"SUI",1,"KC","11 JUL","AET"]
  ],
  SF:[
    ["sf-1","FRA",0,"ESP",2,"DAL","14 JUL"],
    ["sf-2","ENG",1,"ARG",2,"ATL","15 JUL"]
  ],
  TP:[["tp-1","FRA",4,"ENG",6,"MIA","18 JUL"]],
  F: [["f-1","ESP",1,"ARG",0,"NYC","19 JUL","AET"]]
};

const CHAMPION = "ESP";
const RUNNER_UP = "ARG";

/* Official awards */
const AWARDS = [
  {t:"Golden Ball",  p:"Rodri",          c:"ESP", d:"Best player of the tournament"},
  {t:"Golden Boot",  p:"Kylian Mbappé",  c:"FRA", d:"10 goals"},
  {t:"Golden Glove", p:"Unai Simón",     c:"ESP", d:"Best goalkeeper"},
  {t:"Young Player", p:"Pau Cubarsí",    c:"ESP", d:"Best player aged 21 or under"}
];

/* Top scorers */
const SCORERS = [
  ["Kylian Mbappé","FRA",10],["Lionel Messi","ARG",8],["Jude Bellingham","ENG",7],
  ["Erling Haaland","NOR",7],["Harry Kane","ENG",6],["Ousmane Dembélé","FRA",6],
  ["Mikel Oyarzabal","ESP",5],["Vinícius Júnior","BRA",4],["Ismaïla Sarr","SEN",4]
];

const TOURNAMENT = { goals:308, matches:104 };

/* ---------------------------------------------------------------------
   Wikipedia title overrides — names that hit a disambiguation page or a
   different person. Each was verified to return the correct player.
   --------------------------------------------------------------------- */
const WIKI = {
  "Luis Ángel Malagón":"Luis Malagón",
  "Johan Vásquez":"Johan Vásquez (footballer, born 1998)",
  "Jorge Sánchez":"Jorge Sánchez (footballer, born 1997)",
  "Luis Chávez":"Luis Chávez (footballer)",
  "Alexis Vega":"Alexis Vega (Mexican footballer)",
  "Roberto Lopes":"Pico Lopes",
  "Roderick Miller":"Roderick Miller (footballer)",
  "Eric Davis":"Eric Davis (Panamanian footballer)",
  "José Fajardo":"José Fajardo (footballer)",
  "Ismael Díaz":"Ismael Díaz (footballer, born 1997)",
  "Rodri":"Rodri (footballer, born 1996)",
  "Daniel Muñoz":"Daniel Muñoz (footballer)",
  "Jhon Arias":"Jhon Arias (footballer)",
  "Luis Díaz":"Luis Díaz (footballer, born 1997)",
  "Mostafa Mohamed":"Mostafa Mohamed (footballer)",
  "Gideon Mensah":"Gideon Mensah (footballer, born 1998)",
  "Manuel Ugarte":"Manuel Ugarte (footballer)",
  "Matt Turner":"Matt Turner (soccer)",
  "Chris Richards":"Chris Richards (soccer)",
  "Jack Hendry":"Jack Hendry (footballer, born 1995)",
  "Alex Christian":"Alex Junior Christian",
  "Daniel Schmidt":"Daniel Schmidt (footballer)",
  "Hiroki Itō":"Hiroki Itō (footballer, born 1999)",
  "Juan Cáceres":"Juan José Cáceres",
  "Julio Enciso":"Julio Enciso (footballer, born 2004)",
  "Joe Bell":"Joe Bell (footballer)",
  "Chris Wood":"Chris Wood (footballer, born 1991)",
  "Ali Abdi":"Ali Abdi (footballer)",
  "Marquinhos":"Marquinhos",
  "Ibrahim Sangaré":"Ibrahim Sangaré (Ivorian footballer)",
  "Nuno Mendes":"Nuno Mendes (footballer, born 2002)",
  "Kim Min-jae":"Kim Min-jae (footballer)",
  "Baek Seung-ho":"Paik Seung-ho",
  "Alan Franco":"Alan Franco (footballer, born 1998)",
  "Pedro Miguel":"Pedro Miguel (footballer)",
  "Aleksandar Pavlović":"Aleksandar Pavlović (footballer)",
  "Hussein Ali":"Hussein Ali (footballer, born 2002)",
  "Trezeguet":"Mahmoud Hassan (footballer, born 1994)",
  "Ali Jasim":"Ali Jasim Elaibi",
  "Robin Olsen":"Robin Olsen (footballer)",
  "David Zima":"David Zima (footballer)"
};

/* Card names that don't follow the surname rule */
const DISPLAY = {
  "Vinícius Júnior":"Vini Jr.",
  "Wesley França":"Wesley",
  "Gabriel Magalhães":"Gabriel",
  "Bilal El Khannouss":"El Khannouss"
};

const SQUADS = {};
