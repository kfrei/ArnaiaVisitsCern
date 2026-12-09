export interface MapStop {
  id: number;
  label: string;
  title: string;
  day: 1 | 2 | 3 | 4 | 5;
  dayLabel: string;
  lat: number;
  lng: number;
  routeInfo: string;
  altitude: string;
  description: string;
  image: string;
  highlight?: boolean;
}

export interface ItineraryItem {
  time: string;
  title: string;
  detail: string;
  isHighlight?: boolean;
}

export interface ItineraryDay {
  day: 1 | 2 | 3 | 4 | 5;
  date: string;
  weekday: string;
  title: string;
  subtitle: string;
  overnight: string;
  color: string;
  badgeClass: string;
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

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  day: string;
  caption: string;
  image: string;
}

export const DAY_COLORS: Record<number, string> = {
  1: '#0284c7', // sky-600
  2: '#0d9488', // teal-600
  3: '#7c3aed', // violet-600
  4: '#e11d48', // rose-600 (CERN Day!)
  5: '#d97706', // amber-600
};

export const TRIP_DEPARTURE_ISO = '2027-04-03T08:00:00+03:00';

export const MAP_STOPS: MapStop[] = [
  {
    id: 1,
    label: '1',
    title: 'Αεροδρόμιο Μιλάνο Μαλπένσα (MXP)',
    day: 1,
    dayLabel: 'Σάβ. 3/4',
    lat: 45.6301,
    lng: 8.7255,
    routeInfo: 'Αφετηρία (Άφιξη με Aegean Airlines από SKG)',
    altitude: '234 μ.',
    description:
      'Άφιξη της αποστολής από Θεσσαλονίκη και επιβίβαση στο τουριστικό λεωφορείο με κατεύθυνση τις Γαλλικές Άλπεις.',
    image: '/images/places/chamonix.jpg',
  },
  {
    id: 2,
    label: '2',
    title: 'Σαμονί (Chamonix-Mont-Blanc)',
    day: 1,
    dayLabel: 'Σάβ. 3/4',
    lat: 45.9237,
    lng: 6.8694,
    routeInfo: '235 χλμ. από MXP (~3–3,5 ώρες μέσω σήραγγας Mont Blanc)',
    altitude: '1.035 μ.',
    description:
      'Εμβληματικό αλπικό χωριό στους πρόποδες του Mont Blanc (4.808 μ.). Πρώτη γνωριμία και διανυκτέρευση.',
    image: '/images/places/chamonix.jpg',
  },
  {
    id: 3,
    label: '3',
    title: 'Montenvers — Παγετώνας Mer de Glace',
    day: 2,
    dayLabel: 'Κυρ. 4/4',
    lat: 45.9324,
    lng: 6.9175,
    routeInfo: '20\' με το κόκκινο οδοντωτό τρένο από Σαμονί',
    altitude: '1.913 μ.',
    description:
      'Ο μεγαλύτερος παγετώνας της Γαλλίας, η Παγοσπηλιά (Grotte de Glace) και το κέντρο παγετωνολογίας Glaciorium.',
    image: '/images/places/montenvers.jpg',
  },
  {
    id: 4,
    label: '4',
    title: 'Αννεσύ (Παλιά Πόλη & Λίμνη)',
    day: 2,
    dayLabel: 'Κυρ. 4/4',
    lat: 45.8992,
    lng: 6.1294,
    routeInfo: '~100 χλμ. από Σαμονί (~1 ώρα & 15\')',
    altitude: '450 μ.',
    description:
      'Η «Βενετία των Άλπεων» με τα μεσαιωνικά κανάλια, το Palais de l\'Île και κρουαζιέρα στην τιρκουάζ Λίμνη Αννεσύ.',
    image: '/images/places/annecy.jpg',
  },
  {
    id: 5,
    label: '5',
    title: 'Φαράγγι Gorges du Fier',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.895,
    lng: 6.026,
    routeInfo: '~15–20\' από Αννεσύ',
    altitude: '420 μ.',
    description:
      'Εντυπωσιακή πεζοπορία στην κρεμαστή μεταλλική εξέδρα, 25 μέτρα πάνω από τα ορμητικά νερά και τις «γιγάντιες χύτρες».',
    image: '/images/places/gorges-du-fier.jpg',
  },
  {
    id: 6,
    label: '6',
    title: 'Κάστρο Château de Menthon-Saint-Bernard',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.8641,
    lng: 6.2039,
    routeInfo: '~25\' από Gorges du Fier (ανατολική όχθη λίμνης)',
    altitude: '560 μ.',
    description:
      'Παραμυθένιο μεσαιωνικό κάστρο πάνω από τη Λίμνη Αννεσύ που ενέπνευσε τον Walt Disney για την Ωραία Κοιμωμένη.',
    image: '/images/places/menthon.jpg',
  },
  {
    id: 7,
    label: '7',
    title: 'Πέρασμα Col de la Forclaz',
    day: 3,
    dayLabel: 'Δευ. 5/4',
    lat: 45.8069,
    lng: 6.2456,
    routeInfo: '~15\' ανάβαση από το Κάστρο',
    altitude: '1.150 μ.',
    description:
      'Εκπληκτική πανοραμική θέα της λίμνης Αννεσύ και ένα από τα διασημότερα σημεία απογείωσης αλεξίπτωτων πλαγιάς στον κόσμο.',
    image: '/images/places/forclaz.jpg',
  },
  {
    id: 8,
    label: '8',
    title: 'Τελεφερίκ Téléphérique du Salève',
    day: 4,
    dayLabel: 'Τρί. 6/4',
    lat: 46.1539,
    lng: 6.1856,
    routeInfo: '~30\' από Αννεσύ (σύνορα Γαλλίας–Ελβετίας)',
    altitude: '1.100 μ.',
    description:
      'Ανάβαση στο «μπαλκόνι της Γενεύης» με θέα 360° στη λίμνη Λεμάν, τη Γενεύη, τα όρη Jura και το Mont Blanc.',
    image: '/images/places/saleve.jpg',
  },
  {
    id: 9,
    label: '9α',
    title: 'Κέντρο Γενεύης (Jet d\'Eau & ΟΗΕ)',
    day: 4,
    dayLabel: 'Τρί. 6/4',
    lat: 46.2074,
    lng: 6.1559,
    routeInfo: '~20\' από Salève',
    altitude: '375 μ.',
    description:
      'Περιήγηση στο σιντριβάνι Jet d\'Eau (140 μ.), το Ρολόι των Λουλουδιών και την Πλατεία των Εθνών (Μέγαρο ΟΗΕ & Broken Chair).',
    image: '/images/places/geneva.jpg',
  },
  {
    id: 10,
    label: '9β',
    title: 'CERN Science Gateway (Κορυφαία Στιγμή)',
    day: 4,
    dayLabel: 'Τρί. 6/4 · 14:00–15:30',
    lat: 46.233,
    lng: 6.0556,
    routeInfo: '~20\' από κέντρο Γενεύης',
    altitude: '430 μ.',
    description:
      'Επίσημη εκπαιδευτική επίσκεψη του Γυμνασίου Αρναίας στο CERN Science Gateway: Lab Workshop (Lab A) & διαδραστικές εκθέσεις LHC.',
    image: '/images/places/cern.jpg',
    highlight: true,
  },
  {
    id: 11,
    label: '10α',
    title: 'Μιλάνο (Διανυκτέρευση)',
    day: 4,
    dayLabel: 'Τρί. 6/4 βράδυ',
    lat: 45.4685,
    lng: 9.1824,
    routeInfo: '337 χλμ. από CERN (~4,5–5 ώρες με στάση)',
    altitude: '120 μ.',
    description:
      'Οδική μετάβαση προς Μιλάνο με στάση για βραδινό στον ιταλικό αυτοκινητόδρομο. Διανυκτέρευση με πρωινό.',
    image: '/images/places/geneva.jpg',
  },
  {
    id: 12,
    label: '10β',
    title: 'Αεροδρόμιο Μπέργκαμο (BGY)',
    day: 5,
    dayLabel: 'Τετ. 7/4 · 10:30',
    lat: 45.669,
    lng: 9.7074,
    routeInfo: '58,4 χλμ. από Μιλάνο (~1 ώρα & 15\'–30\')',
    altitude: '238 μ.',
    description:
      'Πτήση επιστροφής στις 10:30 με Ryanair προς Θεσσαλονίκη (SKG) και οδική επιστροφή στην Αρναία.',
    image: '/images/places/chamonix.jpg',
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    date: '3 Απριλίου 2027',
    weekday: 'Σάββατο',
    title: 'Άφιξη στις Άλπεις',
    subtitle: 'Θεσσαλονίκη ➔ Μιλάνο ➔ Σαμονί',
    overnight: 'Σαμονί (με πρωινό)',
    color: DAY_COLORS[1],
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    items: [
      {
        time: 'Πρωί / Μεσημέρι',
        title: 'Πτήση Θεσσαλονίκη (SKG) ➔ Μιλάνο Μαλπένσα (MXP)',
        detail: 'Αναχώρηση με Aegean Airlines προς Ιταλία.',
      },
      {
        time: '~3–3,5 ώρες',
        title: 'Οδική διαδρομή προς Σαμονί',
        detail:
          'Άμεση αναχώρηση με τουριστικό λεωφορείο και διέλευση από τη διάσημη σήραγγα του Mont Blanc.',
      },
      {
        time: 'Απόγευμα',
        title: 'Άφιξη & βόλτα στο Chamonix',
        detail:
          'Τακτοποίηση στο ξενοδοχείο, πρώτη γνωριμία και απογευματινή βόλτα στο κέντρο του αλπικού χωριού.',
      },
    ],
  },
  {
    day: 2,
    date: '4 Απριλίου 2027',
    weekday: 'Κυριακή',
    title: 'Παγετώνας Mer de Glace & Λίμνη Αννεσύ',
    subtitle: 'Montenvers (1.913 μ.) ➔ Παλιά Πόλη Αννεσύ',
    overnight: 'Αννεσύ (με πρωινό)',
    color: DAY_COLORS[2],
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    items: [
      {
        time: '09:00 – 12:30',
        title: 'Κόκκινο Οδοντωτό Τρένο Montenvers & Παγοσπηλιά',
        detail:
          'Ανάβαση στα 1.913 μ., κατάβαση με τηλεκαμπίνα στον παγετώνα Mer de Glace, είσοδος στην Παγοσπηλιά (Grotte de Glace) & επίσκεψη στο κέντρο παγετωνολογίας Glaciorium.',
      },
      {
        time: 'Μεσημέρι',
        title: 'Μετάβαση στο Αννεσύ',
        detail: 'Διαδρομή ~100 χλμ. (~1 ώρα & 15\') προς την πανέμορφη πόλη της Άνω Σαβοΐας.',
      },
      {
        time: 'Απόγευμα',
        title: 'Κρουαζιέρα στη Λίμνη & Παλιά Πόλη',
        detail:
          '1ωρη κρουαζιέρα με πλοίο στη Λίμνη Αννεσύ και περίπατος στα κανάλια (Palais de l\'Île, Pont des Amours).',
      },
    ],
  },
  {
    day: 3,
    date: '5 Απριλίου 2027',
    weekday: 'Δευτέρα',
    title: 'Φαράγγι, Κάστρο & Αεροδυναμική πάνω από τη Λίμνη',
    subtitle: 'Gorges du Fier ➔ Château de Menthon ➔ Col de la Forclaz',
    overnight: 'Αννεσύ (με πρωινό)',
    color: DAY_COLORS[3],
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
    items: [
      {
        time: '10:00 – 11:30',
        title: 'Φαράγγι Gorges du Fier',
        detail:
          'Πεζοπορία στην κρεμαστή μεταλλική εξέδρα, 25 μ. πάνω από τους καταρράκτες και τις «γιγάντιες χύτρες».',
      },
      {
        time: '13:30 – 16:30',
        title: 'Κάστρο Menthon-Saint-Bernard & Col de la Forclaz',
        detail:
          'Επίσκεψη στο μεσαιωνικό κάστρο και ανάβαση στο πέρασμα Col de la Forclaz (1.150 μ.) με πανοραμική θέα της λίμνης και απογειώσεις αλεξίπτωτων πλαγιάς.',
      },
      {
        time: 'Απόγευμα',
        title: 'Ελεύθερος χρόνος στο Αννεσύ',
        detail: 'Βόλτα, σουβενίρ και χαλάρωση στην Παλιά Πόλη.',
      },
    ],
  },
  {
    day: 4,
    date: '6 Απριλίου 2027',
    weekday: 'Τρίτη',
    title: 'Τελεφερίκ Salève, Γενεύη & CERN ➔ Μιλάνο',
    subtitle: 'Η μεγάλη μέρα στην καρδιά της σύγχρονης Φυσικής',
    overnight: 'Μιλάνο (με πρωινό)',
    color: DAY_COLORS[4],
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    items: [
      {
        time: '08:00',
        title: 'Αναχώρηση από Αννεσύ',
        detail: 'Φόρτωση αποσκευών στο πούλμαν και αναχώρηση προς τα γαλλο-ελβετικά σύνορα.',
      },
      {
        time: '08:45 – 10:15',
        title: 'Τελεφερίκ Téléphérique du Salève (1.100 μ.)',
        detail: 'Θέα 360° πάνω από τη Γενεύη, τη λίμνη Λεμάν και τις κορυφές του Mont Blanc.',
      },
      {
        time: '10:30 – 12:45',
        title: 'Περιήγηση στο κέντρο της Γενεύης',
        detail:
          'Σιντριβάνι Jet d\'Eau, Ρολόι Λουλουδιών και Πλατεία των Εθνών (Μέγαρο ΟΗΕ & Broken Chair).',
      },
      {
        time: '14:00 – 15:30',
        title: 'Επίσημη Επίσκεψη στο CERN Science Gateway',
        detail:
          'Εγκεκριμένη κράτηση Γυμνασίου Αρναίας: Lab Workshop (Lab A) & διαδραστικές εκθέσεις επιταχυντών LHC.',
        isHighlight: true,
      },
      {
        time: '16:00 – 20:45',
        title: 'Μετάβαση προς Μιλάνο',
        detail: 'Οδική διαδρομή 337 χλμ. με στάση για βραδινό φαγητό στον ιταλικό αυτοκινητόδρομο.',
      },
    ],
  },
  {
    day: 5,
    date: '7 Απριλίου 2027',
    weekday: 'Τετάρτη',
    title: 'Πρωινή Επιστροφή στην Ελλάδα',
    subtitle: 'Μιλάνο ➔ Μπέργκαμο (BGY) ➔ Θεσσαλονίκη ➔ Αρναία',
    overnight: 'Επιστροφή στην Αρναία',
    color: DAY_COLORS[5],
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    items: [
      {
        time: '06:45 – 07:00',
        title: 'Αναχώρηση από το ξενοδοχείο',
        detail: 'Μεταφορά στο αεροδρόμιο Μπέργκαμο (BGY) (~1 ώρα & 15\'–30\').',
      },
      {
        time: '10:30',
        title: 'Πτήση επιστροφής με Ryanair (BGY ➔ SKG)',
        detail: 'Άφιξη στη Θεσσαλονίκη και οδική μεταφορά στην Αρναία γεμάτοι εικόνες και εμπειρίες!',
      },
    ],
  },
];

