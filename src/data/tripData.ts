export interface MapStop {
  id: number;
  label: string;
  shortName: string;
  title: string;
  day: 1 | 2 | 3 | 4 | 5;
  dayLabel: string;
  lat: number;
  lng: number;
  routeInfo: string;
  altitude: string;
  image: string;
  highlight?: boolean;
}

export interface OvernightStay {
  night: number;
  date: string;
  city: string;
  country: string;
  color: string;
}

export interface ItineraryItem {
  time: string;
  title: string;
  isHighlight?: boolean;
}

export interface ItineraryDay {
  day: 1 | 2 | 3 | 4 | 5;
  date: string;
  weekday: string;
  title: string;
  overnight: string;
  color: string;
  items: ItineraryItem[];
}

export interface TicketItem {
  id: number;
  name: string;
  location: string;
  price: string;
  isFree?: boolean;
  siteLabel: string;
  url: string;
}

export interface PhotoSlide {
  src: string;
  caption: string;
}

export interface GalleryGroup {
  id: string;
  title: string;
  location: string;
  day: string;
  highlight?: boolean;
  youtubeId: string;
  videoTitle: string;
  photos: PhotoSlide[];
}

export const DAY_COLORS: Record<number, string> = {
  1: '#0284c7',
  2: '#0d9488',
  3: '#7c3aed',
  4: '#e11d48',
  5: '#d97706',
};

export const TRIP_DEPARTURE_ISO = '2027-04-03T08:00:00+03:00';

export const OVERNIGHTS: OvernightStay[] = [
  { night: 1, date: 'Σάβ. 3/4', city: 'Chamonix', country: 'Γαλλία · 1.035 μ.', color: DAY_COLORS[1] },
  { night: 2, date: 'Κυρ. 4/4', city: 'Annecy', country: 'Γαλλία · Λίμνη', color: DAY_COLORS[2] },
  { night: 3, date: 'Δευ. 5/4', city: 'Annecy', country: 'Γαλλία · Λίμνη', color: DAY_COLORS[3] },
  { night: 4, date: 'Τρί. 6/4', city: 'Μιλάνο', country: 'Ιταλία', color: DAY_COLORS[4] },
];

