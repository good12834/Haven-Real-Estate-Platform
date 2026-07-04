import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'he', label: 'עברית', dir: 'rtl' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
  { code: 'zh', label: '中文', dir: 'ltr' },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    const lang = LANGUAGES.find((l) => l.code === code);
    if (lang) {
      document.documentElement.dir = lang.dir;
      document.documentElement.lang = code;
    }
  };

  return (
    <div className="relative group">
      <button
        className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        style={{ backgroundColor: 'color-mix(in srgb, var(--text-muted) 20%, transparent)', color: 'var(--text-nav)' }}
        aria-label={t('language.select')}
        title={t('language.select')}
      >
        <Globe size={15} />
      </button>
      <div className="absolute right-0 mt-2 w-40 rounded-lg shadow-xl border py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50"
        style={{ backgroundColor: 'var(--surface-bg)', borderColor: 'var(--surface-border)' }}>
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            className="w-full text-left px-4 py-2 text-sm transition-colors"
            style={{ color: i18n.language === lang.code ? '#CBA153' : 'var(--text-secondary)' }}
            onMouseEnter={(e) => { e.target.style.color = '#CBA153'; e.target.style.backgroundColor = 'rgba(27,36,48,0.5)'; }}
            onMouseLeave={(e) => { e.target.style.color = i18n.language === lang.code ? '#CBA153' : 'var(--text-secondary)'; e.target.style.backgroundColor = 'transparent'; }}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}