export const TICKETS: TicketItem[] = [
  {
    id: 1,
    name: 'Τρενάκι Montenvers + Τηλεκαμπίνα + Παγοσπηλιά & Glaciorium',
    location: 'Σαμονί',
    price: '~31,20 € – 35,80 € (+3 € κάρτα)',
    siteLabel: 'montblancnaturalresort.pro',
    url: 'https://www.montblancnaturalresort.com',
  },
  {
    id: 2,
    name: 'Κρουαζιέρα 1 ώρας στη Λίμνη Αννεσύ (Compagnie des Bateaux)',
    location: 'Αννεσύ',
    price: '~14,50 € – 20,00 €',
    siteLabel: 'bateaux-annecy.com',
    url: 'https://www.bateaux-annecy.com',
  },
  {
    id: 3,
    name: 'Φαράγγι & Καταρράκτες Gorges du Fier',
    location: 'Αννεσύ',
    price: '~2,70 € – 5,50 €',
    siteLabel: 'gorgesdufier.com',
    url: 'https://www.gorgesdufier.com',
  },
  {
    id: 4,
    name: 'Κάστρο Château de Menthon-Saint-Bernard',
    location: 'Αννεσύ',
    price: '~5,50 € – 6,00 €',
    siteLabel: 'chateau-de-menthon.com',
    url: 'https://www.chateau-de-menthon.com',
  },
  {
    id: 5,
    name: 'Τελεφερίκ Téléphérique du Salève (μετ\' επιστροφής)',
    location: 'Γενεύη',
    price: '5,80 €',
    siteLabel: 'telepherique-du-saleve.com',
    url: 'https://www.telepherique-du-saleve.com',
  },
  {
    id: 6,
    name: 'CERN Science Gateway (6/4 · 14:00–15:30)',
    location: 'Γενεύη',
    price: '0,00 € (Δωρεάν)',
    isFree: true,
    siteLabel: 'visit.cern',
    url: 'https://visit.cern',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'chamonix',
    title: 'Mont Blanc & Σαμονί',
    location: '1.035 μ. · Άλπεις',
    day: 'Ημέρα 1',
    caption: 'Πανοραμική θέα του χιονισμένου Mont Blanc πάνω από το Σαμονί.',
    image: '/images/places/chamonix.jpg',
  },
  {
    id: 'montenvers',
    title: 'Montenvers & Mer de Glace',
    location: '1.913 μ. · Παγετώνας',
    day: 'Ημέρα 2',
    caption: 'Το κόκκινο οδοντωτό τρενάκι και ο επιβλητικός παγετώνας Mer de Glace.',
    image: '/images/places/montenvers.jpg',
  },
  {
    id: 'annecy',
    title: 'Παλιά Πόλη & Λίμνη Αννεσύ',
    location: '450 μ. · Άνω Σαβοΐα',
    day: 'Ημέρα 2',
    caption: 'Τα μεσαιωνικά κανάλια, το Palais de l\'Île και η τιρκουάζ Λίμνη Αννεσύ.',
    image: '/images/places/annecy.jpg',
  },
  {
    id: 'gorges',
    title: 'Φαράγγι Gorges du Fier',
    location: '420 μ. · Lovagny',
    day: 'Ημέρα 3',
    caption: 'Η κρεμαστή μεταλλική εξέδρα μέσα στο εντυπωσιακό στενό φαράγγι.',
    image: '/images/places/gorges-du-fier.jpg',
  },
  {
    id: 'menthon',
    title: 'Château de Menthon-Saint-Bernard',
    location: '560 μ. · Λίμνη Αννεσύ',
    day: 'Ημέρα 3',
    caption: 'Το παραμυθένιο κάστρο στην ανατολική όχθη της λίμνης.',
    image: '/images/places/menthon.jpg',
  },
  {
    id: 'forclaz',
    title: 'Πέρασμα Col de la Forclaz',
    location: '1.150 μ. · Θέα Λίμνης',
    day: 'Ημέρα 3',
    caption: 'Θέα από ψηλά στη Λίμνη Αννεσύ και αλεξίπτωτα πλαγιάς στον ουρανό.',
    image: '/images/places/forclaz.jpg',
  },
  {
    id: 'saleve',
    title: 'Téléphérique du Salève',
    location: '1.100 μ. · Σύνορα FR/CH',
    day: 'Ημέρα 4',
    caption: 'Θέα 360° της Γενεύης και της λίμνης Λεμάν από το μπαλκόνι των 1.100 μ.',
    image: '/images/places/saleve.jpg',
  },
  {
    id: 'geneva',
    title: 'Γενεύη — Jet d\'Eau & ΟΗΕ',
    location: '375 μ. · Ελβετία',
    day: 'Ημέρα 4',
    caption: 'Το εμβληματικό σιντριβάνι Jet d\'Eau και η Πλατεία των Εθνών.',
    image: '/images/places/geneva.jpg',
  },
  {
    id: 'cern',
    title: 'CERN Science Gateway',
    location: '430 μ. · Γενεύη',
    day: 'Ημέρα 4 · Κορυφαία Στιγμή',
    caption: 'Τα κυλινδρικά κτίρια του Renzo Piano και τα εργαστήρια του LHC.',
    image: '/images/places/cern.jpg',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  category: 'Ρούχα & Παπούτσια' | 'Αξεσουάρ & Έγγραφα';
}

export const PACKING_CHECKLIST: ChecklistItem[] = [
  { id: 'layers', label: 'Ντύσιμο σε στρώσεις (φλις + ζεστό φούτερ)', category: 'Ρούχα & Παπούτσια' },
  { id: 'jacket', label: 'Αδιάβροχο / αντιανεμικό μπουφάν', category: 'Ρούχα & Παπούτσια' },
  { id: 'shoes', label: 'Κλειστά αθλητικά παπούτσια με καλή σόλα (όχι πάνινα για Σαμονί/Φαράγγι)', category: 'Ρούχα & Παπούτσια' },
  { id: 'gloves', label: 'Σκούφος & γάντια στο σακίδιο (για Montenvers -2°C)', category: 'Ρούχα & Παπούτσια' },
  { id: 'sunglasses', label: 'Γυαλιά ηλίου (απαραίτητα για την αντανάκλαση στο χιόνι)', category: 'Αξεσουάρ & Έγγραφα' },
  { id: 'backpack', label: 'Μικρό σακίδιο πλάτης ημέρας & παγούρι', category: 'Αξεσουάρ & Έγγραφα' },
  { id: 'card', label: 'Χρεωστική / προπληρωμένη κάρτα (π.χ. Revolut) + λίγα μετρητά σε €', category: 'Αξεσουάρ & Έγγραφα' },
  { id: 'id', label: 'Ταυτότητα νέου τύπου (λατινικοί χαρακτήρες) ή Διαβατήριο + ΕΚΑΑ', category: 'Αξεσουάρ & Έγγραφα' },
];
