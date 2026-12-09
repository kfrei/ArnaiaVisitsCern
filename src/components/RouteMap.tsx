import { useEffect, useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, Mountain, Bus, Sparkles, Layers, ExternalLink } from 'lucide-react';
import { DAY_COLORS, MAP_STOPS, type MapStop } from '../data/tripData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const DAY_FILTERS = [
  { day: 0, label: 'Όλες οι ημέρες' },
  { day: 1, label: 'Ημ. 1 · Σαμονί' },
  { day: 2, label: 'Ημ. 2 · Παγετώνας & Αννεσύ' },
  { day: 3, label: 'Ημ. 3 · Φαράγγι & Κάστρο' },
  { day: 4, label: 'Ημ. 4 · Γενεύη & CERN' },
  { day: 5, label: 'Ημ. 5 · Επιστροφή' },
];

interface RouteOverlayProps {
  visibleStops: MapStop[];
  activeDay: number;
  focusStop: MapStop | null;
}

function RouteOverlay({ visibleStops, activeDay, focusStop }: RouteOverlayProps) {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const coreLib = useMapsLibrary('core');

  // Render full dashed route + highlighted day segment
  useEffect(() => {
    if (!map || !mapsLib) return;

    const fullPath = MAP_STOPS.map((s) => ({ lat: s.lat, lng: s.lng }));
    const dashedSymbol: google.maps.Symbol = {
      path: 'M 0,-1 0,1',
      strokeOpacity: activeDay === 0 ? 0.65 : 0.25,
      scale: 3,
    };

    const fullLine = new mapsLib.Polyline({
      path: fullPath,
      strokeColor: '#0b2545',
      strokeOpacity: 0,
      icons: [{ icon: dashedSymbol, offset: '0', repeat: '14px' }],
      map,
    });

    let activeLine: google.maps.Polyline | null = null;
    if (activeDay !== 0 && visibleStops.length > 1) {
      activeLine = new mapsLib.Polyline({
        path: visibleStops.map((s) => ({ lat: s.lat, lng: s.lng })),
        strokeColor: DAY_COLORS[activeDay],
        strokeOpacity: 0.92,
        strokeWeight: 4,
        map,
      });
    }

    return () => {
      fullLine.setMap(null);
      activeLine?.setMap(null);
    };
  }, [map, mapsLib, visibleStops, activeDay]);

  // Fit bounds when day filter changes
  useEffect(() => {
    if (!map || !coreLib || visibleStops.length === 0) return;

    const bounds = new coreLib.LatLngBounds();
    visibleStops.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
    map.fitBounds(bounds, 56);
  }, [map, coreLib, activeDay, visibleStops]);

  // Smooth pan when user selects a stop from the strip below
  useEffect(() => {
    if (!map || !focusStop) return;
    map.panTo({ lat: focusStop.lat, lng: focusStop.lng });
    const currentZoom = map.getZoom() ?? 8;
    if (currentZoom < 11) {
      map.setZoom(11);
    }
  }, [map, focusStop]);

  return null;
}

