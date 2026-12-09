import { Calendar, Users, MapPin } from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { caps } from '../utils/text';

export function Hero() {

  return (
    <section id="top" className="relative bg-[#faf7f2] pb-12 sm:pb-16">
      {/* Full-bleed Blended Alps + CERN Hero */}
      <div className="relative flex min-h-[560px] items-center overflow-hidden bg-[#062133] pb-28 pt-12 text-white sm:min-h-[650px] sm:pb-32 sm:pt-16 lg:min-h-[720px]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-alps-cern.jpg?v=5"
            alt="Μικτή πανοραμική εικόνα Άλπεων, Mont Blanc και CERN"
            fetchPriority="high"
            className="h-full w-full object-cover object-[70%_55%] sm:object-center"
          />
          {/* Mobile: balanced vertical scrim for crisp legibility on narrow screens */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#062133]/80 via-[#062133]/50 to-[#062133]/85 sm:hidden" />
          {/* Desktop: keep dark gradient concentrated on the left so right side (CERN Globe & Alps) shines brightly */}
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#062133]/92 via-[#062133]/45 via-48% to-transparent" />
          <div className="hidden sm:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#062133]/75 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg lg:max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-[#062133]/65 px-3.5 py-1.5 text-xs font-bold text-cyan-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              3 – 7 Απριλίου 2027
            </div>

            <h1 className="mt-6 font-extrabold tracking-tight text-white drop-shadow-md sm:mt-8">
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-5xl leading-none text-transparent sm:text-6xl lg:text-7xl">
                CERN
              </span>
              <span className="mt-2 block text-4xl leading-tight sm:text-5xl lg:text-6xl">
                {caps('& Άλπεις 2027')}
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-100 drop-shadow-xs sm:mt-6 sm:text-base sm:leading-7">
              Η εκπαιδευτική αποστολή του Γυμνασίου Αρναίας στην καρδιά της σύγχρονης φυσικής και
              των Άλπεων.
            </p>

            <div className="mt-9 inline-flex items-center gap-3 border-t border-white/20 pt-5 sm:mt-11">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-cyan-200/85">
                {caps('Υπερήφανος Χορηγός')}
              </span>
              <span className="h-4 w-px bg-white/25" aria-hidden="true" />
              <span className="font-sans text-lg font-black italic tracking-wider text-white drop-shadow-xs sm:text-xl">
                FLUOR<sup className="ml-0.5 text-[10px] font-semibold not-italic opacity-80">®</sup>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating White Summary Bar */}
      <div className="relative z-10 mx-auto -mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-6 lg:grid-cols-4">
          <div className="flex items-start gap-3.5">
            <Calendar className="mt-0.5 h-9 w-9 shrink-0 text-slate-700 stroke-[1.25]" />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400">
                {caps('Ημερομηνίες')}
              </p>
              <p className="text-sm font-extrabold text-[#062133]">3 – 7 Απρ. 2027</p>
              <p className="text-[11px] text-slate-500">5 ημέρες · 4 βράδια</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Users className="mt-0.5 h-9 w-9 shrink-0 text-slate-700 stroke-[1.25]" />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400">
                {caps('Αποστολή')}
              </p>
              <p className="text-sm font-extrabold text-[#062133]">28 μαθητές · 3 συνοδοί</p>
              <p className="text-[11px] text-slate-500">Γυμνάσιο Αρναίας</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <MapPin className="mt-0.5 h-9 w-9 shrink-0 text-slate-700 stroke-[1.25]" />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400">
                {caps('Πόλεις')}
              </p>
              <p className="text-sm font-extrabold text-[#062133]">
                Chamonix · Annecy · Γενεύη · Μιλάνο
              </p>
              <p className="text-[11px] text-slate-500">Γαλλία · Ελβετία · Ιταλία</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <ClassicAtomIcon className="mt-0.5 h-9 w-9 shrink-0 text-slate-700" />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-slate-400">
                CERN GATEWAY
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
