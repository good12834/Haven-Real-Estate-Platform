import { ShieldCheck, BadgeCheck, CreditCard, MapPin, HeadphonesIcon, Lock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Listings',
    desc: 'Every property is manually checked before going live to ensure accuracy and quality.',
    stat: '100%',
    statLabel: 'Verified',
    gradient: 'from-brass-500/20 to-brass-400/5',
  },
  {
    icon: BadgeCheck,
    title: 'Trusted Agents',
    desc: 'All agents are vetted with verified credentials and real client reviews.',
    stat: '18K+',
    statLabel: 'Elite Agents',
    gradient: 'from-sky-500/20 to-sky-400/5',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    desc: 'End-to-end encrypted transactions with multiple secure payment options.',
    stat: '256-bit',
    statLabel: 'Encryption',
    gradient: 'from-emerald-500/20 to-emerald-400/5',
  },
  {
    icon: MapPin,
    title: 'Accurate Locations',
    desc: 'Precise GPS coordinates and detailed neighborhood information for every listing.',
    stat: '120',
    statLabel: 'Countries',
    gradient: 'from-rose-500/20 to-rose-400/5',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Support',
    desc: 'Our support team is available around the clock to answer your questions.',
    stat: '<2 min',
    statLabel: 'Avg. Response',
    gradient: 'from-violet-500/20 to-violet-400/5',
  },
  {
    icon: Lock,
    title: 'Safe Transactions',
    desc: 'Your data and transactions are protected with enterprise-grade security.',
    stat: '0',
    statLabel: 'Breaches',
    gradient: 'from-amber-500/20 to-amber-400/5',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#0C1117] py-28">
      {/* Ambient glow blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brass-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brass-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
            <span className="w-5 h-px bg-brass-500" /> Why Haven <span className="w-5 h-px bg-brass-500" />
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-stone-50 mb-5 leading-tight">
            Built for <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-brass-400 to-brass-200">Discerning</span> Buyers
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto text-base leading-relaxed">
            We combine luxury aesthetics with enterprise-grade technology to make real estate simple, transparent, and secure.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`group relative p-7 rounded-3xl bg-gradient-to-br ${f.gradient} border border-white/5 hover:border-brass-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] overflow-hidden`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/2 rounded-bl-[60px] group-hover:bg-brass-500/5 transition-colors" />

                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-brass-500/10 group-hover:border-brass-500/30 transition-all">
                    <Icon size={22} className="text-brass-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-100 mb-1 text-base">{f.title}</h3>
                    <p className="text-sm text-stone-400 leading-relaxed">{f.desc}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brass-400 to-brass-200">{f.stat}</span>
                  <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">{f.statLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
