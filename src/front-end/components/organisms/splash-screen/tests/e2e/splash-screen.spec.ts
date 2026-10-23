import { expect, test } from '@playwright/test';

test('mounts the home page beneath one visible splash', async ({ page }) => {
  await page.goto('/');

  const splashHeading = page.getByRole('heading', { name: 'Sunny spells' });

  const homeBanner = page.getByRole('img', {
    name: 'Two hikers with backpacks looking across a valley of fields and wooded hills',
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
    name: 'Two hikers with backpacks looking across a valley of fields and wooded hills',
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
      name: 'Two hikers with backpacks looking across a valley of fields and wooded hills',
    }),
  ).toBeVisible();
});

for (const viewport of [
  { width: 320, height: 700 },
  { width: 430, height: 932 },
  { width: 844, height: 390 },
]) {
  test(`keeps splash artwork within ${viewport.width} by ${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const artwork = page.locator('main section img');
    await expect(artwork).toBeVisible();
    const bounds = await artwork.boundingBox();
    expect(bounds).not.toBeNull();
    if (bounds) {
      expect(bounds.x).toBeGreaterThanOrEqual(0);
      expect(bounds.y).toBeGreaterThanOrEqual(0);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
      expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
    }
    await page.screenshot({
      path: `/tmp/sunny-spells-splash-${viewport.width}.png`,
    });
  });
}
