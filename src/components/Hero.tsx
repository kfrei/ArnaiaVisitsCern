import { Calendar, ChevronDown, MapPin, Users } from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

/** Particle trails (in 1344x756 artwork space) born at the top rim of the CERN Globe. */
const HERO_TRAILS = [
  'M1055 384 C 1040 250, 1150 160, 1130 70 C 1115 0, 1040 20, 1060 90 C 1075 140, 1140 120, 1125 80',
  'M1055 384 C 1070 260, 1010 150, 1030 60 C 1045 -10, 1110 -10, 1100 50 C 1092 90, 1040 90, 1048 55',
  'M1055 384 C 980 310, 840 250, 720 190 C 640 150, 600 200, 650 225 C 700 248, 740 200, 700 180',
  'M1055 384 C 960 350, 880 300, 820 310 C 770 318, 780 370, 830 360 C 870 350, 860 310, 830 318',
  'M1055 384 C 1110 280, 1230 250, 1262 285 C 1285 312, 1230 335, 1195 310 C 1165 288, 1195 255, 1225 265',
  'M1055 384 C 1000 340, 975 280, 1010 240 C 1040 210, 1085 240, 1062 275 C 1048 297, 1018 280, 1030 262',
  'M1055 384 C 1090 280, 1200 200, 1280 110 C 1320 65, 1290 20, 1255 45 C 1230 62, 1250 95, 1275 85',
  'M1055 384 C 1010 280, 930 160, 820 90 C 760 52, 700 90, 740 125 C 775 155, 820 120, 795 98',
  'M1055 384 C 1040 300, 1075 210, 1055 140 C 1038 85, 975 95, 990 150 C 1002 190, 1060 175, 1050 140',
];

