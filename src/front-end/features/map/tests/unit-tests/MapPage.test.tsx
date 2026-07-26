import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-runtime/map-lifecycle/types/mapViewModelTypes.ts';

const { mapLibreMapLifecycleAdapter, useMapViewModel } = vi.hoisted(() => ({
  mapLibreMapLifecycleAdapter: {},
  useMapViewModel: vi.fn<(dependencies: unknown) => MapViewModel>(),
}));

vi.mock(
  '../../map-runtime/map-lifecycle/view-models/useMapViewModel.ts',
  () => ({
    useMapViewModel,
  }),
);

vi.mock(
  '../../map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts',
  () => ({
    mapLibreMapLifecycleAdapter,
  }),
);

vi.mock('../../mapPage.css.ts', () => ({
  map: 'map',
  page: 'page',
}));

import { MapPage } from '../../MapPage.tsx';

describe('MapPage', () => {
  it('renders the complete map presentation from its view-model data', () => {
    const mapContainerRef = createRef<HTMLDivElement>();

    const mapViewModel: MapViewModel = {
      mapContainerRef,
    };

    useMapViewModel.mockReturnValue(mapViewModel);

    render(<MapPage />);

    const mapPage = screen.getByRole('main');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapPageContainsMapElement = mapPage.contains(mapElement);

    expect(useMapViewModel).toHaveBeenCalledOnce();
    expect(useMapViewModel).toHaveBeenCalledWith(mapLibreMapLifecycleAdapter);
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });
});
