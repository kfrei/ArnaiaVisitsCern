import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Bus,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Mountain,
  Pause,
  Play,
  Plane,
  RotateCcw,
  TrainFront,
  X,
} from 'lucide-react';
import { ClassicAtomIcon } from './icons';
import { caps } from '../utils/text';
import { MAP_STOPS, type MapStop } from '../data/tripData';
import { getTripData } from '../data/tripDataEn';
import { useLanguage } from '../context/LanguageContext';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

type LatLng = { lat: number; lng: number };

const LAST = MAP_STOPS.length - 1;
// Return-trip duplicates (SKG & Arnaia) are hidden unless active, to keep the map clean
const RETURN_DUPLICATE_IDS = new Set([15, 16]);

const SHORT_WEEKDAY: Record<string, string> = {
  Σάββατο: 'Σάβ',
  Κυριακή: 'Κυρ',
  Δευτέρα: 'Δευ',
  Τρίτη: 'Τρί',
  Τετάρτη: 'Τετ',
  Saturday: 'Sat',
  Sunday: 'Sun',
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
};

// ---------- Geometry helpers ----------

function distKm(a: LatLng, b: LatLng) {
  const dLat = (b.lat - a.lat) * 111;
  const dLng = (b.lng - a.lng) * 111 * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  return Math.hypot(dLat, dLng);
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ll = (s: LatLng): LatLng => ({ lat: s.lat, lng: s.lng });
const easeInOut = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

/** Straight road legs; curved great-arc-like legs for flights. */
function buildPoints(a: LatLng, b: LatLng, flight: boolean): LatLng[] {
  const pts: LatLng[] = [];
  if (!flight) {
    const n = 24;
    for (let i = 0; i <= n; i++) {
      pts.push({ lat: lerp(a.lat, b.lat, i / n), lng: lerp(a.lng, b.lng, i / n) });
    }
    return pts;
  }
  const n = 72;
  const kx = Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  const ax = a.lng * kx;
  const bx = b.lng * kx;
  const dx = bx - ax;
  const dy = b.lat - a.lat;
  const cx = (ax + bx) / 2 - dy * 0.22;
  const cy = (a.lat + b.lat) / 2 + dx * 0.22;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
    const y = (1 - t) * (1 - t) * a.lat + 2 * (1 - t) * t * cy + t * t * b.lat;
    pts.push({ lat: y, lng: x / kx });
  }
  return pts;
}

interface Segment {
  km: number;
  flight: boolean;
  train: boolean;
  pts: LatLng[];
}

const SEGMENTS: Segment[] = MAP_STOPS.slice(0, -1).map((a, i) => {
  const b = MAP_STOPS[i + 1];
  const km = distKm(a, b);
  const flight = km > 500;
  // Chamonix → Montenvers / Mer de Glace: red cog railway
  const train = b.id === 5;
  return { km, flight, train, pts: buildPoints(a, b, flight) };
});

function pointAt(seg: number, t: number): LatLng {
  const pts = SEGMENTS[seg].pts;
  const f = Math.max(0, Math.min(1, t)) * (pts.length - 1);
  const i = Math.min(Math.floor(f), pts.length - 2);
  const local = f - i;
  return {
    lat: lerp(pts[i].lat, pts[i + 1].lat, local),
    lng: lerp(pts[i].lng, pts[i + 1].lng, local),
  };
}

function partialPath(seg: number, t: number): LatLng[] {
  const pts = SEGMENTS[seg].pts;
  if (t <= 0) return [pts[0]];
  if (t >= 1) return pts;
  const f = t * (pts.length - 1);
  const i = Math.floor(f);
  return [...pts.slice(0, i + 1), pointAt(seg, t)];
}

function bearingAt(seg: number, t: number, reverse: boolean): number {
  const a = pointAt(seg, Math.max(0, t - 0.01));
  const b = pointAt(seg, Math.min(1, t + 0.01));
  const deg =
    (Math.atan2((b.lng - a.lng) * Math.cos((a.lat * Math.PI) / 180), b.lat - a.lat) * 180) /
    Math.PI;
  return reverse ? deg + 180 : deg;
}

