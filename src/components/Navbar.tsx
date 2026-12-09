import { useEffect, useState } from 'react';
import { Camera, Compass, CalendarDays, Menu, X } from 'lucide-react';
import { ClassicAtomIcon } from './icons';

const NAV_LINKS = [
  { href: '#cern', label: 'CERN', icon: ClassicAtomIcon },
  { href: '#gallery', label: 'Προορισμοί', icon: Camera },
  { href: '#itinerary', label: 'Πρόγραμμα', icon: CalendarDays },
  { href: '#map', label: 'Διαδρομή', icon: Compass },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Transparent glass over the hero; solid white once the page scrolls (or menu opens)
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        solid
          ? 'border-slate-200/80 bg-white/90 backdrop-blur-md'
          : 'border-white/10 bg-[#062133]/20 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/images/cern-logo.png"
            alt="CERN Logo"
            className={`h-10 w-auto object-contain transition duration-300 ${
              solid ? '' : 'brightness-0 invert'
            }`}
          />
          <div className="leading-tight">
            <p
              className={`text-sm font-extrabold tracking-tight transition-colors ${
                solid ? 'text-[#0b2545]' : 'text-white'
              }`}
            >
              CERN &amp; Άλπεις{' '}
              <span className={solid ? 'text-sky-600' : 'text-cyan-300'}>2027</span>
            </p>
            <p
              className={`text-[11px] font-medium transition-colors ${
                solid ? 'text-slate-500' : 'text-slate-300'
              }`}
            >
              Γυμνάσιο Αρναίας
            </p>
          </div>
        </a>

        <nav aria-label="Κύρια πλοήγηση" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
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

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Άνοιγμα μενού"
          className={`inline-flex items-center justify-center rounded-xl border p-2 md:hidden ${
            solid
              ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
              : 'border-white/25 text-white hover:bg-white/10'
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Πλοήγηση κινητού"
          className="border-t border-slate-200 bg-white px-4 py-3 shadow-lg md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 active:bg-sky-50"
              >
                <Icon className="h-5 w-5 text-slate-700 stroke-[1.35]" />
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
