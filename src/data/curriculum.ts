import {
  AnimalFriend,
  BadgeItem,
  DifficultyLevel,
  DragonAccessory,
  ForestGameId,
  ForestZone,
  NumberEntry,
  WorldConfig,
} from '../types/game';
import { LETTER_GROUPS, SLOVAK_ALPHABET_46 } from './slovakAlphabet';

export const WORLD_IMAGES = {
  map: '/src/assets/images/island_map_backdrop_1796025328933.jpg',
  forest: '/src/assets/images/world_forest_letters_1796025329570.jpg',
  meadow: '/src/assets/images/world_number_meadow_1796025329908.jpg',
  pirate: '/src/assets/images/world_pirate_treasure_1796025329757.jpg',
  monsters: '/src/assets/images/world_happy_monsters_1796025330356.jpg',
  owl: '/src/assets/images/guide_owl_mascot_1796025331817.jpg',
};

export const SLOVAK_LETTERS = SLOVAK_ALPHABET_46;
export const DEFAULT_ENABLED_LETTERS = LETTER_GROUPS.zakladne.letters;

export const DIFFICULTY_INFO: Record<
  DifficultyLevel,
  { name: string; title: string; description: string }
> = {
  1: {
    name: 'Úroveň 1 – Objavujem',
    title: 'Objavujem',
    description: '2 možnosti, veľké písmená, pomalé tempo a zvuková nápoveda.',
  },
  2: {
    name: 'Úroveň 2 – Učím sa',
    title: 'Učím sa',
    description: '3 až 4 možnosti, veľké a malé písmená, spájanie s obrázkami.',
  },
  3: {
    name: 'Úroveň 3 – Som šikovný',
    title: 'Som šikovný',
    description: '5 až 6 možností, podobné znaky, samostatné skladanie a pexeso.',
  },
};

export const FOREST_GAMES: Array<{
  id: ForestGameId;
  number: number;
  title: string;
  houseName: string;
  description: string;
  colorClass: string;
}> = [
  {
    id: 'hide_seek',
    number: 1,
    title: 'Kde sa schovalo písmeno?',
    houseName: 'Hubkový domček',
    description: 'Nájdi písmenko ukryté medzi lesnými hubami a kameňmi.',
    colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-950',
  },
  {
    id: 'twins',
    number: 2,
    title: 'Písmenkové dvojčatá',
    houseName: 'Žaluďový domček',
    description: 'Spoj veľké a malé tlačené písmenká, ktoré patria k sebe.',
    colorClass: 'bg-amber-50 border-amber-300 text-amber-950',
  },
  {
    id: 'initial_sound',
    number: 3,
    title: 'Čo sa začína na...?',
    houseName: 'Obrázkový domček',
    description: 'Počúvaj hlásku a vyber obrázok, ktorý sa na ňu začína.',
    colorClass: 'bg-sky-50 border-sky-300 text-sky-950',
  },
  {
    id: 'balloons',
    number: 4,
    title: 'Balóniková naháňačka',
    houseName: 'Veterný domček',
    description: 'Praskni farebný balónik so správnym písmenkom na oblohe.',
    colorClass: 'bg-rose-50 border-rose-300 text-rose-950',
  },
  {
    id: 'build_letter',
    number: 5,
    title: 'Poskladaj písmeno',
    houseName: 'Stolarský domček',
    description: 'Poskladaj veľké písmenko z jeho skutočných častí.',
    colorClass: 'bg-teal-50 border-teal-300 text-teal-950',
  },
  {
    id: 'pexeso',
    number: 6,
    title: 'Písmenkové pexeso',
    houseName: 'Machový domček',
    description: 'Otáčaj kartičky a nájdi dvojice písmen a obrázkov.',
    colorClass: 'bg-lime-50 border-lime-300 text-lime-950',
  },
];

export const DRAGON_ACCESSORIES: DragonAccessory[] = [
  {
    id: 'flower_crown',
    name: 'Kvetinový venček',
    description: 'Voňavý venček z lesných kvietkov pre dráčika Iskierku.',
    unlockStars: 2,
  },
  {
    id: 'explorer_hat',
    name: 'Čarovný klobúčik',
    description: 'Zelený klobúčik pre nebojácneho objaviteľa písmen.',
    unlockStars: 5,
  },
  {
    id: 'golden_scarf',
    name: 'Zlatý šálik',
    description: 'Teplý slniečkový šálik na potulky lesom.',
    unlockStars: 9,
  },
  {
    id: 'star_cape',
    name: 'Hviezdny plášť',
    description: 'Rozprávkový plášť posiaty hviezdičkami.',
    unlockStars: 14,
  },
  {
    id: 'forest_crown',
    name: 'Kráľovská korunka',
    description: 'Slávnostná korunka pre hrdinu Lesa písmeniek.',
    unlockStars: 20,
  },
];