export const MAP_STOPS: MapStop[] = [
  {
    id: 1,
    label: '1',
    shortName: 'Αρναία (Αναχ.)',
    title: 'Γυμνάσιο Αρναίας — Αναχώρηση',
    day: 1,
    dayLabel: 'Σάβ. 3/4 · Αφετηρία',
    lat: 40.4867,
    lng: 23.5944,
    routeInfo: 'Αναχώρηση αποστολής προς Θεσσαλονίκη (~75 χλμ.)',
    altitude: '600 μ.',
    image: '/images/gymnasio-arnaias.png',
  },
  {
    id: 2,
    label: '2',
    shortName: 'Θεσσαλονίκη (SKG)',
    title: 'Αεροδρόμιο Μακεδονία (SKG)',
    day: 1,
    dayLabel: 'Σάβ. 3/4',
    lat: 40.5197,
    lng: 22.9709,
    routeInfo: 'Πτήση Aegean Airlines προς Μιλάνο (MXP)',
    altitude: '7 μ.',
    image: '/images/places/skg-airport.jpg',
  },
  {
    id: 3,
    label: '3',
    shortName: 'Μιλάνο (MXP)',
    title: 'Αεροδρόμιο Μιλάνο Μαλπένσα (MXP)',
    day: 1,
    dayLabel: 'Σάβ. 3/4',
    lat: 45.6301,
    lng: 8.7255,
    routeInfo: 'Άφιξη από Θεσσαλονίκη (Aegean)',
    altitude: '234 μ.',
    image: '/images/places/malpensa-mxp.jpg',
  },
  {
    id: 4,
    label: '4',
    shortName: 'Chamonix',
    title: 'Chamonix-Mont-Blanc',
    day: 1,
    dayLabel: 'Σάβ. 3/4 · 1η Διανυκτέρευση',
    lat: 45.9237,
    lng: 6.8694,
    routeInfo: '235 χλμ. από MXP (~3,5 ώρες)',
    altitude: '1.035 μ.',
    image: '/images/places/chamonix-2.jpg',
  },
  {
    id: 5,
    label: '5',
    shortName: 'Mer de Glace & Παγοσπηλιά',
    title: 'Montenvers — Mer de Glace & Παγοσπηλιά',
    day: 2,
    dayLabel: 'Κυρ. 4/4',
    lat: 45.9324,
    lng: 6.9175,
    routeInfo: '20\' με το κόκκινο οδοντωτό τρένο',
    altitude: '1.913 μ.',
    image: '/images/places/ice-cave-2.jpg',
  },
  {
    id: 6,
    label: '6',
    shortName: 'Annecy',
    title: 'Annecy (Παλιά Πόλη & Λίμνη)',
    day: 2,
    dayLabel: 'Κυρ. 4/4 & Δευ. 5/4 · 2 Διανυκτερεύσεις',
    lat: 45.8992,
    lng: 6.1294,
    routeInfo: '~100 χλμ. από Chamonix (~1 ώρα 15\')',
    altitude: '450 μ.',
    image: '/images/places/annecy.jpg',
  },
  {
    id: 7,
    label: '7',
    shortName: 'Gorges du Fier',
    title: 'Φαράγγι Gorges du Fier',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.895,
    lng: 6.026,
    routeInfo: '~15–20\' από Annecy',
    altitude: '420 μ.',
    image: '/images/places/gorges-du-fier.jpg',
  },
  {
    id: 8,
    label: '8',
    shortName: 'Κάστρο Menthon',
    title: 'Κάστρο Château de Menthon-Saint-Bernard',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.8641,
    lng: 6.2039,
    routeInfo: '~25\' από Gorges du Fier',
    altitude: '560 μ.',
    image: '/images/places/menthon.jpg',
  },
  {
    id: 9,
    label: '9',
    shortName: 'Col de la Forclaz',
    title: 'Πέρασμα Col de la Forclaz',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.8069,
    lng: 6.2456,
    routeInfo: '~15\' ανάβαση από το Κάστρο',
    altitude: '1.150 μ.',
    image: '/images/places/forclaz.jpg',
  },
  {
    id: 10,
    label: '10',
    shortName: 'Τελεφερίκ Salève',
    title: 'Τελεφερίκ Téléphérique du Salève',
    day: 4,
    dayLabel: 'Τρί. 6/4 · 08:45–10:15',
    lat: 46.1539,
    lng: 6.1856,
    routeInfo: '~30\' από Annecy · Θέα 360° Γενεύης',
    altitude: '1.100 μ.',
    image: '/images/places/saleve-2.jpg?v=2',
  },
  {
    id: 11,
    label: '11',
    shortName: 'Γενεύη',
    title: 'Κέντρο Γενεύης (Jet d\'Eau & ΟΗΕ)',
    day: 4,
    dayLabel: 'Τρί. 6/4 · 10:30–12:45',
    lat: 46.2074,
    lng: 6.1559,
    routeInfo: '~20\' από Salève',
    altitude: '375 μ.',
    image: '/images/places/geneva.jpg',
  },
  {
    id: 12,
    label: '12',
    shortName: 'CERN',
    title: 'CERN Science Gateway',
    day: 4,
    dayLabel: 'Τρί. 6/4 · 14:00–15:30',
    lat: 46.233,
    lng: 6.0556,
    routeInfo: '~20\' από κέντρο Γενεύης · Lab A & Exhibition',
    altitude: '430 μ.',
    image: '/images/places/cern-globe-sculpture.jpg',
    highlight: true,
  },
  {
    id: 13,
    label: '13',
    shortName: 'Μιλάνο',
    title: 'Μιλάνο (4η Διανυκτέρευση)',
    day: 4,
    dayLabel: 'Τρί. 6/4 βράδυ',
    lat: 45.4685,
    lng: 9.1824,
    routeInfo: '337 χλμ. από CERN (~4,5–5 ώρες)',
    altitude: '120 μ.',
    image: '/images/places/milan.jpg',
  },
  {
    id: 14,
    label: '14',
    shortName: 'Μπέργκαμο (BGY)',
    title: 'Αεροδρόμιο Μπέργκαμο (BGY)',
    day: 5,
    dayLabel: 'Τετ. 7/4 · 10:30',
    lat: 45.669,
    lng: 9.7074,
    routeInfo: '58 χλμ. από Μιλάνο · Πτήση Ryanair ➔ SKG',
    altitude: '238 μ.',
    image: '/images/places/bergamo-bgy.jpg',
  },
  {
    id: 15,
    label: '15',
    shortName: 'Θεσσαλονίκη (Επιστρ.)',
    title: 'Αεροδρόμιο Μακεδονία (SKG) — Άφιξη',
    day: 5,
    dayLabel: 'Τετ. 7/4',
    lat: 40.5197,
    lng: 22.9709,
    routeInfo: 'Άφιξη στη Θεσσαλονίκη & πούλμαν για Αρναία',
    altitude: '7 μ.',
    image: '/images/places/skg-airport.jpg',
  },
  {
    id: 16,
    label: '16',
    shortName: 'Αρναία (Επιστρ.)',
    title: 'Γυμνάσιο Αρναίας — Επιστροφή',
    day: 5,
    dayLabel: 'Τετ. 7/4 · Τερματισμός',
    lat: 40.4867,
    lng: 23.5944,
    routeInfo: 'Επιστροφή στην Αρναία γεμάτοι εμπειρίες!',
    altitude: '600 μ.',
    image: '/images/gymnasio-arnaias.png',
  },
];

