import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { createMapContainer } from '../../map-runtime/containers/createMapContainer.ts';
import type { MapViewModelParameters } from '../../map-runtime/map-lifecycle/types/mapViewModelTypes.ts';

vi.mock('../../map-runtime/presentation/mapView.css.ts', () => ({
  map: 'map',
}));

describe('MapContainer', () => {
  it('connects the rendered map element to the map model', () => {
    const useMapViewModel =
      vi.fn<(parameters: MapViewModelParameters) => void>();

    const MapContainer = createMapContainer({
      useMapViewModel,
    });

    render(<MapContainer />);

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapViewModelParameters = useMapViewModel.mock.calls[0][0];

    expect(mapViewModelParameters.mapContainerRef.current).toBe(mapElement);
  });

  it('preserves the map container reference across renders', () => {
    const useMapViewModel =
      vi.fn<(parameters: MapViewModelParameters) => void>();

    const MapContainer = createMapContainer({
      useMapViewModel,
    });

    const { rerender } = render(<MapContainer />);

    const initialMapContainerRef =
      useMapViewModel.mock.calls[0][0].mapContainerRef;

    rerender(<MapContainer />);

    const refreshedMapViewModelParameters = useMapViewModel.mock.calls[1][0];

    expect(refreshedMapViewModelParameters.mapContainerRef).toBe(
      initialMapContainerRef,
    );
  });
});
