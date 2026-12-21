import { expect, test, type Locator, type Page } from '@playwright/test';

import { mockMapWeatherData } from '../../map/e2e-tests/test-helpers/mockMapWeatherData.ts';

function getCarousel(page: Page): Locator {
  return page.getByRole('region', { name: 'Nearby national park locations' });
}

const gestures = {
  drag: { speed: 500, preventFling: true },
  // Three quick flicks without waiting for the cards to snap between them.
  fling: {
    speed: 2_000,
    preventFling: false,
    repeatCount: 2,
    repeatDelayMs: 50,
  },
};

async function swipe(
  slide: Locator,
  direction: 'left' | 'right',
  gesture: keyof typeof gestures,
): Promise<void> {
  await slide.scrollIntoViewIfNeeded();
  const bounds = await slide.boundingBox();
  if (!bounds) throw new Error('The carousel slide is not visible');

  const { x, y, width, height } = bounds;
  const movingLeft = direction === 'left';
  const page = slide.page();
  const session = await page.context().newCDPSession(page);

  // Use native touch scrolling so the browser applies CSS scroll snapping.
  try {
    await session.send('Input.synthesizeScrollGesture', {
      gestureSourceType: 'touch',
      x: x + width * (movingLeft ? 0.85 : 0.15),
      y: y + height / 2,
      xDistance: width * (movingLeft ? -0.7 : 0.7),
      ...gestures[gesture],
    });
  } finally {
    await session.detach();
  }
}

test.describe('Nearby parks carousel', () => {
  test.use({
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
  });

  test.beforeEach(async ({ page }) => {
    await mockMapWeatherData(page);
    await page.goto('/home');
  });

  test('brings a park into view by tapping its selector', async ({ page }) => {
    const carousel = getCarousel(page);
    const secondSlide = carousel.getByRole('article', { name: '2 of 3' });

    await carousel.getByRole('button', { name: 'Show slide 2' }).tap();
    await expect(secondSlide).toBeInViewport({ ratio: 1 });
  });

  test('swipes left to bring the next park into view', async ({ page }) => {
    const carousel = getCarousel(page);
    const firstSlide = carousel.getByRole('article', { name: '1 of 3' });
    const secondSlide = carousel.getByRole('article', { name: '2 of 3' });

    await swipe(firstSlide, 'left', 'drag');
    await expect(secondSlide).toBeInViewport({ ratio: 1 });
  });

  test('flings rapidly across the cards in both directions', async ({
    page,
  }) => {
    const carousel = getCarousel(page);
    const firstSlide = carousel.getByRole('article', { name: '1 of 3' });
    const lastSlide = carousel.getByRole('article', { name: '3 of 3' });

    await swipe(firstSlide, 'left', 'fling');
    await expect(lastSlide).toBeInViewport({ ratio: 1 });

    await swipe(lastSlide, 'right', 'fling');
    await expect(firstSlide).toBeInViewport({ ratio: 1 });
  });
});
