import { expect, test, type Locator } from '@playwright/test';

import { mockMapWeatherData } from '../../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

// Three quick flicks before the carousel settles.
const rapidFlicks = {
  speed: 2_000,
  preventFling: false,
  repeatCount: 2,
  repeatDelayMs: 50,
};

async function swipe(
  slide: Locator,
  direction: 'left' | 'right',
  gesture: 'drag' | 'fling' = 'drag',
): Promise<void> {
  await slide.scrollIntoViewIfNeeded();
  const bounds = await slide.boundingBox();
  if (!bounds) throw new Error('The carousel slide is not visible');

  const { x, y, width, height } = bounds;

  const left = direction === 'left';

  const page = slide.page();

  const session = await page.context().newCDPSession(page);

  try {
    await session.send('Input.synthesizeScrollGesture', {
      gestureSourceType: 'touch',
      x: x + width * (left ? 0.85 : 0.15),
      y: y + height / 2,
      xDistance: width * (left ? -0.7 : 0.7),
      ...(gesture === 'fling' ? rapidFlicks : { speed: 500 }),
    });
  } finally {
    await session.detach();
  }
}

test.describe('Nearby parks carousel', () => {
  let firstSlide: Locator;

  let secondSlide: Locator;

  let lastSlide: Locator;

  test.use({
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await mockMapWeatherData(page);
    await page.goto('/home');

    firstSlide = page.getByRole('article', { name: '1 of 3' });
    secondSlide = page.getByRole('article', { name: '2 of 3' });
    lastSlide = page.getByRole('article', { name: '3 of 3' });
  });

  test('brings a park into view by tapping its selector', async ({ page }) => {
    await page.getByRole('button', { name: 'Show slide 2' }).tap();
    await expect(secondSlide).toBeInViewport({ ratio: 1 });
  });

  test('swipes left to bring the next park into view', async () => {
    await swipe(firstSlide, 'left');
    await expect(secondSlide).toBeInViewport({ ratio: 1 });
  });

  test('flings rapidly across the cards in both directions', async () => {
    await swipe(firstSlide, 'left', 'fling');
    await expect(lastSlide).toBeInViewport({ ratio: 1 });

    await swipe(lastSlide, 'right', 'fling');
    await expect(firstSlide).toBeInViewport({ ratio: 1 });
  });
});
