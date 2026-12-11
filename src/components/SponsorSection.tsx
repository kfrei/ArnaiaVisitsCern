import { ExternalLink, Heart } from 'lucide-react';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

export function SponsorSection() {
  const { isEn } = useLanguage();

  return (
    <section id="sponsor" className="bg-[#faf7f2] pt-12 pb-2 sm:pt-16 sm:pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#e6dccb] bg-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
              {/* Brand column */}
              <div className="flex flex-col items-start lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:pr-8">
                <span className="inline-flex items-center rounded-full bg-[#f3ece0] px-3 py-1 text-[11px] font-extrabold tracking-[0.16em] text-[#4a3f32]">
                  {isEn ? 'PROUD SPONSOR' : caps('Υπερήφανος Χορηγός')}
                </span>

                <a
                  href="https://www.fluor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-4xl font-black italic tracking-wider text-[#062133] transition hover:text-sky-700 sm:text-5xl"
                >
                  FLUOR
                  <sup className="ml-0.5 text-sm font-semibold not-italic text-slate-400">®</sup>
                </a>

                <p className="mt-2 text-xs font-medium text-slate-500">
                  {isEn
                    ? 'Global Engineering & Construction · Est. 1912'
                    : 'Παγκόσμιος Όμιλος Μηχανικής & Κατασκευών · Από το 1912'}
                </p>

                <a
                  href="https://www.fluor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#062133] transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  fluor.com
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.6]" />
                </a>
              </div>

              {/* Story & thank-you column */}
              <div className="space-y-4 lg:col-span-8">
                {isEn ? (
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px] sm:leading-7">
                    Founded in 1912, <strong className="text-[#062133]">Fluor Corporation</strong>{' '}
                    is a global leader in engineering, procurement, and construction, delivering
                    complex energy, infrastructure, and advanced technology projects across six
                    continents with a long-standing commitment to STEM education. As soon as they
                    heard we were looking for sponsors for our mission, they responded immediately,
                    believing deeply in giving teenage students the opportunity to experience CERN
                    firsthand.
                  </p>
                ) : (
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px] sm:leading-7">
                    Η <strong className="text-[#062133]">Fluor Corporation</strong>, ένας από τους
                    κορυφαίους ομίλους μηχανικής, σχεδιασμού και κατασκευών παγκοσμίως από το 1912,
                    υλοποιεί σύνθετα έργα ενέργειας, υποδομών και προηγμένης τεχνολογίας σε έξι
                    ηπείρους και στηρίζει διαχρονικά την εκπαίδευση STEM. Όταν άκουσαν ότι
                    αναζητούμε χορηγούς, ανταποκρίθηκαν αμέσως στο αίτημά μας, θεωρώντας πολύ
                    σημαντικό να προσφέρουν σε έφηβους μαθητές και μαθήτριες τη δυνατότητα να
                    επισκεφθούν από κοντά το CERN.
                  </p>
                )}

                <div className="flex items-start gap-3 rounded-2xl border border-[#e6dccb] bg-[#faf7f2] px-4 py-3.5 sm:px-5">
                  <Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#8a6d4b] stroke-[1.5]" />
                  <p className="text-sm font-semibold leading-relaxed text-[#062133] sm:text-[15px]">
                    {isEn
                      ? "We thank them from the bottom of our hearts — without their support, our students' dream would not have become a reality."
                      : 'Τους ευχαριστούμε από την καρδιά μας, διότι χωρίς τη δική τους στήριξη το όνειρο των μαθητών και μαθητριών μας δεν θα γινόταν πραγματικότητα.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
