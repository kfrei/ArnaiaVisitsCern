import { useRef, useState } from 'react';
import { CalendarDays, BedDouble, Atom, ZoomIn, X } from 'lucide-react';
import { ITINERARY_DAYS } from '../data/tripData';

export function Itinerary() {
  const [selectedDay, setSelectedDay] = useState<number>(0); // 0 = all days
  const agendaDialogRef = useRef<HTMLDialogElement | null>(null);

  const daysToShow =
    selectedDay === 0
      ? ITINERARY_DAYS
      : ITINERARY_DAYS.filter((d) => d.day === selectedDay);

  return (
    <section id="itinerary" className="border-t border-slate-200/80 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
              <CalendarDays className="h-3.5 w-3.5" /> Πρόγραμμα Ανά Ημέρα
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
              5 Ημέρες στις Άλπεις &amp; στο CERN
            </h2>
          </div>

          {/* Day switcher */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedDay(0)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedDay === 0
                  ? 'bg-[#0b2545] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Όλες (5)
            </button>
            {ITINERARY_DAYS.map((d) => (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedDay === d.day
                    ? 'text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                style={selectedDay === d.day ? { backgroundColor: d.color } : undefined}
              >
                Ημ. {d.day}
              </button>
            ))}
          </div>
        </div>

        {/* Official CERN Booking Highlight Card */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-[#0b2545] via-[#102e54] to-[#1a1f4b] p-5 text-white shadow-lg sm:p-6">
          <div className="grid items-center gap-5 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200 ring-1 ring-rose-400/40">
                <Atom className="h-3.5 w-3.5" /> Επίσημα Καταχωρημένη Επίσκεψη CERN
              </div>
              <h3 className="mt-3 text-xl font-extrabold sm:text-2xl">
                Τρίτη 6 Απριλίου 2027 · 14:00 – 15:30
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Το <strong>Γυμνάσιο Αρναίας</strong> είναι ήδη καταχωρημένο στο επίσημο{' '}
                <em>CERN Visits Agenda</em> με πρόγραμμα <strong>Lab Workshop (Lab A)</strong> και{' '}
                <strong>Exhibition</strong> στο εμβληματικό CERN Science Gateway.
              </p>
            </div>
            <div className="md:col-span-4">
              <button
                type="button"
                onClick={() => agendaDialogRef.current?.showModal()}
                className="group relative block w-full overflow-hidden rounded-2xl border border-white/20 bg-white/10 text-left transition hover:border-sky-300"
              >
                <img
                  src="/images/cern-agenda-2027.png"
                  alt="CERN Visits Agenda 06/04/2027 — Gymnasio Arnaias"
                  loading="lazy"
                  className="h-32 w-full object-cover object-bottom opacity-90 transition group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#071b36]/45 text-xs font-bold text-white opacity-95 transition group-hover:bg-[#071b36]/30">
                  <ZoomIn className="mr-1.5 h-4 w-4 text-sky-300" /> Δες το CERN Agenda
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Native dialog lightbox for CERN Agenda */}
        <dialog
          ref={agendaDialogRef}
          onClick={(e) => {
            if (e.target === agendaDialogRef.current) agendaDialogRef.current.close();
          }}
          className="m-auto max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl bg-white p-0 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <p className="text-sm font-bold text-[#0b2545]">
              CERN Visits Agenda · 06/04/2027 — Gymnasio Arnaias (14:00–15:30)
            </p>
            <button
              type="button"
              onClick={() => agendaDialogRef.current?.close()}
              aria-label="Κλείσιμο"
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

        {/* Timeline Cards */}
        <div className="mt-8 space-y-6">
          {daysToShow.map((day) => (
            <article
              key={day.day}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/70 shadow-sm transition hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-5 py-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold text-white shadow-sm"
                    style={{ backgroundColor: day.color }}
                  >
                    Ημ.{day.day}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {day.weekday}, {day.date}
                    </p>
                    <h3 className="text-lg font-extrabold text-[#0b2545]">{day.title}</h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                  <BedDouble className="h-3.5 w-3.5 text-sky-600" />
                  {day.overnight}
                </span>
              </div>

              <ol className="divide-y divide-slate-200/70 px-5 py-2">
                {day.items.map((item, idx) => (
                  <li
                    key={idx}
                    className={`flex flex-col gap-1.5 py-3.5 sm:flex-row sm:gap-5 ${
                      item.isHighlight
                        ? '-mx-5 bg-rose-50/80 px-5 border-l-4 border-rose-500'
                        : ''
                    }`}
                  >
                    <span className="w-32 shrink-0 text-xs font-extrabold uppercase tracking-wide text-sky-700 sm:pt-0.5">
                      {item.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-slate-900 sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
