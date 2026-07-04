import { Link } from 'react-router-dom';

const categories = [
  {
    label: 'Luxury Villas',
    count: '3,100+',
    slug: 'villa',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    accent: 'from-amber-900/80 via-amber-900/30',
  },
  {
    label: 'Penthouse',
    count: '890+',
    slug: 'apartment',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    accent: 'from-sky-900/80 via-sky-900/30',
  },
  {
    label: 'Private Houses',
    count: '12,400+',
    slug: 'house',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    accent: 'from-emerald-900/80 via-emerald-900/30',
  },
  {
    label: 'Townhouses',
    count: '1,900+',
    slug: 'townhouse',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
    accent: 'from-rose-900/80 via-rose-900/30',
  },
  {
    label: 'Commercial',
    count: '2,800+',
    slug: 'commercial',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    accent: 'from-purple-900/80 via-purple-900/30',
  },
  {
    label: 'Studios',
    count: '2,500+',
    slug: 'studio',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    accent: 'from-cyan-900/80 via-cyan-900/30',
  },
  {
    label: 'Condos',
    count: '4,600+',
    slug: 'condo',
    image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800&q=80',
    accent: 'from-indigo-900/80 via-indigo-900/30',
  },
  {
    label: 'Land & Plots',
    count: '1,200+',
    slug: 'land',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    accent: 'from-lime-900/80 via-lime-900/30',
  },
];

export default function PropertyCategories() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-24 bg-[#0d1117]">
      <div className="text-center mb-14">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
          <span className="w-5 h-px bg-brass-500" /> Categories <span className="w-5 h-px bg-brass-500" />
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-stone-50 mb-4">Browse by Property Type</h2>
        <p className="text-stone-400 max-w-md mx-auto">Find the perfect property type that suits your lifestyle and investment goals.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <Link
            key={cat.label}
            to={`/listings?propertyType=${cat.slug}`}
            className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {/* Background image */}
            <img
              src={cat.image}
              alt={cat.label}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${cat.accent} to-transparent opacity-80 group-hover:opacity-90 transition-opacity`} />

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-2xl ring-2 ring-transparent group-hover:ring-brass-500/50 transition-all duration-300" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-display text-base text-stone-50 font-semibold leading-tight mb-1 group-hover:text-brass-300 transition-colors">{cat.label}</h3>
              <p className="text-xs font-mono text-stone-300/70">{cat.count}</p>
            </div>

            {/* Top-right arrow */}
            <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
              <svg className="w-3.5 h-3.5 text-stone-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
