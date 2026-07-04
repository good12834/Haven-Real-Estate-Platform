import { Smartphone, Download } from 'lucide-react';

export default function MobileApp() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
      <div className="rounded-3xl bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-3">Mobile App</p>
            <h2 className="font-display text-3xl md:text-4xl text-stone-50 mb-4">
              Find Your Home<br />On the Go
            </h2>
            <p className="text-ink-300 mb-8 max-w-sm leading-relaxed">
              Download our app for a seamless property search experience. Browse, save, and connect with agents from anywhere.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center gap-3 px-5 py-3 rounded-xl bg-stone-50/10 border border-stone-50/20 hover:bg-stone-50/20 transition-colors">
                <svg className="w-6 h-6 text-stone-50" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                <div className="text-left">
                  <div className="text-[10px] text-ink-300 font-mono">Download on the</div>
                  <div className="text-sm text-stone-50 font-medium">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 px-5 py-3 rounded-xl bg-stone-50/10 border border-stone-50/20 hover:bg-stone-50/20 transition-colors">
                <svg className="w-6 h-6 text-stone-50" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>
                <div className="text-left">
                  <div className="text-[10px] text-ink-300 font-mono">Get it on</div>
                  <div className="text-sm text-stone-50 font-medium">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative w-64 h-80">
              <div className="absolute inset-0 bg-gradient-to-t from-brass-500/20 to-transparent rounded-3xl" />
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80"
                alt="Mobile app on smartphone"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
