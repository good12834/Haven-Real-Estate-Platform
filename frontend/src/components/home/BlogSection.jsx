import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: 'Top 10 Places to Buy Property in 2025',
    excerpt: 'Discover the most promising real estate markets for investment and living this year.',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80',
    date: 'Jun 15, 2025',
    category: 'Market Insights',
  },
  {
    title: 'How Mortgages Work: A Complete Guide',
    excerpt: 'Everything you need to know about mortgage rates, types, and the application process.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80',
    date: 'Jun 10, 2025',
    category: 'Finance',
  },
  {
    title: 'Real Estate Investment Strategies for 2025',
    excerpt: 'Smart investment approaches for both new and experienced property investors.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    date: 'Jun 5, 2025',
    category: 'Investment',
  },
  {
    title: 'Interior Design Tips to Increase Property Value',
    excerpt: 'Simple design changes that can significantly boost your home resale value.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80',
    date: 'May 28, 2025',
    category: 'Design',
  },
];

export default function BlogSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-brass-500 mb-2">Insights</p>
          <h2 className="font-display text-3xl md:text-4xl text-stone-50">Real Estate Blog</h2>
        </div>
        <Link to="/blog" className="text-sm font-medium text-brass-400 hover:text-brass-300 hidden sm:flex items-center gap-1">
          View all articles <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {posts.map((post) => (
          <Link key={post.title} to="/blog" className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:border-brass-400 hover:shadow-[0_10px_40px_rgba(184,134,46,0.15)] transition-all duration-300">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={post.image} alt={post.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-2">
                <Calendar size={11} /> {post.date}
              </div>
              <h3 className="font-display text-base text-stone-50 mb-1.5 group-hover:text-brass-300 transition-colors">{post.title}</h3>
              <p className="text-xs text-stone-400 leading-relaxed">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
