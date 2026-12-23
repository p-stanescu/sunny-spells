import { expect, test } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

test('the home banner moves from above the heading to its right when the phone rotates', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await mockMapWeatherData(page);
  await page.goto('/home');

  const banner = page.getByRole('img', { name: /^Two hikers/ });
  const heading = page.getByRole('heading', {
    name: 'National parks near you',
  });

  const portraitBanner = (await banner.boundingBox())!;
  const portraitHeading = (await heading.boundingBox())!;
  expect(portraitBanner.y + portraitBanner.height).toBeLessThanOrEqual(
    portraitHeading.y,
  );

  await page.setViewportSize({ width: 844, height: 390 });

  const landscapeBanner = (await banner.boundingBox())!;
  const landscapeHeading = (await heading.boundingBox())!;
  expect(landscapeHeading.x + landscapeHeading.width).toBeLessThanOrEqual(
    landscapeBanner.x,
  );
  expect(landscapeHeading.y).toBeLessThan(
    landscapeBanner.y + landscapeBanner.height,
  );
});
