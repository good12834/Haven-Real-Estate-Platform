import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Eye, Heart, MessageSquare, Trash2, Pencil, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getAgentListings, deleteProperty, getReceivedInquiries, updateInquiry } from '../api/endpoints';
import { formatPrice, timeAgo, capitalize } from '../utils/format';
import PropertyForm from '../components/PropertyForm';

export default function DashboardPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState('listings');
  const [listings, setListings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadListings = () => getAgentListings(user._id).then((res) => setListings(res.data.data.properties));
  const loadInquiries = () => getReceivedInquiries().then((res) => setInquiries(res.data.data.inquiries));

  useEffect(() => {
    setLoading(true);
    Promise.all([loadListings(), loadInquiries()]).finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this listing? This cannot be undone.')) return;
    await deleteProperty(id);
    setListings((l) => l.filter((p) => p._id !== id));
  };

  const handleSaved = (property) => {
    setListings((l) => {
      const exists = l.some((p) => p._id === property._id);
      return exists ? l.map((p) => (p._id === property._id ? property : p)) : [property, ...l];
    });
    setShowForm(false);
    setEditing(null);
  };

  const handleInquiryStatus = async (id, status) => {
    const res = await updateInquiry(id, { status });
    setInquiries((list) => list.map((i) => (i._id === id ? res.data.data.inquiry : i)));
  };

  const stats = {
    total: listings.length,
    active: listings.filter((p) => p.status === 'active').length,
    views: listings.reduce((s, p) => s + (p.views || 0), 0),
    newInquiries: inquiries.filter((i) => i.status === 'new').length,
  };

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl text-ink-700">Agent dashboard</h1>
          <p className="text-sm text-ink-400">Welcome back, {user.name.split(' ')[0]}</p>
        </div>
        {tab === 'listings' && !showForm && (
          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brass-500 hover:bg-brass-600 text-ink-800 font-medium text-sm"
          >
            <Plus size={16} /> New listing
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total listings', value: stats.total },
          { label: 'Active', value: stats.active },
          { label: 'Total views', value: stats.views },
          { label: 'New inquiries', value: stats.newInquiries },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-xl border border-stone-200">
            <p className="font-display text-2xl text-ink-700">{s.value}</p>
            <p className="text-xs text-ink-400 font-mono uppercase tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-6 border-b border-stone-200 mb-6">
        {['listings', 'inquiries'].map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setShowForm(false); }}
            className={`pb-3 text-sm font-medium capitalize border-b-2 transition-colors ${
              tab === t ? 'border-brass-500 text-ink-700' : 'border-transparent text-ink-400'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {showForm ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-ink-700">{editing ? 'Edit listing' : 'New listing'}</h2>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-ink-400 hover:text-ink-600">
              <X size={20} />
            </button>
          </div>
          <PropertyForm initial={editing} onSaved={handleSaved} onCancel={() => { setShowForm(false); setEditing(null); }} />
        </div>
      ) : loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-20 rounded-xl bg-stone-200 animate-pulse" />)}
        </div>
      ) : tab === 'listings' ? (
        listings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ink-400 mb-3">You haven't published any listings yet.</p>
            <button onClick={() => setShowForm(true)} className="text-brass-600 font-medium text-sm">Create your first listing →</button>
          </div>
        ) : (
          <div className="space-y-3">
            {listings.map((p) => (
              <div key={p._id} className="flex items-center gap-4 p-4 rounded-xl border border-stone-200">
                <img src={p.images?.[0]?.url} alt={p.title} className="w-16 h-16 rounded-lg object-cover bg-ink-100 shrink-0" />
                <div className="flex-1 min-w-0">
                  <Link to={`/property/${p.slug}`} className="font-medium text-ink-700 hover:text-brass-600 truncate block">{p.title}</Link>
                  <p className="text-sm text-ink-400 font-mono">{formatPrice(p.price.amount, p.listingType, p.price.period)}</p>
                </div>
                <div className="hidden md:flex items-center gap-4 text-xs text-ink-400 font-mono">
                  <span className="flex items-center gap-1"><Eye size={13} /> {p.views}</span>
                  <span className="flex items-center gap-1"><Heart size={13} /> {p.favoritesCount}</span>
                  <span className="flex items-center gap-1"><MessageSquare size={13} /> {p.inquiriesCount}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-mono capitalize ${p.status === 'active' ? 'bg-sage-500/10 text-sage-600' : 'bg-ink-100 text-ink-500'}`}>
                  {p.status}
                </span>
                <button onClick={() => { setEditing(p); setShowForm(true); }} className="p-2 text-ink-400 hover:text-brass-600"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(p._id)} className="p-2 text-ink-400 hover:text-clay-600"><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        )
      ) : inquiries.length === 0 ? (
        <div className="text-center py-20 text-ink-400">No inquiries received yet.</div>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <div key={inq._id} className="p-4 rounded-xl border border-stone-200">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="font-medium text-ink-700">{inq.user?.name} <span className="text-ink-400 font-normal">on</span> {inq.property?.title}</p>
                  <p className="text-xs text-ink-400">{inq.user?.email} · {capitalize(inq.type)} · {timeAgo(inq.createdAt)}</p>
                </div>
                <select
                  value={inq.status}
                  onChange={(e) => handleInquiryStatus(inq._id, e.target.value)}
                  className="text-xs px-2 py-1.5 rounded-lg border border-stone-300 font-mono"
                >
                  {['new', 'contacted', 'scheduled', 'completed', 'declined', 'cancelled'].map((s) => (
                    <option key={s} value={s}>{capitalize(s)}</option>
                  ))}
                </select>
              </div>
              <p className="text-sm text-ink-500">{inq.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