export const GALLERY_GROUPS: GalleryGroup[] = [
  {
    id: 'chamonix',
    title: 'Chamonix & Mont Blanc',
    location: '1.035 μ. · Άλπεις',
    day: 'Ημέρα 1',
    youtubeId: 'qZ9lJ3OzSTo',
    videoTitle: 'Welcome to Chamonix-Mont-Blanc (2:26)',
    photos: [
      { src: '/images/places/chamonix.jpg', caption: 'Πανοραμική θέα Mont Blanc' },
      { src: '/images/places/chamonix-2.jpg', caption: 'Ανατολή στο αλπικό χωριό Chamonix' },
      { src: '/images/places/montenvers.jpg', caption: 'Οι χιονισμένες κορυφές πάνω από την κοιλάδα' },
    ],
  },
  {
    id: 'ice-cave',
    title: 'Παγετώνας Mer de Glace & Παγοσπηλιά',
    location: '1.913 μ. · Montenvers',
    day: 'Ημέρα 2',
    highlight: true,
    youtubeId: 'qNd3wcEatIo',
    videoTitle: 'Montenvers, Mer de Glace & Παγοσπηλιά (3:19)',
    photos: [
      { src: '/images/places/ice-cave-2.jpg', caption: 'Εσωτερικό της Παγοσπηλιάς (Grotte de Glace)' },
      { src: '/images/places/montenvers-3.jpg', caption: 'Το κόκκινο οδοντωτό τρενάκι Montenvers' },
      { src: '/images/places/ice-cave-1.jpg', caption: 'Μονοπάτι προς την Παγοσπηλιά & Mer de Glace' },
      { src: '/images/places/montenvers.jpg', caption: 'Ο παγετώνας Mer de Glace από τα 1.913 μ.' },
    ],
  },
  {
    id: 'annecy',
    title: 'Annecy — Κανάλια & Λίμνη',
    location: '450 μ. · Άνω Σαβοΐα',
    day: 'Ημέρα 2 & 3',
    youtubeId: 'DezVM77tpNY',
    videoTitle: 'Annecy — Παλιά Πόλη & Λίμνη',
    photos: [
      { src: '/images/places/annecy.jpg', caption: 'Palais de l\'Île στην Παλιά Πόλη' },
      { src: '/images/places/annecy-2.jpg?v=2', caption: 'Η τιρκουάζ Λίμνη Annecy & τα βουνά' },
      { src: '/images/places/annecy-3.jpg?v=2', caption: 'Τα μεσαιωνικά κανάλια του ποταμού Thiou' },
      { src: '/images/places/annecy-4.jpg', caption: 'Η γέφυρα Pont des Amours στη λίμνη' },
    ],
  },
  {
    id: 'gorges',
    title: 'Φαράγγι Gorges du Fier',
    location: '420 μ. · Lovagny',
    day: 'Ημέρα 3',
    youtubeId: 'nB0CnJptJaA',
    videoTitle: 'Φαράγγι Gorges du Fier — Επίσημο βίντεο (2:19)',
    photos: [
      { src: '/images/places/gorges-du-fier.jpg', caption: 'Η κρεμαστή εξέδρα 25 μ. πάνω από το νερό' },
      { src: '/images/places/gorges-2.jpg?v=2', caption: 'Τα στενά κάθετα τοιχώματα του φαραγγιού' },
      { src: '/images/places/gorges-3.jpg?v=2', caption: 'Η «Θάλασσα των Βράχων» & τα σμιλεμένα περάσματα' },
    ],
  },
  {
    id: 'menthon-forclaz',
    title: 'Κάστρο Menthon & Col de la Forclaz',
    location: '560 – 1.150 μ. · Λίμνη Annecy',
    day: 'Ημέρα 3',
    youtubeId: '6uCJEgGNQr0',
    videoTitle: 'Château de Menthon-Saint-Bernard (0:44)',
    photos: [
      { src: '/images/places/menthon.jpg', caption: 'Château de Menthon-Saint-Bernard' },
      { src: '/images/places/menthon-2.jpg', caption: 'Το μεσαιωνικό κάστρο πάνω από τη λίμνη' },
      { src: '/images/places/forclaz.jpg', caption: 'Αλεξίπτωτα πλαγιάς στο Col de la Forclaz (1.150 μ.)' },
      { src: '/images/places/menthon-3.jpg', caption: 'Το κάστρο Menthon κάτω από τις κορυφές των Άλπεων' },
    ],
  },
  {
    id: 'saleve',
    title: 'Τελεφερίκ Salève — Θέα 360°',
    location: '1.100 μ. · Μπαλκόνι Γενεύης',
    day: 'Ημέρα 4',
    highlight: true,
    youtubeId: 'lS_p3conjJo',
    videoTitle: 'Τελεφερίκ Téléphérique du Salève',
    photos: [
      { src: '/images/places/saleve-2.jpg?v=2', caption: 'Ο σταθμός κορυφής & η καμπίνα του Téléphérique du Salève' },
      { src: '/images/places/saleve-3.jpg?v=2', caption: 'Πανοραμική θέα της Γενεύης & της Λίμνης Λεμάν (1.100 μ.)' },
      { src: '/images/places/saleve-4.jpg?v=2', caption: 'Οι χιονισμένες κορυφές του Mont Blanc από το Salève' },
    ],
  },
  {
    id: 'geneva',
    title: 'Γενεύη — Jet d\'Eau & ΟΗΕ',
    location: '375 μ. · Ελβετία',
    day: 'Ημέρα 4',
    youtubeId: 'srrQ0_pdqQ0',
    videoTitle: 'Γενεύη — Highlights (1:57)',
    photos: [
      { src: '/images/places/geneva.jpg', caption: 'Το εμβληματικό σιντριβάνι Jet d\'Eau (140 μ.)' },
      { src: '/images/places/geneva-2.jpg', caption: 'Broken Chair στην Πλατεία των Εθνών (ΟΗΕ)' },
      { src: '/images/places/saleve-3.jpg?v=2', caption: 'Η Γενεύη και η Λίμνη Λεμάν από ψηλά' },
    ],
  },
  {
    id: 'cern',
    title: 'CERN Science Gateway & LHC',
    location: '430 μ. · Γενεύη',
    day: 'Ημέρα 4 · 14:00–15:30',
    highlight: true,
    youtubeId: 'd_OeQxoKocU',
    videoTitle: 'Μέσα στον Επιταχυντή LHC του CERN — BBC 360° (3:15)',
    photos: [
      { src: '/images/places/cern-globe-sculpture.jpg', caption: 'Το γλυπτό «Wandering the Immeasurable» & η Σφαίρα του CERN' },
      { src: '/images/places/cern-cms-detector.jpg', caption: 'Ο ανιχνευτής CMS στον Μεγάλο Επιταχυντή Αδρονίων (LHC)' },
      { src: '/images/places/cern.jpg', caption: 'CERN Science Gateway — αρχιτεκτονική Renzo Piano' },
      { src: '/images/places/cern-3.jpg', caption: 'Η υπόγεια σήραγγα του LHC' },
    ],
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    date: '3 Απριλίου 2027',
    weekday: 'Σάββατο',
    title: 'Άφιξη στις Άλπεις',
    overnight: 'Διανυκτέρευση: Chamonix',
    color: DAY_COLORS[1],
    items: [
      { time: '09:50', title: 'Πτήση Θεσσαλονίκη (SKG) ➔ Μιλάνο Μαλπένσα (MXP) με Aegean' },
      { time: '~3,5 ώρ.', title: 'Οδική μετάβαση προς Chamonix (σήραγγα Mont Blanc)' },
      { time: 'Απόγευμα', title: 'Τακτοποίηση & βόλτα στο κέντρο του Chamonix' },
    ],
  },
  {
    day: 2,
    date: '4 Απριλίου 2027',
    weekday: 'Κυριακή',
    title: 'Mer de Glace, Παγοσπηλιά & Annecy',
    overnight: 'Διανυκτέρευση: Annecy',
    color: DAY_COLORS[2],
    items: [
      { time: '09:00–12:30', title: 'Κόκκινο τρενάκι Montenvers (1.913 μ.), Mer de Glace, Παγοσπηλιά & Glaciorium' },
      { time: 'Μεσημέρι', title: 'Μετάβαση στο Annecy (~1 ώρα & 15\')' },
      { time: 'Απόγευμα', title: '1ωρη κρουαζιέρα στη Λίμνη Annecy & Παλιά Πόλη' },
    ],
  },
  {
    day: 3,
    date: '5 Απριλίου 2027',
    weekday: 'Δευτέρα',
    title: 'Φαράγγι, Κάστρο & Col de la Forclaz',
    overnight: 'Διανυκτέρευση: Annecy',
    color: DAY_COLORS[3],
    items: [
      { time: '10:00–11:30', title: 'Πεζοπορία στο φαράγγι Gorges du Fier' },
      { time: '13:30–16:30', title: 'Κάστρο Menthon-Saint-Bernard & πέρασμα Col de la Forclaz (1.150 μ.)' },
      { time: 'Απόγευμα', title: 'Ελεύθερος χρόνος στην Παλιά Πόλη του Annecy' },
    ],
  },
  {
    day: 4,
    date: '6 Απριλίου 2027',
    weekday: 'Τρίτη',
    title: 'Salève, Γενεύη & CERN ➔ Μιλάνο',
    overnight: 'Διανυκτέρευση: Μιλάνο',
    color: DAY_COLORS[4],
    items: [
      { time: '08:45–10:15', title: 'Τελεφερίκ Téléphérique du Salève (1.100 μ. · θέα 360°)' },
      { time: '10:30–12:45', title: 'Γενεύη: Jet d\'Eau, Ρολόι Λουλουδιών, ΟΗΕ & Broken Chair' },
      { time: '14:00–15:30', title: 'Επίσημη επίσκεψη στο CERN Science Gateway (Lab A & Exhibition)', isHighlight: true },
      { time: '16:00–20:45', title: 'Οδική μετάβαση προς Μιλάνο (στάση για βραδινό)' },
    ],
  },
  {
    day: 5,
    date: '7 Απριλίου 2027',
    weekday: 'Τετάρτη',
    title: 'Επιστροφή στην Αρναία',
    overnight: 'Επιστροφή στην Ελλάδα',
    color: DAY_COLORS[5],
    items: [
      { time: '06:45', title: 'Αναχώρηση από ξενοδοχείο προς αεροδρόμιο Μπέργκαμο (BGY)' },
      { time: '10:30', title: 'Πτήση Ryanair BGY ➔ SKG & μεταφορά στην Αρναία' },
    ],
  },
];

