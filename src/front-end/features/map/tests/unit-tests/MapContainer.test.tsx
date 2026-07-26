import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createMapContainer } from '../../map-runtime/containers/createMapContainer.ts';

vi.mock('../../map-runtime/presentation/mapView.css.ts', () => ({
  map: 'map',
}));

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

describe('MapContainer', () => {
  it('connects its mounted map element and weather data to the map view model', () => {
    const useMapViewModel = vi.fn();

    const MapContainer = createMapContainer({ useMapViewModel });

    render(<MapContainer weatherData={weatherData} />);

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapViewModelParameters = useMapViewModel.mock.calls[0][0];

    expect(mapViewModelParameters.weatherData).toBe(weatherData);
    expect(mapViewModelParameters.mapContainerRef.current).toBe(mapElement);
  });

  it('preserves the map ref while forwarding refreshed weather data', () => {
    const useMapViewModel = vi.fn();

    const MapContainer = createMapContainer({ useMapViewModel });

    const { rerender } = render(<MapContainer weatherData={undefined} />);

    const initialMapContainerRef =
      useMapViewModel.mock.calls[0][0].mapContainerRef;

    rerender(<MapContainer weatherData={weatherData} />);

    const refreshedMapViewModelParameters = useMapViewModel.mock.calls[1][0];

    expect(refreshedMapViewModelParameters.mapContainerRef).toBe(
      initialMapContainerRef,
    );
    expect(refreshedMapViewModelParameters.weatherData).toBe(weatherData);
  });
});
