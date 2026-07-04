import { useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Check } from 'lucide-react';

const PROPERTY_TYPES = ['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial', 'villa', 'studio'];
const COMMON_AMENITIES = [
  { id: 'pool', label: 'Pool' },
  { id: 'gym', label: 'Gym' },
  { id: 'parking', label: 'Parking' },
  { id: 'security', label: 'Security' },
  { id: 'wifi', label: 'High-speed Wifi' },
  { id: 'pet_friendly', label: 'Pet Friendly' },
  { id: 'air_conditioning', label: 'Air Conditioning' },
];

export default function SearchFilters({ filters, onChange, onSubmit }) {
  const [expanded, setExpanded] = useState(false);

  const set = (key, value) => onChange({ ...filters, [key]: value });

  const activeAmenities = filters.amenities ? filters.amenities.split(',') : [];
  
  const toggleAmenity = (amenity) => {
    let next;
    if (activeAmenities.includes(amenity)) {
      next = activeAmenities.filter((a) => a !== amenity);
    } else {
      next = [...activeAmenities, amenity];
    }
    set('amenities', next.join(','));
  };

  return (
    <div className="bg-[#131A23] rounded-2xl p-5 border border-brass-500/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex flex-col md:flex-row gap-3 items-stretch md:items-center"
      >
        {/* Keyword Search */}
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brass-500" />
          <input
            type="text"
            placeholder="Search city, state, address or keyword..."
            value={filters.q || ''}
            onChange={(e) => set('q', e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-ink-900/50 text-stone-200 placeholder:text-ink-400 text-sm border border-brass-500/10 focus:border-brass-400 outline-none hover:bg-ink-900/80 transition-colors"
          />
        </div>

        {/* Listing Type */}
        <select
          value={filters.listingType || ''}
          onChange={(e) => set('listingType', e.target.value)}
          className="px-4 py-3 rounded-xl bg-ink-900/50 text-stone-200 text-sm border border-brass-500/10 focus:border-brass-400 outline-none hover:bg-ink-900/80 cursor-pointer transition-colors"
        >
          <option value="" className="bg-[#131A23] text-stone-200">Buy or Rent</option>
          <option value="sale" className="bg-[#131A23] text-stone-200">For Sale</option>
          <option value="rent" className="bg-[#131A23] text-stone-200">For Rent</option>
        </select>

        {/* Sorting option */}
        <div className="relative flex items-center">
          <ArrowUpDown size={14} className="absolute left-3.5 text-brass-500 pointer-events-none" />
          <select
            value={filters.sort || ''}
            onChange={(e) => set('sort', e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-ink-900/50 text-stone-200 text-sm border border-brass-500/10 focus:border-brass-400 outline-none hover:bg-ink-900/80 cursor-pointer transition-colors appearance-none"
          >
            <option value="" className="bg-[#131A23] text-stone-200">Sort by</option>
            <option value="-createdAt" className="bg-[#131A23] text-stone-200">Newest first</option>
            <option value="price.amount" className="bg-[#131A23] text-stone-200">Price: Low to High</option>
            <option value="-price.amount" className="bg-[#131A23] text-stone-200">Price: High to Low</option>
            <option value="-details.areaSqft" className="bg-[#131A23] text-stone-200">Size: Largest</option>
          </select>
        </div>

        {/* Filter Toggle Button */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={`flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm border transition-all ${
            expanded
              ? 'bg-brass-500/10 border-brass-400 text-brass-400 shadow-[0_0_15px_rgba(184,134,46,0.15)]'
              : 'bg-ink-900/50 text-stone-300 border-brass-500/10 hover:border-brass-400'
          }`}
        >
          <SlidersHorizontal size={14} /> Advanced Filters
        </button>

        {/* Search Button */}
        <button
          type="submit"
          className="px-8 py-3 rounded-xl bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 font-bold text-sm shadow-[0_4px_15px_rgba(184,134,46,0.3)] transition-all"
        >
          Apply
        </button>
      </form>

      {/* Expanded Filters panel */}
      {expanded && (
        <div className="mt-5 pt-5 border-t border-brass-500/10 animate-fade-in">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-5">
            {/* Property Type */}
            <div className="flex flex-col">
              <label className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-1.5 font-semibold">Type</label>
              <select
                value={filters.propertyType || ''}
                onChange={(e) => set('propertyType', e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-ink-900/50 text-stone-200 text-sm border border-brass-500/10 outline-none focus:border-brass-400 cursor-pointer"
              >
                <option value="" className="bg-[#131A23]">Any type</option>
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#131A23]">{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Min Price */}
            <div className="flex flex-col">
              <label className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-1.5 font-semibold">Min Price</label>
              <input
                type="number"
                placeholder="No min"
                value={filters.minPrice || ''}
                onChange={(e) => set('minPrice', e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-ink-900/50 text-stone-200 placeholder:text-ink-500 text-sm border border-brass-500/10 outline-none focus:border-brass-400"
              />
            </div>

            {/* Max Price */}
            <div className="flex flex-col">
              <label className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-1.5 font-semibold">Max Price</label>
              <input
                type="number"
                placeholder="No max"
                value={filters.maxPrice || ''}
                onChange={(e) => set('maxPrice', e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-ink-900/50 text-stone-200 placeholder:text-ink-500 text-sm border border-brass-500/10 outline-none focus:border-brass-400"
              />
            </div>

            {/* Beds */}
            <div className="flex flex-col">
              <label className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-1.5 font-semibold">Beds</label>
              <select
                value={filters.minBedrooms || ''}
                onChange={(e) => set('minBedrooms', e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-ink-900/50 text-stone-200 text-sm border border-brass-500/10 outline-none focus:border-brass-400 cursor-pointer"
              >
                <option value="" className="bg-[#131A23]">Any beds</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n} className="bg-[#131A23]">{n}+ beds</option>
                ))}
              </select>
            </div>

            {/* Baths */}
            <div className="flex flex-col">
              <label className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-1.5 font-semibold">Baths</label>
              <select
                value={filters.minBathrooms || ''}
                onChange={(e) => set('minBathrooms', e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-ink-900/50 text-stone-200 text-sm border border-brass-500/10 outline-none focus:border-brass-400 cursor-pointer"
              >
                <option value="" className="bg-[#131A23]">Any baths</option>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n} className="bg-[#131A23]">{n}+ baths</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Amenities Filter */}
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-brass-500 uppercase tracking-widest mb-2 font-semibold">Amenities</span>
            <div className="flex flex-wrap gap-2">
              {COMMON_AMENITIES.map((a) => {
                const isActive = activeAmenities.includes(a.id);
                return (
                  <button
                    type="button"
                    key={a.id}
                    onClick={() => toggleAmenity(a.id)}
                    className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-brass-500 text-ink-950 shadow-md font-semibold'
                        : 'bg-ink-900/40 text-stone-400 border border-brass-500/10 hover:border-brass-400 hover:text-stone-200'
                    }`}
                  >
                    {isActive && <Check size={12} strokeWidth={3} />}
                    {a.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
