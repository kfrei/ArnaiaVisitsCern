import { CheckCircle2, Smartphone, MapPin, MessageSquareHeart, Rocket } from 'lucide-react';

const PHASES = [
  {
    phase: 'Φάση 1',
    status: 'Live Τώρα',
    active: true,
    icon: Rocket,
    title: 'Landing Page & Διαδραστικός Χάρτης',
    desc: 'Mobile-first παρουσίαση της εκδρομής, διαδραστικός χάρτης 10+ σημείων, πρόγραμμα 5 ημερών, εισιτήρια και φωτογραφικό υλικό.',
  },
  {
    phase: 'Φάση 2',
    status: 'Επόμενο Βήμα',
    active: false,
    icon: Smartphone,
    title: 'Πλήρης Οδηγός Γονέων & Apps',
    desc: 'Αναλυτικές οδηγίες για Revolut / Revolut <18, offline χάρτες, έγγραφα ταξιδιού, σύντομα βίντεο & τελικά ξενοδοχεία στον χάρτη.',
  },
  {
    phase: 'Φάση 3',
    status: 'Πριν την Αναχώρηση',
    active: false,
    icon: MapPin,
    title: 'Gmail Sign-in & Live Check-in στον Χάρτη',
    desc: 'Είσοδος με Google (Gmail) και ζωντανό «Check-in» τοποθεσίας από τους συνοδούς ώστε οι γονείς στην Αρναία να βλέπουν πού βρισκόμαστε.',
  },
  {
    phase: 'Φάση 4',
    status: 'Κατά την Εκδρομή',
    active: false,
    icon: MessageSquareHeart,
    title: 'Public Chat Room & Φωτογραφίες',
    desc: 'Ζωντανή ροή σχολίων και φωτογραφιών μεταξύ αποστολής και γονέων κάτω από τον χάρτη, με ασφάλεια και διαχείριση από εκπαιδευτικούς.',
  },
];

export function RoadmapPreview() {
  return (
    <section id="roadmap" className="border-t border-slate-200/80 bg-[#071b36] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold text-sky-200">
          Roadmap Εφαρμογής
        </span>
        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Τι Έρχεται στη Συνέχεια στο ArnaiaVisitCern.web.app
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-300 sm:text-base">
          Ξεκινάμε με την ενημερωτική σελίδα και χτίζουμε σταδιακά μια ζωντανή εφαρμογή για
          μαθητές, εκπαιδευτικούς και γονείς μέχρι την αναχώρηση του Απριλίου 2027.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map(({ phase, status, active, icon: Icon, title, desc }) => (
            <div
              key={phase}
              className={`rounded-3xl border p-5 transition ${
                active
                  ? 'border-emerald-400/50 bg-emerald-500/10'
                  : 'border-white/12 bg-white/5 hover:bg-white/8'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-sky-300">
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    active
                      ? 'bg-emerald-400/20 text-emerald-200'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {active && <CheckCircle2 className="h-3 w-3" />}
                  {status}
                </span>
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                {phase}
              </p>
              <h3 className="mt-1 text-base font-extrabold text-white">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
