import { useState } from 'react';
import { Atom, Compass, CalendarDays, Ticket, Camera, Info, MapPin, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#map', label: 'Χάρτης', icon: Compass },
  { href: '#itinerary', label: 'Πρόγραμμα', icon: CalendarDays },
  { href: '#tickets', label: 'Εισιτήρια', icon: Ticket },
  { href: '#gallery', label: 'Εικόνες', icon: Camera },
  { href: '#info', label: 'Χρήσιμα', icon: Info },
  { href: '#roadmap', label: 'Roadmap', icon: MapPin },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b2545] text-sky-300 shadow-sm transition-transform group-hover:scale-105">
            <Atom className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight text-[#0b2545]">
              Arnaia <span className="text-sky-600">@</span> CERN
            </p>
            <p className="text-[11px] font-medium text-slate-500">Γυμνάσιο Αρναίας · 2027</p>
          </div>
        </a>

        {/* Desktop links */}
        <nav aria-label="Κύρια πλοήγηση" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0b2545]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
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

      {/* Mobile slide-down menu */}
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
                className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700 active:bg-sky-50 active:text-sky-700"
              >
                <Icon className="h-4 w-4 text-sky-600" />
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
