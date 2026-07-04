import { Link } from 'react-router-dom';
import { Bed, Bath, Ruler, Heart, MapPin } from 'lucide-react';
import { formatPrice, formatArea } from '../utils/format';
import { useAuth } from '../context/AuthContext';
import { toggleFavorite } from '../api/endpoints';
import { useState } from 'react';

export default function PropertyCard({ property, onFavoriteChange }) {
  const { user } = useAuth();
  const [favBusy, setFavBusy] = useState(false);
  const primaryImage = property.images?.find((i) => i.isPrimary) || property.images?.[0];
  const isFavorited = user?.favorites?.includes?.(property._id);

  const handleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) return;
    setFavBusy(true);
    try {
      const res = await toggleFavorite(property._id);
      onFavoriteChange?.(property._id, res.data.data.favorited);
    } catch {
      /* ignore */
    } finally {
      setFavBusy(false);
    }
  };

  return (
    <Link
      to={`/property/${property.slug || property._id}`}
      className="group block bg-white dark:bg-[#131A23] rounded-2xl overflow-hidden border border-stone-200 dark:border-ink-800 hover:border-brass-500 hover:shadow-[0_12px_32px_-12px_rgba(184,134,46,0.25)] hover:-translate-y-1.5 transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={property.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-400 font-mono text-xs bg-ink-800">
            No image
          </div>
        )}

        {/* Signature price tag */}
        <div className="absolute top-4 left-0 z-10">
          <div className="price-tag bg-gradient-to-r from-ink-900 to-ink-800 text-brass-400 border-r border-brass-500/40 pl-4 pr-6 py-2 font-mono text-sm font-semibold shadow-lg">
            {formatPrice(property.price?.amount || 0, property.listingType, property.price?.period)}
          </div>
        </div>

        {user && (
          <button
            onClick={handleFavorite}
            disabled={favBusy}
            aria-label={isFavorited ? 'Remove from saved homes' : 'Save home'}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 dark:bg-ink-900/80 backdrop-blur-md flex items-center justify-center hover:bg-white dark:hover:bg-ink-900 shadow-md transition-all z-10 hover:scale-105"
          >
            <Heart size={15} className={isFavorited ? 'fill-clay-500 text-clay-500' : 'text-ink-600 dark:text-stone-300'} />
          </button>
        )}

        {property.isFeatured && (
          <span className="absolute bottom-4 right-4 bg-gradient-to-r from-brass-600 to-brass-400 text-ink-900 text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded shadow-md z-10">
            Featured
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-brass-500 font-semibold">
            {property.propertyType}
          </span>
          {property.isVerified && (
            <span className="text-[10px] font-mono text-sage-500 bg-sage-500/10 px-2 py-0.5 rounded font-semibold">
              Verified
            </span>
          )}
        </div>
        <h3 className="font-display text-lg text-ink-700 dark:text-stone-100 leading-tight mb-2 group-hover:text-brass-500 transition-colors truncate">
          {property.title}
        </h3>
        <p className="flex items-center gap-1 text-xs text-ink-400 dark:text-ink-300 mb-4">
          <MapPin size={12} className="text-brass-500" />
          {property.address?.city}, {property.address?.state}
        </p>
        <div className="flex items-center gap-4 text-xs text-ink-500 dark:text-ink-200 font-mono pt-3 border-t border-stone-100 dark:border-ink-800">
          <span className="flex items-center gap-1">
            <Bed size={13} className="text-brass-500" /> <span className="font-semibold">{property.details?.bedrooms}</span> beds
          </span>
          <span className="flex items-center gap-1">
            <Bath size={13} className="text-brass-500" /> <span className="font-semibold">{property.details?.bathrooms}</span> baths
          </span>
          <span className="flex items-center gap-1">
            <Ruler size={13} className="text-brass-500" /> <span className="font-semibold">{formatArea(property.details?.areaSqft)}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
