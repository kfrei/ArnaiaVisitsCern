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

  // Transparent glass over the hero; solid white once the page scrolls (or menu opens)
  const solid = scrolled || open;

  const langToggle = (
    <div
      role="group"
      aria-label={isEn ? 'Language switcher' : 'Επιλογή γλώσσας'}
      className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-extrabold tracking-wide ${
        solid
          ? 'border-slate-200 bg-slate-100/90 text-slate-600'
          : 'border-white/25 bg-white/10 text-white/85 backdrop-blur-md'
      }`}
    >
      <button
        type="button"
        onClick={() => setLang('el')}
        aria-pressed={lang === 'el'}
        className={`rounded-full px-2.5 py-1 transition ${
          lang === 'el'
            ? solid
              ? 'bg-[#062133] text-white shadow-xs'
              : 'bg-white text-[#062133] shadow-xs'
            : solid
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
            ? solid
              ? 'bg-[#062133] text-white shadow-xs'
              : 'bg-white text-[#062133] shadow-xs'
            : solid
              ? 'hover:text-[#062133]'
              : 'hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b ${
        solid
          ? 'border-slate-200/80 bg-white/90 backdrop-blur-md'
          : 'border-white/10 bg-[#062133]/20 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/images/mission-logo.png"
            alt={isEn ? 'Arnaia High School CERN 2027 Logo' : 'Λογότυπο Αποστολής CERN 2027'}
            className={`h-10 w-10 object-contain transition duration-300 ${
              solid ? '' : 'brightness-0 invert'
            }`}
          />
          <div className="leading-tight">
            <p
              className={`text-sm font-extrabold tracking-tight ${
                solid ? 'text-[#0b2545]' : 'text-white'
              }`}
            >
              {isEn ? 'CERN & Alps' : 'CERN & Άλπεις'}{' '}
              <span className={solid ? 'text-sky-600' : 'text-cyan-300'}>2027</span>
            </p>
            <p
              className={`text-[11px] font-medium ${
                solid ? 'text-slate-500' : 'text-slate-300'
              }`}
            >
              {isEn ? 'Arnaia High School' : 'Γυμνάσιο Αρναίας'}
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-3 lg:flex">
          <nav aria-label={isEn ? 'Main navigation' : 'Κύρια πλοήγηση'} className="flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  solid
                    ? 'text-slate-600 hover:bg-slate-100 hover:text-[#0b2545]'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          {langToggle}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {langToggle}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={isEn ? 'Toggle menu' : 'Άνοιγμα μενού'}
            className={`inline-flex items-center justify-center rounded-xl border p-2 ${
              solid
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/25 text-white hover:bg-white/10'
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label={isEn ? 'Mobile navigation' : 'Πλοήγηση κινητού'}
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-4 shadow-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {navLinks.map(({ href, label, icon: Icon }, i) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-[15px] font-bold text-[#062133] transition active:scale-[0.98] active:bg-sky-50 ${
                  navLinks.length % 2 === 1 && i === navLinks.length - 1 ? 'col-span-2' : ''
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f3ece0] text-[#4a3f32]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </span>
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
