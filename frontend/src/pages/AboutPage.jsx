 import { Link } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Landmark, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <Link to="/" className="text-sm text-brass-600 hover:text-brass-700 inline-flex items-center gap-1 mb-6">
        <ChevronLeft size={14} /> Back to home
      </Link>
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl text-ink-700 mb-4">{t('aboutPage.title')}</h1>
        <p className="text-lg text-ink-400 mb-10 leading-relaxed">
          {t('aboutPage.subtitle')}
        </p>
      </div>
    </div>
  );
}
