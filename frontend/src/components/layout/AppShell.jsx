import {
  Briefcase,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  MessageSquare,
  Plus,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { SiteFooter } from './SiteFooter.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import './layout.css';

const SIDEBAR_LINKS = {
  user: [
    { to: '/account', key: 'sidebar.user.home', fallback: 'Home', icon: LayoutDashboard },
    { to: '/services', key: 'sidebar.user.services', fallback: 'Services', icon: LayoutGrid },
    { to: '/requests', key: 'sidebar.user.requests', fallback: 'My requests', icon: ClipboardList },
    { to: '/request', key: 'sidebar.user.request', fallback: 'Get help', icon: Plus },
    { to: '/profile', key: 'sidebar.user.profile', fallback: 'Profile', icon: User },
  ],
  handler: [
    { to: '/handler', key: 'sidebar.handler.home', fallback: 'Home', icon: LayoutDashboard },
    { to: '/handler/case', key: 'sidebar.handler.case', fallback: 'Case details', icon: FileText },
    {
      to: '/handler/apply',
      key: 'sidebar.handler.apply',
      fallback: 'My application',
      icon: ShieldCheck,
    },
  ],
  admin: [
    { to: '/admin', key: 'sidebar.admin.dashboard', fallback: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/service', key: 'sidebar.admin.services', fallback: 'Services', icon: Briefcase },
    {
      to: '/admin/applications',
      key: 'sidebar.admin.applications',
      fallback: 'Handler applications',
      icon: Users,
    },
    {
      to: '/admin/requests',
      key: 'sidebar.admin.requests',
      fallback: 'Requests',
      icon: ClipboardList,
    },
    {
      to: '/admin/moderation',
      key: 'sidebar.admin.moderation',
      fallback: 'Moderation',
      icon: MessageSquare,
    },
  ],
};

/**
 * Shared page shell combining skip link, SiteHeader, optional role sidebar,
 * main content area, and SiteFooter.
 */
export function AppShell({ area, user = null, onLogout, children }) {
  const { t } = useTranslation();
  const location = useLocation();
  const links = area ? SIDEBAR_LINKS[area] : null;

  return (
    <div className="wp-app-root">
      <a className="skip-link" href="#main">
        {t('common.skipToContent', { defaultValue: 'Skip to content' })}
      </a>

      <SiteHeader user={user} onLogout={onLogout} />

      <main id="main" className="wp-app-main">
        {links ? (
          <div className="wp-app-layout">
            <aside className="wp-sidebar">
              <nav aria-label={t(`sidebar.${area}.aria`, { defaultValue: `${area} navigation` })}>
                {links.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="wp-sidebar__link"
                      aria-current={active ? 'page' : undefined}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                      <span>{t(item.key, { defaultValue: item.fallback })}</span>
                    </Link>
                  );
                })}
              </nav>
            </aside>
            <div className="wp-app-content">{children}</div>
          </div>
        ) : (
          children
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