function stopZoom(s: MapStop): number {
  const wide = s.title.includes('Αεροδρόμιο') || s.shortName.startsWith('Αρναία') || s.id === 13;
  return wide ? 8.6 : 10.4;
}

function cruiseZoom(km: number): number {
  if (km > 500) return 5.2;
  if (km > 120) return 7.6;
  if (km > 30) return 9;
  return 9.8;
}

function travelDuration(km: number): number {
  if (km > 500) return 5200;
  if (km > 120) return 3800;
  if (km > 30) return 3000;
  return 2400;
}

type Phase =
  | { kind: 'dwell'; until: number }
  | {
      kind: 'travel';
      seg: number;
      from: number;
      to: number;
      start: number;
      dur: number;
      z0: number;
      zEnd: number;
      zCruise: number;
    };

type Travel = { seg: number; t: number; reverse: boolean };

// ---------- Route polylines (imperative, zero flicker) ----------

function RouteLayer({ progress }: { progress: { seg: number; t: number } | null }) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const progressLines = useRef<{ glow: google.maps.Polyline | null; main: google.maps.Polyline }[]>(
    [],
  );

  useEffect(() => {
    if (!map || !mapsLib) return;

    const dash = (color: string, opacity: number, scale: number): google.maps.IconSequence[] => [
      {
        icon: { path: 'M 0,-1 0,1', strokeColor: color, strokeOpacity: opacity, scale },
        offset: '0',
        repeat: '12px',
      },
    ];

    const created: google.maps.Polyline[] = [];

    // Faint base route (always visible)
    SEGMENTS.forEach((s) => {
      created.push(
        new mapsLib.Polyline({
          map,
          path: s.pts,
          clickable: false,
          strokeColor: '#0b2545',
          strokeOpacity: s.flight ? 0 : 0.18,
          strokeWeight: 3,
          icons: s.flight ? dash('#0b2545', 0.35, 2) : undefined,
        }),
      );
    });

    // Highlighted progress route (cyan)
    progressLines.current = SEGMENTS.map((s) => {
      const glow = s.flight
        ? null
        : new mapsLib.Polyline({
            map,
            path: [],
            clickable: false,
            strokeColor: '#22d3ee',
            strokeOpacity: 0.35,
            strokeWeight: 10,
          });
      const main = new mapsLib.Polyline({
        map,
        path: [],
        clickable: false,
        strokeColor: '#0284c7',
        strokeOpacity: s.flight ? 0 : 0.95,
        strokeWeight: 4,
        icons: s.flight ? dash('#0284c7', 1, 3) : undefined,
      });
      if (glow) created.push(glow);
      created.push(main);
      return { glow, main };
    });

    return () => {
      created.forEach((p) => p.setMap(null));
      progressLines.current = [];
    };
  }, [map, mapsLib]);

  useEffect(() => {
    progressLines.current.forEach(({ glow, main }, i) => {
      let path: LatLng[];
      if (!progress) path = SEGMENTS[i].pts;
      else if (i < progress.seg) path = SEGMENTS[i].pts;
      else if (i === progress.seg) path = partialPath(i, progress.t);
      else path = [];
      main.setPath(path);
      glow?.setPath(path);
    });
  }, [progress, mapsLib]);

  return null;
}

// ---------- Main experience ----------

