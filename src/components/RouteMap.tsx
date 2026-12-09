import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Compass, Mountain, Bus, Sparkles, Layers } from 'lucide-react';
import { DAY_COLORS, MAP_STOPS, type MapStop } from '../data/tripData';

const DAY_FILTERS = [
  { day: 0, label: 'Όλες οι ημέρες' },
  { day: 1, label: 'Ημ. 1 · Σαμονί' },
  { day: 2, label: 'Ημ. 2 · Παγετώνας & Αννεσύ' },
  { day: 3, label: 'Ημ. 3 · Φαράγγι & Κάστρο' },
  { day: 4, label: 'Ημ. 4 · Γενεύη & CERN' },
  { day: 5, label: 'Ημ. 5 · Επιστροφή' },
];

function createPinIcon(stop: MapStop, isSelected: boolean) {
  const bg = DAY_COLORS[stop.day];
  const size = stop.highlight ? 36 : isSelected ? 34 : 28;
  const ring = stop.highlight
    ? 'box-shadow: 0 0 0 4px rgba(225,29,72,0.32), 0 6px 14px rgba(0,0,0,0.35);'
    : 'box-shadow: 0 4px 10px rgba(0,0,0,0.3);';

  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `<div style="
      width:${size}px;
      height:${size}px;
      border-radius:9999px;
      background:${bg};
      color:#fff;
      font-weight:800;
      font-size:${stop.label.length > 2 ? '10px' : '11px'};
      display:flex;
      align-items:center;
      justify-content:center;
      border:2.5px solid #ffffff;
      ${ring}
      transition:transform 0.15s ease;
    ">${stop.label}</div>`,
  });
}

function buildPopupHtml(stop: MapStop) {
  const color = DAY_COLORS[stop.day];
  return `
    <div style="font-family: Inter, system-ui, sans-serif;">
      <div style="position:relative; height:128px; overflow:hidden; background:#0b2545;">
        <img src="${stop.image}" alt="${stop.title}" style="width:100%; height:100%; object-fit:cover;" />
        <span style="position:absolute; top:8px; left:8px; background:${color}; color:#fff; font-size:11px; font-weight:700; padding:3px 9px; border-radius:9999px; box-shadow:0 2px 6px rgba(0,0,0,0.25);">
          ${stop.dayLabel}
        </span>
        <span style="position:absolute; bottom:8px; right:8px; background:rgba(7,27,54,0.82); color:#fff; font-size:11px; font-weight:600; padding:2px 8px; border-radius:9999px;">
          ⛰️ ${stop.altitude}
        </span>
      </div>
      <div style="padding:12px 14px 14px;">
        <h3 style="margin:0; font-size:14px; font-weight:800; color:#0f172a; line-height:1.25;">
          ${stop.title}
        </h3>
        <p style="margin:6px 0 0; font-size:11.5px; font-weight:600; color:#0369a1;">
          🚌 ${stop.routeInfo}
        </p>
        <p style="margin:6px 0 0; font-size:12px; color:#475569; line-height:1.45;">
          ${stop.description}
        </p>
      </div>
    </div>
  `;
}

export function RouteMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new Map());

  const [activeDay, setActiveDay] = useState<number>(0);
  const [selectedStopId, setSelectedStopId] = useState<number>(10); // Default highlight CERN
  const [mapStyle, setMapStyle] = useState<'osm' | 'satellite'>('osm');

  const visibleStops =
    activeDay === 0 ? MAP_STOPS : MAP_STOPS.filter((s) => s.day === activeDay);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [45.92, 7.25],
      zoom: 8,
      scrollWheelZoom: false,
    });

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Switch tile layer (OSM standard vs Esri Satellite — both free, no API key required)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileLayer =
      mapStyle === 'satellite'
        ? L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            {
              attribution: '&copy; Esri, Maxar, Earthstar Geographics',
              maxZoom: 18,
            },
          )
        : L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          });

    tileLayer.addTo(map);
    tileLayerRef.current = tileLayer;
  }, [mapStyle]);

  // Re-render markers & polyline when filter changes
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    markersRef.current.clear();

    // Full route subtle dashed line
    const fullCoords: [number, number][] = MAP_STOPS.map((s) => [s.lat, s.lng]);
    L.polyline(fullCoords, {
      color: '#0b2545',
      weight: 3,
      opacity: activeDay === 0 ? 0.55 : 0.2,
      dashArray: '6 8',
    }).addTo(group);

    // Highlighted segment when a day is filtered
    if (activeDay !== 0 && visibleStops.length > 1) {
      L.polyline(
        visibleStops.map((s) => [s.lat, s.lng] as [number, number]),
        {
          color: DAY_COLORS[activeDay],
          weight: 4,
          opacity: 0.9,
        },
      ).addTo(group);
    }

    visibleStops.forEach((stop) => {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: createPinIcon(stop, stop.id === selectedStopId),
        zIndexOffset: stop.highlight ? 500 : stop.id * 10,
      })
        .bindPopup(buildPopupHtml(stop), { maxWidth: 280 })
        .addTo(group);

      marker.on('click', () => setSelectedStopId(stop.id));
      markersRef.current.set(stop.id, marker);
    });

    const bounds = L.latLngBounds(visibleStops.map((s) => [s.lat, s.lng] as [number, number]));
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 12 });
  }, [activeDay]);

  const handleSelectStop = (stop: MapStop) => {
    setSelectedStopId(stop.id);
    const map = mapRef.current;
    const marker = markersRef.current.get(stop.id);
    if (map) {
      map.flyTo([stop.lat, stop.lng], Math.max(map.getZoom(), 11), {
        duration: 0.75,
      });
    }
    if (marker) {
      marker.openPopup();
    }
  };

  return (
    <section id="map" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
            <Compass className="h-3.5 w-3.5" /> Διαδραστικός Χάρτης Διαδρομής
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
            onClick={() => setMapStyle('osm')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mapStyle === 'osm'
                ? 'bg-[#0b2545] text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" /> Χάρτης
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('satellite')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mapStyle === 'satellite'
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
              onClick={() => setActiveDay(f.day)}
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
        <div
          ref={containerRef}
          aria-label="Διαδραστικός χάρτης της εκδρομής στο CERN"
          className="h-[380px] w-full sm:h-[480px]"
        />

        {/* Horizontal scrollable stop cards below map for effortless mobile navigation */}
        <div className="border-t border-slate-200 bg-slate-50/90 p-3 sm:p-4">
          <p className="mb-2.5 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Σημεία διαδρομής ({visibleStops.length}) — πάτησε για εστίαση
          </p>
          <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
            {visibleStops.map((stop) => {
              const isSelected = stop.id === selectedStopId;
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
