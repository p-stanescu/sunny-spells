import { expect, test } from '@playwright/test';

import { createWeatherDataTestData } from '../../../test-utils/createWeatherDataTestData.ts';

const WEATHER_API_URL =
  'https://sunny-spells-api-worker.petru-38e.workers.dev/sunny-spells/r2-signed-url?asset=weather-data-cache';

const WEATHER_CACHE_URL =
  'https://38eafe79873ed0b84788dd11b2af6bec.r2.cloudflarestorage.com/weather-data-cache.json';

declare global {
  var __securityPolicyViolations: string[];
}

test.use({
  geolocation: { latitude: 53.35, longitude: -1.83 },
  permissions: ['geolocation'],
  serviceWorkers: 'allow',
});

test.beforeEach(async ({ page }, testInfo) => {
  test.skip(
    testInfo.config.webServer?.command.includes('wrangler pages dev') !== true,
    'Response headers must be tested with Cloudflare Pages, not Vite.',
  );

  await page.addInitScript(() => {
    globalThis.__securityPolicyViolations = [];
    document.addEventListener('securitypolicyviolation', (event) => {
      globalThis.__securityPolicyViolations.push(
        `${event.effectiveDirective}: ${event.blockedURI}`,
      );
    });
  });

  // Exercise the production storage origin without depending on live weather.
  await page.route('**/r2-signed-url?asset=weather-data-cache', (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: {
        url: WEATHER_CACHE_URL,
        expiresAt: '2099-01-01T00:00:00.000Z',
      },
    }),
  );
  await page.route(WEATHER_CACHE_URL, (route) =>
    route.fulfill({
      headers: { 'access-control-allow-origin': '*' },
      json: createWeatherDataTestData(),
    }),
  );
});

test.describe('Security headers success test cases', () => {
  test('sends the security policies on every application entry point', async ({
    request,
  }) => {
    for (const path of ['/', '/home', '/map', '/national-parks']) {
      const response = await request.get(path, { maxRedirects: 0 });

      const headers = response.headers();

      expect(response.status()).toBe(200);
      expect(headers['content-security-policy']).toContain(
        "default-src 'self'",
      );
      expect(headers['content-security-policy']).toContain("script-src 'self'");
      expect(headers['content-security-policy']).toContain("object-src 'none'");
      expect(headers['content-security-policy']).toContain(
        "frame-ancestors 'none'",
      );
      expect(headers['content-security-policy']).not.toContain("'unsafe-eval'");
      expect(headers['x-frame-options']).toBe('DENY');
      expect(headers['cross-origin-opener-policy']).toBe('same-origin');
      expect(headers['content-security-policy']).toContain("frame-src 'none'");
      expect(headers['permissions-policy']).toBe(
        'geolocation=(self), camera=(), microphone=()',
      );
    }
  });

  test('allows weather, location, map resources and the PWA without policy violations', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto('/home');
    await expect(
      page.getByRole('region', { name: 'Nearby national park locations' }),
    ).toBeVisible();

    const weatherApiIsAllowed = await page.evaluate(async (url) => {
      const response = await fetch(url);
      return response.ok;
    }, WEATHER_API_URL);
    expect(weatherApiIsAllowed).toBe(true);

    const permissions = await page.evaluate(() => {
      const policy = (
        document as Document & {
          featurePolicy: { allowsFeature: (feature: string) => boolean };
        }
      ).featurePolicy;

      return {
        geolocation: policy.allowsFeature('geolocation'),
        camera: policy.allowsFeature('camera'),
        microphone: policy.allowsFeature('microphone'),
      };
    });
    expect(permissions).toEqual({
      geolocation: true,
      camera: false,
      microphone: false,
    });

    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
    });

    // Temperature sprites are registered only after the map's initial load.
    const markerResponse = page.waitForResponse(
      '**/map/temperature-markers/sprite.png',
    );
    await page.getByRole('link', { name: 'Map', exact: true }).click();
    expect((await markerResponse).ok()).toBe(true);
    await expect(page.locator('.maplibregl-canvas')).toBeVisible();

    await page.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await page
      .getByRole('link', { name: 'National Parks', exact: true })
      .click();
    await expect(
      page.getByRole('heading', { name: 'National Parks', exact: true }),
    ).toBeVisible();

    expect(
      await page.evaluate(() => globalThis.__securityPolicyViolations),
    ).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});

test.describe('Security headers failure test cases', () => {
  test('blocks frames embedded by the application', async ({ page }) => {
    // No framing restrictions on this response: the parent CSP must block it.
    await page.route('**/frame-content', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><h1>Embedded page</h1>',
      }),
    );
    await page.goto('/national-parks');

    await page.evaluate(() => {
      const frame = document.createElement('iframe');
      frame.src = '/frame-content';
      document.body.append(frame);
    });

    await expect
      .poll(() => page.evaluate(() => globalThis.__securityPolicyViolations))
      .toEqual(expect.arrayContaining([expect.stringContaining('frame-src:')]));
    await expect(
      page
        .frameLocator('iframe')
        .getByRole('heading', { name: 'Embedded page' }),
    ).toHaveCount(0);
  });

  test('blocks inline scripts, external scripts and connections to unapproved origins', async ({
    page,
  }) => {
    await page.route('https://unapproved.example/**', (route) =>
      route.fulfill({
        body: '',
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
    await page.goto('/national-parks');

    const connectionWasBlocked = await page.evaluate(async () => {
      const inlineScript = document.createElement('script');
      inlineScript.textContent =
        "document.documentElement.setAttribute('data-inline-script-executed', 'true')";
      document.body.append(inlineScript);

      const externalScript = document.createElement('script');
      externalScript.src = 'https://unapproved.example/script.js';
      document.body.append(externalScript);

      try {
        await fetch('https://unapproved.example/data');
        return false;
      } catch {
        return true;
      }
    });

    expect(connectionWasBlocked).toBe(true);
    await expect(page.locator('html')).not.toHaveAttribute(
      'data-inline-script-executed',
    );
    await expect
      .poll(() => page.evaluate(() => globalThis.__securityPolicyViolations))
      .toEqual(
        expect.arrayContaining([
          'script-src-elem: inline',
          expect.stringContaining(
            'script-src-elem: https://unapproved.example',
          ),
          expect.stringContaining('connect-src: https://unapproved.example'),
        ]),
      );
  });

  test('prevents the application from being embedded in a frame', async ({
    page,
  }) => {
    await page.route('**/frame-test', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: '<!doctype html><iframe src="/national-parks"></iframe>',
      }),
    );

    const framingViolation = page.waitForEvent('console', {
      predicate: (message) => message.text().includes('frame-ancestors'),
    });
    await page.goto('/frame-test');
    await framingViolation;
    await expect(
      page
        .frameLocator('iframe')
        .getByRole('heading', { name: 'National Parks' }),
    ).toHaveCount(0);
  });
});
