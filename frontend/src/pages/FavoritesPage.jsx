import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getMyFavorites } from '../api/endpoints';
import PropertyCard from '../components/PropertyCard';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyFavorites()
      .then((res) => setFavorites(res.data.data.favorites))
      .finally(() => setLoading(false));
  }, []);

  const handleFavoriteChange = (id, favorited) => {
    if (!favorited) setFavorites((f) => f.filter((p) => p._id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
      <h1 className="font-display text-3xl text-ink-700 mb-8">Saved homes</h1>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-xl bg-stone-200 animate-pulse" />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Heart size={40} className="text-ink-300 mb-4" />
          <h3 className="font-display text-xl text-ink-600 mb-1">No saved homes yet</h3>
          <p className="text-sm text-ink-400 mb-4">Tap the heart on any listing to save it here.</p>
          <Link to="/listings" className="text-brass-600 font-medium text-sm">Browse listings →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((p) => (
            <PropertyCard key={p._id} property={p} onFavoriteChange={handleFavoriteChange} />
          ))}
        </div>
      )}
    </div>
  );
}
