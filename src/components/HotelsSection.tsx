import { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  X,
  ZoomIn,
} from 'lucide-react';
import { HOTELS, type Hotel } from '../data/hotels';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

export function HotelsSection() {
  const { isEn } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [lightbox, setLightbox] = useState<{ hotelId: string; index: number } | null>(null);

  const openLightbox = (hotel: Hotel, index: number) => {
    setLightbox({ hotelId: hotel.id, index });
    dialogRef.current?.showModal();
  };

  const lightboxHotel = lightbox ? HOTELS.find((h) => h.id === lightbox.hotelId) ?? null : null;

  const step = (delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const hotel = HOTELS.find((h) => h.id === prev.hotelId);
      if (!hotel) return null;
      const total = hotel.photos.length;
      return { ...prev, index: (prev.index + delta + total) % total };
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const activePhoto = lightboxHotel && lightbox ? lightboxHotel.photos[lightbox.index] : null;

  return (
    <section id="hotels" className="scroll-mt-16">
      <div className="bg-[#faf7f2] pb-4 pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-slate-500">
              {isEn ? 'ACCOMMODATION' : caps('Διαμονή')}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#062133] sm:text-4xl">
              {isEn ? 'Where we stay' : 'Πού θα μείνουμε'}
            </h2>
          </Reveal>
        </div>
      </div>

      {HOTELS.map((hotel, idx) => {
        const rest = hotel.photos.length - 1;
        const restSpan =
          rest >= 4 ? 'sm:col-span-3' : rest === 3 ? 'sm:col-span-4' : 'sm:col-span-6';
        const isTinted = idx % 2 === 0;
        const isReversed = idx % 2 === 1;

        return (
          <div
            key={hotel.id}
            id={`hotel-${hotel.id}`}
            className={`scroll-mt-16 py-12 sm:py-16 ${isTinted ? 'bg-[#faf7f2]' : 'bg-white'}`}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Info column */}
                <Reveal className={`lg:col-span-4 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f3ece0] px-3 py-1 text-[11px] font-extrabold tracking-wide text-[#4a3f32]">
                      <BedDouble className="h-4 w-4 stroke-[1.5]" />
                      {isEn ? hotel.nightsEn : hotel.nightsEl}
                    </span>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <CalendarDays className="h-4 w-4 stroke-[1.4]" />
                    {isEn ? hotel.datesEn : hotel.datesEl}
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#062133] sm:text-3xl">
                    {hotel.name}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                    <MapPin className="h-4 w-4 stroke-[1.5]" />
                    {isEn ? hotel.cityEn : hotel.cityEl}
                  </p>

                  {/* Links directly under the hotel name */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={hotel.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-[#062133] shadow-2xs transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-800 sm:flex-none sm:py-2 sm:text-sm"
                    >
                      <MapPin className="h-4 w-4 stroke-[1.6]" />
                      Google Maps
                      <ExternalLink className="h-3.5 w-3.5 stroke-[1.6] opacity-60" />
                    </a>
                    <a
                      href={hotel.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#062133] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0b3350] sm:flex-none sm:py-2 sm:text-sm"
                    >
                      <BedDouble className="h-4 w-4 stroke-[1.6]" />
                      Booking.com
                      <ExternalLink className="h-3.5 w-3.5 stroke-[1.6] opacity-70" />
                    </a>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {isEn ? hotel.descEn : hotel.descEl}
                  </p>
                </Reveal>

                {/* Photo collage */}
                <div
                  className={`grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-8 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {(() => {
                    const renderPhoto = (photo: Hotel['photos'][number], photoIdx: number) => {
                      const caption = isEn ? photo.captionEn : photo.captionEl;
                      const isHero = photoIdx === 0;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => openLightbox(hotel, photoIdx)}
                          className={`group relative overflow-hidden rounded-3xl bg-slate-200 text-left shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] ${
                            isHero
                              ? 'col-span-12 aspect-[4/3] sm:aspect-[16/9]'
                              : `aspect-[4/3] w-[72%] shrink-0 snap-center sm:w-auto sm:shrink ${restSpan}`
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={caption}
                            loading="lazy"
                            decoding="async"
                            style={photo.pos ? { objectPosition: photo.pos } : undefined}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#062133]/65 via-transparent to-transparent" />
                          <span className="absolute right-3 top-3 flex h-8 w-8 scale-90 items-center justify-center rounded-full bg-white/90 text-[#062133] opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                            <ZoomIn className="h-4 w-4" />
                          </span>
                          {isHero && (
                            <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3">
                              <div className="inline-block max-w-full rounded-2xl border border-white/15 bg-[#062133]/50 px-3 py-1.5 backdrop-blur-md">
                                <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-white sm:text-xs">
                                  {caption}
                                </p>
                              </div>
                            </div>
                          )}
                        </button>
                      );
                    };

                    return (
                      <>
                        {renderPhoto(hotel.photos[0], 0)}
                        {/* Mobile: swipeable row of the smaller photos; desktop: part of the grid */}
                        <div className="no-scrollbar -mx-4 col-span-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:contents">
                          {hotel.photos.slice(1).map((photo, i) => renderPhoto(photo, i + 1))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Photo lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="m-auto max-h-[92vh] w-[94vw] max-w-5xl overflow-hidden rounded-3xl bg-[#062133] p-0 text-white shadow-2xl ring-1 ring-white/15"
      >
        {lightbox && lightboxHotel && activePhoto && (
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-cyan-300">
                  {lightbox.index + 1} / {lightboxHotel.photos.length}
                </p>
                <h3 className="text-base font-extrabold text-white">{lightboxHotel.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={isEn ? 'Close' : 'Κλείσιμο'}
                className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/60">
              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={isEn ? activePhoto.captionEn : activePhoto.captionEl}
                className="max-h-[68vh] w-full animate-[lightboxZoomIn_0.25s_ease-out] object-contain"
              />
              {lightboxHotel.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={isEn ? 'Previous' : 'Προηγούμενη'}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#062133] shadow-lg transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={isEn ? 'Next' : 'Επόμενη'}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#062133] shadow-lg transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
              <p className="text-sm font-semibold text-slate-100">
                {isEn ? activePhoto.captionEn : activePhoto.captionEl}
              </p>
              <div className="flex gap-1.5">
                {lightboxHotel.photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setLightbox({ ...lightbox, index: i })}
                    className={`h-11 w-16 overflow-hidden rounded-lg border-2 transition ${
                      i === lightbox.index
                        ? 'scale-105 border-cyan-400 opacity-100'
                        : 'border-transparent opacity-55 hover:opacity-100'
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
