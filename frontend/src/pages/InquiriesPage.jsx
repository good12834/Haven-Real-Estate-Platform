import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { getMyInquiries } from '../api/endpoints';
import { timeAgo, capitalize } from '../utils/format';

const STATUS_STYLES = {
  new: 'bg-brass-50 text-brass-700',
  contacted: 'bg-ink-100 text-ink-600',
  scheduled: 'bg-sage-500/10 text-sage-600',
  completed: 'bg-sage-500/10 text-sage-600',
  declined: 'bg-clay-500/10 text-clay-600',
  cancelled: 'bg-clay-500/10 text-clay-600',
};

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyInquiries()
      .then((res) => setInquiries(res.data.data.inquiries))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-5 lg:px-8 py-10">
      <h1 className="font-display text-3xl text-ink-700 mb-8">My inquiries</h1>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-stone-200 animate-pulse" />
          ))}
        </div>
      ) : inquiries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <MessageSquare size={40} className="text-ink-300 mb-4" />
          <h3 className="font-display text-xl text-ink-600 mb-1">No inquiries yet</h3>
          <p className="text-sm text-ink-400 mb-4">Contact an agent from a property page to get started.</p>
          <Link to="/listings" className="text-brass-600 font-medium text-sm">Browse listings →</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq._id} className="flex gap-4 p-4 rounded-xl border border-stone-200">
              <img
                src={inq.property?.images?.[0]?.url}
                alt={inq.property?.title}
                className="w-20 h-20 rounded-lg object-cover bg-ink-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link to={`/property/${inq.property?.slug}`} className="font-medium text-ink-700 truncate hover:text-brass-600">
                    {inq.property?.title}
                  </Link>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono shrink-0 ${STATUS_STYLES[inq.status] || 'bg-ink-100 text-ink-600'}`}>
                    {capitalize(inq.status)}
                  </span>
                </div>
                <p className="text-xs text-ink-400 mb-1">{capitalize(inq.type)} · {timeAgo(inq.createdAt)}</p>
                <p className="text-sm text-ink-500 line-clamp-2">{inq.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
