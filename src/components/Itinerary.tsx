import { useRef, useState } from 'react';
import { CalendarDays, BedDouble, ZoomIn, X } from 'lucide-react';

function ClassicAtomIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}
import { ITINERARY_DAYS, OVERNIGHTS } from '../data/tripData';

export function Itinerary() {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const agendaDialogRef = useRef<HTMLDialogElement | null>(null);

  const daysToShow =
    selectedDay === 0
      ? ITINERARY_DAYS
      : ITINERARY_DAYS.filter((d) => d.day === selectedDay);

  return (
    <section id="itinerary" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <CalendarDays className="h-5 w-5 text-slate-700 stroke-[1.35]" /> Πρόγραμμα &amp; Διανυκτερεύσεις
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
            3 – 7 Απριλίου 2027 (5 Ημέρες)
          </h2>
        </div>

        <button
          type="button"
          onClick={() => agendaDialogRef.current?.showModal()}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[#d6c7ae] bg-[#f3ece0] px-4 py-2 text-xs font-bold text-[#4a3f32] shadow-2xs transition hover:bg-[#eadfcd] sm:self-end"
        >
          <ClassicAtomIcon className="h-5 w-5 text-slate-700" />
          CERN Agenda (6/4 · 14:00)
          <ZoomIn className="h-4.5 w-4.5 text-slate-700 stroke-[1.35]" />
        </button>
      </div>

      {/* Overnights Strip — Every Night Clear at a Glance */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {OVERNIGHTS.map((o) => (
          <div
            key={o.night}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <BedDouble className="h-9 w-9 shrink-0 text-slate-700 stroke-[1.25]" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wide text-slate-500">
                {o.night}ο βράδυ · {o.date}
              </p>
              <p className="truncate text-sm font-extrabold text-[#0b2545]">{o.city}</p>
              <p className="truncate text-[11px] text-slate-500">{o.country}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Day Filter Tabs */}
      <div className="no-scrollbar mt-5 flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedDay(0)}
          className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
            selectedDay === 0
              ? 'border-[#c8b698] bg-[#f3ece0] text-[#4a3f32] shadow-2xs'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-[#faf6ef]'
          }`}
        >
          Όλες (5)
        </button>
        {ITINERARY_DAYS.map((d) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setSelectedDay(d.day)}
            className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              selectedDay === d.day
                ? 'border-[#c8b698] bg-[#f3ece0] text-[#4a3f32] shadow-2xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-[#faf6ef]'
            }`}
          >
            Ημ. {d.day} · {d.date.split(' ')[0]}/4
          </button>
        ))}
      </div>

      {/* Compact Timeline Cards */}
      <div className="mt-4 space-y-3.5">
        {daysToShow.map((day) => (
          <article
            key={day.day}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d6c7ae] bg-[#f3ece0] text-xs font-extrabold text-[#4a3f32]">
                  Ημ.{day.day}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {day.weekday}, {day.date}
                  </p>
                  <h3 className="text-base font-extrabold text-[#0b2545]">{day.title}</h3>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d7c3] bg-[#faf6ef] px-3 py-1 text-xs font-semibold text-[#4a3f32]">
                <BedDouble className="h-4.5 w-4.5 text-slate-600 stroke-[1.35]" />
                {day.overnight}
              </span>
            </div>

            <ol className="divide-y divide-slate-100 px-4 py-1">
              {day.items.map((item, idx) => (
                <li
                  key={idx}
                  className={`flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:gap-4 ${
                    item.isHighlight
                      ? '-mx-4 border-l-4 border-[#b59f7d] bg-[#f7f1e6] px-4'
                      : ''
                  }`}
                >
                  <span className="w-28 shrink-0 text-xs font-extrabold text-sky-700">
                    {item.time}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{item.title}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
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
    </section>
  );
}
