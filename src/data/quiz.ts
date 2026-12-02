import { getDestination } from "./destinations";
export interface Question {
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
}
const questionSlugs = [
  "zagreb",
  "karlovac",
  "plitvice",
  "zadar",
  "sibenik",
  "split",
  "trogir",
  "makarska",
  "dubrovnik",
  "hvar",
  "rijeka",
  "opatija",
  "pula",
  "rovinj",
  "porec",
  "varazdin",
  "osijek",
  "vukovar",
  "krka",
  "kornati",
];
export const levelSlugs = [
  "vukovar",
  "osijek",
  "varazdin",
  "zagreb",
  "karlovac",
  "plitvice",
  "rijeka",
  "opatija",
  "pula",
  "rovinj",
  "porec",
  "zadar",
  "kornati",
  "sibenik",
  "krka",
  "trogir",
  "split",
  "hvar",
  "makarska",
  "dubrovnik",
];
// First answer is authored as the correct fact; display ordering rotates per question.
const raw: [string, string, string, string, string, string][][] = [
  [
    [
      "Koji je zagrebački trg nazvan po hrvatskom banu?",
      "Trg bana Jelačića",
      "Peristil",
      "Kačićev trg",
      "Forum",
      "Trg bana Josipa Jelačića središnji je zagrebački trg.",
    ],
    [
      "Kako se zove planina iznad Zagreba?",
      "Medvednica",
      "Biokovo",
      "Dinara",
      "Učka",
      "Medvednica i vrh Sljeme nalaze se sjeverno od Zagreba.",
    ],
    [
      "Kada je osnovana biskupija na Kaptolu?",
      "1094.",
      "1242.",
      "1850.",
      "1579.",
      "Osnutak zagrebačke biskupije 1094. važan je događaj gradske povijesti.",
    ],
  ],
  [
    [
      "Koje je godine osnovan Karlovac?",
      "1579.",
      "1094.",
      "1667.",
      "1949.",
      "Karlovac je osnovan 1579. kao planski građena utvrda.",
    ],
    [
      "Kakav oblik ima povijesna jezgra Karlovca?",
      "Zvijezde",
      "Kruga",
      "Trokuta",
      "Spirale",
      "Karlovačka Zvijezda renesansna je utvrda sa šest krakova.",
    ],
    [
      "Kako se zove karlovački slatkovodni akvarij?",
      "Aquatika",
      "Apoksiomen",
      "Burnum",
      "Eufrazijana",
      "Aquatika predstavlja slatkovodni život hrvatskih rijeka.",
    ],
  ],
  [
    [
      "Koliko glavnih jezera čini Plitvička jezera?",
      "16",
      "8",
      "12",
      "24",
      "Park je poznat po 16 imenovanih jezera.",
    ],
    [
      "Koje je najveće plitvičko jezero?",
      "Kozjak",
      "Mir",
      "Vransko jezero",
      "Visovac",
      "Kozjak je najveće jezero sustava.",
    ],
    [
      "Je li kupanje u plitvičkim jezerima dopušteno?",
      "Ne, radi zaštite ekosustava",
      "Da, posvuda",
      "Samo noću",
      "Samo zimi",
      "Kupanje nije dopušteno radi očuvanja osjetljivog prirodnog sustava.",
    ],
  ],
  [
    [
      "Koja zadarska instalacija stvara zvuk djelovanjem valova?",
      "Morske orgulje",
      "Pozdrav Suncu",
      "Forum",
      "Gradska straža",
      "Valovi potiskuju zrak kroz cijevi Morskih orgulja.",
    ],
    [
      "Koji je svetac povezan s poznatom zadarskom predromaničkom crkvom?",
      "Sveti Donat",
      "Sveti Vlaho",
      "Sveti Duje",
      "Sveti Lovro",
      "Crkva svetog Donata nalazi se uz rimski Forum.",
    ],
    [
      "Tko je projektirao Morske orgulje?",
      "Nikola Bašić",
      "Juraj Dalmatinac",
      "Ivan Meštrović",
      "Herman Bollé",
      "Arhitekt Nikola Bašić autor je Morskih orgulja i Pozdrava Suncu.",
    ],
  ],
  [
    [
      "Kome je posvećena šibenska katedrala?",
      "Svetom Jakovu",
      "Svetom Marku",
      "Svetom Vlahu",
      "Svetom Duji",
      "Katedrala svetog Jakova nalazi se na UNESCO-ovu popisu.",
    ],
    [
      "Koji je majstor radio na šibenskoj katedrali?",
      "Juraj Dalmatinac",
      "Herman Bollé",
      "Nikola Tesla",
      "Ante Premužić",
      "Juraj Dalmatinac jedan je od ključnih graditelja katedrale.",
    ],
    [
      "Koja morska tvrđava čuva ulaz u šibenski kanal?",
      "Svetog Nikole",
      "Kamerlengo",
      "Lovrijenac",
      "Fortica",
      "Tvrđava svetog Nikole stoji na ulazu u kanal svetog Ante.",
    ],
  ],
  [
    [
      "Koji je rimski car dao sagraditi splitsku palaču?",
      "Dioklecijan",
      "August",
      "Neron",
      "Trajan",
      "Dioklecijanova palača izgrađena je na prijelazu iz 3. u 4. stoljeće.",
    ],
    [
      "Kako se zove šumoviti poluotok u Splitu?",
      "Marjan",
      "Srđ",
      "Zavižan",
      "Trsat",
      "Marjan je splitska park-šuma i omiljeno izletište.",
    ],
    [
      "Što je izvorno bila katedrala svetog Duje?",
      "Dioklecijanov mauzolej",
      "Grčko kazalište",
      "Mletačka palača",
      "Rimski akvadukt",
      "Dioklecijanov mauzolej kasnije je preuređen u katedralu.",
    ],
  ],
  [
    [
      "Koji je majstor izradio poznati trogirski portal?",
      "Radovan",
      "Eufrazije",
      "Dioklecijan",
      "Premužić",
      "Radovanov portal na katedrali svetog Lovre potječe iz 1240.",
    ],
    [
      "Kako se zove utvrda na trogirskoj rivi?",
      "Kamerlengo",
      "Lovrijenac",
      "Tureta",
      "Dubovac",
      "Kamerlengo je mletačka utvrda na zapadnom kraju jezgre.",
    ],
    [
      "Na kojem se otoku nalazi dio Trogira povezan mostovima?",
      "Čiovo",
      "Vis",
      "Cres",
      "Mljet",
      "Čiovo je mostovima povezano s trogirskom jezgrom i kopnom.",
    ],
  ],
  [
    [
      "Koja planina dominira iznad Makarske?",
      "Biokovo",
      "Medvednica",
      "Risnjak",
      "Papuk",
      "Biokovo se strmo uzdiže iznad Makarske rivijere.",
    ],
    [
      "Čemu je posvećen Malakološki muzej?",
      "Školjkama",
      "Vlakovima",
      "Mačevima",
      "Vinima",
      "Malakologija proučava mekušce; makarski muzej čuva zbirku školjaka.",
    ],
    [
      "Kako se zove tradicionalna makarska torta?",
      "Makarana",
      "Rozata",
      "Kremšnita",
      "Paprenjak",
      "Makarana je tradicionalna torta s bademima.",
    ],
  ],
  [
    [
      "Koji je svetac zaštitnik Dubrovnika?",
      "Sveti Vlaho",
      "Sveti Donat",
      "Sveti Duje",
      "Sveti Marko",
      "Festa svetog Vlaha važan je dio dubrovačke tradicije.",
    ],
    [
      "Kako se zove glavna dubrovačka ulica?",
      "Stradun",
      "Korzo",
      "Decumanus",
      "Grisia",
      "Stradun, odnosno Placa, povezuje glavne ulaze u staru jezgru.",
    ],
    [
      "Koje je godine Dubrovnik pogodio veliki potres?",
      "1667.",
      "1579.",
      "1094.",
      "1884.",
      "Veliki potres 1667. snažno je promijenio grad.",
    ],
  ],
  [
    [
      "Kako se zvala grčka kolonija na području Staroga Grada?",
      "Pharos",
      "Issa",
      "Mursa",
      "Iader",
      "Pharos je osnovan 384. prije Krista.",
    ],
    [
      "Koje je tradicionalno hvarsko riblje jelo?",
      "Gregada",
      "Fiš paprikaš",
      "Čobanac",
      "Arambaši",
      "Gregada se priprema od ribe, krumpira i drugih mediteranskih sastojaka.",
    ],
    [
      "Koje je godine otvoreno povijesno hvarsko kazalište?",
      "1612.",
      "1884.",
      "1949.",
      "1240.",
      "Hvarsko kazalište otvoreno je 1612. u Arsenalu.",
    ],
  ],
  [
    [
      "Kako se zove glavna riječka šetnica?",
      "Korzo",
      "Stradun",
      "Grisia",
      "Decumanus",
      "Korzo je središnja riječka gradska šetnica.",
    ],
    [
      "Koje je godine Rijeka bila Europska prijestolnica kulture?",
      "2020.",
      "2010.",
      "1997.",
      "1979.",
      "Rijeka je titulu nosila 2020. godine.",
    ],
    [
      "Koja se gradina nalazi iznad Rijeke?",
      "Trsatska",
      "Motovunska",
      "Kninska",
      "Omiška",
      "Trsatska gradina jedan je od glavnih riječkih vidikovaca.",
    ],
  ],
  [
    [
      "Kako se zove poznata opatijska šetnica uz more?",
      "Lungomare",
      "Decumanus",
      "Stradun",
      "Parenzana",
      "Lungomare povezuje mjesta opatijske rivijere.",
    ],
    [
      "Koja vila označava početak razvoja opatijskog turizma?",
      "Villa Angiolina",
      "Dvorac Eltz",
      "Palača Ćipiko",
      "Knežev dvor",
      "Villa Angiolina iz 1844. ključna je u turističkoj povijesti Opatije.",
    ],
    [
      "Koje je godine otvoren Hotel Kvarner?",
      "1884.",
      "1612.",
      "1094.",
      "1960.",
      "Hotel Kvarner otvoren je 1884. godine.",
    ],
  ],
  [
    [
      "Što je pulska Arena?",
      "Rimski amfiteatar",
      "Srednjovjekovna katedrala",
      "Grčko svetište",
      "Mletačka palača",
      "Arena je jedan od najpoznatijih rimskih amfiteatara.",
    ],
    [
      "Koji se hram nalazi na pulskom Forumu?",
      "Augustov hram",
      "Hram svetog Vlaha",
      "Eufrazijev hram",
      "Jurjev hram",
      "Augustov hram sačuvan je rimski spomenik na Forumu.",
    ],
    [
      "Čija je glavna ratna luka Pula postala u 19. stoljeću?",
      "Austro-Ugarske",
      "Dubrovačke Republike",
      "Grčke",
      "Švedske",
      "Pula je bila glavna ratna luka Austro-Ugarske Monarhije.",
    ],
  ],
  [
    [
      "Koja crkva dominira starom jezgrom Rovinja?",
      "Svete Eufemije",
      "Svetog Donata",
      "Svetog Duje",
      "Svetog Jakova",
      "Crkva svete Eufemije i njezin zvonik dominiraju panoramom.",
    ],
    [
      "Kako se zove tradicionalna rovinjska brodica?",
      "Batana",
      "Falkuša",
      "Gondola",
      "Karavela",
      "Batana je drvena brodica ravnog dna.",
    ],
    [
      "Što je rovinjska povijesna jezgra bila prije spajanja s kopnom?",
      "Otok",
      "Poluotok na rijeci",
      "Planinski vrh",
      "Pješčana dina",
      "Rovinjski otok u 18. stoljeću spojen je s kopnom.",
    ],
  ],
  [
    [
      "Po čemu je poznata Eufrazijeva bazilika?",
      "Bizantskim mozaicima",
      "Rimskim gladijatorima",
      "Morskim orguljama",
      "Glagoljaškom zvoniku",
      "Bazilika čuva vrijedne ranobizantske mozaike.",
    ],
    [
      "Iz kojeg stoljeća potječe Eufrazijeva bazilika?",
      "6. stoljeća",
      "1. stoljeća",
      "15. stoljeća",
      "19. stoljeća",
      "Episkopalni kompleks izgrađen je u 6. stoljeću.",
    ],
    [
      "Kako se zove glavna antička ulica porečke jezgre?",
      "Decumanus",
      "Stradun",
      "Korzo",
      "Grisia",
      "Porečka jezgra i dalje čuva antički raspored ulica.",
    ],
  ],
  [
    [
      "Koji je arhitektonski stil posebno povezan s Varaždinom?",
      "Barok",
      "Brutalizam",
      "Gotika isključivo",
      "Art déco isključivo",
      "Varaždin je poznat po baroknim palačama i crkvama.",
    ],
    [
      "Kako se zove poznati varaždinski ulični festival?",
      "Špancirfest",
      "Moreška",
      "Alka",
      "Sudamja",
      "Špancirfest se održava u varaždinskoj jezgri.",
    ],
    [
      "Koja je godina velikog varaždinskog požara?",
      "1776.",
      "1667.",
      "1242.",
      "1999.",
      "Požar 1776. prekinuo je varaždinsko razdoblje političke važnosti.",
    ],
  ],
  [
    [
      "Koja rijeka prolazi kroz Osijek?",
      "Drava",
      "Sava",
      "Cetina",
      "Krka",
      "Osijek se nalazi na Dravi.",
    ],
    [
      "Kako se zove barokna osječka jezgra?",
      "Tvrđa",
      "Zvijezda",
      "Peristil",
      "Kamerlengo",
      "Tvrđa je barokni utvrđeni dio Osijeka.",
    ],
    [
      "Kako se zvao rimski grad na području Osijeka?",
      "Mursa",
      "Iader",
      "Issa",
      "Pharos",
      "Rimska Mursa nalazila se na području današnjeg Osijeka.",
    ],
  ],
  [
    [
      "Na kojoj se velikoj rijeci nalazi Vukovar?",
      "Dunavu",
      "Dravi",
      "Cetini",
      "Korani",
      "Vukovar je grad na Dunavu.",
    ],
    [
      "Koja je prapovijesna kultura povezana s Vukovarom?",
      "Vučedolska",
      "Minojska",
      "Majanska",
      "Inka",
      "Vučedolska kultura razvijala se uz Dunav.",
    ],
    [
      "U kojem je dvorcu Gradski muzej Vukovar?",
      "Eltz",
      "Trakošćan",
      "Kamerlengo",
      "Dubovac",
      "Dvorac Eltz dom je Gradskog muzeja Vukovar.",
    ],
  ],
  [
    [
      "Kako se zove najpoznatiji sustav slapova u NP Krka?",
      "Skradinski buk",
      "Veliki slap",
      "Zlatni rat",
      "Stiniva",
      "Skradinski buk jedan je od najposjećenijih lokaliteta parka.",
    ],
    [
      "Koji se otočić sa samostanom nalazi na Krki?",
      "Visovac",
      "Lokrum",
      "Biševo",
      "Čiovo",
      "Visovac je otočić sa samostanom na istoimenom jezeru.",
    ],
    [
      "Koje je godine osnovan NP Krka?",
      "1985.",
      "1949.",
      "1960.",
      "1999.",
      "Nacionalni park Krka proglašen je 1985. godine.",
    ],
  ],
  [
    [
      "Koliko otoka, otočića i hridi obuhvaća NP Kornati?",
      "89",
      "16",
      "8",
      "365",
      "Nacionalni park Kornati obuhvaća 89 otoka, otočića i hridi.",
    ],
    [
      "Što su kornatske krune?",
      "Strme morske litice",
      "Planinski ledenjaci",
      "Gradski tornjevi",
      "Slatkovodni slapovi",
      "Krune su strme litice okrenute otvorenom moru.",
    ],
    [
      "Koje je godine proglašen NP Kornati?",
      "1980.",
      "1949.",
      "1960.",
      "1999.",
      "Nacionalni park Kornati proglašen je 1980. godine.",
    ],
  ],
];
export const levels = levelSlugs.map((slug, i) => ({
  slug,
  name: getDestination(slug)?.name ?? slug,
  questions: (raw[questionSlugs.indexOf(slug)] ?? []).map((q, j) => {
    const answers = q.slice(1, 5);
    const shift = (i + j) % 4;
    const ordered = [...answers.slice(shift), ...answers.slice(0, shift)];
    return { question: q[0], answers: ordered, correct: (4 - shift) % 4, explanation: q[5] };
  }),
}));
export type Difficulty = "Lagano" | "Srednje" | "Teško";
export const pointsFor = (difficulty: Difficulty) =>
  ({ Lagano: 100, Srednje: 150, Teško: 200 })[difficulty];
