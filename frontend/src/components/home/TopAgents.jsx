import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { getProperties } from '../../api/endpoints';

const DEFAULT_AGENTS = [
  {
    name: 'Sarah Mitchell',
    role: 'Luxury Portfolio Specialist',
    agency: 'Prime Properties Group',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    rating: 4.9, deals: 320, volume: '$184M', location: 'New York', verified: true,
    specialty: 'Ultra-luxury penthouses & waterfront estates',
    featured: true,
  },
  {
    name: 'James Carter',
    role: 'Commercial Advisor',
    agency: 'Skyline Realty',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    rating: 4.8, deals: 280, volume: '$142M', location: 'Miami', verified: true,
    specialty: 'Commercial & investment properties',
  },
  {
    name: 'Emily Chen',
    role: 'International Buyer\'s Agent',
    agency: 'Elite Homes',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    rating: 4.9, deals: 195, volume: '$96M', location: 'Singapore', verified: true,
    specialty: 'Cross-border transactions & relocation',
  },
  {
    name: 'Michael Torres',
    role: 'Investment Strategist',
    agency: 'Prestige Properties',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    rating: 4.7, deals: 240, volume: '$118M', location: 'Dubai', verified: true,
    specialty: 'High-yield investment portfolios',
  },
  {
    name: 'Lisa Anderson',
    role: 'Senior Luxury Agent',
    agency: 'Haven Realty',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
    rating: 4.8, deals: 310, volume: '$167M', location: 'London', verified: true,
    specialty: 'Heritage homes & prestige addresses',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={12} className={i < Math.floor(rating) ? 'fill-brass-400 text-brass-400' : 'text-stone-600'} />
      ))}
      <span className="text-xs font-mono text-stone-400 ml-1">{rating}</span>
    </div>
  );
}

