import { useState } from 'react';
import { Calendar, ChevronDown, MapPin, Users } from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

/** Particle trails are generated at random (in 1344x756 artwork space) from the rim of the CERN Globe. */
const TRAIL_COUNT = 5;
const ORIGIN = { x: 1055, y: 384 };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function randomTrailPath(): string {
  const STEP = 5;
  let x = ORIGIN.x + rand(-14, 14);
  let y = ORIGIN.y;
  // Fan out upward, any direction from almost-left to almost-right
  let theta = -Math.PI / 2 + rand(-0.5, 0.5) * Math.PI * 0.95;
  const points: string[] = [`M${x.toFixed(1)} ${y.toFixed(1)}`];

  const phases = 2 + Math.floor(Math.random() * 3);
  for (let ph = 0; ph < phases; ph++) {
    const kind = Math.random();
    // Large sweeping arc, medium bend, or a tight loop
    const radius = kind < 0.35 ? rand(220, 700) : kind < 0.7 ? rand(70, 160) : rand(20, 55);
    const sweep =
      kind < 0.35 ? rand(0.25, 0.8) : kind < 0.7 ? rand(0.6, 1.6) : rand(1.5, 2.7) * Math.PI;
    const dir = Math.random() < 0.5 ? -1 : 1;
    const steps = Math.max(6, Math.round((radius * sweep) / STEP));

    for (let i = 0; i < steps; i++) {
      theta += (dir * STEP) / radius;
      x += Math.cos(theta) * STEP;
      y += Math.sin(theta) * STEP;
      points.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
      if (y > ORIGIN.y + 4 && ph > 0) return points.join(' ');
      if (x < -140 || x > 1500 || y < -140) return points.join(' ');
    }
  }
  return points.join(' ');
}

function HeroTrail({ index }: { index: number }) {
  const [trail, setTrail] = useState(() => ({
    key: 0,
    d: randomTrailPath(),
    duration: rand(12, 22),
    delay: index * 3.2,
  }));

  // When a trail has fully faded out, remount it with a brand-new random path.
  // Remounting restarts all four layers together, so they can never fall out of sync.
  const regenerate = () =>
    setTrail((prev) => ({
      key: prev.key + 1,
      d: randomTrailPath(),
      duration: rand(12, 22),
      delay: rand(3, 9),
    }));

  const timing = {
    animationDuration: `${trail.duration}s`,
    animationDelay: `${trail.delay}s`,
    animationIterationCount: 1,
  } as const;

  return (
    <g key={trail.key}>
      {/* Soft glow trail */}
      <path
        d={trail.d}
        pathLength={100}
        stroke="#67e8f9"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#hero-trail-glow)"
        className="hero-trail"
        style={timing}
      />
      {/* Bright core trail (its end triggers the regeneration) */}
      <path
        d={trail.d}
        pathLength={100}
        stroke="#e0fbff"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hero-trail"
        style={timing}
        onAnimationEnd={regenerate}
      />
      {/* Small glowing orb leading the trail */}
      <path
        d={trail.d}
        pathLength={100}
        stroke="#67e8f9"
        strokeWidth="11"
        strokeLinecap="round"
        filter="url(#hero-trail-glow)"
        className="hero-orb"
        style={timing}
      />
      <path
        d={trail.d}
        pathLength={100}
        stroke="#ffffff"
        strokeWidth="4.2"
        strokeLinecap="round"
        className="hero-orb"
        style={timing}
      />
    </g>
  );
}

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

              {/* Bright pulsing flash at the top of the Globe where the trails are born */}
              <ellipse
                className="hero-rim-pulse"
                cx="1055"
                cy="384"
                rx="115"
                ry="34"
                fill="url(#hero-rim-glow)"
              />
              <ellipse
                className="hero-rim-pulse hero-rim-core"
                cx="1055"
                cy="385"
                rx="46"
                ry="9"
                fill="#ffffff"
                filter="url(#hero-trail-glow)"
              />

              {Array.from({ length: TRAIL_COUNT }, (_, i) => (
                <HeroTrail key={i} index={i} />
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
