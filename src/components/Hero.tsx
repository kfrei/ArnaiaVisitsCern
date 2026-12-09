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
    <section id="top" className="relative overflow-hidden bg-[#071b36] text-white">
      <div className="absolute inset-0">
        <img
          src="/images/places/chamonix.jpg"
          alt="Mont Blanc & Chamonix"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071b36]/75 via-[#0b2545]/82 to-[#071b36]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12">
        <div className="grid items-center gap-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-bold text-sky-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              3 – 7 Απριλίου 2027 · Σε {timeLeft.days} ημέρες ({timeLeft.hours} ώρ.)
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
              Γυμνάσιο Αρναίας{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent">
                Άλπεις &amp; CERN 2027
              </span>
            </h1>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-bold text-[#071b36] shadow-lg shadow-sky-500/25 transition hover:bg-sky-300"
              >
                <Camera className="h-4 w-4" />
                Δες τα Μέρη
              </a>
              <a
                href="#map"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Compass className="h-4 w-4" />
                Χάρτης Διαδρομής
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl shadow-black/40">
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

        {/* 4 Essential Facts Only */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-md">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              <Calendar className="h-3.5 w-3.5" /> Ημερομηνίες
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">3 – 7 Απριλίου 2027</p>
            <p className="text-[11px] text-slate-300">5 ημέρες · 4 βράδια</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-md">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              <Users className="h-3.5 w-3.5" /> Αποστολή
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">28 μαθητές &amp; 3 συνοδοί</p>
            <p className="text-[11px] text-slate-300">Γυμνάσιο Αρναίας</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-3.5 backdrop-blur-md">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              <BedDouble className="h-3.5 w-3.5" /> Διανυκτερεύσεις
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">Σαμονί · 2× Αννεσύ · Μιλάνο</p>
            <p className="text-[11px] text-slate-300">Με πρωινό · icore.travel</p>
          </div>

          <div className="rounded-2xl border border-rose-400/35 bg-rose-500/15 p-3.5 backdrop-blur-md">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-200">
              <Atom className="h-3.5 w-3.5" /> CERN Science Gateway
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">Τρίτη 6/4 · 14:00–15:30</p>
            <p className="text-[11px] text-rose-100">Lab Workshop &amp; Exhibition</p>
          </div>
        </div>
      </div>
    </section>
  );
}
