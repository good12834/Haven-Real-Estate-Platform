import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Globe, MapPin, Home as HomeIcon, DollarSign, Bed } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const COUNTERS = [
  { labelKey: 'hero.properties', value: 250, suffix: 'K+' },
  { labelKey: 'hero.agents', value: 18, suffix: 'K+' },
  { labelKey: 'hero.countries', value: 120, suffix: '' },
  { labelKey: 'hero.customers', value: 5, suffix: 'M+' },
];

const GALLERY = [
  { src:` https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=600&auto`, alt: 'Luxury living room', delay: '0s' },
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', alt: 'Modern kitchen', delay: '0.3s' },
  { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80', alt: 'Cozy bedroom', delay: '0.6s' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', alt: 'Home exterior', delay: '0.9s' },
];

const COUNTRIES = [
  { value: '', label: 'Select Country' },
  { value: 'US', label: 'United States' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'CA', label: 'Canada' },
  { value: 'AU', label: 'Australia' },
  { value: 'AE', label: 'UAE' },
  { value: 'SG', label: 'Singapore' },
  { value: 'JP', label: 'Japan' },
  { value: 'FR', label: 'France' },
  { value: 'DE', label: 'Germany' },
];

const CITIES = {
  US: ['New York', 'Miami', 'Austin', 'Seattle', 'Denver', 'Los Angeles', 'Chicago', 'San Francisco'],
  GB: ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Bristol', 'Liverpool'],
  CA: ['Toronto', 'Vancouver', 'Montreal', 'Calgary', 'Ottawa'],
  AU: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Gold Coast'],
  AE: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
  SG: ['Singapore'],
  JP: ['Tokyo', 'Osaka', 'Kyoto'],
  FR: ['Paris', 'Lyon', 'Marseille', 'Nice'],
  DE: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'],
};

const PROPERTY_TYPES = [
  { value: '', labelKey: 'hero.allTypes' },
  { value: 'house', labelKey: 'propertyCategoriesData.house' },
  { value: 'apartment', labelKey: 'propertyCategoriesData.apartment' },
  { value: 'condo', labelKey: 'propertyCategoriesData.condo' },
  { value: 'villa', labelKey: 'propertyCategoriesData.villa' },
  { value: 'townhouse', labelKey: 'propertyCategoriesData.house' },
  { value: 'studio', labelKey: 'propertyCategoriesData.studio' },
  { value: 'commercial', labelKey: 'propertyCategoriesData.commercial' },
];

const PRICE_RANGES = [
  { value: '', min: '', max: '', labelKey: 'hero.anyPrice' },
  { value: '0-500000', min: '0', max: '500000', labelKey: 'hero.under500k' },
  { value: '500000-1000000', min: '500000', max: '1000000', labelKey: 'hero.500k-1m' },
  { value: '1000000-2000000', min: '1000000', max: '2000000', labelKey: 'hero.1m-2m' },
  { value: '2000000-5000000', min: '2000000', max: '5000000', labelKey: 'hero.2m-5m' },
  { value: '5000000-', min: '5000000', max: '', labelKey: 'hero.5m+' },
];

