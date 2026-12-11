import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Mountain,
  Play,
  X,
  ZoomIn,
} from 'lucide-react';
import type { GalleryGroup } from '../data/tripData';
import { getTripData } from '../data/tripDataEn';
import { Reveal } from './Reveal';
import { caps } from '../utils/text';
import { useLanguage } from '../context/LanguageContext';

const ZONE_SUMMARIES_EL: Record<string, string> = {
  chamonix:
    'Αλπικό χωριό στους πρόποδες του Mont Blanc, της ψηλότερης κορυφής της Δυτικής Ευρώπης.',
  'ice-cave':
    'Ανάβαση με το ιστορικό κόκκινο τρενάκι του Montenvers στα 1.913 μ. και είσοδος μέσα στον παγετώνα.',
  annecy:
    'Η «Βενετία των Άλπεων» με τα τιρκουάζ νερά της λίμνης, τα κανάλια και τη μεσαιωνική Παλιά Πόλη.',
  gorges:
    'Εναέριος περίπατος σε πεζογέφυρες 25 μέτρα πάνω από το ορμητικό ποτάμι μέσα σε στενό φαράγγι.',
  'menthon-forclaz':
    'Παραμυθένιο κάστρο του 10ου αιώνα και πανοραμική θέα στη λίμνη Annecy από τα 1.150 μ.',
  saleve:
    'Ανάβαση με τελεφερίκ στο «μπαλκόνι της Γενεύης» για θέα 360° προς τη λίμνη Λεμάν και το Mont Blanc.',
  geneva:
    'Το εμβληματικό σιντριβάνι Jet d\'Eau, το Ρολόι Λουλουδιών και η Πλατεία των Εθνών στον ΟΗΕ.',
  cern:
    'Επίσημη εκπαιδευτική επίσκεψη στο Science Gateway, εργαστήριο φυσικής και διαδραστικές εκθέσεις.',
};

const ZONE_SUMMARIES_EN: Record<string, string> = {
  chamonix:
    'A classic alpine town nestled at the foot of Mont Blanc, Western Europe\'s highest peak.',
  'ice-cave':
    'Ride the historic red Montenvers cogwheel train to 1,913 m and step inside the carved glacier cave.',
  annecy:
    'The "Venice of the Alps" with crystal-clear turquoise lake waters, medieval canals, and Old Town charm.',
  gorges:
    'Walk suspended footbridges 25 meters above the rushing river inside a dramatic limestone canyon.',
  'menthon-forclaz':
    'A fairytale 10th-century hilltop castle paired with sweeping panoramas over Lake Annecy from 1,150 m.',
  saleve:
    'Ascend by cable car to the "Balcony of Geneva" for 360° views across Lake Léman and Mont Blanc.',
  geneva:
    'Home to the iconic Jet d\'Eau fountain, the Flower Clock, and Place des Nations at the United Nations.',
  cern:
    'Official educational visit to CERN Science Gateway with a hands-on physics lab and interactive exhibitions.',
};

/** Bento tile order + spans (mobile: 2 cols, desktop: 4 cols, dense flow fills every cell). */
const BENTO_LAYOUT: { id: string; span: string; shortEl: string; shortEn: string }[] = [
  { id: 'cern', span: 'col-span-2 row-span-2', shortEl: 'CERN Science Gateway', shortEn: 'CERN Science Gateway' },
  { id: 'ice-cave', span: 'row-span-2', shortEl: 'Παγοσπηλιά Mer de Glace', shortEn: 'Mer de Glace Ice Cave' },
  { id: 'chamonix', span: '', shortEl: 'Chamonix', shortEn: 'Chamonix' },
  { id: 'gorges', span: '', shortEl: 'Gorges du Fier', shortEn: 'Gorges du Fier' },
  { id: 'annecy', span: 'col-span-2', shortEl: 'Annecy', shortEn: 'Annecy' },
  { id: 'menthon-forclaz', span: 'lg:col-span-2', shortEl: 'Κάστρο Menthon', shortEn: 'Menthon Castle' },
  { id: 'saleve', span: 'lg:col-span-2', shortEl: 'Τελεφερίκ Salève', shortEn: 'Salève Cable Car' },
  { id: 'geneva', span: 'col-span-2', shortEl: 'Γενεύη', shortEn: 'Geneva' },
];

