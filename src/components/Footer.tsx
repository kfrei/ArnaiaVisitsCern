import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { isEn } = useLanguage();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <img
            src="/images/gymnasio-arnaias.png"
            alt={isEn ? 'Arnaia High School' : 'Γυμνάσιο Αρναίας'}
            loading="lazy"
            className="h-36 w-auto max-w-full object-contain sm:h-48 lg:h-56"
          />

          <div className="max-w-xl space-y-1.5 text-sm text-slate-600">
            <p className="font-bold text-[#0b2545]">
              {isEn
                ? 'Arnaia High School Educational Mission — CERN & Alps 2027'
                : 'Εκπαιδευτική Επίσκεψη Γυμνασίου Αρναίας — CERN & Άλπεις 2027'}
            </p>
            <p className="text-xs text-slate-500">
              {isEn ? 'Proud Sponsor:' : 'Υπερήφανος Χορηγός:'} <strong>FLUOR</strong> ·{' '}
              {isEn ? 'Organized by:' : 'Διοργάνωση:'} <strong>icore.travel</strong> ·{' '}
              {isEn ? 'Hosted at:' : 'Φιλοξενία:'}{' '}
              <span className="font-semibold text-sky-700">ArnaiaVisitCern.web.app</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
