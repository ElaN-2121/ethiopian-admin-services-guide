import { MapPin, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export function PlaceholderPage({ titleKey, path }) {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'am' ? 'en' : 'am';
    i18n.changeLanguage(nextLang);
    document.documentElement.lang = nextLang;
  };

  return (
    <div className="wp-shell">
      <header className="wp-header">
        <Link to="/" className="wp-brand">
          <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>
            WayPoint <strong>ET</strong>
          </span>
        </Link>
        <button
          type="button"
          className="wp-lang-btn"
          onClick={toggleLanguage}
          aria-label={t('common.switchLanguage')}
        >
          <Languages size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{i18n.language === 'am' ? 'English' : 'አማርኛ'}</span>
        </button>
      </header>
      <main id="main" className="wp-main">
        <section className="wp-card">
          <h1>{t(titleKey)}</h1>
          <p className="wp-muted">
            {t('common.placeholderNote')} <code>{path}</code>
          </p>
        </section>
      </main>
    </div>
  );
}