export function Hero() {
  const { isEn } = useLanguage();

  const stats = isEn
    ? [
        { Icon: Calendar, value: '5', label: 'Days', sub: '3 – 7 April' },
        { Icon: Users, value: '28', label: 'Students', sub: '+ 3 teachers' },
        { Icon: MapPin, value: '4', label: 'Cities', sub: 'France · Switzerland · Italy' },
        { Icon: ClassicAtomIcon, value: '27 km', label: 'LHC', sub: 'CERN · Tue 6/4' },
      ]
    : [
        { Icon: Calendar, value: '5', label: 'Ημέρες', sub: '3 – 7 Απριλίου' },
        { Icon: Users, value: '28', label: 'Μαθητές', sub: '+ 3 συνοδοί' },
        { Icon: MapPin, value: '4', label: 'Πόλεις', sub: 'Γαλλία · Ελβετία · Ιταλία' },
        { Icon: ClassicAtomIcon, value: '27 χλμ', label: 'LHC', sub: 'CERN · Τρίτη 6/4' },
      ];

  return (
    <section
      id="top"
      className="relative flex min-h-[720px] flex-col overflow-hidden bg-[#062133] text-white sm:min-h-[880px] lg:min-h-[980px] xl:min-h-[1060px]"
    >
      {/* Background artwork + animated particle trails (move together with the slow zoom) */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-kenburns absolute inset-0">
          {/* 16:9 "cover" stage so the SVG trails stay locked to the artwork at any size */}
          <div className="absolute left-[70%] top-[55%] aspect-video min-h-full min-w-full -translate-x-[70%] -translate-y-[55%] sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
            <img
              src="/images/hero-alps-cern.jpg?v=5"
              alt={
                isEn
                  ? 'Panoramic blend of the Alps, Mont Blanc and CERN'
                  : 'Μικτή πανοραμική εικόνα Άλπεων, Mont Blanc και CERN'
              }
              fetchPriority="high"
              className="absolute inset-0 h-full w-full"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 1344 756"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <defs>
                <filter id="hero-trail-glow" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
                <radialGradient id="hero-rim-glow">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="0.35" stopColor="#a5f3fc" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Pulsing glow at the top of the Globe where the trails are born */}
              <ellipse
                className="hero-rim-pulse"
                cx="1055"
                cy="384"
                rx="70"
                ry="22"
                fill="url(#hero-rim-glow)"
              />

              {HERO_TRAILS.map((d, i) => (
                <g key={i}>
                  {/* Soft glow comet */}
                  <path
                    d={d}
                    pathLength={100}
                    stroke="#67e8f9"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    filter="url(#hero-trail-glow)"
                    className="hero-trail"
                    style={{
                      animationDuration: `${14 + (i % 4) * 2.5}s`,
                      animationDelay: `${i * 1.4}s`,
                    }}
                  />
                  {/* Bright core comet */}
                  <path
                    d={d}
                    pathLength={100}
                    stroke="#e0fbff"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    className="hero-trail"
                    style={{
                      animationDuration: `${14 + (i % 4) * 2.5}s`,
                      animationDelay: `${i * 1.4}s`,
                    }}
                  />
                  {/* Small glowing orb leading the trail */}
                  <path
                    d={d}
                    pathLength={100}
                    stroke="#67e8f9"
                    strokeWidth="11"
                    strokeLinecap="round"
                    filter="url(#hero-trail-glow)"
                    className="hero-orb"
                    style={{
                      animationDuration: `${14 + (i % 4) * 2.5}s`,
                      animationDelay: `${i * 1.4}s`,
                    }}
                  />
                  <path
                    d={d}
                    pathLength={100}
                    stroke="#ffffff"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    className="hero-orb"
                    style={{
                      animationDuration: `${14 + (i % 4) * 2.5}s`,
                      animationDelay: `${i * 1.4}s`,
                    }}
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
        {/* Mobile scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#062133]/80 via-[#062133]/45 to-[#062133]/85 sm:hidden" />
        {/* Desktop: dark on the left, bright on the right */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#062133]/90 via-[#062133]/40 via-48% to-transparent sm:block" />
        <div className="absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-[#062133]/60 to-transparent sm:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-[#062133]/70 to-transparent sm:block" />
      </div>

      {/* Headline */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-8 pt-26 sm:px-6 sm:pt-32 lg:px-8">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            {isEn ? '3 – 7 April 2027' : '3 – 7 Απριλίου 2027'}
          </div>

          <h1 className="mt-4 font-extrabold tracking-tight text-white drop-shadow-md sm:mt-5">
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-200 to-white bg-clip-text text-6xl leading-none text-transparent sm:text-7xl lg:text-8xl">
              CERN
            </span>
            <span className="mt-2 block text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {isEn ? '& ALPS 2027' : caps('& Άλπεις 2027')}
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-balance text-slate-100/90 drop-shadow-xs sm:mt-5 sm:max-w-xl sm:text-lg">
            {isEn
              ? 'The educational mission of Arnaia High School to the heart of modern physics and the Alps.'
              : 'Η εκπαιδευτική αποστολή του Γυμνασίου Αρναίας στην καρδιά της σύγχρονης φυσικής και των Άλπεων.'}
          </p>

          <a
            href="#sponsor"
            className="mt-8 inline-flex items-center gap-3.5 text-xs font-semibold tracking-[0.18em] text-slate-200 transition hover:text-white sm:mt-10 sm:text-sm"
          >
            {isEn ? 'PROUD SPONSOR' : caps('Υπερήφανος Χορηγός')}
            <span className="h-5 w-px bg-white/35" aria-hidden="true" />
            <span className="text-xl font-black italic tracking-wider text-white sm:text-2xl">
              FLUOR<sup className="ml-0.5 text-[10px] font-semibold not-italic opacity-80">®</sup>
            </span>
          </a>
        </div>
      </div>

      {/* Frosted-glass stats strip */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/20 bg-[#062133]/40 text-white shadow-2xl shadow-black/30 backdrop-blur-lg lg:grid-cols-4">
          {stats.map(({ Icon, value, label, sub }, i) => (
            <div
              key={label}
              className={`flex items-center gap-3 px-4 py-4 sm:gap-4 sm:px-7 sm:py-5 ${
                i % 2 === 1 ? 'border-l border-white/15' : ''
              } ${i >= 2 ? 'border-t border-white/15 lg:border-t-0' : ''} ${
                i === 2 ? 'lg:border-l lg:border-white/15' : ''
              }`}
            >
              <Icon className="h-8 w-8 shrink-0 text-cyan-200/90 stroke-[1.25] sm:h-10 sm:w-10" />
              <div className="min-w-0">
                <p className="text-2xl font-extrabold leading-none tracking-tight text-white sm:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-100 sm:text-sm">{label}</p>
                <p className="mt-0.5 hidden truncate text-[11px] font-medium text-slate-300/90 sm:block">
                  {sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative flex justify-center pb-5 pt-4 sm:pb-6">
        <a
          href="#cern"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md transition hover:bg-white/20"
        >
          {isEn ? 'Explore' : 'Συνέχεια'}
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
