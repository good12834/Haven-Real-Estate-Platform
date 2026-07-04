import { Link } from 'react-router-dom';
import { ChevronLeft, Calendar } from 'lucide-react';

const posts = [
  { title: 'Top 10 Places to Buy Property in 2025', excerpt: 'Discover the most promising real estate markets for investment and living this year.', image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&q=80', date: 'Jun 15, 2025', category: 'Market Insights' },
  { title: 'How Mortgages Work: A Complete Guide', excerpt: 'Everything you need to know about mortgage rates, types, and the application process.', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80', date: 'Jun 10, 2025', category: 'Finance' },
  { title: 'Real Estate Investment Strategies for 2025', excerpt: 'Smart investment approaches for both new and experienced property investors.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80', date: 'Jun 5, 2025', category: 'Investment' },
  { title: 'Interior Design Tips to Increase Property Value', excerpt: 'Simple design changes that can significantly boost your home resale value.', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80', date: 'May 28, 2025', category: 'Design' },
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="mb-10">
        <Link to="/" className="text-sm text-brass-600 hover:text-brass-700 inline-flex items-center gap-1 mb-4">
          <ChevronLeft size={14} /> Back to home
        </Link>
        <h1 className="font-display text-4xl text-ink-700">Real Estate Blog</h1>
        <p className="text-ink-400 mt-2">Insights, guides, and market trends.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.title} className="rounded-2xl bg-stone-50 border border-stone-200 overflow-hidden hover:border-brass-400 hover:shadow-lg transition-all duration-300">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={post.image} alt={post.title} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-brass-500 mb-2">
                <Calendar size={11} /> {post.date}
              </div>
              <h2 className="font-display text-lg text-ink-700 mb-1.5">{post.title}</h2>
              <p className="text-sm text-ink-400">{post.excerpt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
