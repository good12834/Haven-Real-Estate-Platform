
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getFeaturedProperties, getProperties } from '../api/endpoints';
import PropertyCard from '../components/PropertyCard';
import HeroSection from '../components/home/HeroSection';
import PropertyCategories from '../components/home/PropertyCategories';
import BrowseCities from '../components/home/BrowseCities';
import WhyChooseUs from '../components/home/WhyChooseUs';
import TopAgents from '../components/home/TopAgents';
import EliteRealEstateSpecialists from '../components/home/EliteRealEstateSpecialists';
import Testimonials from '../components/home/Testimonials';
import BlogSection from '../components/home/BlogSection';
import Newsletter from '../components/home/Newsletter';
import MortgageCalculator from '../components/home/MortgageCalculator';
import MobileApp from '../components/home/MobileApp';
import MapSection from '../components/home/MapSection';

export default function HomePage() {
  const { t } = useTranslation();
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getFeaturedProperties(),
      getProperties({ limit: 8, sort: '-createdAt' }),
    ])
      .then(([featRes, latestRes]) => {
        setFeatured(featRes.data.data.properties);
        setLatest(latestRes.data.data.properties);
      })
      .finally(() => setLoading(false));
  }, []);

  const featuredCount = featured.length;
  const avgPrice = featuredCount
    ? Math.round(featured.reduce((sum, p) => sum + (p.price || 0), 0) / featuredCount)
    : 0;
  const cityCount = featuredCount
    ? new Set(featured.map((p) => p.city).filter(Boolean)).size
    : 0;

  const formatPrice = (n) =>
    n >= 1000000
      ? `$${(n / 1000000).toFixed(1)}M`
      : n >= 1000
        ? `$${Math.round(n / 1000)}K`
        : `$${n}`;

  return (
    <div>
      <HeroSection />

      <WhyChooseUs />

      <PropertyCategories />

      {/* ── Featured Properties ────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
              <span className="w-5 h-px bg-brass-500" /> {t('homePage.handpicked')}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-50 leading-tight">
              {t('homePage.featuredProperties')}
            </h2>
            <p className="text-stone-400 mt-3 max-w-md text-sm leading-relaxed">
              {t('homePage.featuredSubtitle')}
            </p>
          </div>

          {!loading && featuredCount > 0 && (
            <div className="flex gap-10 shrink-0">
              <div className="text-center">
                <p className="font-display text-3xl text-stone-50 font-bold">{featuredCount}</p>
                <p className="text-[10px] text-brass-500 uppercase tracking-widest font-mono mt-1">{t('homePage.listings')}</p>
              </div>
              {cityCount > 0 && (
                <div className="text-center">
                  <p className="font-display text-3xl text-stone-50 font-bold">{cityCount}</p>
                  <p className="text-[10px] text-brass-500 uppercase tracking-widest font-mono mt-1">{t('homePage.cities')}</p>
                </div>
              )}
              {avgPrice > 0 && (
                <div className="text-center">
                  <p className="font-display text-3xl text-stone-50 font-bold">{formatPrice(avgPrice)}</p>
                  <p className="text-[10px] text-brass-500 uppercase tracking-widest font-mono mt-1">{t('homePage.avgPrice')}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto rounded-3xl bg-white/5 animate-pulse" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[4/3] rounded-3xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <p className="text-stone-400 text-sm">{t('homePage.noFeatured')}</p>
        ) : (
          <>
            {/* Bento spotlight grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {featured[0] && (
                <Link
                  to={`/listings/${featured[0]._id}`}
                  className="group relative lg:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden min-h-[320px] lg:min-h-[540px] border border-white/10 hover:border-brass-300 transition-colors shadow-lg"
                >
                  <img
                    src={featured[0].images?.[0]?.url}
                    alt={featured[0].title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117]/90 via-[#0C1117]/20 to-transparent" />

                  <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brass-500 text-ink-800 text-xs font-bold uppercase tracking-wide shadow-lg">
                    <Sparkles size={11} /> {t('homePage.featured')}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-7 lg:p-9">
                    {featured[0].price != null && (
                      <p className="font-mono text-brass-400 text-sm mb-2">{formatPrice(featured[0].price)}</p>
                    )}
                    <h3 className="font-display text-2xl lg:text-4xl text-stone-50 mb-2 group-hover:text-brass-300 transition-colors leading-tight">
                      {featured[0].title}
                    </h3>
                    {(featured[0].city || featured[0].address?.formattedAddress) && (
                      <p className="text-stone-300 text-sm flex items-center gap-1.5">
                        <svg className="w-4 h-4 shrink-0 text-brass-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {featured[0].city || featured[0].address?.formattedAddress}
                      </p>
                    )}
                    <div className="mt-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                      <span className="inline-flex items-center gap-1.5 text-brass-400 text-xs font-mono">
                        {t('homePage.viewDetails')} <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {featured.slice(1, 5).map((p) => (
                <Link
                  to={`/listings/${p._id}`}
                  key={p._id}
                  className="group relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 hover:border-brass-300 transition-colors shadow-md"
                >
                  <img
                    src={p.images?.[0]?.url}
                    alt={p.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1117]/85 via-[#0C1117]/10 to-transparent" />

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brass-500/90 text-ink-800 text-[10px] font-bold uppercase tracking-wide">
                    {t('homePage.featured')}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    {p.price != null && (
                      <p className="font-mono text-brass-400 text-xs mb-1">{formatPrice(p.price)}</p>
                    )}
                    <h3 className="font-display text-base text-stone-50 leading-tight group-hover:text-brass-300 transition-colors line-clamp-2">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {featured.length > 5 && (
              <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
                className="pb-2 mt-6"
              >
                {featured.slice(5).map((p) => (
                  <SwiperSlide key={p._id}>
                    <PropertyCard property={p} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            <div className="flex justify-end mt-8">
              <Link
                to="/listings?isFeatured=true"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brass-400 hover:text-brass-300 border border-brass-500/20 hover:border-brass-500/40 px-5 py-2.5 rounded-full transition-all"
              >
                {t('homePage.viewAllFeatured')} <ArrowRight size={14} />
              </Link>
            </div>
          </>
        )}
      </section>

      <BrowseCities />

      {/* ── Latest Properties ─────────────────────────────────────────────── */}
      {latest.length > 0 && (
        <section className="relative py-24 overflow-hidden ">
          <div className="absolute -top-40 left-0 w-96 h-96 bg-brass-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-5 lg:px-8 relative">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
                  <span className="w-5 h-px bg-brass-500" /> {t('homePage.justAdded')}
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-stone-50">{t('homePage.latestProperties')}</h2>
                <p className="text-stone-400 mt-3 text-sm max-w-sm">{t('homePage.latestSubtitle')}</p>
              </div>
              <Link
                to="/listings?sort=-createdAt"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-brass-400 hover:text-brass-300 border border-brass-500/20 hover:border-brass-500/40 px-5 py-2.5 rounded-full transition-all"
              >
                {t('homePage.viewAll')} <ArrowRight size={14} />
              </Link>
            </div>
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
            >
              {latest.map((p) => (
                <SwiperSlide key={p._id}>
                  <PropertyCard property={p} dark />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      )}

      {/* ── Interactive Map ────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
            <span className="w-5 h-px bg-brass-500" /> {t('homePage.explore')}
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-stone-50 mb-4">{t('homePage.interactiveMap')}</h2>
          <p className="text-stone-400 max-w-md mx-auto text-sm">{t('homePage.mapSubtitle')}</p>
        </div>
        <MapSection />
      </section>

      <TopAgents />
      <EliteRealEstateSpecialists />
      <MortgageCalculator />
      <Testimonials />
      <BlogSection />
      <MobileApp />
      <Newsletter />

      {/* ── Agent CTA ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0C1117] via-ink-800 to-[#131A23]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1600&q=60')] bg-cover bg-center opacity-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-brass-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-5 inline-flex items-center gap-2">
              <span className="w-5 h-px bg-brass-500" /> {t('homePage.forAgents')}
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-stone-50 mb-4 leading-tight">
              {t('homePage.listingProperty')}
            </h2>
            <p className="text-stone-400 text-base leading-relaxed">
              {t('homePage.agentSubtitle')}
            </p>
            <div className="flex flex-wrap gap-4 mt-6 text-xs font-mono text-stone-500">
              {[t('homePage.verifiedBadge'), t('homePage.leadManagement'), t('homePage.analyticsDashboard'), t('homePage.globalReach')].map(f => (
                <span key={f} className="flex items-center gap-1.5"><Sparkles size={10} className="text-brass-500" /> {f}</span>
              ))}
            </div>
          </div>
          <div className="shrink-0">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 font-bold transition-all text-base shadow-[0_8px_30px_rgba(184,134,46,0.4)] hover:shadow-[0_12px_40px_rgba(184,134,46,0.6)] hover:-translate-y-0.5"
              >
                {t('homePage.listYourProperty')} <ArrowRight size={18} />
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}