export function RouteMap() {
  const [activeDay, setActiveDay] = useState<number>(0);
  const [selectedStop, setSelectedStop] = useState<MapStop | null>(null);
  const [focusStop, setFocusStop] = useState<MapStop | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');

  const visibleStops = useMemo(
    () => (activeDay === 0 ? MAP_STOPS : MAP_STOPS.filter((s) => s.day === activeDay)),
    [activeDay],
  );

  const handleDayChange = (day: number) => {
    setActiveDay(day);
    setSelectedStop(null);
    setFocusStop(null);
  };

  const handleSelectStop = (stop: MapStop) => {
    setSelectedStop(stop);
    setFocusStop(stop);
  };

  return (
    <section id="map" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
            <Compass className="h-3.5 w-3.5" /> Διαδραστικός Χάρτης Διαδρομής (Google Maps)
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0b2545] sm:text-3xl">
            Μιλάνο ➔ Άλπεις ➔ CERN ➔ Μπέργκαμο
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
            Πάτησε σε οποιοδήποτε σημείο στον χάρτη ή στη λίστα παρακάτω για φωτογραφία, υψόμετρο
            και αποστάσεις.{' '}
            <em className="text-slate-500">
              (Τα 3 ξενοδοχεία θα προστεθούν ως επιπλέον pins μόλις οριστικοποιηθούν.)
            </em>
          </p>
        </div>

        {/* Map style toggle */}
        <div className="inline-flex shrink-0 self-start rounded-xl border border-slate-200 bg-white p-1 shadow-xs sm:self-end">
          <button
            type="button"
            onClick={() => setMapType('roadmap')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mapType === 'roadmap'
                ? 'bg-[#0b2545] text-white'
                : 'text-slate-600 hover:bg-slate-100'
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
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Δορυφορικός
          </button>
        </div>
      </div>

      {/* Day Filter Pills */}
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2">
        {DAY_FILTERS.map((f) => {
          const isActive = activeDay === f.day;
          return (
            <button
              key={f.day}
              type="button"
              onClick={() => handleDayChange(f.day)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                isActive
                  ? 'border-[#0b2545] bg-[#0b2545] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {f.day !== 0 && (
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: DAY_COLORS[f.day] }}
                />
              )}
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Map Container */}
      <div className="mt-3 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="h-[380px] w-full sm:h-[480px]">
          {GOOGLE_MAPS_API_KEY ? (
            <APIProvider apiKey={GOOGLE_MAPS_API_KEY} language="el" region="GR">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                internalUsageAttributionIds={['gmp_git_agentskills_v1']}
                defaultCenter={{ lat: 45.92, lng: 7.25 }}
                defaultZoom={8}
                mapTypeId={mapType}
                gestureHandling="cooperative"
                disableDefaultUI={false}
                streetViewControl={true}
                fullscreenControl={true}
                mapTypeControl={false}
                className="h-full w-full"
                onClick={() => setSelectedStop(null)}
              >
                <RouteOverlay
                  visibleStops={visibleStops}
                  activeDay={activeDay}
                  focusStop={focusStop}
                />

                {visibleStops.map((stop) => {
                  const isSelected = selectedStop?.id === stop.id;
                  const size = stop.highlight ? 36 : isSelected ? 34 : 30;
                  return (
                    <AdvancedMarker
                      key={stop.id}
                      position={{ lat: stop.lat, lng: stop.lng }}
                      title={stop.title}
                      zIndex={stop.highlight ? 500 : isSelected ? 400 : stop.id * 10}
                      onClick={() => setSelectedStop(stop)}
                    >
                      <div
                        style={{
                          width: size,
                          height: size,
                          backgroundColor: DAY_COLORS[stop.day],
                        }}
                        className={`flex cursor-pointer items-center justify-center rounded-full border-2 border-white font-extrabold text-white shadow-md transition-transform hover:scale-110 ${
                          stop.label.length > 2 ? 'text-[10px]' : 'text-[11px]'
                        } ${stop.highlight ? 'ring-4 ring-rose-500/35' : ''}`}
                      >
                        {stop.label}
                      </div>
                    </AdvancedMarker>
                  );
                })}

                {selectedStop && (
                  <InfoWindow
                    position={{ lat: selectedStop.lat, lng: selectedStop.lng }}
                    pixelOffset={[0, -24]}
                    onCloseClick={() => setSelectedStop(null)}
                  >
                    <div className="w-[248px] font-sans">
                      <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#0b2545]">
                        <img
                          src={selectedStop.image}
                          alt={selectedStop.title}
                          className="h-full w-full object-cover"
                        />
                        <span
                          style={{ backgroundColor: DAY_COLORS[selectedStop.day] }}
                          className="absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm"
                        >
                          {selectedStop.dayLabel}
                        </span>
                        <span className="absolute bottom-2 right-2 rounded-full bg-[#071b36]/85 px-2 py-0.5 text-[11px] font-semibold text-white">
                          ⛰️ {selectedStop.altitude}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-sm font-extrabold leading-snug text-slate-900">
                        {selectedStop.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] font-semibold text-sky-700">
                        🚌 {selectedStop.routeInfo}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {selectedStop.description}
                      </p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${selectedStop.lat},${selectedStop.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline"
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
              Ορίστε το <code className="mx-1 font-mono font-bold">VITE_GOOGLE_MAPS_API_KEY</code>{' '}
              στο <code className="mx-1 font-mono">.env.local</code> για να εμφανιστεί ο χάρτης.
            </div>
          )}
        </div>

        {/* Horizontal scrollable stop cards below map for effortless mobile navigation */}
        <div className="border-t border-slate-200 bg-slate-50/90 p-3 sm:p-4">
          <p className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Σημεία διαδρομής ({visibleStops.length}) — πάτησε για εστίαση
          </p>
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            {visibleStops.map((stop) => {
              const isSelected = selectedStop?.id === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => handleSelectStop(stop)}
                  className={`flex w-60 shrink-0 flex-col rounded-2xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-sky-500 bg-white shadow-md ring-2 ring-sky-200'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: DAY_COLORS[stop.day] }}
                    >
                      {stop.label}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <Mountain className="h-3 w-3 text-slate-400" />
                      {stop.altitude}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-1 text-sm font-bold text-slate-900">
                    {stop.highlight && (
                      <Sparkles className="mr-1 inline h-3.5 w-3.5 text-rose-500" />
                    )}
                    {stop.title}
                  </p>
                  <p className="mt-1 line-clamp-1 flex items-center gap-1 text-[11px] text-slate-500">
                    <Bus className="h-3 w-3 shrink-0 text-sky-600" />
                    {stop.routeInfo}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
