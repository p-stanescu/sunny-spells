import { expect, test } from '@playwright/test';

test('shows one splash over the mounted home page, then removes it after fading', async ({
  page,
}) => {
  await page.goto('/');

  const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

  const homeBanner = page.getByRole('img', {
    name: 'Two hikers with backpacks looking across a valley of fields and wooded hills',
  });

  await expect(page).toHaveURL('/home');
  await expect(splashHeading).toHaveCount(1);
  await expect(splashHeading).toBeVisible();
  await expect(homeBanner).toBeVisible();

  await expect(splashHeading).not.toBeAttached({ timeout: 5_000 });
  await expect(page).toHaveURL('/home');
  await expect(homeBanner).toBeVisible();
});

test('does not show the splash when the home route is opened directly', async ({
  page,
}) => {
  await page.goto('/home');

  await expect(
    page.getByRole('heading', { name: 'Sunny spells' }),
  ).not.toBeAttached();
  await expect(
    page.getByRole('img', {
      name: 'Two hikers with backpacks looking across a valley of fields and wooded hills',
    }),
  ).toBeVisible();
});

test('keeps splash artwork within 430 by 932', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto('/');
  const artwork = page
    .locator('section')
    .filter({
      has: page.getByRole('heading', { name: 'Sunny spells' }),
    })
    .locator('img');
  await expect(artwork).toBeVisible();
  await expect(artwork).toBeInViewport({ ratio: 1 });
});
