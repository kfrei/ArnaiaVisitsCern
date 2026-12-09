import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Compass,
  Layers,
  ExternalLink,
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Mountain,
} from 'lucide-react';
import { caps } from '../utils/text';
import { DAY_COLORS, MAP_STOPS, type MapStop } from '../data/tripData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function distKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const dLat = (b.lat - a.lat) * 111;
  const dLng = (b.lng - a.lng) * 111 * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  return Math.hypot(dLat, dLng);
}

function getSteadyZoomForLeg(km: number): number {
  if (km > 500) return 6;  // International flights: Greece <-> Italy (wide European view)
  if (km > 120) return 8;  // Milan <-> Chamonix, CERN <-> Milan (full Alpine view)
  return 9;                // Local Alpine & Geneva stops (comfortable regional view)
}

function latOffsetForZoom(zoom: number): number {
  // Shift camera slightly south so the active pin sits comfortably above the bottom HUD
  return 0.14 * Math.pow(2, 9 - zoom);
}

interface RouteOverlayProps {
  selectedStop: MapStop | null;
  tourActive: boolean;
  tourIndex: number;
  travelPos: { lat: number; lng: number } | null;
  travelZoom: number | null;
}

function RouteOverlay({
  selectedStop,
  tourActive,
  tourIndex,
  travelPos,
  travelZoom,
}: RouteOverlayProps) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const coreLib = useMapsLibrary('core');
  const glowLineRef = useRef<google.maps.Polyline | null>(null);
  const mainLineRef = useRef<google.maps.Polyline | null>(null);

  // 1. Static full dashed route when viewing "Όλη η Διαδρομή"
  useEffect(() => {
    if (!map || !mapsLib || selectedStop || tourActive) return;

    const fullPath = MAP_STOPS.map((s) => ({ lat: s.lat, lng: s.lng }));
    const dashedSymbol: google.maps.Symbol = {
      path: 'M 0,-1 0,1',
      strokeOpacity: 0.7,
      scale: 3,
    };

    const fullLine = new mapsLib.Polyline({
      path: fullPath,
      strokeColor: '#0b2545',
      strokeOpacity: 0,
      icons: [{ icon: dashedSymbol, offset: '0', repeat: '14px' }],
      map,
    });

    return () => {
      fullLine.setMap(null);
    };
  }, [map, mapsLib, selectedStop, tourActive]);

  // 2. Create progressive tour polylines + subtle faint full-route preview ONCE while tourActive
  useEffect(() => {
    if (!map || !mapsLib || !tourActive) return;

    const previewLine = new mapsLib.Polyline({
      path: MAP_STOPS.map((s) => ({ lat: s.lat, lng: s.lng })),
      strokeColor: '#0b2545',
      strokeOpacity: 0.16,
      strokeWeight: 2,
      map,
    });

    const glowLine = new mapsLib.Polyline({
      path: [],
      strokeColor: '#22d3ee',
      strokeOpacity: 0.35,
      strokeWeight: 10,
      map,
    });

    const mainLine = new mapsLib.Polyline({
      path: [],
      strokeColor: '#0284c7',
      strokeOpacity: 0.95,
      strokeWeight: 4,
      map,
    });

    glowLineRef.current = glowLine;
    mainLineRef.current = mainLine;

    return () => {
      previewLine.setMap(null);
      glowLine.setMap(null);
      mainLine.setMap(null);
      glowLineRef.current = null;
      mainLineRef.current = null;
    };
  }, [map, mapsLib, tourActive]);

  // 3. Update polyline path & smooth camera in place (only change zoom when integer target changes)
  useEffect(() => {
    if (!map || !tourActive) return;

    const visitedPath = MAP_STOPS.slice(0, tourIndex + 1).map((s) => ({
      lat: s.lat,
      lng: s.lng,
    }));
    if (travelPos) {
      visitedPath.push(travelPos);
    }

    glowLineRef.current?.setPath(visitedPath);
    mainLineRef.current?.setPath(visitedPath);

    const z = travelZoom ?? 8;
    const rawTarget = travelPos ?? {
      lat: MAP_STOPS[tourIndex].lat,
      lng: MAP_STOPS[tourIndex].lng,
    };

    const cameraCenter = {
      lat: rawTarget.lat - latOffsetForZoom(z),
      lng: rawTarget.lng,
    };

    if (map.getZoom() !== z) {
      map.setZoom(z);
    }
    map.setCenter(cameraCenter);
  }, [map, tourActive, tourIndex, travelPos, travelZoom]);

  // 4. Camera positioning when NOT touring (Single Stop vs Full Route)
  useEffect(() => {
    if (!map || !coreLib || tourActive) return;

    if (selectedStop) {
      map.panTo({ lat: selectedStop.lat, lng: selectedStop.lng });
      map.setZoom(13);
    } else {
      const bounds = new coreLib.LatLngBounds();
      MAP_STOPS.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
      map.fitBounds(bounds, 48);
    }
  }, [map, coreLib, selectedStop, tourActive]);

  return null;
}

