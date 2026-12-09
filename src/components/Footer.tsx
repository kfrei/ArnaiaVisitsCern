export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <img
            src="/images/gymnasio-arnaias.png"
            alt="Γυμνάσιο Αρναίας"
            loading="lazy"
            className="h-36 w-auto max-w-full object-contain sm:h-48 lg:h-56"
          />

          <div className="max-w-xl space-y-1.5 text-sm text-slate-600">
            <p className="font-bold text-[#0b2545]">
              Εκπαιδευτική Επίσκεψη Γυμνασίου Αρναίας — CERN &amp; Άλπεις 2027
            </p>
            <p className="text-xs text-slate-500">
              Υπερήφανος Χορηγός: <strong>FLUOR</strong> · Διοργάνωση:{' '}
              <strong>icore.travel</strong> · Φιλοξενία:{' '}
              <span className="font-semibold text-sky-700">ArnaiaVisitCern.web.app</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