function RouteExperience() {
  const { lang, isEn } = useLanguage();
  const { mapStops, itineraryDays } = getTripData(lang);
  const map = useMap();
  const coreLib = useMapsLibrary('core');

  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [idx, setIdx] = useState<number | null>(null);
  const [touring, setTouring] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [travel, setTravel] = useState<Travel | null>(null);

  const idxRef = useRef<number | null>(null);
  const playingRef = useRef(false);
  const phaseRef = useRef<Phase | null>(null);
  const loopRef = useRef(0);
  const cameraRef = useRef(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const chipsRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const chipRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const setIdxBoth = (v: number | null) => {
    idxRef.current = v;
    setIdx(v);
  };
  const setPlayingBoth = (v: boolean) => {
    playingRef.current = v;
    setPlaying(v);
  };

  const stopAll = () => {
    cancelAnimationFrame(loopRef.current);
    cancelAnimationFrame(cameraRef.current);
    loopRef.current = 0;
    phaseRef.current = null;
    setTravel(null);
  };

  // Initial overview
  const overviewBounds = useCallback(() => {
    if (!map || !coreLib) return;
    const bounds = new coreLib.LatLngBounds();
    MAP_STOPS.forEach((s) => bounds.extend(ll(s)));
    map.fitBounds(bounds, { top: 70, bottom: 40, left: 40, right: 40 });
  }, [map, coreLib]);

  useEffect(() => {
    overviewBounds();
  }, [overviewBounds]);

  useEffect(
    () => () => {
      cancelAnimationFrame(loopRef.current);
      cancelAnimationFrame(cameraRef.current);
    },
    [],
  );

  // Smooth camera fly with a gentle zoom-out "arc" between far-apart points
  const flyTo = useCallback(
    (target: LatLng, zoom: number, dur = 1600, onDone?: () => void) => {
      if (!map) return;
      cancelAnimationFrame(cameraRef.current);
      const c0 = map.getCenter();
      const z0 = map.getZoom() ?? 6;
      if (!c0) {
        map.moveCamera({ center: target, zoom });
        onDone?.();
        return;
      }
      const from = { lat: c0.lat(), lng: c0.lng() };
      const dip = Math.min(z0, zoom) - Math.min(3, distKm(from, target) / 150);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const e = easeInOut(t);
        const zb = lerp(z0, zoom, e);
        const z = zb + (Math.min(dip, zb) - zb) * Math.sin(Math.PI * t);
        map.moveCamera({
          center: { lat: lerp(from.lat, target.lat, e), lng: lerp(from.lng, target.lng, e) },
          zoom: z,
        });
        if (t < 1) cameraRef.current = requestAnimationFrame(step);
        else onDone?.();
      };
      cameraRef.current = requestAnimationFrame(step);
    },
    [map],
  );

  const makeTravel = useCallback(
    (fromIdx: number, forward: boolean, now: number): Phase => {
      const seg = forward ? fromIdx : fromIdx - 1;
      const target = MAP_STOPS[forward ? fromIdx + 1 : fromIdx - 1];
      const km = SEGMENTS[seg].km;
      return {
        kind: 'travel',
        seg,
        from: forward ? 0 : 1,
        to: forward ? 1 : 0,
        start: now,
        dur: travelDuration(km),
        z0: map?.getZoom() ?? 8,
        zEnd: SEGMENTS[seg].train ? 12.5 : stopZoom(target),
        zCruise: SEGMENTS[seg].train ? 13 : cruiseZoom(km),
      };
    },
    [map],
  );

  const tick = useCallback(
    (now: number) => {
      const ph = phaseRef.current;
      if (!ph || !map) {
        loopRef.current = 0;
        return;
      }

      if (ph.kind === 'dwell') {
        if (now >= ph.until) {
          const i = idxRef.current ?? 0;
          if (i >= LAST) {
            phaseRef.current = null;
            setPlayingBoth(false);
            loopRef.current = 0;
            return;
          }
          phaseRef.current = makeTravel(i, true, now);
        }
      } else {
        const t = Math.min(1, (now - ph.start) / ph.dur);
        const e = easeInOut(t);
        const segT = lerp(ph.from, ph.to, e);
        setTravel({ seg: ph.seg, t: segT, reverse: ph.to < ph.from });

        const zb = lerp(ph.z0, ph.zEnd, e);
        const z = zb + (Math.min(ph.zCruise, zb) - zb) * Math.sin(Math.PI * t);
        map.moveCamera({ center: pointAt(ph.seg, segT), zoom: z });

        if (t >= 1) {
          const arrived = ph.to === 1 ? ph.seg + 1 : ph.seg;
          setIdxBoth(arrived);
          setTravel(null);
          if (playingRef.current && arrived < LAST) {
            phaseRef.current = { kind: 'dwell', until: now + 1800 };
          } else {
            phaseRef.current = null;
            if (arrived >= LAST) setPlayingBoth(false);
            loopRef.current = 0;
            return;
          }
        }
      }
      loopRef.current = requestAnimationFrame(tick);
    },
    [map, makeTravel],
  );

  const startLoop = () => {
    if (!loopRef.current) loopRef.current = requestAnimationFrame(tick);
  };

  // ---------- Controls ----------

  const play = () => {
    const i = idxRef.current;
    if (!touring || i === null || i >= LAST) {
      stopAll();
      setTouring(true);
      setIdxBoth(0);
      setPlayingBoth(true);
      flyTo(ll(MAP_STOPS[0]), stopZoom(MAP_STOPS[0]), 1800, () => {
        if (!playingRef.current) return;
        phaseRef.current = { kind: 'dwell', until: performance.now() + 1200 };
        startLoop();
      });
      return;
    }
    setPlayingBoth(true);
    if (!phaseRef.current) {
      phaseRef.current = { kind: 'dwell', until: performance.now() + 300 };
      startLoop();
    }
  };

  // Pause takes effect at the next stop, so the vehicle never freezes mid-air
  const pause = () => {
    setPlayingBoth(false);
    if (phaseRef.current?.kind === 'dwell') {
      phaseRef.current = null;
      cancelAnimationFrame(loopRef.current);
      loopRef.current = 0;
    }
  };

  const step = (dir: 1 | -1) => {
    if (phaseRef.current?.kind === 'travel') return;
    const i = idxRef.current;
    if (i === null) {
      selectStop(0);
      return;
    }
    const target = i + dir;
    if (target < 0 || target > LAST) return;
    cancelAnimationFrame(cameraRef.current);
    setPlayingBoth(false);
    phaseRef.current = makeTravel(i, dir > 0, performance.now());
    startLoop();
  };

  const selectStop = (i: number) => {
    stopAll();
    setPlayingBoth(false);
    setIdxBoth(i);
    flyTo(ll(MAP_STOPS[i]), 12, 1700);
  };

  const overview = () => {
    stopAll();
    setPlayingBoth(false);
    setTouring(false);
    setIdxBoth(null);
    overviewBounds();
  };

  // ---------- Derived view state ----------

  const progress = useMemo(() => {
    if (!touring) return null;
    if (travel) return { seg: travel.seg, t: travel.t };
    return { seg: idx ?? 0, t: 0 };
  }, [touring, travel, idx]);

  const vehicle = travel
    ? {
        pos: pointAt(travel.seg, travel.t),
        flight: SEGMENTS[travel.seg].flight,
        train: SEGMENTS[travel.seg].train,
        bearing: bearingAt(travel.seg, travel.t, travel.reverse),
      }
    : null;

  const cardIdx = travel ? (travel.reverse ? travel.seg : travel.seg + 1) : idx;
  const isTraveling = Boolean(travel);

  // Keep the active stop visible in the side list & mobile chips
  useEffect(() => {
    if (cardIdx === null) return;
    const list = listRef.current;
    const item = itemRefs.current[cardIdx];
    if (list && item) {
      list.scrollTo({
        top: item.offsetTop - list.clientHeight / 2 + item.clientHeight / 2,
        behavior: 'smooth',
      });
    }
    const chips = chipsRef.current;
    const chip = chipRefs.current[cardIdx];
    if (chips && chip) {
      chips.scrollTo({
        left: chip.offsetLeft - chips.clientWidth / 2 + chip.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  }, [cardIdx]);

  const stopsByDay = useMemo(
    () =>
      itineraryDays.map((d) => ({
        day: d,
        stops: mapStops.map((s, i) => ({ s, i })).filter(({ s }) => s.day === d.day),
      })),
    [itineraryDays, mapStops],
  );

  const playLabel = playing
    ? isEn
      ? 'Pause'
      : 'Παύση'
    : touring && idx !== null && idx < LAST
      ? isEn
        ? 'Resume'
        : 'Συνέχεια'
      : isEn
        ? 'Play route'
        : 'Παίξε τη διαδρομή';

  const localizedCardStop = cardIdx !== null ? mapStops[cardIdx] : null;

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
      {/* Desktop: stops list */}
      <aside className="hidden h-[640px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] lg:col-span-4 lg:flex">
        <div className="border-b border-white/10 px-5 py-4">
          <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">
            {isEn ? 'STOPS' : caps('Στάσεις')}
          </p>
          <p className="mt-0.5 text-sm text-slate-300">
            {isEn
              ? `${mapStops.length} stops · 5 days · click to focus`
              : `${mapStops.length} σημεία · 5 ημέρες · πάτησε για εστίαση`}
          </p>
        </div>
        <div
          ref={listRef}
          className="relative flex-1 overflow-y-auto px-3 py-3 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]"
        >
          {stopsByDay.map(({ day, stops }) => (
            <div key={day.day} className="mb-3">
              <p className="px-2 pb-1.5 pt-2 text-[11px] font-bold tracking-wider text-slate-400">
                {caps(
                  `${isEn ? 'Day' : 'Ημέρα'} ${day.day} · ${SHORT_WEEKDAY[day.weekday] ?? day.weekday} ${day.date.split(' ')[0]}/4`,
                )}
              </p>
              {stops.map(({ s, i }) => {
                const active = cardIdx === i;
                const upcoming = touring && idx !== null && i > idx && !active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => selectStop(i)}
                    className={`flex w-full items-center gap-3 rounded-2xl p-2 text-left transition ${
                      active
                        ? 'bg-white/10 ring-1 ring-cyan-400/50'
                        : 'hover:bg-white/[0.06]'
                    } ${upcoming ? 'opacity-55' : ''}`}
                  >
                    <img
                      src={s.image}
                      alt=""
                      loading="lazy"
                      className="h-12 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span
                          className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                            active ? 'bg-cyan-400 text-[#062133]' : 'bg-white/15 text-white'
                          }`}
                        >
                          {s.label}
                        </span>
                        <span className="truncate text-sm font-bold text-white">{s.shortName}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-slate-400">
                        {s.routeInfo}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Map */}
      <div className="relative h-[480px] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 sm:h-[560px] lg:col-span-8 lg:h-[640px]">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={['gmp_git_agentskills_v1']}
          renderingType={'VECTOR' as google.maps.RenderingType}
          defaultCenter={{ lat: 44.5, lng: 14 }}
          defaultZoom={5}
          mapTypeId={mapType}
          gestureHandling="cooperative"
          disableDefaultUI
          zoomControl
          fullscreenControl
          className="h-full w-full"
        >
          <RouteLayer progress={progress} />

          {mapStops.map((s, i) => {
            const active = cardIdx === i && !isTraveling;
            if (RETURN_DUPLICATE_IDS.has(s.id) && !active) return null;
            const upcoming = touring && idx !== null && i > idx;
            return (
              <AdvancedMarker
                key={s.id}
                position={ll(s)}
                title={s.title}
                anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
                zIndex={active ? 900 : s.highlight ? 500 : 100 + i}
                onClick={() => selectStop(i)}
              >
                <div
                  className={`relative flex cursor-pointer items-center justify-center rounded-full border-2 border-white font-extrabold shadow-lg transition-all duration-300 ${
                    active
                      ? 'h-11 w-11 bg-cyan-400 text-sm text-[#062133]'
                      : s.highlight
                        ? 'h-9 w-9 bg-[#062133] text-[11px] text-cyan-300'
                        : 'h-7 w-7 bg-[#062133] text-[11px] text-white hover:scale-110'
                  } ${upcoming && !active ? 'opacity-45' : ''}`}
                >
                  {active && (
                    <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-cyan-400/50" />
                  )}
                  {s.highlight ? <ClassicAtomIcon className="h-5 w-5" strokeWidth={1.6} /> : s.label}
                </div>
              </AdvancedMarker>
            );
          })}

          {vehicle && (
            <AdvancedMarker
              position={vehicle.pos}
              zIndex={1000}
              anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#062133] shadow-xl ring-4 ring-cyan-400/50">
                {vehicle.flight ? (
                  <Plane
                    className="h-5 w-5"
                    style={{ transform: `rotate(${vehicle.bearing - 45}deg)` }}
                  />
                ) : vehicle.train ? (
                  <TrainFront className="h-5 w-5 text-red-600" />
                ) : (
                  <Bus className="h-5 w-5" />
                )}
              </div>
            </AdvancedMarker>
          )}
        </GoogleMap>

        {/* Floating top controls */}
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={playing ? pause : play}
            className="inline-flex items-center gap-2 rounded-full bg-[#062133]/90 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg backdrop-blur-md transition hover:bg-[#062133] active:scale-95"
          >
            {playing ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current text-cyan-300" />
            )}
            {playLabel}
          </button>
          {(touring || idx !== null) && (
            <button
              type="button"
              onClick={overview}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2.5 text-xs font-bold text-[#062133] shadow-lg backdrop-blur-md transition hover:bg-white active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isEn ? 'Overview' : 'Επισκόπηση'}
            </button>
          )}
        </div>

        <div className="absolute right-14 top-3 z-10 inline-flex rounded-full bg-white/90 p-1 shadow-lg backdrop-blur-md">
          {(['roadmap', 'hybrid'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setMapType(t)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                mapType === t ? 'bg-[#062133] text-white' : 'text-slate-600 hover:text-[#062133]'
              }`}
            >
              {t === 'roadmap' && <Layers className="h-3 w-3" />}
              {t === 'roadmap' ? (isEn ? 'Map' : 'Χάρτης') : isEn ? 'Satellite' : 'Δορυφόρος'}
            </button>
          ))}
        </div>

        {/* Floating glass stop card */}
        {localizedCardStop && (
          <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[390px]">
            <div className="overflow-hidden rounded-3xl border border-white/50 bg-white/85 shadow-2xl backdrop-blur-xl">
              {touring && (
                <div className="h-1 w-full bg-slate-200/70">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-sky-600 transition-[width] duration-300"
                    style={{
                      width: `${(((progress?.seg ?? 0) + (progress?.t ?? 0)) / LAST) * 100}%`,
                    }}
                  />
                </div>
              )}
              <div className="flex gap-3 p-3">
                <img
                  key={localizedCardStop.image}
                  src={localizedCardStop.image}
                  alt={localizedCardStop.title}
                  className="h-20 w-24 shrink-0 animate-[lightboxZoomIn_0.3s_ease-out] rounded-2xl object-cover sm:h-24 sm:w-28"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-bold tracking-wider text-sky-700">
                    {isTraveling
                      ? isEn
                        ? 'EN ROUTE TO'
                        : caps('Καθ’ οδόν προς')
                      : caps(localizedCardStop.dayLabel)}
                  </p>
                  <h3 className="mt-0.5 line-clamp-2 text-[15px] font-extrabold leading-snug text-[#062133]">
                    {localizedCardStop.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                    {localizedCardStop.routeInfo}
                  </p>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Mountain className="h-3.5 w-3.5 stroke-[1.5]" />
                      {localizedCardStop.altitude}
                    </span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${localizedCardStop.lat},${localizedCardStop.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-sky-700 hover:underline"
                    >
                      Google Maps <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                {!touring && (
                  <button
                    type="button"
                    onClick={overview}
                    aria-label={isEn ? 'Close' : 'Κλείσιμο'}
                    className="self-start rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between border-t border-slate-200/70 px-3 py-2">
                <span className="text-[11px] font-semibold text-slate-500">
                  {isEn
                    ? `Stop ${(cardIdx ?? 0) + 1} of ${mapStops.length}`
                    : `Στάση ${(cardIdx ?? 0) + 1} από ${mapStops.length}`}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    disabled={isTraveling || (idx ?? 0) <= 0}
                    aria-label={isEn ? 'Previous stop' : 'Προηγούμενη στάση'}
                    className="rounded-full p-2 text-[#062133] transition hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={playing ? pause : play}
                    aria-label={playing ? (isEn ? 'Pause' : 'Παύση') : isEn ? 'Play' : 'Αναπαραγωγή'}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#062133] text-white transition hover:bg-[#0b3350]"
                  >
                    {playing ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    disabled={isTraveling || (idx ?? 0) >= LAST}
                    aria-label={isEn ? 'Next stop' : 'Επόμενη στάση'}
                    className="rounded-full p-2 text-[#062133] transition hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: horizontal stop chips */}
      <div
        ref={chipsRef}
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden"
      >
        {mapStops.map((s, i) => {
          const active = cardIdx === i;
          return (
            <button
              key={s.id}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              type="button"
              onClick={() => selectStop(i)}
              className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 text-xs font-bold transition ${
                active
                  ? 'border-cyan-400 bg-cyan-400 text-[#062133]'
                  : 'border-white/15 bg-white/[0.06] text-white'
              }`}
            >
              <img src={s.image} alt="" loading="lazy" className="h-7 w-7 rounded-full object-cover" />
              {s.label}. {s.shortName}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function RouteMap() {
  const { isEn } = useLanguage();
  const routeCities = isEn
    ? ['Arnaia', 'Thessaloniki', 'Milan', 'Chamonix', 'Annecy', 'CERN', 'Milan', 'Thessaloniki', 'Arnaia']
    : ['Αρναία', 'Θεσσαλονίκη', 'Μιλάνο', 'Chamonix', 'Annecy', 'CERN', 'Μιλάνο', 'Θεσσαλονίκη', 'Αρναία'];

  return (
    <section id="map" className="scroll-mt-16 bg-[#062133] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">
          {isEn ? 'THE ROUTE' : caps('Η διαδρομή')}
        </p>
        <h2 className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
          {routeCities.map((city, i) => (
            <span key={`${city}-${i}`} className="inline-flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="inline-flex items-center gap-0.5">
                  <span className="h-1 w-1 rounded-full bg-cyan-400/70" />
                  <span className="h-[2px] w-2.5 rounded-full bg-gradient-to-r from-cyan-400/70 to-sky-400/70" />
                  <span className="h-1 w-1 rounded-full bg-sky-400/70" />
                </span>
              )}
              <span
                className={
                  city === 'CERN'
                    ? 'rounded-lg bg-cyan-400/15 px-2 py-0.5 text-cyan-300 ring-1 ring-cyan-400/40'
                    : ''
                }
              >
                {city}
              </span>
            </span>
          ))}
        </h2>

        {GOOGLE_MAPS_API_KEY ? (
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            language={isEn ? 'en' : 'el'}
            region={isEn ? 'US' : 'GR'}
          >
            <RouteExperience />
          </APIProvider>
        ) : (
          <div className="mt-8 flex h-64 items-center justify-center rounded-3xl bg-white/5 text-sm text-slate-300">
            {isEn ? 'Please set VITE_GOOGLE_MAPS_API_KEY.' : 'Ορίστε το VITE_GOOGLE_MAPS_API_KEY.'}
          </div>
        )}
      </div>
    </section>
  );
}