export function RouteMap() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [infoStop, setInfoStop] = useState<MapStop | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');

  // Animated Fly-Through Tour state
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [travelPos, setTravelPos] = useState<{ lat: number; lng: number } | null>(null);
  const [travelZoom, setTravelZoom] = useState<number | null>(null);
  const [isStepping, setIsStepping] = useState(false);
  const animRafRef = useRef<number>(0);

  const selectedStop = useMemo(
    () => (selectedId === null ? null : MAP_STOPS.find((s) => s.id === selectedId) ?? null),
    [selectedId],
  );

  const cancelAnim = () => {
    if (animRafRef.current) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }
  };

  const runGlide = (fromIdx: number, toIdx: number, onComplete?: () => void) => {
    cancelAnim();
    const from = MAP_STOPS[fromIdx];
    const to = MAP_STOPS[toIdx];
    const km = distKm(from, to);
    const travelMs = km > 500 ? 4200 : km > 120 ? 3200 : km > 30 ? 2600 : 2100;
    setTravelZoom(getSteadyZoomForLeg(km));
    setIsStepping(true);

    // When moving backwards, drop tourIndex to toIdx first so the line retracts cleanly
    if (toIdx < fromIdx) {
      setTourIndex(toIdx);
    }

    const start = performance.now();
    const animate = (now: number) => {
      const t = Math.min(1, (now - start) / travelMs);
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;

      setTravelPos({
        lat: from.lat + (to.lat - from.lat) * eased,
        lng: from.lng + (to.lng - from.lng) * eased,
      });

      if (t < 1) {
        animRafRef.current = requestAnimationFrame(animate);
      } else {
        animRafRef.current = 0;
        setTravelPos(null);
        setIsStepping(false);
        setTourIndex(toIdx);
        onComplete?.();
      }
    };

    animRafRef.current = requestAnimationFrame(animate);
  };

  // Auto-advance loop while playing (and not mid-manual-glide)
  useEffect(() => {
    if (!tourActive || tourPaused || isStepping) return;

    const timer = window.setTimeout(() => {
      if (tourIndex >= MAP_STOPS.length - 1) {
        setTourPaused(true);
        return;
      }
      runGlide(tourIndex, tourIndex + 1);
    }, 1900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [tourActive, tourPaused, tourIndex, isStepping]);

  // Cleanup animation frame on unmount
  useEffect(() => cancelAnim, []);

  const startTour = () => {
    cancelAnim();
    setSelectedId(null);
    setInfoStop(null);
    setTourIndex(0);
    setTravelPos(null);
    setTravelZoom(8);
    setIsStepping(false);
    setTourPaused(false);
    setTourActive(true);
  };

  const stopTour = () => {
    cancelAnim();
    setTourActive(false);
    setTourPaused(false);
    setIsStepping(false);
    setTravelPos(null);
    setTravelZoom(null);
  };

  const stepTour = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(MAP_STOPS.length - 1, tourIndex + delta));
    if (nextIdx === tourIndex) return;
    runGlide(tourIndex, nextIdx);
  };

  const handleSelectPlace = (id: number | null) => {
    stopTour();
    setSelectedId(id);
    if (id === null) {
      setInfoStop(null);
    } else {
      setInfoStop(MAP_STOPS.find((s) => s.id === id) ?? null);
    }
  };

  const visibleStops = tourActive
    ? MAP_STOPS.slice(0, tourIndex + 1)
    : selectedStop
      ? [selectedStop]
      : MAP_STOPS;

  const currentTourStop = MAP_STOPS[tourIndex];

  return (
    <section id="map" className="border-t border-slate-200/80 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-slate-600">
              <Compass className="h-5 w-5 text-slate-700 stroke-[1.35]" /> {caps('Η Διαδρομή στον Χάρτη')}
            </span>
            <h2 className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-lg font-extrabold tracking-tight text-[#0b2545] sm:text-xl">
              {['Αρναία', 'SKG', 'Μιλάνο', 'Chamonix', 'Annecy', 'CERN', 'Μιλάνο', 'SKG', 'Αρναία'].map((city, i) => (
                <span key={`${city}-${i}`} className="inline-flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="inline-flex items-center gap-0.5">
                      <span className="h-1 w-1 rounded-full bg-cyan-400" />
                      <span className="h-[2px] w-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
                      <span className="h-1 w-1 rounded-full bg-sky-500" />
                    </span>
                  )}
                  <span
                    className={
                      city === 'CERN'
                        ? 'rounded-lg bg-[#f3ece0] px-2.5 py-0.5 text-[#4a3f32] ring-1 ring-[#d6c7ae]'
                        : ''
                    }
                  >
                    {city}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!tourActive ? (
              <button
                type="button"
                onClick={startTour}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 px-4 py-2 text-xs font-extrabold text-white shadow-md shadow-sky-500/25 transition hover:from-cyan-400 hover:to-sky-500 active:scale-95"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Παίξε τη Διαδρομή
              </button>
            ) : (
              <button
                type="button"
                onClick={stopTour}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-700"
              >
                <Square className="h-3 w-3 fill-current" />
                Τέλος
              </button>
            )}

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() => setMapType('roadmap')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  mapType === 'roadmap'
                    ? 'bg-[#0b2545] text-white'
                    : 'text-slate-600 hover:bg-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" /> Χάρτης
              </button>
              <button
                type="button"
                onClick={() => setMapType('hybrid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  mapType === 'hybrid'
                    ? 'bg-[#0b2545] text-white'
                    : 'text-slate-600 hover:bg-white'
                }`}
              >
                Δορυφορικός
              </button>
            </div>
          </div>
        </div>

        {/* Single-Place Selector Pills */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => handleSelectPlace(null)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
              selectedId === null && !tourActive
                ? 'border-[#c8b698] bg-[#f3ece0] text-[#4a3f32] shadow-2xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-[#faf6ef]'
            }`}
          >
            Όλη η Διαδρομή ({MAP_STOPS.length})
          </button>

          {MAP_STOPS.map((stop) => {
            const isActive = !tourActive && selectedId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectPlace(stop.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold transition ${
                  isActive
                    ? 'border-[#c8b698] bg-[#f3ece0] text-[#4a3f32] shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-[#faf6ef]'
                }`}
              >
                <span
                  className={`flex h-4.5 w-4.5 items-center justify-center rounded-full text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-[#6f5e49] text-white'
                      : 'bg-[#f3ece0] text-[#4a3f32]'
                  }`}
                >
                  {stop.label}
                </span>
                {stop.shortName}
              </button>
            );
          })}
        </div>

        {/* Google Map + Animated Tour HUD */}
        <div className="relative mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
          <div className="h-[410px] w-full sm:h-[510px]">
            {GOOGLE_MAPS_API_KEY ? (
              <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="el" region="GR">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_git_agentskills_v1']}
                  defaultCenter={{ lat: 45.92, lng: 7.25 }}
                  defaultZoom={8}
                  mapTypeId={mapType}
                  gestureHandling="cooperative"
                  streetViewControl={true}
                  fullscreenControl={true}
                  mapTypeControl={false}
                  className="h-full w-full"
                  onClick={() => setInfoStop(null)}
                >
                  <RouteOverlay
                    selectedStop={selectedStop}
                    tourActive={tourActive}
                    tourIndex={tourIndex}
                    travelPos={travelPos}
                    travelZoom={travelZoom}
                  />

                  {visibleStops.map((stop) => {
                    const isCurrentTour = tourActive && stop.id === currentTourStop.id;
                    const size = isCurrentTour || selectedStop || stop.highlight ? 36 : 28;
                    return (
                      <AdvancedMarker
                        key={stop.id}
                        position={{ lat: stop.lat, lng: stop.lng }}
                        title={stop.title}
                        zIndex={isCurrentTour ? 700 : stop.highlight ? 500 : stop.id * 10}
                        onClick={() => {
                          if (!tourActive) setInfoStop(stop);
                        }}
                      >
                        <div
                          style={{
                            width: size,
                            height: size,
                            backgroundColor: DAY_COLORS[stop.day],
                          }}
                          className={`flex cursor-pointer items-center justify-center rounded-full border-2 border-white text-[11px] font-extrabold text-white shadow-md transition-transform ${
                            isCurrentTour
                              ? 'scale-115 ring-4 ring-cyan-400/60'
                              : stop.highlight
                                ? 'ring-4 ring-rose-500/35'
                                : 'hover:scale-110'
                          }`}
                        >
                          {stop.label}
                        </div>
                      </AdvancedMarker>
                    );
                  })}

                  {tourActive && travelPos && (
                    <AdvancedMarker position={travelPos} zIndex={900}>
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 shadow-lg ring-4 ring-cyan-300/60">
                        <span className="h-2.5 w-2.5 rounded-full bg-white" />
                      </div>
                    </AdvancedMarker>
                  )}

                  {!tourActive && infoStop && (
                    <InfoWindow
                      position={{ lat: infoStop.lat, lng: infoStop.lng }}
                      pixelOffset={[0, -24]}
                      onCloseClick={() => setInfoStop(null)}
                    >
                      <div className="w-[235px] font-sans">
                        <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#0b2545]">
                          <img
                            src={infoStop.image}
                            alt={infoStop.title}
                            className="h-full w-full object-cover"
                          />
                          <span
                            style={{ backgroundColor: DAY_COLORS[infoStop.day] }}
                            className="absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-white"
                          >
                            {infoStop.dayLabel}
                          </span>
                          <span className="absolute bottom-2 right-2 rounded-full bg-[#071b36]/85 px-2 py-0.5 text-[10.5px] font-semibold text-white">
                            ⛰️ {infoStop.altitude}
                          </span>
                        </div>
                        <h3 className="mt-2 text-sm font-extrabold leading-snug text-slate-900">
                          {infoStop.title}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] font-semibold text-sky-700">
                          {infoStop.routeInfo}
                        </p>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${infoStop.lat},${infoStop.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline"
                        >
                          Άνοιγμα στο Google Maps <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="flex h-full items-center justify-center bg-slate-100 p-6 text-center text-sm text-slate-600">
                Ορίστε το <code className="mx-1 font-mono font-bold">VITE_GOOGLE_MAPS_API_KEY</code>.
              </div>
            )}
          </div>

          {/* Floating Cinematic HUD during Animated Route Fly-Through */}
          {tourActive && (
            <div className="absolute inset-x-3 bottom-3 z-20 mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/20 bg-[#062133]/92 text-white shadow-2xl backdrop-blur-md">
              <div className="h-1 w-full bg-white/15">
                <div
                  className="h-full bg-cyan-400 transition-all duration-500"
                  style={{ width: `${((tourIndex + 1) / MAP_STOPS.length) * 100}%` }}
                />
              </div>

              <div className="flex items-center gap-3 p-3 sm:p-3.5">
                <img
                  src={currentTourStop.image}
                  alt={currentTourStop.title}
                  className="h-14 w-20 shrink-0 rounded-xl object-cover ring-1 ring-white/20 sm:h-16 sm:w-24"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ backgroundColor: DAY_COLORS[currentTourStop.day] }}
                      className="rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
                    >
                      {tourIndex + 1}/{MAP_STOPS.length} · {currentTourStop.dayLabel}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-cyan-200">
                      <Mountain className="h-3 w-3" /> {currentTourStop.altitude}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-sm font-extrabold text-white sm:text-base">
                    {currentTourStop.title}
                  </p>
                  <p className="truncate text-[11px] text-slate-300">
                    {currentTourStop.routeInfo}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => stepTour(-1)}
                    disabled={tourIndex === 0}
                    aria-label="Προηγούμενη στάση"
                    className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 disabled:opacity-30"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (tourIndex === MAP_STOPS.length - 1 && tourPaused) {
                        setTourIndex(0);
                        setTourPaused(false);
                      } else {
                        setTourPaused((p) => !p);
                      }
                    }}
                    aria-label={tourPaused ? 'Συνέχεια' : 'Παύση'}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-[#062133] transition hover:bg-cyan-300"
                  >
                    {tourPaused ? (
                      <Play className="h-4 w-4 fill-current" />
                    ) : (
                      <Pause className="h-4 w-4 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepTour(1)}
                    disabled={tourIndex === MAP_STOPS.length - 1}
                    aria-label="Επόμενη στάση"
                    className="rounded-xl p-2 text-white/80 transition hover:bg-white/10 disabled:opacity-30"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