export default function HeroSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [beds, setBeds] = useState('');

  const cities = country && CITIES[country] ? CITIES[country] : [];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('q', city);
    if (propertyType) params.set('propertyType', propertyType);
    const price = PRICE_RANGES.find((p) => p.value === priceRange);
    if (price?.min) params.set('minPrice', price.min);
    if (price?.max) params.set('maxPrice', price.max);
    if (beds) params.set('minBedrooms', beds);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-stone-50 overflow-hidden bg-ink-950">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
      >
        <source src="https://player.vimeo.com/external/435674703.sd.mp4?s=7b10c9fb756317bc2d4e78559db23c914e66795f&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0C1117]/90 via-[#0C1117]/65 to-[#0C1117] z-0" />

      {/* Content wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
        <div className="max-w-4xl flex flex-col items-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-400 mb-6 bg-brass-500/10 px-4 py-1.5 rounded-full border border-brass-500/20 shadow-[0_0_15px_rgba(184,134,46,0.1)] animate-fade-in">
            {t('hero.exclusivePortfolio')}
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-6 tracking-tight animate-fade-in-up">
            {t('hero.findYour')} <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-brass-400 via-brass-200 to-brass-500">{t('hero.dreamHaven')}</span>
          </h1>
          <p className="text-stone-300 text-base md:text-xl max-w-2xl leading-relaxed mb-12 font-light animate-fade-in-up delay-200">
            {t('hero.subtitle')}
          </p>

          {/* Search form */}
          <form onSubmit={handleSearch} className="w-full bg-[#131A23]/60 backdrop-blur-xl rounded-3xl border border-brass-500/20 p-5 md:p-6 shadow-[0_30px_60px_rgba(0,0,0,0.6)] text-left animate-fade-in-up delay-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Country */}
              <div className="relative">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-1.5 flex items-center gap-1 font-semibold">
                  <Globe size={11} /> {t('hero.country')}
                </label>
                <select value={country} onChange={(e) => { setCountry(e.target.value); setCity(''); }} className="w-full px-3 py-3 rounded-xl bg-ink-900/50 border border-brass-500/10 text-stone-200 text-sm outline-none focus:border-brass-400 appearance-none transition-all cursor-pointer hover:bg-ink-900/80">
                  {COUNTRIES.map((c) => (<option key={c.value} value={c.value} className="text-stone-200 bg-[#131A23]">{c.label}</option>))}
                </select>
              </div>

              {/* City */}
              <div className="relative">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-1.5 flex items-center gap-1 font-semibold">
                  <MapPin size={11} /> {t('hero.city')}
                </label>
                <select value={city} onChange={(e) => setCity(e.target.value)} disabled={!country} className="w-full px-3 py-3 rounded-xl bg-ink-900/50 border border-brass-500/10 text-stone-200 text-sm outline-none focus:border-brass-400 appearance-none transition-all cursor-pointer hover:bg-ink-900/80 disabled:opacity-30 disabled:cursor-not-allowed">
                  <option value="" className="text-stone-200 bg-[#131A23]">{t('hero.selectCity')}</option>
                  {cities.map((c) => (<option key={c} value={c} className="text-stone-200 bg-[#131A23]">{c}</option>))}
                </select>
              </div>

              {/* Property Type */}
              <div className="relative">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-1.5 flex items-center gap-1 font-semibold">
                  <HomeIcon size={11} /> {t('hero.type')}
                </label>
                <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className="w-full px-3 py-3 rounded-xl bg-ink-900/50 border border-brass-500/10 text-stone-200 text-sm outline-none focus:border-brass-400 appearance-none transition-all cursor-pointer hover:bg-ink-900/80">
                  {PROPERTY_TYPES.map((pt) => (<option key={pt.value} value={pt.value} className="text-stone-200 bg-[#131A23]">{t(pt.labelKey)}</option>))}
                </select>
              </div>

              {/* Price */}
              <div className="relative">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-1.5 flex items-center gap-1 font-semibold">
                  <DollarSign size={11} /> {t('hero.budget')}
                </label>
                <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="w-full px-3 py-3 rounded-xl bg-ink-900/50 border border-brass-500/10 text-stone-200 text-sm outline-none focus:border-brass-400 appearance-none transition-all cursor-pointer hover:bg-ink-900/80">
                  {PRICE_RANGES.map((p) => (<option key={p.value} value={p.value} className="text-stone-200 bg-[#131A23]">{t(p.labelKey)}</option>))}
                </select>
              </div>

              {/* Bedrooms */}
              <div className="relative">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-1.5 flex items-center gap-1 font-semibold">
                  <Bed size={11} /> {t('hero.beds')}
                </label>
                <select value={beds} onChange={(e) => setBeds(e.target.value)} className="w-full px-3 py-3 rounded-xl bg-ink-900/50 border border-brass-500/10 text-stone-200 text-sm outline-none focus:border-brass-400 appearance-none transition-all cursor-pointer hover:bg-ink-900/80">
                  <option value="" className="text-stone-200 bg-[#131A23]">{t('hero.any')}</option>
                  {[1, 2, 3, 4, 5].map((n) => (<option key={n} value={n} className="text-stone-200 bg-[#131A23]">{n}+ {t('hero.beds')}</option>))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button type="submit" className="w-full sm:w-auto px-10 py-3.5 rounded-xl bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 font-bold transition-all flex items-center justify-center gap-2 text-sm shadow-[0_4px_20px_rgba(184,134,46,0.4)]">
                <Search size={16} /> {t('hero.searchPortfolio')}
              </button>
            </div>
          </form>

          {/* Counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-16 w-full max-w-3xl animate-fade-in delay-500">
            {COUNTERS.map((c) => (
              <div key={c.labelKey} className="text-center relative">
                <div className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-stone-50 to-brass-300">{c.value}{c.suffix}</div>
                <div className="text-ink-300 text-xs mt-1 uppercase tracking-widest font-mono font-medium">{t(c.labelKey)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