export default function TopAgents() {
  const [agents, setAgents] = useState(DEFAULT_AGENTS);

  useEffect(() => {
    getProperties({ limit: 5, isFeatured: true })
      .then((res) => {
        const agentsFromProps = res.data.data.properties
          .filter((p) => p.agent)
          .map((p) => p.agent)
          .filter((a, i, arr) => arr.findIndex((x) => x._id === a._id) === i)
          .slice(0, 5);
        if (agentsFromProps.length > 0) {
          setAgents(agentsFromProps.map((a, idx) => ({
            name: a.name,
            role: a.agentProfile?.specialization || 'Real Estate Agent',
            agency: a.agentProfile?.agency || 'Independent',
            avatar: a.avatar || DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]?.avatar,
            rating: 4.9,
            deals: DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]?.deals || 0,
            volume: DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]?.volume || '$0',
            location: DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]?.location || '',
            verified: a.agentProfile?.verified,
            specialty: DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]?.specialty || '',
            featured: idx === 0,
          })));
        }
      })
      .catch(() => {});
  }, []);

  const featured = agents[0];
  const rest = agents.slice(1, 5);

  return (
    <section className="relative py-28 overflow-hidden">
      {/* Subtle diagonal line texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #B8862E 0, #B8862E 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
              <span className="w-5 h-px bg-brass-500" /> Our Team
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-50 leading-tight">
              Elite Real Estate <br className="hidden md:block" />Specialists
            </h2>
            <p className="text-stone-400 mt-3 text-sm max-w-sm">Handpicked professionals with proven records in luxury real estate.</p>
          </div>
          <Link
            to="/listings"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-brass-600 hover:text-brass-700 border border-brass-500/30 hover:border-brass-500 px-5 py-2.5 rounded-full transition-all hover:bg-brass-500/5 whitespace-nowrap"
          >
            Meet all agents <ArrowRight size={14} />
          </Link>
        </div>

        {/* Magazine-style layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* ── Featured agent — large hero card ──────────────────── */}
          {featured && (
            <div className="lg:col-span-2 group relative rounded-3xl overflow-hidden bg-[#0C1117] cursor-pointer" style={{ minHeight: '480px' }}>
              {/* Full background photo */}
              <img
                src={featured.avatar}
                alt={featured.name}
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-60"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117] via-[#0C1117]/50 to-transparent" />

              {/* Verified badge */}
              {featured.verified && (
                <div className="absolute top-5 left-5 flex items-center gap-1.5 bg-brass-500/90 text-ink-900 text-[10px] font-bold font-mono uppercase tracking-widest px-3 py-1.5 rounded-full">
                  <ShieldCheck size={11} /> Verified Elite
                </div>
              )}

              {/* Volume badge */}
              <div className="absolute top-5 right-5 bg-black/50 backdrop-blur border border-white/10 text-stone-200 text-[10px] font-mono px-3 py-1.5 rounded-full">
                {featured.volume} in deals
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="mb-3">
                  <StarRating rating={featured.rating} />
                </div>
                <h3 className="font-display text-2xl text-stone-50 font-bold mb-1 group-hover:text-brass-300 transition-colors">{featured.name}</h3>
                <p className="text-brass-400 text-sm font-mono mb-1">{featured.role}</p>
                <p className="text-stone-500 text-xs mb-4">{featured.agency} · {featured.location}</p>

                <p className="text-stone-400 text-xs italic mb-5 leading-relaxed border-l-2 border-brass-500/40 pl-3">
                  "{featured.specialty}"
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/5 backdrop-blur rounded-xl p-3 text-center border border-white/5">
                    <div className="font-display text-xl text-stone-50 font-bold">{featured.deals}</div>
                    <div className="text-[9px] font-mono text-brass-500 uppercase tracking-wider">Deals Closed</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur rounded-xl p-3 text-center border border-white/5">
                    <div className="font-display text-xl text-stone-50 font-bold">{featured.volume}</div>
                    <div className="text-[9px] font-mono text-brass-500 uppercase tracking-wider">Volume</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-brass-500 hover:bg-brass-400 text-ink-900 text-xs font-bold transition-all">
                    <MessageCircle size={13} /> Message
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-stone-200 text-xs font-semibold border border-white/10 transition-all">
                    <Phone size={13} /> Call
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── Supporting agents — 2×2 grid ──────────────────────── */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {rest.map((agent, i) => (
              <div
                key={agent.name}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-brass-400 hover:shadow-[0_10px_40px_rgba(184,134,46,0.15)] transition-all duration-300 p-6"
              >
                {/* Top row: avatar + badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-white/10 group-hover:ring-brass-400 transition-all">
                      <img src={agent.avatar} alt={agent.name} className="w-full h-full object-cover object-top" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-stone-50 text-sm group-hover:text-brass-300 transition-colors">{agent.name}</h3>
                      <p className="text-xs text-stone-400 font-mono">{agent.location}</p>
                    </div>
                  </div>
                  {agent.verified && (
                    <ShieldCheck size={16} className="text-brass-500 shrink-0 mt-0.5" />
                  )}
                </div>

                {/* Role */}
                <p className="text-xs font-semibold text-brass-400 mb-1">{agent.role}</p>
                <p className="text-xs text-stone-400 mb-4 leading-relaxed">{agent.specialty}</p>

                {/* Star rating */}
                <StarRating rating={agent.rating} />

                {/* Stats row */}
                <div className="flex gap-4 mt-4 pt-4 border-t border-white/10">
                  <div>
                    <div className="font-bold text-stone-50 text-sm">{agent.deals}</div>
                    <div className="text-[9px] font-mono text-stone-500 uppercase tracking-wider">Deals</div>
                  </div>
                  <div>
                    <div className="font-bold text-stone-50 text-sm">{agent.volume}</div>
                    <div className="text-[9px] font-mono text-stone-500 uppercase tracking-wider">Volume</div>
                  </div>
                  <div className="ml-auto">
                    <Link
                      to="/listings"
                      className="flex items-center gap-1 text-xs font-semibold text-brass-400 hover:text-brass-300 group/link"
                    >
                      Profile <ArrowRight size={12} className="group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
