import { expect, test } from '@playwright/test';

// Browser-level smoke tests running against the compiled Vite production bundle.
test.describe('Portfolio smoke tests', () => {
  test('loads without runtime errors and renders primary sections', async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (error) => pageErrors.push(error));

    await page.goto('/');

    // Dismiss the animated IntroLoader overlay if it is still visible.
    const skipButton = page.getByRole('button', { name: 'Skip intro' });
    if (await skipButton.isVisible()) {
      await skipButton.click();
    }

    await expect(page).toHaveTitle(/Chirag Pandey/i);
    await expect(page.locator('#hero')).toBeVisible();
    await expect(page.locator('#about')).toBeAttached();
    await expect(page.locator('#skills')).toBeAttached();
    await expect(page.locator('#projects')).toBeAttached();
    await expect(page.locator('#contact')).toBeAttached();

    // Verify the Resume link points to a valid served PDF in the production bundle.
    const resumeHref = await page.getByRole('link', { name: 'Resume' }).first().getAttribute('href');
    expect(resumeHref).toBeTruthy();
    const resumeRes = await page.request.get(resumeHref!);
    expect(resumeRes.ok()).toBe(true);
    expect(resumeRes.headers()['content-type']).toContain('application/pdf');

    // Ensure no uncaught exceptions occurred during hydration or scroll setup.
    expect(pageErrors).toEqual([]);
  });

  test('opens and closes a featured project case study modal', async ({ page }) => {
    await page.goto('/');

    const skipButton = page.getByRole('button', { name: 'Skip intro' });
    if (await skipButton.isVisible()) {
      await skipButton.click();
    }

    const firstProjectHeading = page.locator('#projects article h3').first();
    await firstProjectHeading.scrollIntoViewIfNeeded();

    // Verify all featured project preview images load rather than falling back to placeholders.
    const projectImages = page.locator('#projects article img');
    await expect(projectImages).toHaveCount(3);
    for (const img of await projectImages.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }

    const projectTitle = (await firstProjectHeading.textContent())?.trim() ?? '';
    expect(projectTitle.length).toBeGreaterThan(0);

    await firstProjectHeading.click();

    const modal = page.getByRole('dialog', { name: projectTitle });
    await expect(modal).toBeVisible();
    await expect(modal.getByRole('link', { name: /GitHub Repository/i })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(modal).toBeHidden();
  });

  test('validates contact form fields and supports mobile navigation', async ({ page }) => {
    // Switch to a phone viewport to verify the responsive drawer and form validation.
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const skipButton = page.getByRole('button', { name: 'Skip intro' });
    if (await skipButton.isVisible()) {
      await skipButton.click();
    }

    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const mobileNav = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Contact' }).click();
    await expect(mobileNav).toBeHidden();

    // Submit empty form to confirm client-side validation message renders without triggering mailto:.
    const sendButton = page.getByRole('button', { name: /Send message/i });
    await sendButton.scrollIntoViewIfNeeded();
    await sendButton.click();
    await expect(page.locator('#contact [role="alert"]')).toContainText('Please enter your name.');
  });
});
