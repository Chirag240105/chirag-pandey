import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ABOUT_CONTENT,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  NAV_ITEMS,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from './content';

// Guardrails for src/data/content.ts so portfolio edits cannot accidentally break UI assumptions.
describe('portfolio content integrity', () => {
  it('defines valid personal metadata and resume path', () => {
    expect(PERSONAL_INFO.fullName.trim().length).toBeGreaterThan(0);
    expect(PERSONAL_INFO.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(PERSONAL_INFO.location).not.toContain('[CITY]');
    // Resume URL is served from public/assets/, so it must be root-relative and exist on disk.
    expect(PERSONAL_INFO.resumeUrl.startsWith('/')).toBe(true);
    const resumeFilePath = path.resolve(
      process.cwd(),
      'public',
      PERSONAL_INFO.resumeUrl.replace(/^\/+/, '')
    );
    expect(fs.existsSync(resumeFilePath)).toBe(true);
    expect(fs.statSync(resumeFilePath).size).toBeGreaterThan(0);
  });

  it('includes the About leadPhrase inside the first bio paragraph', () => {
    // About.tsx slices paragraphs[0] around leadPhrase to render the animated underline highlight.
    expect(ABOUT_CONTENT.paragraphs[0]).toContain(ABOUT_CONTENT.leadPhrase);
    expect(ABOUT_CONTENT.bentoFacts.length).toBeGreaterThan(0);
  });

  it('has unique navigation section IDs and non-empty labels', () => {
    const ids = NAV_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of NAV_ITEMS) {
      expect(item.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('has unique slugs and complete case studies for all projects', () => {
    const allProjects = [...FEATURED_PROJECTS, ...MORE_PROJECTS];
    const slugs = allProjects.map((project) => project.slug);
    // Slugs are used as React keys and identifiers across project cards and modals.
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const project of FEATURED_PROJECTS) {
      // Every featured project preview image must exist under public/ so cards never fall back.
      expect(project.image.startsWith('/')).toBe(true);
      const imageFilePath = path.resolve(
        process.cwd(),
        'public',
        project.image.replace(/^\/+/, '')
      );
      expect(fs.existsSync(imageFilePath)).toBe(true);
      expect(fs.statSync(imageFilePath).size).toBeGreaterThan(0);
    }

    for (const project of allProjects) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\//);
      expect(project.caseStudy.problem.trim().length).toBeGreaterThan(0);
      expect(project.caseStudy.approach.trim().length).toBeGreaterThan(0);
      expect(project.caseStudy.decisions.length).toBeGreaterThan(0);
      expect(project.caseStudy.outcome.trim().length).toBeGreaterThan(0);
    }
  });

  it('provides non-empty skill categories and core social links', () => {
    expect(SKILL_CATEGORIES.length).toBeGreaterThan(0);
    for (const category of SKILL_CATEGORIES) {
      expect(category.items.length).toBeGreaterThan(0);
    }

    // Optional social profiles stay hidden when href is empty, but GitHub and Email should be active.
    const activeSocials = SOCIAL_LINKS.filter((link) => link.href.trim().length > 0);
    expect(activeSocials.some((link) => link.id === 'github')).toBe(true);
    expect(activeSocials.some((link) => link.id === 'email')).toBe(true);
  });
});
