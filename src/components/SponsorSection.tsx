import { Heart } from 'lucide-react';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

export function SponsorSection() {
  const { isEn } = useLanguage();

  return (
    <section id="sponsor" className="scroll-mt-16 bg-[#faf7f2] pt-12 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#062133] text-white shadow-2xl shadow-[#062133]/25 ring-1 ring-white/10">
            {/* Atmospheric engineering / LHC backdrop fading in from the right */}
            <img
              src="/images/places/cern-lhc-blue.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-right opacity-40 sm:w-[70%] sm:opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-r from-[#062133] via-[#062133]/90 to-[#062133]/20 sm:via-[#062133]/80"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-16 -z-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
            />

            <div className="relative p-6 sm:p-10 lg:p-12">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-extrabold tracking-[0.18em] text-cyan-200 backdrop-blur-md">
                {isEn ? 'PROUD SPONSOR' : caps('Υπερήφανος Χορηγός')}
              </span>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="https://www.fluor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-5xl font-black italic tracking-wider text-white transition hover:text-cyan-200 sm:text-6xl"
                >
                  FLUOR
                  <sup className="ml-1 text-base font-semibold not-italic text-white/60">®</sup>
                </a>
                <span className="hidden h-10 w-px bg-white/25 sm:block" aria-hidden="true" />
                <p className="text-sm font-semibold leading-snug text-slate-300 sm:text-base">
                  {isEn ? (
                    <>
                      Educational Mission
                      <br />
                      CERN &amp; Alps 2027
                    </>
                  ) : (
                    <>
                      Εκπαιδευτική Αποστολή
                      <br />
                      CERN &amp; Άλπεις 2027
                    </>
                  )}
                </p>
              </div>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base sm:leading-7">
                {isEn ? (
                  <>
                    Founded in 1912, <strong className="text-white">Fluor Corporation</strong> is a
                    global leader in engineering, procurement, and construction, delivering complex
                    energy, infrastructure, and advanced technology projects across six continents
                    with a long-standing commitment to STEM education. As soon as they heard we were
                    looking for sponsors, they responded immediately, believing deeply in giving
                    teenage students the opportunity to experience CERN firsthand.
                  </>
                ) : (
                  <>
                    Η <strong className="text-white">Fluor Corporation</strong>, ένας από τους
                    κορυφαίους ομίλους μηχανικής, σχεδιασμού και κατασκευών παγκοσμίως από το 1912,
                    υλοποιεί σύνθετα έργα ενέργειας, υποδομών και προηγμένης τεχνολογίας σε έξι
                    ηπείρους και στηρίζει διαχρονικά την εκπαίδευση STEM. Όταν άκουσαν ότι
                    αναζητούμε χορηγούς, ανταποκρίθηκαν αμέσως στο αίτημά μας, θεωρώντας πολύ
                    σημαντικό να προσφέρουν σε έφηβους μαθητές και μαθήτριες τη δυνατότητα να
                    επισκεφθούν από κοντά το CERN.
                  </>
                )}
              </p>

              <div className="mt-7 flex max-w-3xl items-start gap-3.5 rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)] backdrop-blur-xl sm:px-6">
                <Heart className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300 stroke-[1.5]" />
                <p className="text-sm font-semibold leading-relaxed text-white sm:text-[15px]">
                  {isEn
                    ? "We thank them from the bottom of our hearts — without their support, our students' dream would not have become a reality."
                    : 'Τους ευχαριστούμε από την καρδιά μας, διότι χωρίς τη δική τους στήριξη το όνειρο των μαθητών και μαθητριών μας δεν θα γινόταν πραγματικότητα.'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
