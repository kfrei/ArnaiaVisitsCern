import { Ticket, ExternalLink, CheckCircle2 } from 'lucide-react';
import { TICKETS } from '../data/tripData';

export function TicketsSection() {
  return (
    <section id="tickets" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <Ticket className="h-3.5 w-3.5" /> Αξιοθέατα &amp; Ενδεικτικό Κόστος
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
            Εισιτήρια ανά Μαθητή
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Ενδεικτικές εκτιμήσεις βάσει δημοσιευμένων τιμοκαταλόγων 2026 για μαθητές 13–14 ετών
            (προς τελική επιβεβαίωση για τον Απρίλιο 2027).
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left sm:text-right">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Συνολική εκτίμηση (5 επί πληρωμή)
          </p>
          <p className="text-xl font-extrabold text-emerald-950">~60 € – 68 € / μαθητή</p>
        </div>
      </div>

      {/* Responsive Cards (mobile) + Clean Table (desktop) */}
      <div className="mt-7 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="divide-y divide-slate-200">
          {TICKETS.map((t) => (
            <div
              key={t.id}
              className={`flex flex-col justify-between gap-3 p-4 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-6 sm:py-4 ${
                t.isFree ? 'bg-rose-50/40' : ''
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-extrabold text-[#0b2545]">
                  {t.id}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">{t.name}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                      {t.location}
                    </span>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline"
                    >
                      {t.siteLabel}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pl-11 sm:pl-0 sm:text-right">
                {t.isFree ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {t.price}
                  </span>
                ) : (
                  <span className="text-sm font-extrabold text-[#0b2545] sm:text-base">
                    {t.price}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
