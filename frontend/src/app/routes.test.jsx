import { fireEvent, render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, test } from 'vitest';
import i18n from '../i18n/index.js';
import { routes } from './routes.jsx';

const ROUTE_CASES = [
  ['/', 'Home'],
  ['/services', 'Government services'],
  ['/service/passport', 'Service details'],
  ['/plans', 'Choose your plan'],
  ['/help', 'Help us improve'],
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

describe('Frontend placeholder routes and i18n', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
  });

  test.each(ROUTE_CASES)('renders %s with heading "%s"', (initialEntry, heading) => {
    const router = createMemoryRouter(routes, { initialEntries: [initialEntry] });
    render(<RouterProvider router={router} />);

    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
  });

  test('switches language between English and Amharic', () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/services'] });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Government services' }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }));
    expect(screen.getByRole('heading', { level: 1, name: 'የመንግስት አገልግሎቶች' })).toBeInTheDocument();
  });
});
