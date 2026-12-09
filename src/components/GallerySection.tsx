import { useRef, useState } from 'react';
import { Camera, Film, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/tripData';

export function GallerySection() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openLightbox = (item: GalleryItem) => {
    setActiveItem(item);
    dialogRef.current?.showModal();
  };

  return (
    <section id="gallery" className="border-t border-slate-200/80 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
              <Camera className="h-3.5 w-3.5" /> Εικόνες &amp; Προορισμοί
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
              Μια Πρώτη Ματιά στη Διαδρομή μας
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Πάτησε σε οποιαδήποτε φωτογραφία για μεγέθυνση. Σύντομα θα προστεθούν και σύντομα
              βίντεο προετοιμασίας από τους προορισμούς.
            </p>
          </div>
        </div>

        {/* Responsive Photo Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(item)}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#071b36]/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  {item.day}
                </span>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0b2545] opacity-0 shadow-sm transition group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  {item.location}
                </p>
                <h3 className="mt-1 text-base font-extrabold text-[#0b2545]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Short Videos / Reels Teaser */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-sky-300 bg-sky-50/70 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white shadow-sm">
              <Film className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-[#0b2545]">
                Σύντομα Βίντεο &amp; Στιγμιότυπα
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">
                Εδώ θα ανεβαίνουν σύντομα clips από το CERN Science Gateway, το κόκκινο τρενάκι του
                Montenvers και — κατά τη διάρκεια της εκδρομής — βίντεο της αποστολής μας!
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-sky-800 shadow-xs ring-1 ring-sky-200">
            Έρχεται σύντομα
          </span>
        </div>

        {/* Native <dialog> Lightbox */}
        <dialog
          ref={dialogRef}
          onClick={(e) => {
            if (e.target === dialogRef.current) dialogRef.current.close();
          }}
          className="m-auto max-h-[90vh] w-[92vw] max-w-4xl overflow-hidden rounded-3xl bg-white p-0 shadow-2xl"
        >
          {activeItem && (
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    {activeItem.day} · {activeItem.location}
                  </p>
                  <h3 className="text-base font-extrabold text-[#0b2545]">{activeItem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Κλείσιμο"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="bg-slate-950">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <p className="px-5 py-3.5 text-sm text-slate-600">{activeItem.caption}</p>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
