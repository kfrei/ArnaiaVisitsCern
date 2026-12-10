import { useRef, useState } from 'react';
import { Flame, Play, RefreshCw, Snowflake, Zap, X } from 'lucide-react';
import { ClassicAtomIcon, CollisionIcon, MagnetFieldIcon, RingIcon } from './icons';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';

const STATS = [
  { value: '27 χλμ', label: 'Μήκος του επιταχυντή LHC', Icon: RingIcon },
  { value: '−271,3 °C', label: 'Πιο κρύο κι από το διάστημα', Icon: Snowflake },
  { value: '99,9999991%', label: 'της ταχύτητας του φωτός', Icon: Zap },
  { value: '2012', label: 'Ανακάλυψη του μποζονίου Higgs', Icon: ClassicAtomIcon },
  {
    value: '11.245',
    label: 'γύροι του δακτυλίου των 27 χλμ. το δευτερόλεπτο',
    Icon: RefreshCw,
  },
  { value: '1 δισ.', label: 'συγκρούσεις πρωτονίων το δευτερόλεπτο', Icon: CollisionIcon },
  {
    value: '5,5 τρισ. °C',
    label: 'σε συγκρούσεις ιόντων μολύβδου, πάνω από 100.000× πιο ζεστό από τον πυρήνα του Ήλιου',
    Icon: Flame,
  },
  {
    value: '8,3 Tesla',
    label: 'μαγνήτες πάνω από 100.000× ισχυρότεροι από το πεδίο της Γης',
    Icon: MagnetFieldIcon,
  },
];

const LHC_VIDEO_ID = 'd_OeQxoKocU';

export function CernNumbers() {
  const videoRef = useRef<HTMLDialogElement | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const openVideo = () => {
    setVideoOpen(true);
    videoRef.current?.showModal();
  };

  return (
    <section
      id="cern"
      className="relative scroll-mt-16 overflow-hidden bg-[#062133] py-16 text-white sm:py-24"
    >
      {/* Decorative particle-collision orbits */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] text-cyan-300/[0.07] sm:h-[820px] sm:w-[820px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <ellipse cx="400" cy="400" rx="380" ry="150" />
        <ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(60 400 400)" />
        <ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(120 400 400)" />
        <circle cx="400" cy="400" r="260" />
      </svg>
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">{caps('Γιατί το CERN')}</p>
          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            Στο <strong className="text-white">CERN</strong>, το μεγαλύτερο κέντρο σωματιδιακής
            φυσικής στον κόσμο, επιστήμονες από όλη τη Γη αναζητούν πώς δημιουργήθηκε το Σύμπαν.
            Μέσα από τον υπόγειο{' '}
            <strong className="text-white">Μεγάλο Επιταχυντή Αδρονίων (LHC)</strong> μήκους 27 χλμ.,
            όπου ανακαλύφθηκε το <strong className="text-white">μποζόνιο Higgs</strong> (το περίφημο{' '}
            <em>«σωματίδιο του Θεού»</em>), οι μαθητές και οι μαθήτριές μας θα γνωρίσουν από κοντά
            την αιχμή της σύγχρονης επιστήμης και τεχνολογίας.
          </p>
          <h2 className="mt-10 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Το CERN σε αριθμούς
          </h2>
        </Reveal>

        {/* Stat cards */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map(({ value, label, Icon }, i) => (
            <Reveal key={value} delay={(i % 4) * 90}>
              <div className="flex h-full flex-col items-center rounded-3xl border border-white/10 bg-white/[0.05] px-3 py-7 text-center backdrop-blur-md transition hover:border-cyan-300/30 hover:bg-white/[0.08] sm:px-5 sm:py-9">
                <Icon className="h-10 w-10 text-sky-400 stroke-[1.35] sm:h-12 sm:w-12" />
                <p className="mt-5 bg-gradient-to-r from-cyan-300 to-sky-100 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                  {value}
                </p>
                <p className="mt-2 text-xs leading-snug text-slate-300 sm:text-sm">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Feature card: the "God particle" */}
        <Reveal className="mt-5 sm:mt-6">
          <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-md sm:p-6 lg:grid-cols-2 lg:gap-10">
            <button
              type="button"
              onClick={openVideo}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl"
              aria-label="Δες το LHC σε 360°"
            >
              <img
                src="/images/places/cern-lhc-blue.jpg"
                alt="Η υπόγεια σήραγγα και ο ανιχνευτής του Μεγάλου Επιταχυντή Αδρονίων (LHC)"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-[#062133]/25 transition group-hover:bg-[#062133]/10">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#062133]/75 px-5 py-2.5 text-sm font-extrabold tracking-wide text-white shadow-xl ring-1 ring-white/30 backdrop-blur-md transition group-hover:scale-105 group-hover:bg-[#062133]/85">
                  <Play className="h-4 w-4 fill-white text-white" />
                  360°
                </span>
              </span>
            </button>

            <div className="px-1 pb-2 lg:px-0 lg:pb-0">
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Το «σωματίδιο του Θεού»
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Στις 4 Ιουλίου 2012 τα πειράματα ATLAS και CMS του CERN ανακοίνωσαν την ανακάλυψη
                του μποζονίου Higgs, του σωματιδίου που εξηγεί πώς αποκτά μάζα η ύλη. Έναν χρόνο
                μετά, οι Peter Higgs και François Englert τιμήθηκαν με το{' '}
                <strong className="text-white">Νόμπελ Φυσικής</strong>. Ο επιταχυντής βρίσκεται
                περίπου 100 μέτρα κάτω από τη γη, στα σύνορα Ελβετίας και Γαλλίας, όπου οι
                επιστήμονες αναπαράγουν συνθήκες λίγο μετά τη{' '}
                <strong className="text-white">Μεγάλη Έκρηξη</strong>. Και κάτι ακόμα: στο CERN
                γεννήθηκε το 1989 ο{' '}
                <strong className="text-white">Παγκόσμιος Ιστός (World Wide Web)</strong>.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openVideo}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-extrabold text-[#062133] shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300 active:scale-95"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Δες το LHC σε 360°
                </button>
                <span className="text-xs text-slate-400">
                  Η επίσκεψή μας: Τρίτη 6/4 · 14:00–15:30
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* LHC 360° video modal */}
      <dialog
        ref={videoRef}
        onClose={() => setVideoOpen(false)}
        onClick={(e) => {
          if (e.target === videoRef.current) videoRef.current.close();
        }}
        className="m-auto w-[94vw] max-w-4xl overflow-hidden rounded-3xl bg-[#062133] p-0 text-white shadow-2xl ring-1 ring-white/15"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <h3 className="text-base font-extrabold">Μέσα στον επιταχυντή LHC — BBC 360°</h3>
          <button
            type="button"
            onClick={() => videoRef.current?.close()}
            aria-label="Κλείσιμο βίντεο"
            className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          {videoOpen && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${LHC_VIDEO_ID}?autoplay=1&rel=0`}
              title="Step inside the Large Hadron Collider (360 video)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
