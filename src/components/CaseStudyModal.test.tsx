import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CaseStudyModal, ModalProjectData } from './CaseStudyModal';

// Minimal fixture mirroring a featured/compact project's case study structure.
const sampleProject: ModalProjectData = {
  slug: 'sample-api',
  title: 'Sample Resilient API',
  subtitle: '2026 · Backend Case Study',
  pitch: 'Idempotent webhook processing with strict schema validation.',
  role: 'Backend Engineer',
  stack: ['TypeScript', 'Express', 'PostgreSQL'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/Chirag240105/sample-api',
  caseStudy: {
    problem: 'Duplicate webhook deliveries caused double writes.',
    approach: 'Added signature verification and deduplication keys.',
    decisions: [
      {
        title: 'Idempotency table',
        detail: 'Unique constraint on event_id rejects replays safely.',
      },
    ],
    outcome: 'Zero duplicate mutations across retry bursts.',
  },
};

describe('CaseStudyModal', () => {
  it('renders nothing when project is null', () => {
    render(<CaseStudyModal project={null} onClose={vi.fn()} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders case study details and external links when open', () => {
    render(<CaseStudyModal project={sampleProject} onClose={vi.fn()} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: sampleProject.title })).toBeInTheDocument();
    expect(screen.getByText(sampleProject.caseStudy.problem)).toBeInTheDocument();
    expect(screen.getByText(sampleProject.caseStudy.approach)).toBeInTheDocument();
    expect(screen.getByText(sampleProject.caseStudy.decisions[0].title)).toBeInTheDocument();
    expect(screen.getByText(sampleProject.caseStudy.outcome)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Live Demo/i })).toHaveAttribute(
      'href',
      sampleProject.liveUrl
    );
    expect(screen.getByRole('link', { name: /GitHub Repository/i })).toHaveAttribute(
      'href',
      sampleProject.githubUrl
    );
  });

  it('calls onClose via close button, Escape key, and backdrop click', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<CaseStudyModal project={sampleProject} onClose={onClose} />);

    // Clicking inside the modal card stops propagation and must keep the modal open.
    await user.click(screen.getByRole('heading', { name: sampleProject.title }));
    expect(onClose).not.toHaveBeenCalled();

    // Explicit close button triggers onClose.
    await user.click(screen.getByRole('button', { name: 'Close case study' }));
    expect(onClose).toHaveBeenCalledTimes(1);

    // Keyboard Escape shortcut triggers onClose.
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(2);

    // Clicking the outer dialog overlay/backdrop triggers onClose.
    await user.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});
