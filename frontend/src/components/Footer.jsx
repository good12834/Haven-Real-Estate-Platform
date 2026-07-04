import { Link } from 'react-router-dom';
import { Home, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-800 text-stone-200">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-brass-500 text-ink-800">
                <Home size={14} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg text-stone-50">Haven</span>
            </Link>
            <p className="text-sm text-ink-300 max-w-xs leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-ink-600 flex items-center justify-center hover:bg-brass-500/20 hover:text-brass-400 transition-colors" aria-label="Facebook"><Facebook size={15} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-ink-600 flex items-center justify-center hover:bg-brass-500/20 hover:text-brass-400 transition-colors" aria-label="Instagram"><Instagram size={15} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-ink-600 flex items-center justify-center hover:bg-brass-500/20 hover:text-brass-400 transition-colors" aria-label="LinkedIn"><Linkedin size={15} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-ink-600 flex items-center justify-center hover:bg-brass-500/20 hover:text-brass-400 transition-colors" aria-label="YouTube"><Youtube size={15} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li><Link to="/about" className="hover:text-stone-50 transition-colors">{t('footer.about')}</Link></li>
              <li><Link to="/blog" className="hover:text-stone-50 transition-colors">{t('footer.blog')}</Link></li>
              <li><Link to="/agents" className="hover:text-stone-50 transition-colors">{t('footer.agents')}</Link></li>
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.careers')}</Link></li>
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-4">{t('footer.properties')}</h4>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li><Link to="/listings" className="hover:text-stone-50 transition-colors">{t('footer.buy')}</Link></li>
              <li><Link to="/listings?listingType=rent" className="hover:text-stone-50 transition-colors">{t('footer.rent')}</Link></li>
              <li><Link to="/listings?listingType=rent" className="hover:text-stone-50 transition-colors">{t('footer.commercial')}</Link></li>
              <li><Link to="/listings?isFeatured=true" className="hover:text-stone-50 transition-colors">{t('footer.featured')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.helpCenter')}</Link></li>
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.termsOfService')}</Link></li>
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.privacyPolicy')}</Link></li>
              <li><Link to="/" className="hover:text-stone-50 transition-colors">{t('footer.cookiePolicy')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-brass-400 mb-4">{t('footer.account')}</h4>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li><Link to="/login" className="hover:text-stone-50 transition-colors">{t('footer.signIn')}</Link></li>
              <li><Link to="/register" className="hover:text-stone-50 transition-colors">{t('footer.createAccount')}</Link></li>
              <li><Link to="/dashboard" className="hover:text-stone-50 transition-colors">{t('footer.agentDashboard')}</Link></li>
              <li><Link to="/favorites" className="hover:text-stone-50 transition-colors">{t('footer.savedHomes')}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-600 py-5 text-center text-xs text-ink-400 font-mono">
        &copy; {year} {t('footer.copyright', { year })}
      </div>
    </footer>
  );
}
