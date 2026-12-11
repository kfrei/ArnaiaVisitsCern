import { useEffect, useState } from 'react';
import { TRIP_DEPARTURE_ISO } from '../data/tripData';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

const TARGET_MS = new Date(TRIP_DEPARTURE_ISO).getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, done: false };
}

export function CountdownStrip() {
  const { isEn } = useLanguage();
  const [time, setTime] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTime(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: String(time.days), label: isEn ? 'Days' : 'Ημέρες' },
    { value: String(time.hours).padStart(2, '0'), label: isEn ? 'Hours' : 'Ώρες' },
    { value: String(time.minutes).padStart(2, '0'), label: isEn ? 'Minutes' : 'Λεπτά' },
    { value: String(time.seconds).padStart(2, '0'), label: isEn ? 'Sec' : 'Δευτ.' },
  ];

  return (
    <div className="relative overflow-hidden bg-[#062133] pt-8 pb-4 text-white sm:pt-10 sm:pb-6">
      {/* Subtle liquid ambient glow behind the glass tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400/20 via-sky-300/25 to-indigo-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <p className="text-center text-[11px] font-bold tracking-[0.24em] text-cyan-200/85 sm:text-xs">
          {time.done
            ? isEn
              ? 'THE MISSION HAS BEGUN'
              : caps('Η αποστολή ξεκίνησε')
            : isEn
              ? '3 APRIL 2027'
              : caps('3 Απριλίου 2027')}
        </p>

        <div className="mt-4 flex items-center justify-center gap-1.5 sm:gap-3.5">
          {units.map((unit, idx) => (
            <div key={unit.label} className="flex items-center gap-1.5 sm:gap-3.5">
              <div className="relative flex min-w-[68px] flex-col items-center overflow-hidden rounded-2xl border border-white/20 bg-white/[0.07] px-2.5 py-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_14px_32px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:min-w-[100px] sm:px-5 sm:py-3.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.15] to-transparent"
                />
                <span className="relative bg-gradient-to-b from-white via-sky-100 to-cyan-200 bg-clip-text text-2xl font-extrabold leading-none tracking-tight text-transparent tabular-nums sm:text-4xl">
                  {unit.value}
                </span>
                <span className="relative mt-1.5 text-[10px] font-semibold tracking-wider text-slate-300 sm:text-xs">
                  {unit.label}
                </span>
              </div>

              {idx < units.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pb-4 text-lg font-bold text-cyan-300/60 sm:text-2xl"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
