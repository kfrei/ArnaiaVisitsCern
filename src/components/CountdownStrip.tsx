import { useEffect, useState } from 'react';
import { TRIP_DEPARTURE_ISO } from '../data/tripData';
import { caps } from '../utils/text';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  done: boolean;
}

const TARGET_MS = new Date(TRIP_DEPARTURE_ISO).getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, done: true };
  }
  const totalMinutes = Math.floor(diff / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, done: false };
}

export function CountdownStrip() {
  const [time, setTime] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTime(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: String(time.days), label: 'Ημέρες' },
    { value: String(time.hours).padStart(2, '0'), label: 'Ώρες' },
    { value: String(time.minutes).padStart(2, '0'), label: 'Λεπτά' },
  ];

  return (
    <div className="relative overflow-hidden bg-[#062133] pt-8 pb-4 text-white sm:pt-10 sm:pb-6">
      {/* Subtle liquid ambient glow behind the glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400/20 via-sky-300/25 to-indigo-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.06] px-5 py-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:px-8 sm:py-6">
          {/* Specular liquid-glass sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.13] to-transparent"
          />

          <p className="relative text-center text-[10px] font-bold tracking-[0.22em] text-cyan-200/85 sm:text-[11px]">
            {time.done
              ? caps('Η αποστολή ξεκίνησε')
              : caps('Αντίστροφη μέτρηση · Αναχώρηση 3 Απριλίου 2027')}
          </p>

          <div className="relative mt-4 flex items-center justify-center gap-2.5 sm:gap-4">
            {units.map((unit, idx) => (
              <div key={unit.label} className="flex items-center gap-2.5 sm:gap-4">
                <div className="flex min-w-[78px] flex-col items-center rounded-2xl border border-white/15 bg-white/[0.07] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md sm:min-w-[104px] sm:px-5 sm:py-3">
                  <span className="bg-gradient-to-b from-white via-sky-100 to-cyan-200 bg-clip-text text-3xl font-extrabold leading-none tracking-tight text-transparent tabular-nums sm:text-4xl">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-[10px] font-semibold tracking-wider text-slate-300 sm:text-xs">
                    {unit.label}
                  </span>
                </div>

                {idx < units.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pb-4 text-xl font-bold text-cyan-300/60 sm:text-2xl"
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
