import { Calendar, Users, Atom, MapPin, Camera, Compass } from 'lucide-react';

export function Hero() {

  return (
    <section id="top" className="relative bg-slate-50">
      {/* Full-bleed Blended Alps + CERN Hero */}
      <div className="relative min-h-[430px] overflow-hidden bg-[#062133] pb-24 pt-12 text-white sm:min-h-[520px] sm:pb-28 sm:pt-20">
        <div className="absolute inset-0">
          <img
            src="/images/hero-alps-cern.jpg"
            alt="Μικτή πανοραμική εικόνα Άλπεων, Mont Blanc και CERN"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle left-to-right & bottom gradient so text is crisp while Alps + CERN Globe shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#062133]/85 via-[#062133]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062133]/90 via-transparent to-[#062133]/35" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-[#062133]/65 px-3.5 py-1 text-xs font-bold text-cyan-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              3 – 7 Απριλίου 2027
            </div>

            <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl lg:leading-[1.04]">
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-transparent">
                CERN
              </span>{' '}
              &amp; Άλπεις 2027
            </h1>

            <p className="mt-2.5 text-sm font-semibold tracking-wide text-cyan-100 drop-shadow-xs sm:text-base">
              Εκπαιδευτική Αποστολή Γυμνασίου Αρναίας
            </p>

            <p className="mt-4 rounded-2xl border border-white/15 bg-[#062133]/65 p-4 text-xs leading-relaxed text-slate-100 backdrop-blur-md sm:text-sm">
              Στο <strong>CERN</strong> — το μεγαλύτερο κέντρο σωματιδιακής φυσικής στον κόσμο —
              επιστήμονες από όλη τη Γη αναζητούν πώς δημιουργήθηκε το Σύμπαν. Μέσα από τον υπόγειο{' '}
              <strong>Μεγάλο Επιταχυντή Αδρονίων (LHC)</strong> μήκους 27 χλμ., όπου ανακαλύφθηκε
              το <strong>μποζόνιο Higgs</strong> (το περίφημο <em>«σωματίδιο του Θεού»</em>), οι
              μαθητές μας θα γνωρίσουν από κοντά την αιχμή της σύγχρονης επιστήμης και τεχνολογίας.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-extrabold text-[#062133] shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
              >
                <Camera className="h-4 w-4" />
                Εξερεύνησε τα Μέρη
              </a>
              <a
                href="#map"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#062133]/50 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4" />
                Χάρτης Διαδρομής
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating White Summary Bar */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xl shadow-slate-900/10 sm:p-5 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600">
              <Calendar className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Ημερομηνίες
              </p>
              <p className="text-sm font-extrabold text-[#062133]">3 – 7 Απρ. 2027</p>
              <p className="text-[11px] text-slate-500">5 ημέρες · 4 βράδια</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Αποστολή
              </p>
              <p className="text-sm font-extrabold text-[#062133]">28 μαθητές · 3 συνοδοί</p>
              <p className="text-[11px] text-slate-500">Γυμνάσιο Αρναίας</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Πόλεις
              </p>
              <p className="text-sm font-extrabold text-[#062133]">
                Chamonix ➔ Annecy ➔ Γενεύη ➔ Μιλάνο
              </p>
              <p className="text-[11px] text-slate-500">Γαλλία · Ελβετία · Ιταλία</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <Atom className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                CERN Gateway
              </p>
              <p className="text-sm font-extrabold text-[#062133]">Τρίτη 6/4 · 14:00</p>
              <p className="text-[11px] text-slate-500">Lab A &amp; Exhibition</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
