import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createMapContainer } from '../../map-runtime/containers/createMapContainer.ts';
import type { MapOverlayLifecycleParameters } from '../../map-runtime/overlay-lifecycle/types/mapOverlayLifecycleTypes.ts';
import type { MapViewModelParameters } from '../../map-runtime/types/mapViewModelTypes.ts';

vi.mock('../../map-runtime/presentation/mapView.css.ts', () => ({
  map: 'map',
}));

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

describe('MapContainer', () => {
  it('connects the map model output and weather data to the overlay model', () => {
    const map = { id: 'map' };

    const mapInstanceRef = { current: map };

    const useMapViewModel = vi.fn<
      (parameters: MapViewModelParameters) => typeof mapInstanceRef
    >(() => mapInstanceRef);

    const useMapOverlayLifecycle = vi.fn<
      (parameters: MapOverlayLifecycleParameters<typeof map>) => void
    >(() => undefined);

    const MapContainer = createMapContainer({
      useMapOverlayLifecycle,
      useMapViewModel,
    });

    render(<MapContainer weatherData={weatherData} />);

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapViewModelParameters = useMapViewModel.mock.calls[0][0];

    const overlayLifecycleParameters = useMapOverlayLifecycle.mock.calls[0][0];

    expect(mapViewModelParameters.mapContainerRef.current).toBe(mapElement);
    expect(overlayLifecycleParameters.mapInstanceRef).toBe(mapInstanceRef);
    expect(overlayLifecycleParameters.weatherData).toBe(weatherData);
  });

  it('preserves both refs while forwarding refreshed weather data', () => {
    const map = { id: 'map' };

    const mapInstanceRef = { current: map };

    const useMapViewModel = vi.fn<
      (parameters: MapViewModelParameters) => typeof mapInstanceRef
    >(() => mapInstanceRef);

    const useMapOverlayLifecycle = vi.fn<
      (parameters: MapOverlayLifecycleParameters<typeof map>) => void
    >(() => undefined);

    const MapContainer = createMapContainer({
      useMapOverlayLifecycle,
      useMapViewModel,
    });

    const { rerender } = render(<MapContainer weatherData={undefined} />);

    const initialMapContainerRef =
      useMapViewModel.mock.calls[0][0].mapContainerRef;

    rerender(<MapContainer weatherData={weatherData} />);

    const refreshedMapViewModelParameters = useMapViewModel.mock.calls[1][0];

    const refreshedOverlayLifecycleParameters =
      useMapOverlayLifecycle.mock.calls[1][0];

    expect(refreshedMapViewModelParameters.mapContainerRef).toBe(
      initialMapContainerRef,
    );
    expect(refreshedOverlayLifecycleParameters.mapInstanceRef).toBe(
      mapInstanceRef,
    );
    expect(refreshedOverlayLifecycleParameters.weatherData).toBe(weatherData);
  });
});
