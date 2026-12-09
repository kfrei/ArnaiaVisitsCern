import { useState } from 'react';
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

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/images/cern-logo.png"
            alt="CERN Logo"
            className="h-10 w-auto object-contain"
          />
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight text-[#0b2545]">
              CERN &amp; Άλπεις <span className="text-sky-600">2027</span>
            </p>
            <p className="text-[11px] font-medium text-slate-500">Γυμνάσιο Αρναίας</p>
          </div>
        </a>

        <nav aria-label="Κύρια πλοήγηση" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-[#0b2545]"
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
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 md:hidden"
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
