import { useEffect, useState } from 'react';
import { Calendar, Users, Atom, BedDouble, Camera, Compass } from 'lucide-react';
import { TRIP_DEPARTURE_ISO } from '../data/tripData';

function getTimeLeft() {
  const diff = Math.max(0, new Date(TRIP_DEPARTURE_ISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
  };
}

export function Hero() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative bg-slate-50">
      {/* Full-bleed Alpine Hero */}
      <div className="relative overflow-hidden bg-[#062133] pb-20 pt-10 text-white sm:pb-24 sm:pt-14">
        <div className="absolute inset-0">
          <img
            src="/images/places/chamonix.jpg"
            alt="Mont Blanc & Chamonix"
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#062133]/75 via-[#062133]/65 to-[#062133]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/15 px-3.5 py-1 text-xs font-bold text-cyan-200 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                3 – 7 Απριλίου 2027 · Σε {timeLeft.days} ημέρες ({timeLeft.hours} ώρ.)
              </div>

              <h1 className="mt-3 text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.04]">
                Άλπεις &amp;{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-transparent">
                  CERN 2027
                </span>
              </h1>
              <p className="mt-2 text-sm font-semibold tracking-wide text-cyan-100/90 sm:text-base">
                Εκπαιδευτική Αποστολή Γυμνασίου Αρναίας
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-extrabold text-[#062133] shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
                >
                  <Camera className="h-4 w-4" />
                  Εξερεύνησε τα Μέρη
                </a>
                <a
                  href="#map"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <Compass className="h-4 w-4" />
                  Χάρτης Διαδρομής
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl shadow-black/45">
                <img
                  src="/images/arnaia-cern-2027-logo.jpeg"
                  alt="Arnaia's High School @ CERN 2027 — Proudly Sponsored by Fluor"
                  className="w-full object-cover"
                />
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-4 py-2.5">
                  <img
                    src="/images/gymnasio-arnaias.png"
                    alt="Γυμνάσιο Αρναίας"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                    CERN · 6/4 · 14:00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating White Summary Bar (HASI style) */}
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
              <BedDouble className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Διανυκτερεύσεις
              </p>
              <p className="text-sm font-extrabold text-[#062133]">Σαμονί · 2× Αννεσύ · Μιλάνο</p>
              <p className="text-[11px] text-slate-500">Με πρωινό · icore.travel</p>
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
