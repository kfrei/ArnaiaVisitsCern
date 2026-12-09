import { useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, Layers, ExternalLink } from 'lucide-react';
import { DAY_COLORS, MAP_STOPS, type MapStop } from '../data/tripData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

interface RouteOverlayProps {
  selectedStop: MapStop | null;
}

function RouteOverlay({ selectedStop }: RouteOverlayProps) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const coreLib = useMapsLibrary('core');

  // Show full dashed route ONLY when viewing the full route ("Όλη η Διαδρομή")
  useEffect(() => {
    if (!map || !mapsLib || selectedStop) return;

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
  }, [map, mapsLib, selectedStop]);

  // Zoom into the single selected stop, or fit full route when none selected
  useEffect(() => {
    if (!map || !coreLib) return;

    if (selectedStop) {
      map.panTo({ lat: selectedStop.lat, lng: selectedStop.lng });
      map.setZoom(13);
    } else {
      const bounds = new coreLib.LatLngBounds();
      MAP_STOPS.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
      map.fitBounds(bounds, 48);
    }
  }, [map, coreLib, selectedStop]);

  return null;
}

export function RouteMap() {
  // null = Όλη η Διαδρομή, number = ένα συγκεκριμένο μέρος μόνο
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [infoStop, setInfoStop] = useState<MapStop | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');

  const selectedStop = useMemo(
    () => (selectedId === null ? null : MAP_STOPS.find((s) => s.id === selectedId) ?? null),
    [selectedId],
  );

  const visibleStops = selectedStop ? [selectedStop] : MAP_STOPS;

  const handleSelectPlace = (id: number | null) => {
    setSelectedId(id);
    if (id === null) {
      setInfoStop(null);
    } else {
      const stop = MAP_STOPS.find((s) => s.id === id) ?? null;
      setInfoStop(stop);
    }
  };

  return (
    <section id="map" className="border-t border-slate-200/80 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
              <Compass className="h-3.5 w-3.5" /> Η Διαδρομή στον Χάρτη
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
              Μιλάνο ➔ Chamonix ➔ Annecy ➔ CERN ➔ Μπέργκαμο
            </h2>
          </div>

          <div className="inline-flex shrink-0 self-start rounded-xl border border-slate-200 bg-slate-50 p-1 sm:self-end">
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

        {/* Single-Place Selector Pills */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => handleSelectPlace(null)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition ${
              selectedId === null
                ? 'border-[#0b2545] bg-[#0b2545] text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            Όλη η Διαδρομή (12)
          </button>

          {MAP_STOPS.map((stop) => {
            const isActive = selectedId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectPlace(stop.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold transition ${
                  isActive
                    ? 'border-transparent text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
                style={isActive ? { backgroundColor: DAY_COLORS[stop.day] } : undefined}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold ${
                    isActive ? 'bg-white/25 text-white' : 'text-white'
                  }`}
                  style={!isActive ? { backgroundColor: DAY_COLORS[stop.day] } : undefined}
                >
                  {stop.label}
                </span>
                {stop.shortName}
              </button>
            );
          })}
        </div>

        {/* Google Map */}
        <div className="mt-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
          <div className="h-[390px] w-full sm:h-[490px]">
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
                  <RouteOverlay selectedStop={selectedStop} />

                  {visibleStops.map((stop) => {
                    const size = selectedStop || stop.highlight ? 36 : 30;
                    return (
                      <AdvancedMarker
                        key={stop.id}
                        position={{ lat: stop.lat, lng: stop.lng }}
                        title={stop.title}
                        zIndex={stop.highlight ? 500 : stop.id * 10}
                        onClick={() => setInfoStop(stop)}
                      >
                        <div
                          style={{
                            width: size,
                            height: size,
                            backgroundColor: DAY_COLORS[stop.day],
                          }}
                          className={`flex cursor-pointer items-center justify-center rounded-full border-2 border-white text-[11px] font-extrabold text-white shadow-md transition-transform hover:scale-110 ${
                            stop.highlight ? 'ring-4 ring-rose-500/35' : ''
                          }`}
                        >
                          {stop.label}
                        </div>
                      </AdvancedMarker>
                    );
                  })}

                  {infoStop && (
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
        </div>
      </div>
    </section>
  );
}
