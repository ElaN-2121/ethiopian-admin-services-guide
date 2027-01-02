import { useEffect, useRef, useState } from 'react';
import {
  ClipboardList,
  Languages,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Divider, PinLogo } from '../brand/index.js';
import { Button } from '../ui/Button.jsx';
import './layout.css';

const NAV_ITEMS = [
  { to: '/', key: 'nav.home', fallback: 'Home', match: (p) => p === '/' },
  {
    to: '/services',
    key: 'nav.services',
    fallback: 'Services',
    match: (p) => p === '/services' || p.startsWith('/service/'),
  },
  { to: '/plans', key: 'nav.plans', fallback: 'Plans', match: (p) => p === '/plans' },
  { to: '/help', key: 'nav.help', fallback: 'Help', match: (p) => p === '/help' },
];

function getInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

/**
 * Sticky top header matching the WayPoint ET mockup.
 * Supports signed-out buttons, signed-in avatar dropdown, language toggle, and mobile menu.
 */
export function SiteHeader({ user = null, onLogout }) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const avatarRef = useRef(null);

  const isAmharic = (i18n.language || 'en').startsWith('am');

  const toggleLanguage = () => {
    const nextLang = isAmharic ? 'en' : 'am';
    i18n.changeLanguage(nextLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLang;
    }
    try {
      window.localStorage.setItem('wp_lang', nextLang);
    } catch {
      // Ignore storage errors (e.g. restricted browsing modes)
    }
  };

  // Track page scroll for the subtle elevation shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  // Close avatar dropdown on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleClick = (event) => {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  return (
    <header className={['wp-site-header', scrolled && 'wp-site-header--scrolled'].filter(Boolean).join(' ')}>
      <div className="wrap wp-site-header__bar">
        <Link to="/" className="wp-logo-mark">
          <PinLogo variant="navy" size={30} />
          <span>
            WayPoint <b>ET</b>
          </span>
        </Link>

        <nav
          id="main-nav"
          className={['wp-nav', mobileOpen && 'wp-nav--open'].filter(Boolean).join(' ')}
          aria-label={t('nav.mainAria', { defaultValue: 'Main' })}
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                className="wp-nav__link"
                aria-current={active ? 'page' : undefined}
              >
                {t(item.key, { defaultValue: item.fallback })}
              </Link>
            );
          })}

          {!user && mobileOpen && (
            <div className="wp-mobile-auth">
              <Link to="/login" className="wp-nav__link">
                {t('nav.login', { defaultValue: 'Log in' })}
              </Link>
              <Link to="/register" className="wp-nav__link">
                {t('nav.register', { defaultValue: 'Create account' })}
              </Link>
            </div>
          )}
        </nav>

        <span className="wp-site-header__spacer" />

        <div className="wp-site-header__actions">
          <button
            type="button"
            className="wp-header-pill"
            onClick={toggleLanguage}
            aria-label={t('common.switchLanguage', { defaultValue: 'Switch language' })}
          >
            <Languages size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{isAmharic ? 'English' : 'አማርኛ'}</span>
          </button>

          {user ? (
            <div className="wp-avatar-menu" ref={avatarRef}>
              <button
                type="button"
                className="wp-avatar-btn"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={t('nav.accountMenu', { defaultValue: 'Account menu' })}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="wp-avatar-circle" aria-hidden="true">
                  {getInitials(user.name)}
                </span>
                <span className="wp-avatar-name">{user.name}</span>
              </button>

              {menuOpen && (
                <div className="wp-avatar-dropdown" role="menu">
                  <div className="wp-avatar-dropdown__meta">
                    <strong>{user.name}</strong>
                    {user.email && <span>{user.email}</span>}
                  </div>
                  <Link to="/account" role="menuitem" className="wp-avatar-dropdown__item">
                    <User size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('sidebar.user.home', { defaultValue: 'Account' })}</span>
                  </Link>
                  <Link to="/requests" role="menuitem" className="wp-avatar-dropdown__item">
                    <ClipboardList size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('sidebar.user.requests', { defaultValue: 'My requests' })}</span>
                  </Link>
                  <Link to="/profile" role="menuitem" className="wp-avatar-dropdown__item">
                    <User size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('sidebar.user.profile', { defaultValue: 'Profile' })}</span>
                  </Link>
                  {(user.role === 'handler' || user.role === 'admin') && (
                    <Link to="/handler" role="menuitem" className="wp-avatar-dropdown__item">
                      <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>{t('nav.handlerArea', { defaultValue: 'Handler area' })}</span>
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <Link to="/admin" role="menuitem" className="wp-avatar-dropdown__item">
                      <LayoutDashboard size={16} strokeWidth={1.75} aria-hidden="true" />
                      <span>{t('nav.adminArea', { defaultValue: 'Admin' })}</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    role="menuitem"
                    className="wp-avatar-dropdown__item wp-avatar-dropdown__item--danger"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout?.();
                    }}
                  >
                    <LogOut size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('nav.logout', { defaultValue: 'Log out' })}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="wp-header-pill wp-header-login">
                <LogIn size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('nav.login', { defaultValue: 'Log in' })}</span>
              </Link>
              <Button
                to="/register"
                variant="gold"
                className="wp-header-reg"
                icon={<UserPlus size={16} strokeWidth={1.75} aria-hidden="true" />}
              >
                {t('nav.register', { defaultValue: 'Create account' })}
              </Button>
            </>
          )}

          <button
            type="button"
            className="wp-header-pill wp-menu-btn"
            aria-label={t('nav.menu', { defaultValue: 'Menu' })}
            aria-expanded={mobileOpen}
            aria-controls="main-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <Divider />
    </header>
  );
}
