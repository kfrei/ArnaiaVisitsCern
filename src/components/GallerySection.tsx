import { useRef, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_GROUPS, type GalleryGroup } from '../data/tripData';

function DestinationCard({
  group,
  onOpenLightbox,
}: {
  group: GalleryGroup;
  onOpenLightbox: (group: GalleryGroup, startIndex: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const total = group.photos.length;
  const current = group.photos[idx];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + total) % total);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % total);
  };

  return (
    <article
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg ${
        group.highlight ? 'border-sky-300 ring-1 ring-sky-100' : 'border-slate-200'
      }`}
    >
      {/* Main Photo with carousel controls */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(group, idx)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox(group, idx);
          }
        }}
        className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-900"
      >
        <img
          src={current.src}
          alt={current.caption}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Top badges */}
        <span className="absolute left-3 top-3 rounded-full bg-[#071b36]/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          {group.day}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
          {idx + 1}/{total} <ZoomIn className="h-3 w-3" />
        </span>

        {/* Prev / Next arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Προηγούμενη φωτογραφία"
              className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0b2545] shadow-md transition hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Επόμενη φωτογραφία"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0b2545] shadow-md transition hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Caption bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3.5 pb-2.5 pt-6">
          <p className="text-xs font-medium text-white/95 line-clamp-1">{current.caption}</p>
        </div>
      </div>

      {/* Mini Thumbnails Strip (3-4 photos visible at a glance!) */}
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
        {group.photos.map((p, i) => (
          <button
            key={p.src + i}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={`Φωτογραφία ${i + 1}`}
            className={`relative h-11 flex-1 overflow-hidden rounded-lg border-2 transition ${
              i === idx
                ? 'border-sky-500 opacity-100 shadow-xs'
                : 'border-transparent opacity-65 hover:opacity-100'
            }`}
          >
            <img
              src={p.src}
              alt={p.caption}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Compact Title */}
      <div className="px-4 py-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
          {group.location}
        </p>
        <h3 className="mt-0.5 text-base font-extrabold text-[#0b2545]">{group.title}</h3>
      </div>
    </article>
  );
}

export function GallerySection() {
  const [lightbox, setLightbox] = useState<{ group: GalleryGroup; index: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openLightbox = (group: GalleryGroup, startIndex: number) => {
    setLightbox({ group, index: startIndex });
    dialogRef.current?.showModal();
  };

  const stepLightbox = (delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.group.photos.length;
      return { ...prev, index: (prev.index + delta + total) % total };
    });
  };

  const activePhoto = lightbox ? lightbox.group.photos[lightbox.index] : null;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
            <Camera className="h-3.5 w-3.5" /> Τα Μέρη που θα Επισκεφθούμε
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
            Εικόνες από τις Άλπεις &amp; το CERN
          </h2>
        </div>
        <p className="text-xs font-medium text-slate-500">
          Πάτησε στα μικρά thumbnails ή στη φωτογραφία για μεγέθυνση
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {GALLERY_GROUPS.map((group) => (
          <DestinationCard key={group.id} group={group} onOpenLightbox={openLightbox} />
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="m-auto max-h-[92vh] w-[94vw] max-w-4xl overflow-hidden rounded-3xl bg-white p-0 shadow-2xl"
      >
        {lightbox && activePhoto && (
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  {lightbox.group.day} · {lightbox.index + 1} / {lightbox.group.photos.length}
                </p>
                <h3 className="text-base font-extrabold text-[#0b2545]">{lightbox.group.title}</h3>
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

            <div className="relative bg-slate-950">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[68vh] w-full object-contain"
              />
              {lightbox.group.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Προηγούμενη"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0b2545] shadow-lg hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Επόμενη"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0b2545] shadow-lg hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <p className="text-sm font-medium text-slate-700">{activePhoto.caption}</p>
              <div className="flex gap-1.5">
                {lightbox.group.photos.map((p, i) => (
                  <button
                    key={p.src + i}
                    type="button"
                    onClick={() => setLightbox({ ...lightbox, index: i })}
                    className={`h-10 w-14 overflow-hidden rounded-lg border-2 ${
                      i === lightbox.index ? 'border-sky-500' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={p.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
