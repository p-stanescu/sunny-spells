import { expect, it, vi } from 'vitest';

import { applyMapLabelStyles } from '../applyMapLabelStyles.ts';
import type { MapInstance } from '../types/mapLabelTypes.ts';

it('applies the configured zoom ranges to map labels', () => {
  const setLayerZoomRange = vi.fn<MapInstance['setLayerZoomRange']>();

  applyMapLabelStyles({
    getLayer: (id) => ({ id }),
    setLayoutProperty: vi.fn(),
    setLayerZoomRange,
  });

  expect(setLayerZoomRange).toHaveBeenCalledWith('label_town', 8, 24);
  expect(setLayerZoomRange).toHaveBeenCalledWith('label_city', 5, 24);
  expect(setLayerZoomRange).toHaveBeenCalledWith('label_city_capital', 5, 24);
  expect(setLayerZoomRange).toHaveBeenCalledWith('poi_transit', 15, 24);
});
