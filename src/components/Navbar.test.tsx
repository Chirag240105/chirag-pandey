import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/content';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders brand link, desktop nav links, and resume CTA', () => {
    render(<Navbar activeSection="about" onNavigate={vi.fn()} />);

    expect(screen.getByRole('link', { name: PERSONAL_INFO.fullName })).toBeInTheDocument();
    for (const item of NAV_ITEMS) {
      expect(screen.getByRole('link', { name: item.label })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      PERSONAL_INFO.resumeUrl
    );
  });

  it('calls onNavigate with the clicked section id', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<Navbar activeSection="hero" onNavigate={onNavigate} />);

    await user.click(screen.getByRole('link', { name: 'Projects' }));
    expect(onNavigate).toHaveBeenCalledWith('projects');
  });

  it('toggles mobile navigation drawer and closes on link selection', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(<Navbar activeSection="skills" onNavigate={onNavigate} />);

    const toggleButton = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    // Open mobile drawer and verify accessibility state updates.
    await user.click(toggleButton);
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();

    // Desktop and mobile nav both render a "Contact" link; the last one is inside the mobile drawer.
    const mobileLinks = screen.getAllByRole('link', { name: 'Contact' });
    await user.click(mobileLinks[mobileLinks.length - 1]);

    // Selecting a mobile link should trigger navigation and close the drawer automatically.
    expect(onNavigate).toHaveBeenCalledWith('contact');
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });
});
