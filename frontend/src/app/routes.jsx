import { PlaceholderPage } from '../components/ui/PlaceholderPage.jsx';

// Each page owner replaces only their own route line below.
export const routes = [
  // Public
  { path: '/', element: <PlaceholderPage titleKey="routes.home" path="/" /> },
  { path: '/services', element: <PlaceholderPage titleKey="routes.services" path="/services" /> },
  {
    path: '/service/:slug',
    element: <PlaceholderPage titleKey="routes.serviceDetail" path="/service/:slug" />,
  },
  { path: '/plans', element: <PlaceholderPage titleKey="routes.plans" path="/plans" /> },
  { path: '/help', element: <PlaceholderPage titleKey="routes.help" path="/help" /> },

  // Auth
  { path: '/login', element: <PlaceholderPage titleKey="routes.login" path="/login" /> },
  { path: '/register', element: <PlaceholderPage titleKey="routes.register" path="/register" /> },

  // User
  { path: '/account', element: <PlaceholderPage titleKey="routes.account" path="/account" /> },
  { path: '/profile', element: <PlaceholderPage titleKey="routes.profile" path="/profile" /> },
  { path: '/request', element: <PlaceholderPage titleKey="routes.request" path="/request" /> },
  { path: '/requests', element: <PlaceholderPage titleKey="routes.requests" path="/requests" /> },
  {
    path: '/confirmed',
    element: <PlaceholderPage titleKey="routes.confirmed" path="/confirmed" />,
  },

  // Handler
  {
    path: '/handler/apply',
    element: <PlaceholderPage titleKey="routes.handlerApply" path="/handler/apply" />,
  },
  { path: '/handler', element: <PlaceholderPage titleKey="routes.handler" path="/handler" /> },
  {
    path: '/handler/case',
    element: <PlaceholderPage titleKey="routes.handlerCase" path="/handler/case" />,
  },

  // Admin
  { path: '/admin', element: <PlaceholderPage titleKey="routes.admin" path="/admin" /> },
  {
    path: '/admin/service',
    element: <PlaceholderPage titleKey="routes.adminService" path="/admin/service" />,
  },
  {
    path: '/admin/applications',
    element: <PlaceholderPage titleKey="routes.adminApplications" path="/admin/applications" />,
  },
  {
    path: '/admin/requests',
    element: <PlaceholderPage titleKey="routes.adminRequests" path="/admin/requests" />,
  },
  {
    path: '/admin/moderation',
    element: <PlaceholderPage titleKey="routes.adminModeration" path="/admin/moderation" />,
  },

  // Fallback
  { path: '*', element: <PlaceholderPage titleKey="routes.notFound" path="*" /> },
];
