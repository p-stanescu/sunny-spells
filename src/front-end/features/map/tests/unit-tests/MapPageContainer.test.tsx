import type { ComponentType } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createMapPageContainer } from '../../containers/createMapPageContainer.ts';
import type { MapContainerProperties } from '../../map-runtime/containers/createMapContainer.ts';

vi.mock('../../containers/mapPageContainer.css.ts', () => ({
  page: 'page',
}));

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

describe('MapPageContainer', () => {
  it('passes current weather data to the map container', () => {
    const MapContainer: ComponentType<MapContainerProperties> = ({
      weatherData: mapWeatherData,
    }) => {
      let generatedAt = 'Weather unavailable';

      if (mapWeatherData !== undefined) {
        generatedAt = mapWeatherData.generatedAt;
      }

      return <div>{generatedAt}</div>;
    };

    const useWeatherDataCache = vi.fn(() => ({ data: weatherData }));

    const MapPageContainer = createMapPageContainer({
      MapContainer,
      useWeatherDataCache,
    });

    render(<MapPageContainer />);

    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(screen.getByText(weatherData.generatedAt)).toBeDefined();
  });

  it('forwards refreshed weather data without owning map state', () => {
    const MapContainer: ComponentType<MapContainerProperties> = ({
      weatherData: mapWeatherData,
    }) => {
      let generatedAt = 'Weather unavailable';

      if (mapWeatherData !== undefined) {
        generatedAt = mapWeatherData.generatedAt;
      }

      return <div>{generatedAt}</div>;
    };

    const weatherQuery: {
      data: GeoLocationWeatherData | undefined;
    } = {
      data: undefined,
    };

    const MapPageContainer = createMapPageContainer({
      MapContainer,
      useWeatherDataCache: vi.fn(() => weatherQuery),
    });

    const { rerender } = render(<MapPageContainer />);

    expect(screen.getByText('Weather unavailable')).toBeDefined();

    weatherQuery.data = weatherData;
    rerender(<MapPageContainer />);

    expect(screen.getByText(weatherData.generatedAt)).toBeDefined();
  });
});
