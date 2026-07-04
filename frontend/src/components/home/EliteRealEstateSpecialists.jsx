import { useTranslation } from 'react-i18next';
import { Award, Users, TrendingUp, Star } from 'lucide-react';

const specialists = [
  {
    name: 'Sarah Mitchell',
    role: 'Luxury Property Specialist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    listings: '150+',
    sales: '$45M',
    experience: '12 Years',
    rating: 4.9,
  },
  {
    name: 'James Rodriguez',
    role: 'Commercial Real Estate Expert',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    listings: '200+',
    sales: '$78M',
    experience: '15 Years',
    rating: 5.0,
  },
  {
    name: 'Emily Chen',
    role: 'International Property Advisor',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    listings: '120+',
    sales: '$52M',
    experience: '10 Years',
    rating: 4.8,
  },
  {
    name: 'Michael Thompson',
    role: 'Investment Property Consultant',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    listings: '180+',
    sales: '$63M',
    experience: '14 Years',
    rating: 4.9,
  },
];

export default function EliteRealEstateSpecialists() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-[#0C1117] py-28">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brass-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brass-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
            <span className="w-5 h-px bg-brass-500" /> {t('eliteSpecialists.eliteTeam')} <span className="w-5 h-px bg-brass-500" />
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-stone-50 mb-5 leading-tight">
            {t('eliteSpecialists.title').split(' ')[0]} <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-brass-400 to-brass-200">{t('eliteSpecialists.title').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-base leading-relaxed">
            {t('eliteSpecialists.subtitle')}
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialists.map((specialist, index) => (
            <div
              key={specialist.name}
              className="group relative p-6 rounded-3xl bg-gradient-to-br from-white/5 to-white/2 border border-white/5 hover:border-brass-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/2 rounded-bl-[60px] group-hover:bg-brass-500/5 transition-colors" />

              {/* Image */}
              <div className="relative w-24 h-24 mx-auto mb-5 rounded-full overflow-hidden border-2 border-brass-500/30 group-hover:border-brass-500/60 transition-all">
                <img
                  src={specialist.image}
                  alt={specialist.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117]/50 to-transparent" />
              </div>

              {/* Info */}
              <div className="text-center mb-5">
                <h3 className="font-display text-xl text-stone-50 mb-1 group-hover:text-brass-300 transition-colors">
                  {specialist.name}
                </h3>
                <p className="text-sm text-brass-400 font-medium">{specialist.role}</p>
              </div>

              {/* Stats */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Award size={14} className="text-brass-500" />
                    Listings
                  </span>
                  <span className="text-stone-50 font-semibold">{specialist.listings}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <TrendingUp size={14} className="text-brass-500" />
                    Total Sales
                  </span>
                  <span className="text-stone-50 font-semibold">{specialist.sales}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Users size={14} className="text-brass-500" />
                    Experience
                  </span>
                  <span className="text-stone-50 font-semibold">{specialist.experience}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-400 flex items-center gap-1.5">
                    <Star size={14} className="text-brass-500" />
                    Rating
                  </span>
                  <span className="text-stone-50 font-semibold">{specialist.rating}</span>
                </div>
              </div>

              {/* Hover CTA */}
              <div className="mt-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <button className="w-full py-2.5 rounded-xl bg-brass-500/10 hover:bg-brass-500/20 border border-brass-500/30 text-brass-400 text-sm font-semibold transition-all">
                  {t('eliteSpecialists.viewProfile')}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 font-bold transition-all text-base shadow-[0_8px_30px_rgba(184,134,46,0.4)] hover:shadow-[0_12px_40px_rgba(184,134,46,0.6)] hover:-translate-y-0.5">
            {t('eliteSpecialists.meetAll')}
          </button>
        </div>
      </div>
    </section>
  );
}