import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import '../../i18n/index.js';
import { Divider, EthiopiaMap, PinLogo } from '../brand/index.js';
import { Breadcrumb, SiteFooter, SiteHeader } from './index.js';

describe('Brand and layout components', () => {
  test('PinLogo renders navy and sand variants', () => {
    const { container } = render(
      <>
        <PinLogo variant="navy" />
        <PinLogo variant="sand" />
        <Divider />
      </>,
    );

    const paths = container.querySelectorAll('svg path:first-child');
    expect(paths[0]).toHaveAttribute('fill', '#0F1E3F');
    expect(paths[1]).toHaveAttribute('fill', '#CFAA7F');
    expect(container.querySelector('.wp-tibeb')).toBeInTheDocument();
  });

  test('EthiopiaMap generates unique SVG gradient IDs per instance', () => {
    const { container } = render(
      <>
        <EthiopiaMap />
        <EthiopiaMap showRoute />
      </>,
    );

    const gradients = [...container.querySelectorAll('radialGradient')].map((g) => g.id);
    expect(gradients).toHaveLength(2);
    expect(gradients[0]).not.toBe(gradients[1]);
  });

  test('SiteHeader renders signed-out controls and toggles mobile menu', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <SiteHeader />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Create account' })).toBeInTheDocument();
    const menuBtn = screen.getByRole('button', { name: 'Menu' });
    expect(menuBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menuBtn);
    expect(menuBtn).toHaveAttribute('aria-expanded', 'true');
  });

  test('SiteHeader renders signed-in avatar menu and handles Escape + logout', () => {
    const onLogout = vi.fn();
    render(
      <MemoryRouter initialEntries={['/account']}>
        <SiteHeader
          user={{ name: 'Abebe Kebede', email: 'abebe@example.com', role: 'admin' }}
          onLogout={onLogout}
        />
      </MemoryRouter>,
    );

    const avatarBtn = screen.getByRole('button', { name: 'Account menu' });
    fireEvent.click(avatarBtn);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Admin' })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.click(avatarBtn);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Log out' }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });

  test('SiteFooter and Breadcrumb render semantic landmarks', () => {
    render(
      <MemoryRouter>
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Plans' }]} />
        <SiteFooter />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByText('Plans', { selector: '[aria-current="page"]' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
