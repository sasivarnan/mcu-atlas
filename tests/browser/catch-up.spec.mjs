import { test, expect } from '@playwright/test';

test('finds an endpoint and unlocks a sourced path in a fresh mobile profile', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Graph' }).click();
  await page.getByRole('link', { name: 'Find a path', exact: true }).click();

  const from = page.getByRole('button', { name: /^From / });
  const to = page.getByRole('button', { name: /^To / });
  const search = page.getByRole('searchbox', { name: 'Search titles, characters, and events' });
  await from.click();
  await expect(search).toBeFocused();
  await search.fill('Endgame');
  await page.getByRole('button', { name: 'Avengers: Endgame Title', exact: true }).click();
  await expect(from).toBeFocused();

  await to.click();
  await search.fill('Loki season 1');
  await search.press('ArrowDown');
  await page.getByRole('button', { name: 'Loki · Season 1 Title', exact: true }).press('Enter');
  await expect(to).toHaveAccessibleName('To Loki · Season 1');
  await page.getByRole('button', { name: 'Find path', exact: true }).click();

  const plan = page.getByRole('region', { name: 'Catch up to unlock a path' });
  const steps = plan.getByRole('listitem');
  const route = page.getByRole('list', { name: 'Steps in the path' });
  await expect(steps).toHaveCount(2);
  await expect(route).toHaveCount(0);
  await expect(plan.getByRole('link')).toHaveCount(0);
  await plan.getByRole('button', { name: 'Mark watched: Avengers: Endgame', exact: true }).click();
  await expect(steps).toHaveCount(1);
  await expect(steps.first()).toContainText('Episode 1');
  await plan.getByRole('button', { name: 'Mark watched: Loki · Season 1, episode 1', exact: true }).click();
  await expect(route.locator('a[target="_blank"]').first()).toBeVisible();

  await page.reload();
  await expect(route.locator('a[target="_blank"]').first()).toBeVisible();
  await expect(plan).toHaveCount(0);
});
