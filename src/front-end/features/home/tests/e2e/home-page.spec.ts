import { expect, test } from '@playwright/test';

import {
  expectKeyboardFocus,
  expectSlideAligned,
  focusWithKeyboard,
  mockWeatherData,
} from '../../../app/tests/e2e/visual-regression.helpers.ts';

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'block',
});

test.beforeEach(async ({ page }) => {
  await mockWeatherData(page);
});

test.describe('Home page success test cases', () => {
  test('renders the introduction followed by nearby park cards', async ({
    page,
  }) => {
    await page.goto('/home');
    const main = page.getByRole('main');

    const introduction = main.locator(':scope > header');

    const carousel = main.getByRole('region', {
      name: 'Nearby national park locations',
    });

    await expect(
      introduction.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await expect(introduction).toContainText(
      'Explore nearby parks and discover the current conditions',
    );
    await expect(main.locator(':scope > header + section')).toHaveAttribute(
      'aria-label',
      'Nearby national park locations',
    );
    await expect(introduction.getByRole('region')).toHaveCount(0);
    await expect(carousel.locator('article')).toHaveCount(3);
    await expect(carousel.getByLabel(/^Current temperature/)).toHaveCount(3);
    await expect(
      carousel.locator('article').first().getByRole('heading'),
    ).toBeVisible();
    await expect(carousel.locator('dl')).toHaveCount(0);
    await expect(carousel.getByText('Overcast')).toHaveCount(0);
  });

  test('scrolls through the cards and selects a slide using the keyboard', async ({
    page,
  }) => {
    await page.goto('/home');
    const carousel = page.getByRole('region', {
      name: 'Nearby national park locations',
    });

    const firstSlide = carousel.getByRole('group', { name: '1 of 3' });
    await expect(firstSlide).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await firstSlide.hover();
    const slideWidth = await firstSlide.evaluate(
      (element) => element.getBoundingClientRect().width,
    );
    await page.mouse.wheel(slideWidth, 0);
    await expect(
      page.getByRole('button', { name: 'Show slide 2' }),
    ).toHaveAttribute('aria-current', 'true');
    await expectSlideAligned(carousel.getByRole('group', { name: '2 of 3' }));

    const firstSelector = page.getByRole('button', { name: 'Show slide 1' });
    await focusWithKeyboard(page, firstSelector);
    await expectKeyboardFocus(firstSelector);
    await page.keyboard.press('Tab');
    const secondSelector = page.getByRole('button', { name: 'Show slide 2' });
    await expectKeyboardFocus(secondSelector);
    await page.keyboard.press('Tab');
    const thirdSelector = page.getByRole('button', { name: 'Show slide 3' });
    await expectKeyboardFocus(thirdSelector);
    await page.keyboard.press('Enter');
    await expect(thirdSelector).toHaveAttribute('aria-current', 'true');
    await expectSlideAligned(carousel.getByRole('group', { name: '3 of 3' }));
  });

  test('shows navigation and follows its icons to National Parks, Map and Home', async ({
    page,
  }) => {
    await page.goto('/home');
    const navigation = page.getByRole('navigation', {
      name: 'Primary navigation',
    });
    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole('link')).toHaveCount(3);
    await expect(
      navigation.getByRole('link', { name: 'Home', exact: true }),
    ).toHaveAttribute('aria-current', 'page');

    for (const destination of [
      { label: 'National Parks', path: '/national-parks' },
      { label: 'Map', path: '/map' },
      { label: 'Home', path: '/home' },
    ]) {
      const link = navigation.getByRole('link', {
        name: destination.label,
        exact: true,
      });
      await link.locator('[aria-hidden="true"]').click();
      await expect(page).toHaveURL(destination.path);
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(page.getByRole('main')).toBeVisible();
    }
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).toBeVisible();
  });

  test('waits for location after weather arrives, then displays nearby parks', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (onSuccess): void => {
        window.addEventListener(
          'provide-test-location',
          () => {
            onSuccess({
              coords: { latitude: 53.35, longitude: -1.83 },
            } as GeolocationPosition);
          },
          { once: true },
        );
      };
    });

    const weatherResponse = page.waitForResponse(
      '**/visual-test-weather-cache',
    );
    await page.goto('/home');
    await (await weatherResponse).finished();

    const loadingCard = page.getByRole('status', {
      name: 'Loading nearby parks',
    });

    const carousel = page.getByRole('region', {
      name: 'Nearby national park locations',
    });

    await expect(loadingCard).toBeVisible();
    await expect(carousel).not.toBeAttached();

    await page.evaluate(() => {
      window.dispatchEvent(new Event('provide-test-location'));
    });

    await expect(carousel).toBeVisible();
    await expect(loadingCard).not.toBeAttached();
  });
});

test.describe('Home page failure test cases', () => {
  test('shows loading guidance while weather is pending and an error when it fails', async ({
    page,
  }) => {
    let finishRequest = (): void => {};
    const requestCanFinish = new Promise<void>((resolve) => {
      finishRequest = resolve;
    });
    await page.route('**/visual-test-weather-cache', async (route) => {
      await requestCanFinish;
      await route.fulfill({
        status: 500,
        json: { error: 'Weather unavailable' },
      });
    });
    await page.goto('/home');
    await expect(
      page.getByRole('status', { name: 'Loading nearby parks' }),
    ).toBeVisible();
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).not.toBeAttached();
    finishRequest();
    await expect(
      page.getByRole('alert', { name: 'Nearby parks are unavailable' }),
    ).toBeVisible();
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).not.toBeAttached();
  });

  test('explains how to enable location when permission is denied', async ({
    page,
  }) => {
    // Simulate a denied request explicitly rather than depending on browser
    // prompts or the developer machine's OS location settings.
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (_success, error): void => {
        error?.({
          code: 1,
          message: 'Permission denied',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });
      };
    });
    await page.goto('/home');
    await expect(
      page.getByRole('alert', { name: 'Location access is off' }),
    ).toBeVisible();
    await expect(
      page.getByRole('alert', { name: 'Location access is off' }),
    ).toContainText(
      'Allow location access for this site in your browser settings, then reload the page to see nearby national parks.',
    );
    await expect(
      page.getByRole('heading', { name: 'National parks near you' }),
    ).toBeVisible();
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).not.toBeAttached();
  });

  test('explains when the device cannot provide a location', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (_success, onError): void => {
        onError?.({
          code: 2,
          message: 'Position unavailable',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });
      };
    });

    await page.goto('/home');

    const errorCard = page.getByRole('alert', {
      name: 'Location is unavailable',
    });

    await expect(errorCard).toBeVisible();
    await expect(errorCard).toContainText(
      'Your device could not provide its current location.',
    );
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).not.toBeAttached();
  });

  test('shows general error guidance when requesting location throws', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      navigator.geolocation.getCurrentPosition = (): never => {
        throw new Error('Unexpected geolocation failure');
      };
    });

    await page.goto('/home');

    const errorCard = page.getByRole('alert', {
      name: 'Nearby parks are unavailable',
    });

    await expect(errorCard).toBeVisible();
    await expect(errorCard).toContainText(
      "We couldn't load the information needed to show nearby parks.",
    );
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).not.toBeAttached();
  });
});
