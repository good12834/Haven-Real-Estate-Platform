import { useState } from 'react';
import { Mail, Send, CheckCircle, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section className="relative overflow-hidden py-28 bg-[#0C1117]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,134,46,0.06)_0%,transparent_70%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brass-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 lg:px-8">
        <div className="text-center">
          {/* Icon badge */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brass-500/10 border border-brass-500/20 mb-8 mx-auto">
            <Mail size={28} className="text-brass-400" />
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
            <span className="w-5 h-px bg-brass-500" /> Exclusive Access <span className="w-5 h-px bg-brass-500" />
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-stone-50 mb-5 leading-tight">
            Stay Ahead of the <br />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-brass-400 to-brass-200">Market</span>
          </h2>
          <p className="text-stone-400 max-w-lg mx-auto mb-4 text-base leading-relaxed">
            Get exclusive listings, market insights, and investment opportunities delivered to your inbox before they go public.
          </p>

          {/* Perks */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {['Off-market listings', 'Price forecasts', 'Investment reports', 'No spam, ever'].map((perk) => (
              <div key={perk} className="flex items-center gap-1.5 text-stone-400 text-xs font-mono">
                <Sparkles size={11} className="text-brass-400" />
                {perk}
              </div>
            ))}
          </div>

          {sent ? (
            <div className="inline-flex items-center gap-3 bg-sage-500/10 border border-sage-500/20 rounded-2xl px-8 py-5 text-stone-50">
              <CheckCircle size={22} className="text-sage-400 shrink-0" />
              <div className="text-left">
                <div className="font-semibold text-stone-100 text-sm">You're on the list!</div>
                <div className="text-stone-400 text-xs mt-0.5">Check your inbox for the confirmation.</div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
              <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-brass-500/20 transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-4 py-3 rounded-xl bg-transparent text-stone-200 placeholder:text-stone-500 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="px-7 py-3 rounded-xl bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-[0_4px_20px_rgba(184,134,46,0.3)] hover:shadow-[0_6px_30px_rgba(184,134,46,0.5)]"
                >
                  <Send size={14} /> Join for Free
                </button>
              </div>
              <p className="text-stone-600 text-xs mt-3 font-mono">
                Join 50,000+ subscribers · Unsubscribe anytime
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
