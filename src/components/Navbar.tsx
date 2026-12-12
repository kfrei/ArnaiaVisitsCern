import { useEffect, useState } from 'react';
import { BedDouble, Camera, Compass, CalendarDays, Menu, X } from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const { lang, setLang, isEn } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: '#cern', label: 'CERN', icon: ClassicAtomIcon },
    { href: '#gallery', label: isEn ? 'Destinations' : 'Προορισμοί', icon: Camera },
    { href: '#itinerary', label: isEn ? 'Itinerary' : 'Πρόγραμμα', icon: CalendarDays },
    { href: '#hotels', label: isEn ? 'Stay' : 'Διαμονή', icon: BedDouble },
    { href: '#map', label: isEn ? 'Route' : 'Διαδρομή', icon: Compass },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dark liquid glass over the hero; light frosted liquid glass once scrolled (or mobile menu open)
  const lightGlass = scrolled || open;

  const langToggle = (
    <div
      role="group"
      aria-label={isEn ? 'Language switcher' : 'Επιλογή γλώσσας'}
      className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-extrabold tracking-wide backdrop-blur-md ${
        lightGlass
          ? 'border-white/70 bg-[#062133]/[0.07] text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]'
          : 'border-white/25 bg-white/10 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]'
      }`}
    >
      <button
        type="button"
        onClick={() => setLang('el')}
        aria-pressed={lang === 'el'}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === 'el'
            ? lightGlass
              ? 'bg-[#062133] text-white shadow-xs'
              : 'bg-white text-[#062133] shadow-xs'
            : lightGlass
              ? 'hover:text-[#062133]'
              : 'hover:text-white'
        }`}
      >
        GR
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === 'en'
            ? lightGlass
              ? 'bg-[#062133] text-white shadow-xs'
              : 'bg-white text-[#062133] shadow-xs'
            : lightGlass
              ? 'hover:text-[#062133]'
              : 'hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Floating iOS / macOS Liquid Glass capsule */}
        <div
          className={`pointer-events-auto relative flex items-center justify-between overflow-hidden rounded-full border px-3.5 py-2 backdrop-blur-2xl backdrop-saturate-200 transition-shadow duration-300 sm:px-5 sm:py-2.5 ${
            lightGlass
              ? 'border-white/75 bg-white/62 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(6,33,51,0.06),0_12px_36px_rgba(6,33,51,0.14)]'
              : 'border-white/22 bg-[#062133]/32 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),inset_0_-1px_1px_rgba(255,255,255,0.08),0_12px_36px_rgba(0,0,0,0.28)]'
          }`}
        >
          {/* Specular top glass highlight */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-4 top-0 h-1/2 rounded-full bg-gradient-to-b ${
              lightGlass ? 'from-white/55 to-transparent' : 'from-white/[0.14] to-transparent'
            }`}
          />

          <a href="#top" className="relative flex items-center gap-2.5">
            <img
              src="/images/mission-logo.png"
              alt={isEn ? 'Arnaia High School CERN 2027 Logo' : 'Λογότυπο Αποστολής CERN 2027'}
              className={`h-9 w-9 object-contain transition duration-300 sm:h-10 sm:w-10 ${
                lightGlass ? '' : 'brightness-0 invert'
              }`}
            />
            <div className="leading-tight">
              <p
                className={`text-sm font-extrabold tracking-tight ${
                  lightGlass ? 'text-[#0b2545]' : 'text-white'
                }`}
              >
                {isEn ? 'CERN & Alps' : 'CERN & Άλπεις'}{' '}
                <span className={lightGlass ? 'text-sky-600' : 'text-cyan-300'}>2027</span>
              </p>
              <p
                className={`text-[11px] font-medium ${
                  lightGlass ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {isEn ? 'Arnaia High School' : 'Γυμνάσιο Αρναίας'}
              </p>
            </div>
          </a>

          <div className="relative hidden items-center gap-2.5 lg:flex">
            <nav
              aria-label={isEn ? 'Main navigation' : 'Κύρια πλοήγηση'}
              className="flex items-center gap-0.5"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                    lightGlass
                      ? 'text-slate-700 hover:bg-[#062133]/[0.08] hover:text-[#062133]'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            {langToggle}
          </div>

          <div className="relative flex items-center gap-2 lg:hidden">
            {langToggle}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label={isEn ? 'Toggle menu' : 'Άνοιγμα μενού'}
              className={`inline-flex items-center justify-center rounded-full border p-2 transition ${
                lightGlass
                  ? 'border-white/70 bg-white/50 text-slate-800 hover:bg-white/80'
                  : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Floating Liquid Glass Mobile Menu */}
        {open && (
          <nav
            aria-label={isEn ? 'Mobile navigation' : 'Πλοήγηση κινητού'}
            className="pointer-events-auto relative mt-2.5 overflow-hidden rounded-3xl border border-white/75 bg-white/72 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_20px_50px_rgba(6,33,51,0.22)] backdrop-blur-2xl backdrop-saturate-200 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2.5">
              {navLinks.map(({ href, label, icon: Icon }, i) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl border border-white/70 bg-white/60 px-4 py-3.5 text-[15px] font-bold text-[#062133] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition active:scale-[0.98] active:bg-white/90 ${
                    navLinks.length % 2 === 1 && i === navLinks.length - 1 ? 'col-span-2' : ''
                  }`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3ece0]/90 text-[#4a3f32]">
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
