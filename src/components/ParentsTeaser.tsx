import { ArrowRight, CreditCard, FileCheck2, IdCard, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

interface ParentsTeaserProps {
  onOpenParents: () => void;
}

export function ParentsTeaser({ onOpenParents }: ParentsTeaserProps) {
  const { isEn } = useLanguage();

  const items = isEn
    ? [
        {
          Icon: CreditCard,
          title: 'EHIC Health Card',
          sub: 'Issued online via gov.gr (AMKA & TAXISnet)',
        },
        {
          Icon: FileCheck2,
          title: '2 Parental Consents',
          sub: 'One verified declaration from each parent',
        },
        {
          Icon: IdCard,
          title: 'Passport or New ID',
          sub: 'Old Greek IDs not accepted after 03/08/2026',
        },
        {
          Icon: ShieldCheck,
          title: 'GDPR Consent Form',
          sub: 'Signed data privacy form for icore.travel',
        },
      ]
    : [
        {
          Icon: CreditCard,
          title: 'Ευρωπαϊκή Κάρτα (ΕΚΑΑ)',
          sub: 'Ηλεκτρονική έκδοση μέσω gov.gr σε λίγα λεπτά',
        },
        {
          Icon: FileCheck2,
          title: '2 Υπεύθυνες Δηλώσεις',
          sub: 'Μία από κάθε γονέα (gov.gr ή ΚΕΠ)',
        },
        {
          Icon: IdCard,
          title: 'Νέα Ταυτότητα / Διαβατήριο',
          sub: 'Οι παλαιού τύπου δεν ισχύουν από 03/08/2026',
        },
        {
          Icon: ShieldCheck,
          title: 'Δήλωση GDPR (icore.travel)',
          sub: 'Συγκατάθεση επεξεργασίας προσωπικών δεδομένων',
        },
      ];

  return (
    <section id="parents" className="scroll-mt-16 bg-[#faf7f2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#e6dccb] bg-white p-6 shadow-sm sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-slate-500">
                  {isEn ? 'FOR PARENTS & GUARDIANS' : caps('Για τους γονείς & κηδεμόνες')}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#062133] sm:text-4xl">
                  {isEn ? 'Guide & required documents' : 'Οδηγίες & απαραίτητα έγγραφα'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {isEn
                    ? 'Everything parents need to prepare ahead of the trip: health insurance card, gov.gr consent declarations, valid travel IDs, and the icore.travel GDPR form.'
                    : 'Όλα όσα χρειάζεται να ετοιμάσουν έγκαιρα οι γονείς πριν την αναχώρηση: ΕΚΑΑ, υπεύθυνες δηλώσεις gov.gr, έγκυρα ταξιδιωτικά έγγραφα και δήλωση GDPR για το ταξιδιωτικό γραφείο.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenParents}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-[#062133] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#062133]/15 transition hover:bg-[#0b3350] active:scale-[0.98] lg:self-auto"
              >
                {isEn ? 'Open Parents Guide' : 'Οδηγίες για τους Γονείς'}
                <ArrowRight className="h-4 w-4 stroke-[2.2]" />
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {items.map(({ Icon, title, sub }, idx) => (
                <button
                  key={title}
                  type="button"
                  onClick={onOpenParents}
                  className="group flex flex-col items-start rounded-2xl border border-slate-200/80 bg-[#faf7f2]/70 p-4 text-left transition hover:-translate-y-0.5 hover:border-[#c8b698] hover:bg-[#f3ece0]/60"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#062133] shadow-2xs ring-1 ring-slate-200/70">
                      <Icon className="h-5 w-5 stroke-[1.5]" />
                    </span>
                    <span className="text-xs font-extrabold text-slate-400">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3.5 text-sm font-extrabold text-[#062133] group-hover:text-sky-800">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{sub}</p>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
