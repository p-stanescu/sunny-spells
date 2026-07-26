import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { createMapPage } from '../../MapPage.tsx';
import type { MapViewModel } from '../../map-runtime/map-lifecycle/types/mapViewModelTypes.ts';

vi.mock('../../mapPage.css.ts', () => ({
  map: 'map',
  page: 'page',
}));

describe('MapPage', () => {
  it('renders the complete map presentation from its view-model data', () => {
    const mapContainerRef = createRef<HTMLDivElement>();

    const mapViewModel: MapViewModel = {
      mapContainerRef,
    };

    const useMapViewModel = vi.fn(() => mapViewModel);

    const MapPage = createMapPage({
      useMapViewModel,
    });

    render(<MapPage />);

    const mapPage = screen.getByRole('main');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapPageContainsMapElement = mapPage.contains(mapElement);

    expect(useMapViewModel).toHaveBeenCalledOnce();
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });
});
