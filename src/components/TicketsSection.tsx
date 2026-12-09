import { Ticket, ExternalLink, CheckCircle2 } from 'lucide-react';
import { TICKETS } from '../data/tripData';

export function TicketsSection() {
  return (
    <section id="tickets" className="border-t border-slate-200/80 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Ticket className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-[#0b2545] sm:text-2xl">
                Ενδεικτικά Εισιτήρια
              </h2>
              <p className="text-xs text-slate-500">Σύνολο: ~60 € – 68 € / μαθητή</p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TICKETS.map((t) => (
            <div
              key={t.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 ${
                t.isFree
                  ? 'border-emerald-200 bg-emerald-50/50'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">
                    {t.location}
                  </span>
                  {t.isFree ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t.price}
                    </span>
                  ) : (
                    <span className="text-sm font-extrabold text-[#0b2545]">{t.price}</span>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-bold text-slate-900">{t.name}</h3>
              </div>
              <a
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
              >
                {t.siteLabel} <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