export const FOREST_ZONES: ForestZone[] = [
  {
    id: 'machova_cistinka',
    name: 'Machová čistinka',
    description: 'Slnečný vstup do lesa s prvými písmenkami.',
    unlockStars: 0,
  },
  {
    id: 'dubovy_haj',
    name: 'Dubový háj',
    description: 'Krajina múdrych dubov a žaluďových dvojčiat.',
    unlockStars: 3,
  },
  {
    id: 'rozpravkova_studnicka',
    name: 'Rozprávková studnička',
    description: 'Tichá studnička, kde spievajú hlásky a balóniky.',
    unlockStars: 7,
  },
  {
    id: 'kralovstvo_abecedy',
    name: 'Kráľovstvo abecedy',
    description: 'Tajná čistinka všetkých 46 písmen slovenskej abecedy.',
    unlockStars: 12,
  },
];

export const WORLDS: WorldConfig[] = [
  {
    id: 'forest',
    title: 'Les písmeniek',
    subtitle: 'Všetkých 46 písmen abecedy, 6 minihier, hlásky a obrázky s líškou Eliškou',
    companionName: 'Líška Eliška',
    companionGreeting: 'Ahoj! V lese sa stratili písmenká. Pomôžeš mi ich nájsť?',
    image: WORLD_IMAGES.forest,
    unlockStars: 0,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-200',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
  },
  {
    id: 'meadow',
    title: 'Číselná lúka',
    subtitle: 'Počítanie do 6 a porovnávanie so zajačikom Hopkom',
    companionName: 'Zajačik Hopko',
    companionGreeting: 'Vitaj na lúke! Spočítajme spolu mrkvičky a kvetinky.',
    image: WORLD_IMAGES.meadow,
    unlockStars: 0,
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-800',
    accentBorder: 'border-sky-200',
    buttonBg: 'bg-sky-600 hover:bg-sky-700',
  },
  {
    id: 'pirate',
    title: 'Poklad pirátov',
    subtitle: 'Truhlice, pexeso a hádanky s papagájom Kikom',
    companionName: 'Papagáj Kiko',
    companionGreeting: 'Arrr, kamarát! Otvoríme spolu pirátske truhlice s pokladom?',
    image: WORLD_IMAGES.pirate,
    unlockStars: 2,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-900',
    accentBorder: 'border-amber-200',
    buttonBg: 'bg-amber-600 hover:bg-amber-700',
  },
  {
    id: 'monsters',
    title: 'Veselé príšerky',
    subtitle: 'Kŕmenie ovocím, triedenie a slovné puzzle s Bubkom',
    companionName: 'Príšerka Bubko',
    companionGreeting: 'Mňam! Som veselá príšerka Bubko. Nakŕmiš ma sladkým ovocím?',
    image: WORLD_IMAGES.monsters,
    unlockStars: 4,
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-900',
    accentBorder: 'border-teal-200',
    buttonBg: 'bg-teal-600 hover:bg-teal-700',
  },
];

export const SLOVAK_NUMBERS: NumberEntry[] = [
  { value: 1, label: 'jeden', pluralItems: 'jeden kus' },
  { value: 2, label: 'dva', pluralItems: 'dva kusy' },
  { value: 3, label: 'tri', pluralItems: 'tri kusy' },
  { value: 4, label: 'štyri', pluralItems: 'štyri kusy' },
  { value: 5, label: 'päť', pluralItems: 'päť kusov' },
  { value: 6, label: 'šesť', pluralItems: 'šesť kusov' },
];

export const ENCOURAGE_MESSAGES = [
  'Skúsime ešte raz!',
  'To nevadí, spolu to zvládneme!',
  'Pozri sa pozorne.',
  'Nevadí, skúsime to ešte raz.',
];

export const PRAISE_MESSAGES = [
  'Výborne!',
  'Paráda!',
  'Našiel si ho!',
  'Si šikovný!',
  'Skvelá práca!',
];

