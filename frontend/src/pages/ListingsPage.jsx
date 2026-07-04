import { useEffect, useState, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchFilters from '../components/SearchFilters';
import PropertyCard from '../components/PropertyCard';
import { getProperties } from '../api/endpoints';
import { ChevronLeft, ChevronRight, SearchX, MapPin, List } from 'lucide-react';
import { loadGoogleMaps } from '../utils/googleMapsLoader';
import { useTranslation } from 'react-i18next';

export default function ListingsPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState(Object.fromEntries(searchParams));
  const [properties, setProperties] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);
  const [markers, setMarkers] = useState([]);
  const [showMapMobile, setShowMapMobile] = useState(false);

  const fetchProperties = useCallback(async (params) => {
    setLoading(true);
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== '' && v !== undefined)
      );
      const res = await getProperties(cleanParams);
      setProperties(res.data.data.properties);
      setMeta({ total: res.data.total, page: res.data.page, totalPages: res.data.totalPages });
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const params = Object.fromEntries(searchParams);
    setFilters(params);
    fetchProperties(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Load Google Map once on mount
  useEffect(() => {
    if (!mapRef.current) return;

    loadGoogleMaps()
      .then(() => {
        const mapsLib = window.google.maps.importLibrary('maps');
        return mapsLib;
      })
      .then((mapsLib) => {
        const { Map } = mapsLib;
        const newMap = new Map(mapRef.current, {
          center: { lat: 40.7128, lng: -74.006 },
          zoom: 10,
          styles: [
            { featureType: 'poi', stylers: [{ visibility: 'off' }] },
            { featureType: 'transit', stylers: [{ visibility: 'off' }] },
          ],
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        });
        setMapInstance(newMap);
      })
      .catch((err) => console.error(err));
  }, []);

  // Update map markers when properties are updated
  useEffect(() => {
    if (!mapInstance) return;

    // Clear existing markers
    markers.forEach((m) => m.setMap(null));
    setMarkers([]);

    const newMarkers = [];

    window.google.maps.importLibrary('maps').then((mapsLib) => {
      const { Marker, InfoWindow } = mapsLib;
      const bounds = new window.google.maps.LatLngBounds();
      let hasCoordinates = false;

      properties.forEach((p) => {
        if (!p.location?.coordinates) return;
        const [lng, lat] = p.location.coordinates;
        const position = { lat, lng };

        const marker = new Marker({
          position,
          map: mapInstance,
          title: p.title,
        });

        const infoWindow = new InfoWindow();
        marker.addListener('click', () => {
          const price = p.price?.amount
            ? `$${p.price.amount.toLocaleString()}${p.price.period === 'month' ? '/mo' : ''}`
            : '';
          infoWindow.setContent(`
            <div style="font-family:sans-serif;padding:6px;max-width:200px;color:#1B2430">
              <img src="${p.images?.[0]?.url || ''}" alt="" style="width:100%;height:90px;object-fit:cover;border-radius:6px;margin-bottom:6px" />
              <div style="font-weight:600;font-size:12px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.title}</div>
              <div style="color:#B8862E;font-weight:600;font-size:11px">${price}</div>
              <a href="/property/${p.slug || p._id}" style="color:#B8862E;font-size:11px;text-decoration:none;display:inline-block;margin-top:4px;font-weight:bold">View Details →</a>
            </div>
          `);
          infoWindow.open(mapInstance, marker);
        });

        bounds.extend(position);
        newMarkers.push(marker);
        hasCoordinates = true;
      });

      setMarkers(newMarkers);

      if (hasCoordinates) {
        mapInstance.fitBounds(bounds);
        // Prevent map from zooming in too close if there's only 1 property
        const listener = mapInstance.addListener('bounds_changed', () => {
          if (mapInstance.getZoom() > 16) {
            mapInstance.setZoom(15);
          }
          listener.remove();
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [properties, mapInstance]);

  const applyFilters = () => {
    const clean = Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined));
    setSearchParams(clean);
  };

  const goToPage = (page) => {
    setSearchParams({ ...filters, page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1600px] mx-auto px-5 lg:px-8 py-10">
      {/* Search Header & Filter Bar */}
      <div className="mb-6 flex flex-col gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-ink-700 font-bold mb-1">
            {filters.listingType === 'rent' ? t('listings.title') : t('listings.title')}
          </h1>
          <p className="text-xs text-ink-400 font-mono">
            {loading ? t('listings.searchPlaceholder') : `${meta.total} ${t('listings.title').toLowerCase()}`}
          </p>
        </div>

        <SearchFilters filters={filters} onChange={setFilters} onSubmit={applyFilters} />
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row gap-6 relative">
        {/* Left Side: Cards list */}
        <div className={`flex-1 ${showMapMobile ? 'hidden lg:block' : 'block'}`}>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl bg-stone-100 animate-pulse border border-stone-200" />
              ))}
            </div>
          ) : properties.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <SearchX size={40} className="text-ink-300 mb-4" />
              <h3 className="font-display text-xl text-ink-600 mb-1">{t('listings.noResults')}</h3>
              <p className="text-sm text-ink-400 max-w-sm">
                {t('listings.noResults')}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {properties.map((p) => (
                  <PropertyCard key={p._id} property={p} />
                ))}
              </div>

              {meta.totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 py-4">
                  <button
                    onClick={() => goToPage(meta.page - 1)}
                    disabled={meta.page <= 1}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-300 disabled:opacity-30 hover:border-brass-400"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="font-mono text-sm text-ink-500">
                    Page {meta.page} of {meta.totalPages}
                  </span>
                  <button
                    onClick={() => goToPage(meta.page + 1)}
                    disabled={meta.page >= meta.totalPages}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-300 disabled:opacity-30 hover:border-brass-400"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Side: Map Column (desktop: sticky sidebar, mobile: toggled full screen) */}
        <div
          className={`lg:w-[42%] w-full h-[60vh] lg:h-[calc(100vh-14rem)] sticky top-24 rounded-3xl overflow-hidden shadow-2xl border border-stone-200/80 dark:border-ink-800 ${
            showMapMobile ? 'block' : 'hidden lg:block'
          }`}
        >
          <div ref={mapRef} className="w-full h-full min-h-[400px]" />
        </div>
      </div>

      {/* Floating Toggle for Mobile */}
      <button
        onClick={() => setShowMapMobile((v) => !v)}
        className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-gradient-to-r from-ink-900 to-ink-800 text-brass-400 border border-brass-500/20 px-6 py-3.5 rounded-full flex items-center gap-2 text-sm font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
      >
        {showMapMobile ? (
          <>
            <List size={16} /> Show List View
          </>
        ) : (
          <>
            <MapPin size={16} /> Show Map View
          </>
        )}
      </button>
    </div>
  );
}
