import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PERSONAL_INFO } from '../data/content';
import { Contact } from './Contact';

describe('Contact section', () => {
  it('validates name, email, and message before submitting', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    const submitBtn = screen.getByRole('button', { name: /Send message/i });

    // 1. Reject missing or too-short name.
    await user.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your name.');

    // 2. Reject invalid email format; `selector: 'input'` disambiguates from the Email social icon link.
    await user.type(screen.getByLabelText('Name'), 'Alex');
    await user.type(screen.getByLabelText('Email', { selector: 'input' }), 'invalid-email');
    await user.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.');

    // 3. Reject messages shorter than 10 characters.
    await user.clear(screen.getByLabelText('Email', { selector: 'input' }));
    await user.type(screen.getByLabelText('Email', { selector: 'input' }), 'alex@example.com');
    await user.type(screen.getByLabelText('Message'), 'Hi');
    await user.click(submitBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please write a brief message (at least 10 characters).'
    );
  });

  it('copies email address to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<Contact />);
    await user.click(screen.getByRole('button', { name: 'Copy email address' }));

    expect(writeText).toHaveBeenCalledWith(PERSONAL_INFO.email);
  });

  it('shows confirmation state after valid form submission', async () => {
    const user = userEvent.setup();

    // Stub window.location so assigning a mailto: URL does not trigger a jsdom navigation error.
    const originalLocation = window.location;
    const mockLocation = { href: '' };
    Object.defineProperty(window, 'location', {
      configurable: true,
      writable: true,
      value: mockLocation,
    });

    try {
      render(<Contact />);

      await user.type(screen.getByLabelText('Name'), 'Alex Rivera');
      await user.type(screen.getByLabelText('Email', { selector: 'input' }), 'alex@example.com');
      await user.type(
        screen.getByLabelText('Message'),
        'Interested in discussing a Software Engineering internship.'
      );
      await user.click(screen.getByRole('button', { name: /Send message/i }));

      expect(await screen.findByText('Message ready to send')).toBeInTheDocument();
      expect(mockLocation.href).toContain(`mailto:${PERSONAL_INFO.email}`);
    } finally {
      // Always restore the original window.location object so subsequent tests are unaffected.
      Object.defineProperty(window, 'location', {
        configurable: true,
        writable: true,
        value: originalLocation,
      });
    }
  });
});
