import { Link } from 'react-router-dom';

const cities = [
  {
    name: 'Dubai',
    country: 'UAE',
    count: '1,200+',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    tag: 'Most Popular',
  },
  {
    name: 'New York',
    country: 'USA',
    count: '850+',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
  },
  {
    name: 'London',
    country: 'UK',
    count: '780+',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
  },
  {
    name: 'Toronto',
    country: 'Canada',
    count: '640+',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    name: 'Miami',
    country: 'USA',
    count: '520+',
    image: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80',
    tag: 'Trending',
  },
  {
    name: 'Singapore',
    country: 'SG',
    count: '380+',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80',
  },
];

export default function BrowseCities() {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0d1117]">
      {/* Subtle background grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23b8862e%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-40" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
              <span className="w-5 h-px bg-brass-500" /> Destinations
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-50">Browse by City</h2>
            <p className="text-stone-400 mt-3 max-w-sm text-sm">Explore luxury properties across the world's most iconic cities.</p>
          </div>
          <Link
            to="/listings"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brass-600 hover:text-brass-700 border border-brass-500/30 hover:border-brass-500 px-5 py-2.5 rounded-full transition-all hover:bg-brass-500/5"
          >
            All Cities →
          </Link>
        </div>

        {/* Featured big layout: 2 large + 4 small */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Large feature cards */}
          {cities.slice(0, 2).map((city) => (
            <Link
              key={city.name}
              to={`/listings?q=${city.name}`}
              className="group relative md:col-span-1 rounded-3xl overflow-hidden h-80 md:h-[420px]"
            >
              <img
                src={city.image}
                alt={city.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117]/90 via-[#0C1117]/30 to-transparent" />

              {city.tag && (
                <span className="absolute top-4 left-4 bg-brass-500 text-ink-900 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {city.tag}
                </span>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-3xl text-stone-50 mb-1 group-hover:text-brass-300 transition-colors">{city.name}</h3>
                <p className="text-stone-300 text-xs font-mono">{city.country} · {city.count} Properties</p>
                <div className="mt-4 flex items-center gap-1.5 text-brass-400 text-xs font-mono opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                  Explore listings <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>
              </div>
            </Link>
          ))}

          {/* Right column: 4 smaller cards */}
          <div className="grid grid-cols-1 gap-4 md:col-span-1">
            {cities.slice(2, 6).map((city) => (
              <Link
                key={city.name}
                to={`/listings?q=${city.name}`}
                className="group relative rounded-2xl overflow-hidden h-24"
              >
                <img
                  src={city.image}
                  alt={city.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C1117]/80 via-[#0C1117]/40 to-transparent" />

                {city.tag && (
                  <span className="absolute top-2 right-2 bg-brass-500 text-ink-900 text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                    {city.tag}
                  </span>
                )}

                <div className="absolute inset-0 flex items-center pl-5">
                  <div>
                    <h3 className="font-display text-lg text-stone-50 group-hover:text-brass-300 transition-colors">{city.name}</h3>
                    <p className="text-stone-400 text-xs font-mono">{city.country} · {city.count}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