export const ANIMAL_FRIENDS: AnimalFriend[] = [
  {
    id: 'sova',
    name: 'Sovička Tánička',
    world: 'forest',
    description: 'Múdra sprievodkyňa po celom Kúzelnom ostrove.',
    artworkId: 'sova',
    unlockStars: 0,
  },
  {
    id: 'liska',
    name: 'Líška Eliška',
    world: 'forest',
    description: 'Veľká kamarátka všetkých písmeniek v lese.',
    artworkId: 'liska',
    unlockStars: 1,
  },
  {
    id: 'zajac',
    name: 'Zajačik Hopko',
    world: 'meadow',
    description: 'Najlepší počtár mrkvičiek na lúke.',
    artworkId: 'zajac',
    unlockStars: 2,
  },
  {
    id: 'datel',
    name: 'Ďateľ Ďuri',
    world: 'forest',
    description: 'Ťuká do stromov v rytme slovenských hlások.',
    artworkId: 'datel',
    unlockStars: 3,
  },
  {
    id: 'papagaj',
    name: 'Papagáj Kiko',
    world: 'pirate',
    description: 'Veselý strážca pirátskych truhlíc a pexesa.',
    artworkId: 'papagaj',
    unlockStars: 4,
  },
  {
    id: 'bubko',
    name: 'Príšerka Bubko',
    world: 'monsters',
    description: 'Miluje sladké lesné ovocie a skladanie slov.',
    artworkId: 'bubko',
    unlockStars: 6,
  },
  {
    id: 'zaba',
    name: 'Žabka Kvaka',
    world: 'meadow',
    description: 'Skáče po číslovaných kameňoch cez potôčik.',
    artworkId: 'zaba',
    unlockStars: 8,
  },
  {
    id: 'medved',
    name: 'Medvedík Branko',
    world: 'forest',
    description: 'Pomáha triediť lesné obrázky podľa hlások.',
    artworkId: 'medved',
    unlockStars: 10,
  },
];

export const BADGES: BadgeItem[] = [
  {
    id: 'prvy_objavitel',
    title: 'Prvý objaviteľ',
    description: 'Dokončil si svoju prvú hru na Kúzelnom ostrove!',
    conditionText: 'Dokonči 1 hru',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'lovec_pismen',
    title: 'Lovec písmen',
    description: 'Našiel si ukryté písmenká a balóniky v Lese písmeniek.',
    conditionText: 'Zahraj si hru Kde sa schovalo písmeno alebo Balóniky',
    color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    id: 'majster_dvojciat',
    title: 'Majster dvojčiat',
    description: 'Spojil si veľké a malé písmenká ako pravý kamarát.',
    conditionText: 'Zvládni Písmenkové dvojčatá',
    color: 'bg-orange-100 text-orange-900 border-orange-300',
  },
  {
    id: 'pismenkovy_detektiv',
    title: 'Písmenkový detektív',
    description: 'Poznáš začiatočné hlásky v slovenských slovách.',
    conditionText: 'Zvládni hru Čo sa začína na...?',
    color: 'bg-sky-100 text-sky-900 border-sky-300',
  },
  {
    id: 'kral_pexesa',
    title: 'Kráľ pexesa',
    description: 'Máš skvelú pamäť a našiel si všetky dvojice v pexese!',
    conditionText: 'Dokonči Písmenkové pexeso',
    color: 'bg-lime-100 text-lime-900 border-lime-300',
  },
  {
    id: 'hrdina_lesa',
    title: 'Hrdina lesa',
    description: 'Nazbieral si 12 hviezdičiek a poznáš mnoho písmen abecedy!',
    conditionText: 'Získaj 12 hviezdičiek',
    color: 'bg-yellow-100 text-yellow-900 border-yellow-300',
  },
  {
    id: 'number_master',
    title: 'Počtár z lúky',
    description: 'Spočítal si poklady so zajačikom Hopkom.',
    conditionText: 'Zahraj si Číselnú lúku',
    color: 'bg-cyan-100 text-cyan-900 border-cyan-300',
  },
  {
    id: 'pirate_hunter',
    title: 'Hľadač pokladov',
    description: 'Otvoril si pirátske truhlice s papagájom Kikom.',
    conditionText: 'Zahraj si Poklad pirátov',
    color: 'bg-amber-50 text-amber-900 border-amber-300',
  },
];
