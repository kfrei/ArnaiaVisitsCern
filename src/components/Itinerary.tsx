import { useEffect, useRef, useState } from 'react';
import { BedDouble, ZoomIn, X } from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';
import { getTripData } from '../data/tripDataEn';

const DAY_IMAGES: Record<number, string> = {
  1: '/images/places/chamonix-twilight.jpg',
  2: '/images/places/ice-cave-2.jpg',
  3: '/images/places/gorges-du-fier.jpg',
  4: '/images/places/cern-globe-sculpture.jpg',
  5: '/images/places/arnaia.jpg',
};

const SHORT_WEEKDAY: Record<string, string> = {
  Σάββατο: 'Σάβ',
  Κυριακή: 'Κυρ',
  Δευτέρα: 'Δευ',
  Τρίτη: 'Τρί',
  Τετάρτη: 'Τετ',
  Saturday: 'Sat',
  Sunday: 'Sun',
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
};

const CERN_DAY = 4;

export function Itinerary() {
  const { lang, isEn } = useLanguage();
  const { itineraryDays, overnights } = getTripData(lang);

  const [activeDay, setActiveDay] = useState(1);
  const agendaDialogRef = useRef<HTMLDialogElement | null>(null);
  const cardRefs = useRef<Record<number, HTMLElement | null>>({});

  // Scroll-spy: highlight the day whose card is in the middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveDay(Number((entry.target as HTMLElement).dataset.day));
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    Object.values(cardRefs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToDay = (day: number) => {
    cardRefs.current[day]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const dayNav = itineraryDays.map((d) => {
    const isActive = activeDay === d.day;
    const city = overnights[d.day - 1]?.city ?? (isEn ? 'Return' : 'Επιστροφή');
    return (
      <button
        key={d.day}
        type="button"
        onClick={() => scrollToDay(d.day)}
        className={`flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-2.5 text-left transition lg:w-full ${
          isActive
            ? 'border-[#c8b698] bg-[#f3ece0] text-[#4a3f32] shadow-2xs'
            : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
        }`}
      >
        <span
          className={`h-2 w-2 shrink-0 rounded-full ${isActive ? 'bg-[#6f5e49]' : 'bg-slate-300'}`}
        />
        <span>
          <span className="block text-sm font-bold">
            {isEn ? `Day ${d.day}` : `Ημ. ${d.day}`} · {SHORT_WEEKDAY[d.weekday] ?? d.weekday}{' '}
            {d.date.split(' ')[0]}/4
          </span>
          <span className="hidden text-[11px] text-slate-500 lg:block">
            {d.day === 5
              ? isEn
                ? 'Return to Arnaia'
                : 'Επιστροφή στην Αρναία'
              : isEn
                ? `Overnight: ${city}`
                : `Διανυκτέρευση: ${city}`}
          </span>
        </span>
      </button>
    );
  });

  return (
    <section id="itinerary" className="scroll-mt-16 bg-[#faf7f2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left: sticky intro + day navigation */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Reveal>
                <p className="text-xs font-bold tracking-[0.2em] text-slate-500">
                  {isEn ? 'ITINERARY' : caps('Πρόγραμμα')}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#062133] sm:text-4xl">
                  {isEn ? '5 days in the Alps & at CERN' : '5 ημέρες στις Άλπεις & στο CERN'}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  {isEn
                    ? '3 – 7 April 2027 · 4 overnight stays'
                    : '3 – 7 Απριλίου 2027 · 4 διανυκτερεύσεις'}
                </p>
              </Reveal>

              <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
                {dayNav}
              </div>

              <button
                type="button"
                onClick={() => agendaDialogRef.current?.showModal()}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#d6c7ae] bg-white px-4 py-2.5 text-xs font-bold text-[#4a3f32] shadow-2xs transition hover:bg-[#f3ece0]"
              >
                <ClassicAtomIcon className="h-5 w-5 text-slate-700" strokeWidth={1.4} />
                {isEn ? 'CERN Agenda (Tue 6/4)' : 'CERN Agenda (Τρίτη 6/4)'}
                <ZoomIn className="h-4.5 w-4.5 text-slate-700 stroke-[1.35]" />
              </button>
            </div>
          </div>

          {/* Right: vertical timeline */}
          <div className="relative mt-10 lg:col-span-8 lg:mt-0">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[11px] top-6 w-px bg-gradient-to-b from-slate-300 via-slate-300 to-transparent"
            />

            <ol className="space-y-6 sm:space-y-8">
              {itineraryDays.map((day, i) => {
                const isCern = day.day === CERN_DAY;
                const isActive = activeDay === day.day;
                return (
                  <li
                    key={day.day}
                    ref={(el) => {
                      cardRefs.current[day.day] = el;
                    }}
                    data-day={day.day}
                    className="relative pl-10"
                  >
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-8 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 bg-[#faf7f2] transition ${
                        isActive ? 'border-[#062133]' : 'border-slate-300'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full transition ${
                          isActive ? (isCern ? 'bg-cyan-500' : 'bg-[#062133]') : 'bg-transparent'
                        }`}
                      />
                    </span>

                    <Reveal delay={i * 40}>
                      <article
                        className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition sm:flex ${
                          isCern
                            ? 'border-cyan-300 shadow-cyan-500/10 ring-1 ring-cyan-200'
                            : 'border-slate-200'
                        }`}
                      >
                        <div className="relative h-44 shrink-0 overflow-hidden sm:h-auto sm:w-52 lg:w-60">
                          <img
                            src={DAY_IMAGES[day.day]}
                            alt={day.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold text-[#062133] backdrop-blur-sm">
                            {isEn ? `Day ${day.day}` : `Ημέρα ${day.day}`}
                          </span>
                        </div>

                        <div className="flex-1 p-5 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] font-bold tracking-wider text-slate-400">
                                {caps(`${day.weekday}, ${day.date}`)}
                              </p>
                              <h3 className="mt-1 text-lg font-extrabold leading-snug text-[#062133] sm:text-xl">
                                {day.title}
                              </h3>
                            </div>
                            {isCern && (
                              <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[11px] font-bold text-cyan-700 ring-1 ring-cyan-200">
                                {isEn ? 'Highlight' : 'Κορυφαία στιγμή'}
                              </span>
                            )}
                          </div>

                          <ul className="mt-4 space-y-2">
                            {day.items.map((item, idx) => (
                              <li
                                key={idx}
                                className={`flex gap-3 text-sm ${
                                  item.isHighlight
                                    ? '-mx-2 rounded-xl bg-cyan-50 px-2 py-1.5 font-semibold text-[#062133]'
                                    : 'text-slate-700'
                                }`}
                              >
                                <span className="w-24 shrink-0 font-bold text-sky-700">
                                  {item.time}
                                </span>
                                <span>{item.title}</span>
                              </li>
                            ))}
                          </ul>

                          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#f3ece0] px-3 py-1 text-xs font-semibold text-[#4a3f32]">
                            <BedDouble className="h-4 w-4 text-slate-600 stroke-[1.35]" />
                            {day.overnight}
                          </span>
                        </div>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* CERN Agenda Lightbox */}
      <dialog
        ref={agendaDialogRef}
        onClick={(e) => {
          if (e.target === agendaDialogRef.current) agendaDialogRef.current.close();
        }}
        className="m-auto max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <p className="text-sm font-bold text-[#0b2545]">
            CERN Visits Agenda · 06/04/2027 — Gymnasio Arnaias
          </p>
          <button
            type="button"
            onClick={() => agendaDialogRef.current?.close()}
            aria-label={isEn ? 'Close' : 'Κλείσιμο'}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-auto bg-slate-100 p-2">
          <img
            src="/images/cern-agenda-2027.png"
            alt="CERN Visits Agenda 06/04/2027"
            className="w-full rounded-lg"
          />
        </div>
      </dialog>
    </section>
  );
}
