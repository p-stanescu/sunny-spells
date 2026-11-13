import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyMapTemperatureMarkers } from '../../adapters/temperatures/applyMapTemperatureMarkers.ts';

describe('applyMapTemperatureMarkers', () => {
  afterEach(() => vi.unstubAllEnvs());

  describe('success test cases', () => {
    it.each(['/', '/sunny-spells/'])(
      'registers an additional sprite using the application base %s',
      (baseUrl) => {
        vi.stubEnv('BASE_URL', baseUrl);
        const map = { addSprite: vi.fn() };

        applyMapTemperatureMarkers(map);

        expect(map.addSprite).toHaveBeenCalledExactlyOnceWith(
          'temperatures',
          new URL(
            `${baseUrl}map/temperature-markers/sprite`,
            window.location.href,
          ).href,
        );
      },
    );
  });
});
