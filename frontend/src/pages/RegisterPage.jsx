import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const { t } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account.');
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
          <h1 className="font-display text-2xl text-ink-700 mb-1">{t('register.title')}</h1>
          <p className="text-sm text-ink-400 mb-6">{t('register.subtitle')}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('register.name')}</label>
              <input
                type="text"
                required
                minLength={2}
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('register.email')}</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('register.password')}</label>
              <input
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm outline-none focus:border-brass-400"
              />
              <p className="text-xs text-ink-400 mt-1">At least 8 characters</p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wide text-ink-400 mb-1.5">{t('register.role')}</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: 'user' }))}
                  className={`py-2.5 rounded-lg text-sm border ${form.role === 'user' ? 'bg-ink-700 text-stone-50 border-ink-700' : 'border-stone-300 text-ink-600'}`}
                >
                  Home buyer/renter
                </button>
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: 'agent' }))}
                  className={`py-2.5 rounded-lg text-sm border ${form.role === 'agent' ? 'bg-ink-700 text-stone-50 border-ink-700' : 'border-stone-300 text-ink-600'}`}
                >
                  Real estate agent
                </button>
              </div>
            </div>

            {error && <p className="text-clay-600 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-3 rounded-lg bg-brass-500 hover:bg-brass-600 text-ink-800 font-semibold text-sm transition-colors disabled:opacity-60"
              >
                {busy ? t('register.createAccount') + '…' : t('register.createAccount')}
              </button>
          </form>

          <p className="text-center text-sm text-ink-400 mt-6">
            {t('register.haveAccount')} <Link to="/login" className="text-brass-600 font-medium">{t('register.signIn')}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
