import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
      <div className="relative w-full max-w-md mb-8">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
          alt="Modern luxury home"
          className="w-full h-64 object-cover rounded-2xl shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent rounded-2xl" />
      </div>
      <p className="font-mono text-brass-500 text-sm mb-2">Lot 404</p>
      <h1 className="font-display text-4xl text-ink-700 mb-3">{t('notFound.title')}</h1>
      <p className="text-ink-400 mb-6">{t('notFound.message')}</p>
      <Link to="/" className="px-6 py-3 rounded-lg bg-ink-700 text-stone-50 font-medium text-sm">
        {t('notFound.goHome')}
      </Link>
    </div>
  );
}
