import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function LoginPage() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(form.email, form.password);
      navigate(location.state?.from?.pathname || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not sign in. Please check your details.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-5 py-16 bg-stone-100">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brass-500 text-ink-800">
            <Home size={16} strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl text-ink-700">Haven</span>
        </Link>

        <div className="bg-stone-50 rounded-2xl border border-stone-200 p-8">
          <h1 className="font-display text-2xl text-ink-700 mb-1">{t('login.title')}</h1>
          <p className="text-sm text-ink-400 mb-6">{t('login.subtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('login.email')}</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('login.password')}</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
              />
            </div>

            {error && <p className="text-clay-600 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3 rounded-lg bg-ink-700 hover:bg-ink-800 text-stone-50 font-medium text-sm transition-colors disabled:opacity-60"
            >
              {busy ? t('login.signIn') + '…' : t('login.signIn')}
            </button>
          </form>

          <p className="text-center text-sm text-ink-400 mt-6">
            {t('login.noAccount')} <Link to="/register" className="text-brass-600 font-medium">{t('login.createOne')}</Link>
          </p>
        </div>

        <p className="text-center text-xs text-ink-400 mt-6 font-mono">
          Demo: sarah@realestate.com / password123 (agent) · alex@example.com / password123 (buyer)
        </p>
      </div>
    </div>
  );
}
