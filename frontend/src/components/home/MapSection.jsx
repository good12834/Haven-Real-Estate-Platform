import { useEffect, useRef, useState } from 'react';
import { loadGoogleMaps } from '../../utils/googleMapsLoader';
import { getProperties } from '../../api/endpoints';
import { Link } from 'react-router-dom';
import { MapPin, Layers, Home, TrendingUp, Search } from 'lucide-react';

const CITY_FILTERS = [
  { label: 'All', value: '' },
  { label: 'New York', value: 'New York' },
  { label: 'Miami', value: 'Miami' },
  { label: 'Dubai', value: 'Dubai' },
  { label: 'London', value: 'London' },
  { label: 'Austin', value: 'Austin' },
];

const DARK_MAP_STYLES = [
  { elementType: 'geometry', stylers: [{ color: '#1a1f2e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1f2e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8899aa' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#22293a' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1a1f2e' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2c3548' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d1117' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#3d5166' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
  { featureType: 'administrative', elementType: 'geometry', stylers: [{ color: '#2c3548' }] },
  { featureType: 'administrative.country', elementType: 'labels.text.fill', stylers: [{ color: '#9aa7b3' }] },
  { featureType: 'administrative.province', elementType: 'labels.text.fill', stylers: [{ color: '#6b7a8d' }] },
  { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#c4c9ce' }] },
];

export default function MapSection() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const [status, setStatus] = useState('loading');
  const [properties, setProperties] = useState([]);
  const [activeCity, setActiveCity] = useState('');
  const [hoveredProperty, setHoveredProperty] = useState(null);

  useEffect(() => {
    getProperties({ limit: 200 })
      .then((res) => setProperties(res.data.data.properties || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!mapRef.current) {
      setStatus('error');
      return;
    }

    loadGoogleMaps()
      .then(() => {
        const mapsLib = window.google.maps.importLibrary('maps');
        const markerLib = window.google.maps.importLibrary('marker');
        
        return Promise.all([mapsLib, markerLib]);
      })
      .then(([mapsLib, markerLib]) => {
        const { Map, InfoWindow } = mapsLib;
        const { AdvancedMarkerElement } = markerLib;

        const map = new Map(mapRef.current, {
          center: { lat: 30, lng: -20 },
          zoom: 2,
          mapId: 'haven_dark_map',
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          zoomControlOptions: { position: 7 },
        });
        mapInstance.current = { map, InfoWindow, AdvancedMarkerElement };
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  // Re-render markers whenever properties or city filter changes
  useEffect(() => {
    if (status !== 'ready' || !mapInstance.current) return;
    const { map, AdvancedMarkerElement, InfoWindow } = mapInstance.current;

    // Clear old markers
    markersRef.current.forEach((m) => { m.map = null; });
    markersRef.current = [];

    const infoWindow = new InfoWindow();
    const filtered = activeCity
      ? properties.filter((p) => p.address?.city === activeCity || p.address?.formattedAddress?.includes(activeCity))
      : properties;

    filtered.forEach((p) => {
      if (!p.location?.coordinates) return;
      const [lng, lat] = p.location.coordinates;

      const price = p.price?.amount
        ? `$${p.price.amount >= 1000000 ? (p.price.amount / 1000000).toFixed(1) + 'M' : Math.round(p.price.amount / 1000) + 'K'}`
        : '';

      // Build a custom HTML pin element
      const pinEl = document.createElement('div');
      pinEl.style.cssText = [
        'background:#B8862E',
        'color:#0C1117',
        'font-family:monospace',
        'font-size:11px',
        'font-weight:700',
        'padding:4px 10px',
        'border-radius:999px',
        'white-space:nowrap',
        'box-shadow:0 2px 8px rgba(0,0,0,0.5)',
        'cursor:pointer',
      ].join(';');
      pinEl.textContent = price || p.title?.slice(0, 12) || '·';

      const marker = new AdvancedMarkerElement({
        position: { lat, lng },
        map,
        title: p.title,
        content: pinEl,
      });

      marker.addListener('click', () => {
        infoWindow.setContent(`
          <div style="font-family:sans-serif;padding:4px;max-width:230px;background:#131A23;color:#e7dfd0;border-radius:8px;">
            <img src="${p.images?.[0]?.url || ''}" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:6px;margin-bottom:8px" />
            <div style="font-weight:700;font-size:13px;margin-bottom:3px;color:#f5f0e8">${p.title || ''}</div>
            <div style="color:#8899aa;font-size:11px;margin-bottom:4px">${p.address?.city || ''}, ${p.address?.state || ''}</div>
            <div style="color:#B8862E;font-weight:700;font-size:14px">${price}</div>
          </div>
        `);
        infoWindow.open(map, marker);
        setHoveredProperty(p);
      });

      markersRef.current.push(marker);
    });
  }, [status, properties, activeCity]);

  const counts = {
    sale: properties.filter(p => p.listingType === 'sale').length,
    rent: properties.filter(p => p.listingType === 'rent').length,
    cities: new Set(properties.map(p => p.address?.city).filter(Boolean)).size,
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/5 shadow-[0_30px_80px_rgba(0,0,0,0.5)]" style={{ height: '580px' }}>
      {/* Sidebar */}
      <div className="absolute left-0 top-0 bottom-0 z-10 w-72 bg-[#0C1117]/95 backdrop-blur-xl border-r border-white/5 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-brass-500 mb-1">Live Database</p>
          <h3 className="font-display text-xl text-stone-50 font-bold">Property Map</h3>
          <p className="text-stone-500 text-xs mt-1">Browse {properties.length} listings globally</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-white/5 border-b border-white/5">
          <div className="bg-[#0C1117] p-4 text-center">
            <div className="font-display text-xl text-stone-50 font-bold">{properties.length}</div>
            <div className="text-[9px] font-mono text-brass-500 uppercase tracking-wider mt-0.5">Total</div>
          </div>
          <div className="bg-[#0C1117] p-4 text-center">
            <div className="font-display text-xl text-stone-50 font-bold">{counts.sale}</div>
            <div className="text-[9px] font-mono text-brass-500 uppercase tracking-wider mt-0.5">For Sale</div>
          </div>
          <div className="bg-[#0C1117] p-4 text-center">
            <div className="font-display text-xl text-stone-50 font-bold">{counts.rent}</div>
            <div className="text-[9px] font-mono text-brass-500 uppercase tracking-wider mt-0.5">For Rent</div>
          </div>
        </div>

        {/* City filters */}
        <div className="p-4 border-b border-white/5">
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-3">Filter by City</p>
          <div className="flex flex-wrap gap-2">
            {CITY_FILTERS.map((c) => (
              <button
                key={c.value}
                onClick={() => setActiveCity(c.value)}
                className={`text-[11px] font-mono px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeCity === c.value
                    ? 'bg-brass-500 border-brass-500 text-ink-900 font-bold'
                    : 'border-white/10 text-stone-400 hover:border-brass-500/40 hover:text-brass-400'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="p-4 border-b border-white/5">
          <p className="text-[10px] font-mono uppercase tracking-widest text-stone-500 mb-3">Legend</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <div className="w-12 h-5 rounded-full bg-brass-500 flex items-center justify-center font-mono text-[9px] font-bold text-ink-900">$1.2M</div>
              <span>Price marker — click to preview</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-4 mt-auto">
          <Link
            to="/listings"
            className="block w-full py-3 rounded-xl bg-gradient-to-r from-brass-600 to-brass-400 text-ink-900 text-sm font-bold text-center hover:from-brass-500 hover:to-brass-300 transition-all shadow-[0_4px_15px_rgba(184,134,46,0.3)]"
          >
            Open Full Map →
          </Link>
        </div>
      </div>

      {/* Map Canvas */}
      {status === 'error' ? (
        <div className="absolute left-72 right-0 top-0 bottom-0 bg-[#131A23] flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1569336415962-a4bd9f609cd1?w=1200&q=80"
            alt="Map"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="relative text-center">
            <MapPin size={40} className="text-brass-400 mx-auto mb-3" />
            <p className="text-stone-300 font-display text-lg">Map unavailable</p>
            <p className="text-stone-500 text-sm mt-1">Configure your Google Maps API key</p>
          </div>
        </div>
      ) : (
        <div ref={mapRef} className="absolute left-72 right-0 top-0 bottom-0" />
      )}
    </div>
  );
}
