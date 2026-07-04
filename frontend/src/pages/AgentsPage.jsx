import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function AgentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="text-center">
        <h1 className="font-display text-4xl text-ink-700 mb-4">Our Agents</h1>
        <p className="text-ink-400 max-w-md mx-auto mb-8">Meet our trusted real estate professionals.</p>
        <Link to="/" className="text-sm text-brass-600 hover:text-brass-700 inline-flex items-center gap-1">
          <ChevronLeft size={14} /> Back to home
        </Link>
      </div>
    </div>
  );
}
