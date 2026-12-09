import { useEffect, useState } from 'react';
import {
  CloudSnow,
  Backpack,
  CreditCard,
  Info,
  Clock,
  CheckSquare,
  Square,
  RotateCcw,
} from 'lucide-react';
import { PACKING_CHECKLIST } from '../data/tripData';

const STORAGE_KEY = 'arnaia_cern_checklist_v1';

export function UsefulInfo() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore storage quota errors
    }
  }, [checked]);

  const toggleItem = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const completedCount = PACKING_CHECKLIST.filter((i) => checked[i.id]).length;

  return (
    <section id="info" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
          <Info className="h-3.5 w-3.5" /> Χρήσιμες Πληροφορίες
        </span>
        <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
          Οδηγός Προετοιμασίας για Μαθητές &amp; Γονείς
        </h2>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-3">
        {/* 1. Weather & Altitudes */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <CloudSnow className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#0b2545]">Καιρός &amp; Υψόμετρα</h3>
              <p className="text-xs text-slate-500">Αρχές Απριλίου</p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-emerald-50/80 p-3.5 border border-emerald-100">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                <span>Αννεσύ &amp; Γενεύη</span>
                <span>375 – 450 μ.</span>
              </div>
              <p className="mt-1 text-xs text-slate-700">
                Άνοιξη · <strong>12°C – 16°C</strong> την ημέρα (3°C – 6°C το βράδυ).
              </p>
            </div>

            <div className="rounded-2xl bg-sky-50/80 p-3.5 border border-sky-100">
              <div className="flex items-center justify-between text-xs font-bold text-sky-900">
                <span>Σαμονί (Χωριό)</span>
                <span>1.035 μ.</span>
              </div>
              <p className="mt-1 text-xs text-slate-700">
                Δροσερό αλπικό κλίμα · <strong>8°C – 12°C</strong> ημέρα, παγωνιά το βράδυ.
              </p>
            </div>

            <div className="rounded-2xl bg-indigo-50/80 p-3.5 border border-indigo-100">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
                <span>Montenvers &amp; Παγοσπηλιά</span>
                <span>1.913 μ.</span>
              </div>
              <p className="mt-1 text-xs text-slate-700">
                Χιονισμένο τοπίο · <strong>-2°C έως +4°C</strong> (μέσα στην Παγοσπηλιά ~ -2°C).
              </p>
            </div>
          </div>
        </div>

        {/* 2. Interactive Packing Checklist */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                <Backpack className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-[#0b2545]">
                  Διαδραστική Λίστα Εξοπλισμού
                </h3>
                <p className="text-xs text-slate-500">
                  Αποθηκεύεται αυτόματα στο κινητό σου ({completedCount}/{PACKING_CHECKLIST.length})
                </p>
              </div>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => setChecked({})}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Καθαρισμός
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-violet-600 transition-all duration-300"
              style={{ width: `${(completedCount / PACKING_CHECKLIST.length) * 100}%` }}
            />
          </div>

          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {PACKING_CHECKLIST.map((item) => {
              const isDone = Boolean(checked[item.id]);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full items-start gap-2.5 rounded-2xl border p-3 text-left text-xs transition sm:text-sm ${
                      isDone
                        ? 'border-emerald-200 bg-emerald-50/70 text-slate-500 line-through'
                        : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-violet-300 hover:bg-white'
                    }`}
                  >
                    {isDone ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className="leading-snug">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* 3. Budget/Revolut + Pending Placeholders */}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CreditCard className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#0b2545]">
                Διατροφή, Χαρτζιλίκι &amp; Κάρτες
              </h3>
              <p className="text-xs text-slate-500">Οδηγίες για Ευρώ &amp; Ελβετία (CHF)</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Όλα τα ξενοδοχεία περιλαμβάνουν <strong>πρωινό</strong>. Για μεσημεριανό, βραδινό και
            σνακ εκτιμώνται περίπου <strong>25 € – 35 € / ημέρα</strong> (~110 € – 140 € συνολικά
            για τις 4 ημέρες). Προτείνεται χρεωστική/προπληρωμένη κάρτα (π.χ.{' '}
            <strong>Revolut / Revolut &lt;18</strong> — ιδίως για Γενεύη/CERN όπου το νόμισμα είναι
            ελβετικό φράγκο) συν ένα μικρό ποσό σε ευρώ.
          </p>
        </div>

        <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-200/80 text-amber-900">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#0b2545]">
                Στοιχεία προς Συμπλήρωση
              </h3>
              <p className="text-xs text-amber-800">Θα ενημερωθούν μόλις επιβεβαιωθούν</p>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
            <li>Ονόματα &amp; διευθύνσεις των 3 ξενοδοχείων (Σαμονί, Αννεσύ, Μιλάνο) — και ως pins στον χάρτη.</li>
            <li>Ακριβής ώρα &amp; κωδικοί πτήσεων (Aegean 3/4/2027 &amp; Ryanair 7/4/2027).</li>
            <li>Τελική επιβεβαιωμένη τιμή πακέτου &amp; εισιτηρίων από το <strong>icore.travel</strong>.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
