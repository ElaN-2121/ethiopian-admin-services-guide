import { PlaceholderPage } from '../components/ui/PlaceholderPage.jsx';
import { StyleguidePage } from './StyleguidePage.jsx';

// Each page owner replaces only their own route line below.
export const routes = [
  // Public
  { path: '/', element: <PlaceholderPage titleKey="routes.home" path="/" /> },
  { path: '/services', element: <PlaceholderPage titleKey="routes.services" path="/services" /> },
  { path: '/service/:slug', element: <PlaceholderPage titleKey="routes.serviceDetail" path="/service/:slug" /> },
  { path: '/plans', element: <PlaceholderPage titleKey="routes.plans" path="/plans" /> },
  { path: '/help', element: <PlaceholderPage titleKey="routes.help" path="/help" /> },
  { path: '/styleguide', element: <StyleguidePage /> },

  // Auth
  { path: '/login', element: <PlaceholderPage titleKey="routes.login" path="/login" /> },
  { path: '/register', element: <PlaceholderPage titleKey="routes.register" path="/register" /> },

  // User
  { path: '/account', element: <PlaceholderPage titleKey="routes.account" path="/account" area="user" /> },
  { path: '/profile', element: <PlaceholderPage titleKey="routes.profile" path="/profile" area="user" /> },
  { path: '/request', element: <PlaceholderPage titleKey="routes.request" path="/request" area="user" /> },
  { path: '/requests', element: <PlaceholderPage titleKey="routes.requests" path="/requests" area="user" /> },
  { path: '/confirmed', element: <PlaceholderPage titleKey="routes.confirmed" path="/confirmed" area="user" /> },

  // Handler
  { path: '/handler/apply', element: <PlaceholderPage titleKey="routes.handlerApply" path="/handler/apply" area="handler" /> },
  { path: '/handler', element: <PlaceholderPage titleKey="routes.handler" path="/handler" area="handler" /> },
  { path: '/handler/case', element: <PlaceholderPage titleKey="routes.handlerCase" path="/handler/case" area="handler" /> },

  // Admin
  { path: '/admin', element: <PlaceholderPage titleKey="routes.admin" path="/admin" area="admin" /> },
  { path: '/admin/service', element: <PlaceholderPage titleKey="routes.adminService" path="/admin/service" area="admin" /> },
  { path: '/admin/applications', element: <PlaceholderPage titleKey="routes.adminApplications" path="/admin/applications" area="admin" /> },
  { path: '/admin/requests', element: <PlaceholderPage titleKey="routes.adminRequests" path="/admin/requests" area="admin" /> },
  { path: '/admin/moderation', element: <PlaceholderPage titleKey="routes.adminModeration" path="/admin/moderation" area="admin" /> },

  // Fallback
  { path: '*', element: <PlaceholderPage titleKey="routes.notFound" path="*" /> },
];
