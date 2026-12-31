import { test, expect } from '@playwright/test';

test.describe('OrbitOps Dashboard', () => {
  test('should load the dashboard successfully', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: "Today's priorities" })
    ).toBeVisible();
  });

  test('should display the task filters', async ({ page }) => {
    await page.goto('/');

    // Scope the locators to the task filter container.
    const filters = page.locator('.task-filters');

    await expect(
      filters.getByRole('button', { name: 'All', exact: true })
    ).toBeVisible();

    await expect(
      filters.getByRole('button', { name: 'Open', exact: true })
    ).toBeVisible();

    await expect(
      filters.getByRole('button', { name: 'Completed', exact: true })
    ).toBeVisible();
  });

  test('should allow users to interact with task filters', async ({ page }) => {
    await page.goto('/');

    // Scope all filter interactions to the task filter container.
    const filters = page.locator('.task-filters');

    const allFilter = filters.getByRole('button', {
      name: 'All',
      exact: true,
    });

    const openFilter = filters.getByRole('button', {
      name: 'Open',
      exact: true,
    });

    const completedFilter = filters.getByRole('button', {
      name: 'Completed',
      exact: true,
    });

    await openFilter.click();
    await completedFilter.click();
    await allFilter.click();

    await expect(
      page.getByRole('heading', { name: "Today's priorities" })
    ).toBeVisible();
  });
});