export const TICKETS: TicketItem[] = [
  {
    id: 1,
    name: 'Τρενάκι Montenvers + Παγοσπηλιά & Glaciorium',
    location: 'Chamonix',
    price: '~31,20 – 35,80 € (+3 €)',
    siteLabel: 'montblancnaturalresort.com',
    url: 'https://www.montblancnaturalresort.com',
  },
  {
    id: 2,
    name: 'Κρουαζιέρα 1 ώρας στη Λίμνη Annecy',
    location: 'Annecy',
    price: '~14,50 – 20,00 €',
    siteLabel: 'bateaux-annecy.com',
    url: 'https://www.bateaux-annecy.com',
  },
  {
    id: 3,
    name: 'Φαράγγι Gorges du Fier',
    location: 'Annecy',
    price: '~2,70 – 5,50 €',
    siteLabel: 'gorgesdufier.com',
    url: 'https://www.gorgesdufier.com',
  },
  {
    id: 4,
    name: 'Κάστρο Château de Menthon',
    location: 'Annecy',
    price: '~5,50 – 6,00 €',
    siteLabel: 'chateau-de-menthon.com',
    url: 'https://www.chateau-de-menthon.com',
  },
  {
    id: 5,
    name: 'Τελεφερίκ Téléphérique du Salève',
    location: 'Γενεύη',
    price: '5,80 €',
    siteLabel: 'telepherique-du-saleve.com',
    url: 'https://www.telepherique-du-saleve.com',
  },
  {
    id: 6,
    name: 'CERN Science Gateway (6/4 · 14:00–15:30)',
    location: 'Γενεύη',
    price: 'Δωρεάν',
    isFree: true,
    siteLabel: 'visit.cern',
    url: 'https://visit.cern',
  },
];
