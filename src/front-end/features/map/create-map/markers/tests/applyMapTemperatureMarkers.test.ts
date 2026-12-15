import { afterEach, expect, it, vi } from 'vitest';

import { applyMapTemperatureMarkers } from '../applyMapTemperatureMarkers.ts';
import type { TemperatureMarkerMap } from '../types/mapMarkerTypes.ts';

afterEach(() => vi.unstubAllEnvs());

it.each(['/', '/sunny-spells/'])(
  'registers the temperature sprite under the base path %s',
  (basePath) => {
    vi.stubEnv('BASE_URL', basePath);
    const addSprite = vi.fn<TemperatureMarkerMap['addSprite']>();

    applyMapTemperatureMarkers({ addSprite });

    expect(addSprite).toHaveBeenCalledExactlyOnceWith(
      'temperatures',
      `${window.location.origin}${basePath}map/temperature-markers/sprite`,
    );
  },
);
