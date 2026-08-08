import { expect, test } from '@playwright/test';

test('mounts the home page beneath one visible splash', async ({ page }) => {
  await page.goto('/');

  const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

  const homeBanner = page.getByRole('img', {
    name: 'Two hikers overlooking rolling countryside',
  });

  await expect(page).toHaveURL('/home');
  await expect(splashHeading).toHaveCount(1);
  await expect(splashHeading).toBeVisible();
  await expect(homeBanner).toBeVisible();
});

test('leaves the mounted home page visible after the splash fades', async ({
  page,
}) => {
  await page.goto('/');

  const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

  const homeBanner = page.getByRole('img', {
    name: 'Two hikers overlooking rolling countryside',
  });

  await expect(page).toHaveURL('/home');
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
      name: 'Two hikers overlooking rolling countryside',
    }),
  ).toBeVisible();
});
