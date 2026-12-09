import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Mountain, Play, X, ZoomIn } from 'lucide-react';
import { GALLERY_GROUPS, type GalleryGroup } from '../data/tripData';

export function GallerySection() {
  const [lightbox, setLightbox] = useState<{ group: GalleryGroup; index: number } | null>(null);
  const [activeVideo, setActiveVideo] = useState<GalleryGroup | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoDialogRef = useRef<HTMLDialogElement | null>(null);

  const openLightbox = (group: GalleryGroup, startIndex: number) => {
    setLightbox({ group, index: startIndex });
    dialogRef.current?.showModal();
  };

  const openVideo = (group: GalleryGroup) => {
    setActiveVideo(group);
    videoDialogRef.current?.showModal();
  };

  const stepLightbox = (delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.group.photos.length;
      return { ...prev, index: (prev.index + delta + total) % total };
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const activePhoto = lightbox ? lightbox.group.photos[lightbox.index] : null;

  return (
    <section id="gallery" className="pt-8 sm:pt-10">
      {/* Quick Jump Strip to Each Destination Zone */}
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {GALLERY_GROUPS.map((g, idx) => (
            <a
              key={g.id}
              href={`#zone-${g.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#062133] shadow-2xs transition hover:border-cyan-400 hover:bg-cyan-50"
            >
              <span className="text-cyan-600">{String(idx + 1).padStart(2, '0')}</span>
              {g.title.split('—')[0].trim()}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Full-Width Destination Zones */}
      <div>
        {GALLERY_GROUPS.map((group, zoneIdx) => {
          const isDark = Boolean(group.highlight);
          const isTinted = !isDark && zoneIdx % 2 === 1;
          const isFour = group.photos.length >= 4;

          return (
            <div
              key={group.id}
              id={`zone-${group.id}`}
              className={`scroll-mt-16 py-11 sm:py-14 ${
                isDark
                  ? 'bg-[#062133] text-white'
                  : isTinted
                    ? 'bg-slate-100/80 text-[#062133]'
                    : 'bg-white text-[#062133]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Zone Header + YouTube Video Button */}
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                          isDark
                            ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/35'
                            : 'bg-cyan-100 text-cyan-900'
                        }`}
                      >
                        {String(zoneIdx + 1).padStart(2, '0')} · {group.day}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <Mountain
                          className={`h-4.5 w-4.5 stroke-[1.35] ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        />
                        {group.location}
                      </span>
                    </div>
                    <h2
                      className={`mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl ${
                        isDark ? 'text-white' : 'text-[#062133]'
                      }`}
                    >
                      {group.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => openVideo(group)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold shadow-sm transition active:scale-95 ${
                      isDark
                        ? 'bg-cyan-400 text-[#062133] hover:bg-cyan-300'
                        : 'bg-[#062133] text-white hover:bg-[#0b3350]'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Δες Βίντεο
                  </button>
                </div>

                {/* 3 or 4 Photo Cards with Hover & Click Zoom Animation */}
                <div
                  className={`mt-5 grid gap-3.5 sm:gap-4 ${
                    isFour
                      ? 'grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-3'
                  }`}
                >
                  {group.photos.map((photo, photoIdx) => (
                    <button
                      key={photo.src + photoIdx}
                      type="button"
                      onClick={() => openLightbox(group, photoIdx)}
                      className={`group relative overflow-hidden rounded-2xl text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.97] ${
                        isFour ? 'aspect-[4/5] sm:aspect-[4/4.6]' : 'aspect-[4/3]'
                      } ${
                        isDark
                          ? 'bg-slate-900 ring-1 ring-white/15'
                          : 'bg-slate-200 ring-1 ring-slate-200/80'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#062133]/85 via-[#062133]/15 to-transparent transition-opacity duration-300 group-hover:from-[#062133]/75" />

                      <span className="absolute right-2.5 top-2.5 flex h-8 w-8 scale-90 items-center justify-center rounded-full bg-white/90 text-[#062133] opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" />
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                        <p className="text-xs font-bold leading-snug text-white drop-shadow-xs sm:text-sm">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Animated Click-Zoom Photo Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="m-auto max-h-[92vh] w-[94vw] max-w-5xl overflow-hidden rounded-3xl bg-[#062133] p-0 text-white shadow-2xl ring-1 ring-white/15"
      >
        {lightbox && activePhoto && (
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  {lightbox.group.day} · {lightbox.index + 1} / {lightbox.group.photos.length}
                </p>
                <h3 className="text-base font-extrabold text-white">{lightbox.group.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Κλείσιμο"
                className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/60">
              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[68vh] w-full animate-[lightboxZoomIn_0.25s_ease-out] object-contain"
              />
              {lightbox.group.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Προηγούμενη"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#062133] shadow-lg transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Επόμενη"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#062133] shadow-lg transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
              <p className="text-sm font-semibold text-slate-100">{activePhoto.caption}</p>
              <div className="flex gap-1.5">
                {lightbox.group.photos.map((p, i) => (
                  <button
                    key={p.src + i}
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

      {/* Lazy-Loaded YouTube Video Modal */}
      <dialog
        ref={videoDialogRef}
        onClose={() => setActiveVideo(null)}
        onClick={(e) => {
          if (e.target === videoDialogRef.current) videoDialogRef.current.close();
        }}
        className="m-auto w-[94vw] max-w-4xl overflow-hidden rounded-3xl bg-[#062133] p-0 text-white shadow-2xl ring-1 ring-white/15"
      >
        {activeVideo && (
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  {activeVideo.day} · YouTube
                </p>
                <h3 className="text-base font-extrabold text-white">{activeVideo.videoTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => videoDialogRef.current?.close()}
                aria-label="Κλείσιμο βίντεο"
                className="rounded-xl p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
