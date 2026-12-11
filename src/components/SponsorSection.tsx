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

            {/* Particle collision: cyan beam + diverging tracks (right side) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 400"
              preserveAspectRatio="xMaxYMid slice"
              className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full opacity-60 sm:w-[68%] sm:opacity-100"
              fill="none"
            >
              <defs>
                <linearGradient id="sp-beam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#67e8f9" stopOpacity="0" />
                  <stop offset="0.55" stopColor="#a5f3fc" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="sp-track" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="sp-core">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="0.3" stopColor="#a5f3fc" stopOpacity="0.75" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
                <filter id="sp-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.2" />
                </filter>
              </defs>

              {/* Faint concentric detector rings */}
              <g stroke="#7dd3fc" strokeOpacity="0.14" strokeWidth="1">
                <circle cx="235" cy="200" r="70" />
                <circle cx="235" cy="200" r="120" />
                <circle cx="235" cy="200" r="175" />
                <circle cx="235" cy="200" r="235" strokeDasharray="4 6" />
              </g>

              {/* Incoming beam */}
              <line x1="0" y1="200" x2="235" y2="200" stroke="url(#sp-beam)" strokeWidth="6" filter="url(#sp-glow)" opacity="0.6" />
              <line x1="0" y1="200" x2="235" y2="200" stroke="url(#sp-beam)" strokeWidth="1.8" />

              {/* Diverging particle tracks */}
              <g>
                <path d="M235 200 C 330 198, 420 150, 600 20" stroke="url(#sp-track)" strokeWidth="6" filter="url(#sp-glow)" opacity="0.55" />
                <path d="M235 200 C 330 198, 420 150, 600 20" stroke="url(#sp-track)" strokeWidth="1.8" />
                <path d="M235 200 C 330 202, 420 250, 600 380" stroke="url(#sp-track)" strokeWidth="6" filter="url(#sp-glow)" opacity="0.55" />
                <path d="M235 200 C 330 202, 420 250, 600 380" stroke="url(#sp-track)" strokeWidth="1.8" />
                <path d="M235 200 C 340 190, 430 120, 520 40" stroke="url(#sp-track)" strokeWidth="1.2" opacity="0.6" />
                <path d="M235 200 C 340 210, 430 280, 520 360" stroke="url(#sp-track)" strokeWidth="1.2" opacity="0.6" />
                <path d="M235 200 C 360 196, 470 188, 600 160" stroke="url(#sp-track)" strokeWidth="1" opacity="0.45" />
                <path d="M235 200 C 360 204, 470 212, 600 240" stroke="url(#sp-track)" strokeWidth="1" opacity="0.45" />
              </g>

              {/* Scattered particles */}
              <g fill="#e0f7ff">
                <circle cx="340" cy="171" r="2" opacity="0.9" />
                <circle cx="430" cy="124" r="2.6" opacity="0.8" />
                <circle cx="500" cy="64" r="1.8" opacity="0.7" />
                <circle cx="340" cy="229" r="2" opacity="0.9" />
                <circle cx="430" cy="276" r="2.6" opacity="0.8" />
                <circle cx="500" cy="336" r="1.8" opacity="0.7" />
                <circle cx="560" cy="170" r="1.5" opacity="0.6" />
                <circle cx="560" cy="232" r="1.5" opacity="0.6" />
              </g>

              {/* Collision core */}
              <circle cx="235" cy="200" r="38" fill="url(#sp-core)" />
              <circle cx="235" cy="200" r="3.4" fill="#ffffff" />
            </svg>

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
