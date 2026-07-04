import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, Menu, X, Heart, LayoutDashboard, LogOut, User as UserIcon, Bell, Moon, Sun, Palette, Search, ChevronDown, Building2, Newspaper, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

const THEMES = [
  { name: 'dark', label: 'Dark', bg: '#0C1117', icon: Moon },
  { name: 'darker', label: 'Darker', bg: '#131A23', icon: Palette },
  { name: 'light', label: 'Light', bg: '#FBFAF7', icon: Sun },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [themeIndex, setThemeIndex] = useState(() => {
    const saved = localStorage.getItem('theme');
    const idx = THEMES.findIndex((t) => t.name === saved);
    return idx >= 0 ? idx : 0;
  });
  const megaRef = useRef(null);
  const navigate = useNavigate();

  const currentTheme = THEMES[themeIndex];

  useEffect(() => {
    const theme = THEMES[themeIndex];
    document.documentElement.setAttribute('data-theme', theme.name);
    document.documentElement.style.setProperty('--app-bg', theme.bg);
    localStorage.setItem('theme', theme.name);
  }, [themeIndex]);

  useEffect(() => {
    const handleClick = (e) => { if (megaRef.current && !megaRef.current.contains(e.target)) setMegaOpen(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate('/');
  };

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  const ThemeIcon = currentTheme.icon;

  const textColor = (color) => ({ color: `var(${color})` });

  return (
    <header
      className="sticky top-0 z-50 bg-[var(--app-bg)]/85 backdrop-blur-md border-b border-brass-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
      style={{ backgroundColor: 'color-mix(in srgb, var(--app-bg) 85%, transparent)' }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-brass-500 to-brass-600 text-ink-900 group-hover:rotate-6 transition-transform shadow-[0_0_15px_rgba(184,134,46,0.3)]">
              <Building2 size={16} strokeWidth={2.5} />
            </span>
            <span className="font-display text-2xl font-bold tracking-wider transition-all duration-300"
              style={{ color: 'var(--text-primary)' }}>
              Haven
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <div className="relative" ref={megaRef}>
              <button
                onClick={() => setMegaOpen((v) => !v)}
                className="flex items-center gap-1 text-sm font-medium tracking-wide transition-colors"
                style={{ color: 'var(--text-nav)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--text-nav-hover)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-nav)'}
              >
                {t('nav.properties')} <ChevronDown size={14} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
              </button>
              {megaOpen && (
                <div className="absolute top-full mt-2 -left-4 w-64 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border py-3 animate-in fade-in slide-in-from-top-2 duration-300 z-50"
                  style={{ backgroundColor: 'var(--surface-bg)', borderColor: 'var(--surface-border)' }}>
                  <Link to="/listings" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <Home size={16} className="text-brass-500" /> {t('nav.buyListings')}
                  </Link>
                  <Link to="/listings?listingType=rent" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <Building2 size={16} className="text-brass-500" /> {t('nav.rentListings')}
                  </Link>
                  <Link to="/listings?propertyType=commercial" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <Building2 size={16} className="text-brass-500" /> {t('nav.commercial')}
                  </Link>
                  <div className="my-2" style={{ borderTop: '1px solid var(--surface-border)' }} />
                  <Link to="/agents" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <UserIcon size={16} className="text-brass-500" /> {t('nav.agents')}
                  </Link>
                  <Link to="/blog" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <Newspaper size={16} className="text-brass-500" /> {t('nav.blog')}
                  </Link>
                  <Link to="/about" onClick={() => setMegaOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={(e) => { e.target.style.color = '#B8862E'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                    onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                    <Info size={16} className="text-brass-500" /> {t('nav.about')}
                  </Link>
                </div>
              )}
            </div>
            {user && user.role === 'admin' && (
              <NavLink to="/admin" className="text-sm font-medium tracking-wide transition-colors"
                style={({ isActive }) => ({ color: isActive ? '#CBA153' : 'var(--text-nav)' })}
                onMouseEnter={(e) => e.target.style.color = 'var(--text-nav-hover)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-nav)'}>Admin</NavLink>
            )}
            {user && (user.role === 'agent' || user.role === 'admin') && (
              <NavLink to="/dashboard" className="text-sm font-medium tracking-wide transition-colors"
                style={({ isActive }) => ({ color: isActive ? '#CBA153' : 'var(--text-nav)' })}
                onMouseEnter={(e) => e.target.style.color = 'var(--text-nav-hover)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-nav)'}>Dashboard</NavLink>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={cycleTheme}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors relative group"
              style={{ backgroundColor: 'color-mix(in srgb, var(--text-muted) 20%, transparent)', color: 'var(--text-nav)' }}
              aria-label={t('nav.themeLabel', { theme: currentTheme.label })}
              title={t('nav.themeLabel', { theme: currentTheme.label })}
            >
              <ThemeIcon size={15} />
              <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-mono text-brass-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {currentTheme.label}
              </span>
            </button>

            {user && (
              <Link to="/favorites"
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: 'color-mix(in srgb, var(--text-muted) 20%, transparent)', color: 'var(--text-nav)' }}
                aria-label={t('nav.savedHomes')}>
                <Heart size={15} />
              </Link>
            )}

            <LanguageSwitcher />

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 text-sm transition-colors ml-2"
                  style={{ color: 'var(--text-primary)' }}
                  onMouseEnter={(e) => e.target.style.color = '#CBA153'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-primary)'}
                >
                  <span className="w-8 h-8 rounded-full bg-brass-500 text-ink-950 flex items-center justify-center text-xs font-mono font-bold uppercase shadow-[0_0_10px_rgba(184,134,46,0.3)]">
                    {user.name?.[0] || 'U'}
                  </span>
                  <span className="hidden lg:inline font-medium">{user.name?.split(' ')[0]}</span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-lg shadow-xl border py-2 z-50"
                    style={{ backgroundColor: 'var(--surface-bg)', borderColor: 'var(--surface-border)' }}>
                    <Link to="/favorites" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm transition-colors"
                      style={{ color: 'var(--text-secondary)' }}
                      onMouseEnter={(e) => { e.target.style.color = '#CBA153'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                      onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                      <Heart size={15} className="text-brass-500" /> {t('nav.savedHomes')}
                    </Link>
                    <Link to="/inquiries" onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm transition-colors"
                      style={{ color: 'var(--text-secondary)' }}
                      onMouseEnter={(e) => { e.target.style.color = '#CBA153'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                      onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                      <UserIcon size={15} className="text-brass-500" /> {t('nav.myInquiries')}
                    </Link>
                    {(user.role === 'agent' || user.role === 'admin') && (
                      <Link to="/dashboard" onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm transition-colors"
                        style={{ color: 'var(--text-secondary)' }}
                        onMouseEnter={(e) => { e.target.style.color = '#CBA153'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                        onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}>
                        <LayoutDashboard size={15} className="text-brass-500" /> {t('nav.dashboard')}
                      </Link>
                    )}
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm transition-colors text-left"
                      style={{ color: '#A64B3D', borderTop: '1px solid var(--surface-border)', marginTop: '8px', paddingTop: '8px' }}
                      onMouseEnter={(e) => { e.target.style.color = '#8A3B2F'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
                      onMouseLeave={(e) => { e.target.style.color = '#A64B3D'; e.target.style.backgroundColor = 'transparent'; }}>
                      <LogOut size={15} /> {t('nav.signOut')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login"
                  className="text-sm font-medium px-3 py-1.5 transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={(e) => e.target.style.color = '#CBA153'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                  {t('nav.signIn')}
                </Link>
                <Link to="/register"
                  className="text-sm font-medium bg-gradient-to-r from-brass-600 to-brass-400 hover:from-brass-500 hover:to-brass-300 text-ink-950 px-4 py-2 rounded-lg transition-all shadow-[0_4px_15px_rgba(184,134,46,0.3)]">
                  {t('nav.getStarted')}
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ color: 'var(--text-primary)' }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t px-5 py-4 flex flex-col gap-4 backdrop-blur-xl"
          style={{ backgroundColor: 'var(--surface-bg)', borderColor: 'color-mix(in srgb, var(--text-muted) 40%, transparent)' }}>
          <Link to="/listings" onClick={() => setOpen(false)} className="text-sm"
            style={{ color: 'var(--text-primary)' }}>{t('nav.properties')}</Link>
          {user ? (
            <>
              <Link to="/favorites" onClick={() => setOpen(false)} className="text-sm"
                style={{ color: 'var(--text-primary)' }}>{t('nav.savedHomes')}</Link>
              <Link to="/inquiries" onClick={() => setOpen(false)} className="text-sm"
                style={{ color: 'var(--text-primary)' }}>{t('nav.myInquiries')}</Link>
              {(user.role === 'agent' || user.role === 'admin') && (
                <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm"
                  style={{ color: 'var(--text-primary)' }}>{t('nav.dashboard')}</Link>
              )}
              <button onClick={handleLogout} className="text-sm text-left"
                style={{ color: '#A64B3D' }}>{t('nav.signOut')}</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm"
                style={{ color: 'var(--text-primary)' }}>{t('nav.signIn')}</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="text-sm"
                style={{ color: '#CBA153' }}>{t('nav.getStarted')}</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}