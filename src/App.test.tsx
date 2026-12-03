import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { FEATURED_PROJECTS, PERSONAL_INFO } from './data/content';

// End-to-end component wiring check inside jsdom: verifies sections mount and modal state works.
describe('App integration', () => {
  it('renders core portfolio sections and opens a project case study modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Verify primary anchor landmarks exist for Navbar and FloatingDock scrolling.
    expect(document.querySelector('#hero')).toBeInTheDocument();
    expect(document.querySelector('#about')).toBeInTheDocument();
    expect(document.querySelector('#skills')).toBeInTheDocument();
    expect(document.querySelector('#projects')).toBeInTheDocument();
    expect(document.querySelector('#contact')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: PERSONAL_INFO.fullName })).toBeInTheDocument();

    // Clicking a featured project card should open its CaseStudyModal and Escape should dismiss it.
    const firstProject = FEATURED_PROJECTS[0];
    await user.click(screen.getByRole('heading', { name: firstProject.title }));

    const dialog = await screen.findByRole('dialog', { name: firstProject.title });
    expect(dialog).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: firstProject.title })).not.toBeInTheDocument();
  });
});
