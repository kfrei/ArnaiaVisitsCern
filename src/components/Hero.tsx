import { useEffect, useState } from 'react';
import { Calendar, Users, Atom, Plane, Building2, Compass, ArrowDown } from 'lucide-react';
import { TRIP_DEPARTURE_ISO } from '../data/tripData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, new Date(TRIP_DEPARTURE_ISO).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  return { days, hours, minutes };
}

export function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#071b36] text-white"
    >
      {/* Background Mont Blanc image with alpine-navy gradient overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/places/chamonix.jpg"
          alt="Πανοραμική θέα Mont Blanc πάνω από το Σαμονί"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071b36]/80 via-[#0b2545]/82 to-[#071b36]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left column: Headline, mission badge, CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Εκπαιδευτική Επίσκεψη · 3 – 7 Απριλίου 2027
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              Γυμνάσιο Αρναίας{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-200 bg-clip-text text-transparent">
                Άλπεις &amp; CERN 2027
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Από τις χιονισμένες κορυφές του <strong>Mont Blanc</strong> και τα κανάλια της{' '}
              <strong>Λίμνης Αννεσύ</strong>, στην καρδιά της σύγχρονης Φυσικής στο{' '}
              <strong>CERN Science Gateway</strong> στη Γενεύη.
            </p>

            {/* Countdown pill */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                Αντίστροφη μέτρηση
              </span>
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-white sm:text-base">
                <span className="rounded-lg bg-[#071b36]/80 px-2.5 py-1">
                  {timeLeft.days} <span className="font-sans text-[11px] font-medium text-sky-300">ημ.</span>
                </span>
                <span className="rounded-lg bg-[#071b36]/80 px-2.5 py-1">
                  {timeLeft.hours} <span className="font-sans text-[11px] font-medium text-sky-300">ώρ.</span>
                </span>
                <span className="rounded-lg bg-[#071b36]/80 px-2.5 py-1">
                  {timeLeft.minutes} <span className="font-sans text-[11px] font-medium text-sky-300">λεπ.</span>
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#map"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-[#071b36] shadow-lg shadow-sky-500/25 transition hover:bg-sky-300 active:scale-[0.99]"
              >
                <Compass className="h-4 w-4" />
                Διαδραστικός Χάρτης
              </a>
              <a
                href="#itinerary"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Πρόγραμμα 5 Ημερών
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right column: Official Expedition Brand Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl shadow-black/40">
              <img
                src="/images/arnaia-cern-2027-logo.jpeg"
                alt="Arnaia's High School @ CERN 2027 — Proudly Sponsored by Fluor"
                className="w-full object-cover"
              />
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-4 py-3 text-slate-700">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/gymnasio-arnaias.png"
                    alt="Γυμνάσιο Αρναίας"
                    className="h-9 w-auto rounded object-contain"
                  />
                </div>
                <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                  CERN · 6/4 · 14:00
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Trip Facts Strip */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Calendar className="h-4 w-4" /> Ημερομηνίες
            </div>
            <p className="mt-1.5 text-sm font-bold text-white">3 – 7 Απριλίου 2027</p>
            <p className="mt-0.5 text-xs text-slate-300">5 ημέρες · Σαμονί, 2× Αννεσύ, Μιλάνο</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Users className="h-4 w-4" /> Αποστολή
            </div>
            <p className="mt-1.5 text-sm font-bold text-white">30 μαθητές &amp; 4 συνοδοί</p>
            <p className="mt-0.5 text-xs text-slate-300">Ηλικίες 13–14 ετών · Γυμνάσιο Αρναίας</p>
          </div>

          <div className="rounded-2xl border border-rose-400/35 bg-rose-500/15 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-200">
              <Atom className="h-4 w-4" /> Κορυφαία Στιγμή
            </div>
            <p className="mt-1.5 text-sm font-bold text-white">CERN Science Gateway</p>
            <p className="mt-0.5 text-xs text-rose-100">Τρίτη 6/4/2027 · 14:00 – 15:30</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Plane className="h-4 w-4" /> Πτήσεις
            </div>
            <p className="mt-1.5 text-sm font-bold text-white">SKG ➔ MXP | BGY ➔ SKG</p>
            <p className="mt-0.5 text-xs text-slate-300">Aegean (3/4) · Ryanair 10:30 (7/4)</p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-md sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Building2 className="h-4 w-4" /> Διοργάνωση
            </div>
            <p className="mt-1.5 text-sm font-bold text-white">icore.travel</p>
            <p className="mt-0.5 text-xs text-slate-300">Διαμονή με πρωινό, πούλμαν &amp; συνοδός</p>
          </div>
        </div>
      </div>
    </section>
  );
}
