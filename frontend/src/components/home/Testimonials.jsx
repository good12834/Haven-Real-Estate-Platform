import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Luxury Home Buyer',
    location: 'New York, USA',
    text: 'Found my dream penthouse in just 2 weeks. The platform made it effortless to compare properties and the agent matching was truly elite.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    deal: '$4.2M Penthouse',
  },
  {
    name: 'James Rodriguez',
    role: 'Real Estate Investor',
    location: 'Miami, USA',
    text: 'The market analytics and ROI calculators are game-changing. I\'ve closed 3 investment deals this year through Haven alone.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    deal: '$12M Portfolio',
  },
  {
    name: 'Emily Chen',
    role: 'International Buyer',
    location: 'Singapore',
    text: 'As an international buyer, I was nervous. Haven\'s verified listings and transparent fee breakdowns gave me the confidence to purchase remotely.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    deal: '$2.8M Villa',
  },
  {
    name: 'Michael Torres',
    role: 'Property Developer',
    location: 'Dubai, UAE',
    text: 'Sold all 14 units in our new development above listing price. The exposure and qualified buyer pool Haven provides is unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    deal: '14 Units Sold',
  },
  {
    name: 'Lisa Anderson',
    role: 'Real Estate Agent',
    location: 'London, UK',
    text: 'The agent dashboard is incredible. Lead management, client messaging, and analytics all in one place. My revenue doubled in 6 months.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&q=80',
    deal: '2x Revenue Growth',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28 overflow-hidden bg-[#0C1117]">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-brass-500/40" />
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-brass-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-brass-500 mb-4 inline-flex items-center gap-2">
            <span className="w-5 h-px bg-brass-500" /> Client Stories <span className="w-5 h-px bg-brass-500" />
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-stone-50 mb-5 leading-tight">
            Trusted by <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-brass-400 to-brass-200">5M+</span> Clients
          </h2>
          <div className="flex justify-center items-center gap-1 mb-3">
            {[1,2,3,4,5].map(i => <Star key={i} size={18} className="fill-brass-400 text-brass-400" />)}
            <span className="ml-2 text-stone-400 text-sm font-mono">4.98 average rating</span>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            bulletClass: 'swiper-pagination-bullet !bg-stone-600 !opacity-80 !w-2 !h-2',
            bulletActiveClass: 'swiper-pagination-bullet-active !bg-brass-400 !opacity-100 !w-8 !rounded-full',
          }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name} className="h-auto">
              <div className="relative h-full bg-white/3 backdrop-blur-sm rounded-3xl border border-white/8 hover:border-brass-500/30 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
                {/* Quote icon */}
                <Quote size={32} className="text-brass-500/30 mb-4" />

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < t.rating ? 'fill-brass-400 text-brass-400' : 'text-stone-600'} />
                  ))}
                </div>

                <p className="text-stone-300 leading-relaxed mb-6 text-sm italic">&ldquo;{t.text}&rdquo;</p>

                {/* Deal badge */}
                <div className="inline-flex items-center gap-1.5 bg-brass-500/10 border border-brass-500/20 text-brass-400 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5">
                  ✦ {t.deal}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-brass-500/30" />
                  <div>
                    <div className="font-semibold text-stone-100 text-sm">{t.name}</div>
                    <div className="text-xs text-stone-500 font-mono">{t.role} · {t.location}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
