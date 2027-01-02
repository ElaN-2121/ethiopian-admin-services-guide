import { fireEvent, render, screen, within } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, test } from 'vitest';
import i18n, { STORAGE_KEY } from '../i18n/index.js';
import { routes } from './routes.jsx';

const ROUTE_CASES = [
  ['/', 'Home'],
  ['/services', 'Government services'],
  ['/service/passport', 'Service details'],
  ['/plans', 'Choose your plan'],
  ['/help', 'Help us improve'],
  ['/styleguide', 'Design system styleguide'],
  ['/login', 'Log in'],
  ['/register', 'Create account'],
  ['/account', 'Account home'],
  ['/profile', 'My profile'],
  ['/request', 'Get a helping hand'],
  ['/requests', 'My requests'],
  ['/confirmed', 'All set'],
  ['/handler/apply', 'Become a case handler'],
  ['/handler', 'Case handler home'],
  ['/handler/case', 'Case details'],
  ['/admin', 'Admin dashboard'],
  ['/admin/service', 'Add or edit service'],
  ['/admin/applications', 'Handler applications'],
  ['/admin/requests', 'Request management'],
  ['/admin/moderation', 'Ratings and comments'],
  ['/non-existent-path', 'Page not found'],
];

const HEADER_ACTIVE_CASES = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/service/passport', 'Services'],
  ['/plans', 'Plans'],
  ['/help', 'Help'],
];

const SIDEBAR_ACTIVE_CASES = [
  ['/account', 'Account navigation', 'Home'],
  ['/requests', 'Account navigation', 'My requests'],
  ['/handler', 'Handler navigation', 'Home'],
  ['/handler/case', 'Handler navigation', 'Case details'],
  ['/admin', 'Admin navigation', 'Dashboard'],
  ['/admin/moderation', 'Admin navigation', 'Moderation'],
];

describe('Frontend routes, active nav states, and i18n', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  test.each(ROUTE_CASES)('renders %s with heading "%s"', (initialEntry, heading) => {
    const router = createMemoryRouter(routes, { initialEntries: [initialEntry] });
    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  test.each(HEADER_ACTIVE_CASES)('marks "%s" nav link active on %s', (path, label) => {
    const router = createMemoryRouter(routes, { initialEntries: [path] });
    render(<RouterProvider router={router} />);

    const mainNav = screen.getByRole('navigation', { name: 'Main' });
    const activeLink = within(mainNav).getByRole('link', { name: label });
    expect(activeLink).toHaveAttribute('aria-current', 'page');
  });

  test.each(SIDEBAR_ACTIVE_CASES)(
    'marks sidebar link active on %s (%s -> %s)',
    (path, navName, linkLabel) => {
      const router = createMemoryRouter(routes, { initialEntries: [path] });
      render(<RouterProvider router={router} />);

      const sidebarNav = screen.getByRole('navigation', { name: navName });
      expect(within(sidebarNav).getByRole('link', { name: linkLabel })).toHaveAttribute(
        'aria-current',
        'page',
      );
    },
  );

  test('switches language between English and Amharic and persists to localStorage', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/services'] });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Government services' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }));
    expect(screen.getByRole('heading', { level: 1, name: 'የመንግስት አገልግሎቶች' })).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('am');
    expect(document.documentElement.lang).toBe('am');
  });
});
