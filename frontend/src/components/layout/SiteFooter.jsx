import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Divider, PinLogo } from '../brand/index.js';
import './layout.css';

/**
 * Global site footer matching the mockup: diamond divider, navy surface, 4 columns.
 */
export function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer className="wp-site-footer">
      <Divider />
      <div className="wrap wp-foot-grid">
        <div className="wp-foot-brand">
          <Link to="/" className="wp-logo-mark wp-logo-mark--light">
            <PinLogo variant="sand" size={28} />
            <span>
              WayPoint <b>ET</b>
            </span>
          </Link>
          <p>
            {t('footer.tagline', {
              defaultValue:
                'Documents, fees, steps and offices for Ethiopian government services. Prototype with demo data where labelled.',
            })}
          </p>
        </div>

        <div>
          <h4>{t('footer.services', { defaultValue: 'Services' })}</h4>
          <Link to="/service/passport">{t('footer.passport', { defaultValue: 'Passport' })}</Link>
          <Link to="/services">{t('footer.allServices', { defaultValue: 'All services' })}</Link>
        </div>

        <div>
          <h4>{t('footer.plans', { defaultValue: 'Plans' })}</h4>
          <Link to="/plans">{t('footer.comparePlans', { defaultValue: 'Basic and Premium' })}</Link>
          <Link to="/register">{t('nav.register', { defaultValue: 'Create account' })}</Link>
        </div>

        <div>
          <h4>{t('footer.help', { defaultValue: 'Help' })}</h4>
          <Link to="/help">{t('footer.reportError', { defaultValue: 'Report an error' })}</Link>
          <Link to="/help">{t('footer.requestService', { defaultValue: 'Request a service' })}</Link>
          <Link to="/login">{t('nav.login', { defaultValue: 'Log in' })}</Link>
        </div>
      </div>

      <div className="wrap wp-foot-copy">
        <span>
          {t('footer.copyright', {
            defaultValue: '© 2026 WayPoint ET · SECT-4231 course prototype',
          })}
        </span>
        <span>{t('footer.legal', { defaultValue: 'Privacy · Terms' })}</span>
      </div>
    </footer>
  );
}