export function GallerySection() {
  const { lang, isEn } = useLanguage();
  const { galleryGroups } = getTripData(lang);
  const summaries = isEn ? ZONE_SUMMARIES_EN : ZONE_SUMMARIES_EL;

  const [lightbox, setLightbox] = useState<{ groupId: string; index: number } | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoDialogRef = useRef<HTMLDialogElement | null>(null);

  const openLightbox = (group: GalleryGroup, startIndex: number) => {
    setLightbox({ groupId: group.id, index: startIndex });
    dialogRef.current?.showModal();
  };

  const openVideo = (group: GalleryGroup) => {
    setActiveVideoId(group.id);
    videoDialogRef.current?.showModal();
  };

  const lightboxGroup = lightbox
    ? galleryGroups.find((g) => g.id === lightbox.groupId) ?? null
    : null;
  const activeVideo = activeVideoId
    ? galleryGroups.find((g) => g.id === activeVideoId) ?? null
    : null;

  const stepLightbox = (delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const g = galleryGroups.find((x) => x.id === prev.groupId);
      if (!g) return null;
      const total = g.photos.length;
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
  }, [lightbox, galleryGroups]);

  const activePhoto = lightboxGroup && lightbox ? lightboxGroup.photos[lightbox.index] : null;

  return (
    <section id="gallery" className="scroll-mt-16">
      {/* Bento overview: all destinations at a glance */}
      <div className="bg-[#faf7f2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-slate-500">
              {isEn ? 'OUR DESTINATIONS' : caps('Οι προορισμοί μας')}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#062133] sm:text-4xl">
              {isEn ? '8 places we will experience' : '8 μέρη που θα ζήσουμε'}
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
            {BENTO_LAYOUT.map(({ id, span, shortEl, shortEn }, i) => {
              const group = galleryGroups.find((g) => g.id === id);
              if (!group) return null;
              const short = isEn ? shortEn : shortEl;
              const dayTag = group.day.split('·')[0].trim();
              return (
                <Reveal key={id} delay={i * 60} className={`${span} h-full`}>
                  <div className="group relative h-full overflow-hidden rounded-3xl bg-slate-200 shadow-sm ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                    <img
                      src={group.photos[0].src}
                      alt={short}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062133]/85 via-[#062133]/10 to-transparent" />

                    {/* Whole tile scrolls to the detailed zone */}
                    <a
                      href={`#zone-${id}`}
                      aria-label={isEn ? `${short} — view photos` : `${short} — δες φωτογραφίες`}
                      className="absolute inset-0 z-10"
                    />

                    <button
                      type="button"
                      onClick={() => openVideo(group)}
                      aria-label={isEn ? `Video: ${short}` : `Βίντεο: ${short}`}
                      className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur-md transition hover:scale-110 hover:bg-white/30"
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
                    </button>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-5">
                      <span className="inline-block rounded-full bg-[#f3ece0] px-2.5 py-0.5 text-[10px] font-bold text-[#4a3f32] sm:text-[11px]">
                        {dayTag}
                      </span>
                      <h3 className="mt-1.5 text-sm font-extrabold leading-tight text-white drop-shadow sm:text-lg lg:text-xl">
                        {short}
                      </h3>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Alternating Split Editorial Destination Zones */}
      <div>
        {galleryGroups.map((group, zoneIdx) => {
          const isDark = Boolean(group.highlight);
          const isTinted = !isDark && zoneIdx % 2 === 1;
          const isFour = group.photos.length >= 4;
          const isReversed = zoneIdx % 2 === 1;
          const indexNum = String(zoneIdx + 1).padStart(2, '0');
          const summary = summaries[group.id];

          const getPhotoSpan = (photoIdx: number) => {
            if (isFour) {
              if (photoIdx === 0) {
                return 'col-span-12 sm:col-span-6 sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[430px]';
              }
              if (photoIdx === 1) return 'col-span-12 sm:col-span-6 aspect-[16/10]';
              return 'col-span-6 sm:col-span-3 aspect-[4/4.2]';
            }
            if (photoIdx === 0) {
              return 'col-span-12 sm:col-span-7 sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[430px]';
            }
            return 'col-span-6 sm:col-span-5 aspect-[4/3]';
          };

          return (
            <div
              key={group.id}
              id={`zone-${group.id}`}
              className={`relative scroll-mt-16 overflow-hidden py-14 sm:py-20 ${
                isDark
                  ? 'bg-[#062133] text-white'
                  : isTinted
                    ? 'bg-[#faf7f2] text-[#062133]'
                    : 'bg-white text-[#062133]'
              }`}
            >
              {isDark && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl"
                />
              )}

              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Left / Right Editorial Info Column */}
                  <Reveal
                    className={`lg:col-span-4 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <p
                      aria-hidden="true"
                      className={`select-none font-black leading-none tracking-tighter text-6xl sm:text-7xl ${
                        isDark ? 'text-cyan-300/20' : 'text-[#062133]/12'
                      }`}
                    >
                      {indexNum}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wider ${
                          isDark
                            ? 'bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/30'
                            : 'bg-[#f3ece0] text-[#4a3f32]'
                        }`}
                      >
                        {caps(group.day)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isDark ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        <Mountain
                          className={`h-4 w-4 stroke-[1.35] ${
                            isDark ? 'text-cyan-200/80' : 'text-slate-500'
                          }`}
                        />
                        {group.location}
                      </span>
                    </div>

                    <h2
                      className={`mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
                        isDark ? 'text-white' : 'text-[#062133]'
                      }`}
                    >
                      {group.title}
                    </h2>

                    {summary && (
                      <p
                        className={`mt-3.5 text-sm leading-relaxed sm:text-base ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {summary}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => openVideo(group)}
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold shadow-sm transition active:scale-95 sm:text-sm ${
                          isDark
                            ? 'bg-cyan-400 text-[#062133] shadow-cyan-500/25 hover:bg-cyan-300'
                            : 'bg-[#062133] text-white hover:bg-[#0b3350]'
                        }`}
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {isEn ? 'Watch Video' : 'Δες Βίντεο'}
                      </button>
                    </div>

                    <div
                      className={`mt-6 flex items-center gap-4 border-t pt-4 text-xs font-semibold ${
                        isDark
                          ? 'border-white/10 text-slate-400'
                          : 'border-slate-200/80 text-slate-500'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Camera className="h-4 w-4 stroke-[1.35]" />
                        {group.photos.length} {isEn ? 'Photos' : 'Φωτογραφίες'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Film className="h-4 w-4 stroke-[1.35]" />
                        {isEn ? '1 Video' : '1 Βίντεο'}
                      </span>
                    </div>
                  </Reveal>

                  {/* Right / Left Asymmetric Photo Collage */}
                  <div
                    className={`grid grid-cols-12 gap-3 sm:gap-4 lg:col-span-8 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {group.photos.map((photo, photoIdx) => (
                      <button
                        key={photo.src + photoIdx}
                        type="button"
                        onClick={() => openLightbox(group, photoIdx)}
                        className={`group relative overflow-hidden rounded-3xl text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98] ${getPhotoSpan(
                          photoIdx,
                        )} ${
                          isDark
                            ? 'bg-slate-900 ring-1 ring-white/12'
                            : 'bg-slate-200 ring-1 ring-black/8'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#062133]/75 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#062133]/65" />

                        <span className="absolute right-3 top-3 flex h-8 w-8 scale-90 items-center justify-center rounded-full bg-white/90 text-[#062133] opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                          <ZoomIn className="h-4 w-4" />
                        </span>

                        <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-3 sm:bottom-3">
                          <div className="inline-block max-w-full rounded-2xl border border-white/15 bg-[#062133]/50 px-3 py-1.5 backdrop-blur-md">
                            <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-white sm:text-xs">
                              {photo.caption}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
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
        {lightbox && lightboxGroup && activePhoto && (
          <div>
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  {caps(lightboxGroup.day)} · {lightbox.index + 1} / {lightboxGroup.photos.length}
                </p>
                <h3 className="text-base font-extrabold text-white">{lightboxGroup.title}</h3>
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
                alt={activePhoto.caption}
                className="max-h-[68vh] w-full animate-[lightboxZoomIn_0.25s_ease-out] object-contain"
              />
              {lightboxGroup.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label={isEn ? 'Previous' : 'Προηγούμενη'}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#062133] shadow-lg transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label={isEn ? 'Next' : 'Επόμενη'}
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
                {lightboxGroup.photos.map((p, i) => (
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
        onClose={() => setActiveVideoId(null)}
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
                  {caps(activeVideo.day)} · YOUTUBE
                </p>
                <h3 className="text-base font-extrabold text-white">{activeVideo.videoTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => videoDialogRef.current?.close()}
                aria-label={isEn ? 'Close video' : 'Κλείσιμο βίντεο'}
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
