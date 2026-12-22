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

          <div className="max-w-xl space-y-2 text-slate-600">
            <p className="text-base font-bold text-[#0b2545] sm:text-lg">
              {isEn
                ? 'Arnaia High School Educational Mission'
                : 'Εκπαιδευτική Επίσκεψη Γυμνασίου Αρναίας'}
            </p>
            <p className="text-sm text-slate-500 sm:text-base">
              {isEn ? 'Development / Curation:' : 'Ανάπτυξη / Επιμέλεια:'}{' '}
              <span className="font-semibold text-[#0b2545]">
                {isEn
                  ? 'Konstantinos Freiderikos, Physicist'
                  : 'Φρειδερίκος Κωνσταντίνος, Φυσικός'}
              </span>
            </p>
            <p className="text-sm text-slate-500 sm:text-base">
              {isEn ? 'Proud Sponsor:' : 'Υπερήφανος Χορηγός:'}{' '}
              <a
                href="https://www.fluor.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0b2545] transition hover:text-sky-700 hover:underline"
              >
                FLUOR
              </a>{' '}
              · {isEn ? 'Organized by:' : 'Διοργάνωση:'}{' '}
              <a
                href="https://icore.travel/el/action/home.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0b2545] transition hover:text-sky-700 hover:underline"
              >
                icore.travel
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