export const timeFor = (difficulty: Difficulty): number | null =>
  difficulty === "Teško" ? 15 : difficulty === "Srednje" ? 30 : null;
export const starsFor = (correct: number) =>
  correct === 3 ? 3 : correct === 2 ? 2 : correct === 1 ? 1 : 0;
export const canUnlock = (correct: number) => correct >= 2;
const ROUTE_VERSION = 2;
export interface Progress {
  routeVersion: number;
  unlocked: number;
  scores: Record<string, number>;
  stars: Record<string, number>;
  difficulty: Difficulty;
}
export const emptyProgress: Progress = {
  routeVersion: ROUTE_VERSION,
  unlocked: 0,
  scores: {},
  stars: {},
  difficulty: "Lagano",
};
export function completeLevel(progress: Progress, index: number, correct: number): Progress {
  if (!canUnlock(correct)) return progress;
  const key = String(index);
  return {
    ...progress,
    unlocked: Math.max(progress.unlocked, Math.min(index + 1, 20)),
    scores: {
      ...progress.scores,
      [key]: Math.max(progress.scores[key] ?? 0, correct * pointsFor(progress.difficulty)),
    },
    stars: { ...progress.stars, [key]: Math.max(progress.stars[key] ?? 0, starsFor(correct)) },
  };
}
export function restoreProgress(input: unknown): Progress {
  if (!input || typeof input !== "object") return { ...emptyProgress };
  const p = input as Record<string, unknown>;
  const difficulty = p["difficulty"];
  const records = (value: unknown) => {
    const out: Record<string, number> = {};
    if (value && typeof value === "object")
      for (const [key, val] of Object.entries(value)) {
        if (
          /^\d+$/.test(key) &&
          Number(key) < 20 &&
          typeof val === "number" &&
          Number.isFinite(val) &&
          val >= 0
        )
          out[key] = val;
      }
    return out;
  };
  const scores = records(p["scores"]);
  const stars = records(p["stars"]);
  const moveToNewRoute = (record: Record<string, number>) => {
    if (p["routeVersion"] === ROUTE_VERSION) return record;
    const moved: Record<string, number> = {};
    for (const [oldIndex, value] of Object.entries(record)) {
      const oldSlug = questionSlugs[Number(oldIndex)];
      const newIndex = oldSlug ? levelSlugs.indexOf(oldSlug) : -1;
      if (newIndex >= 0) moved[String(newIndex)] = value;
    }
    return moved;
  };
  return {
    routeVersion: ROUTE_VERSION,
    unlocked:
      typeof p["unlocked"] === "number" ? Math.max(0, Math.min(20, Math.floor(p["unlocked"]))) : 0,
    scores: moveToNewRoute(scores),
    stars: moveToNewRoute(stars),
    difficulty: difficulty === "Srednje" || difficulty === "Teško" ? difficulty : "Lagano",
  };
}
export interface JourneyState {
  done: number;
  visited: string[];
  current: string;
  total: number;
}
export function journeyState(progress: Progress): JourneyState {
  const total = levelSlugs.length;
  const done = Math.max(0, Math.min(total, Math.floor(progress.unlocked)));
  return {
    done,
    visited: levelSlugs.slice(0, done),
    current: levelSlugs[done] ?? levelSlugs[total - 1] ?? "vukovar",
    total,
  };
}
