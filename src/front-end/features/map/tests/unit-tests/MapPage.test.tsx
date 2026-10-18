import { createRef } from 'react';

import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../presentation/types/mapViewModelTypes.ts';
import type {
  TemperatureData,
  TemperaturePointFeatureCollection,
} from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

type InitializedMap = {
  id: string;
};

const {
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
  useMapViewModel,
  useTemperaturePointFeatureCollection,
  useWeatherDataCache,
} = vi.hoisted(() => ({
  useDisplayNationalParkBoundaries: vi.fn(),
  useDisplayTemperaturePoints: vi.fn(),
  useMapViewModel: vi.fn<() => MapViewModel<InitializedMap>>(),
  useTemperaturePointFeatureCollection: vi.fn(),
  useWeatherDataCache: vi.fn(),
}));

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache,
  }),
);

vi.mock('../../presentation/hooks/useMapViewModel.ts', () => ({
  useMapViewModel,
}));

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);

vi.mock(
  '../../temperature-points/useTemperaturePointFeatureCollection.ts',
  async (importOriginal) => {
    const actualHooks =
      await importOriginal<
        typeof import('../../temperature-points/useTemperaturePointFeatureCollection.ts')
      >();

    useTemperaturePointFeatureCollection.mockImplementation(
      actualHooks.useTemperaturePointFeatureCollection,
    );

    const mockedHooks = { useTemperaturePointFeatureCollection };

    return mockedHooks;
  },
);

vi.mock(
  '../../temperature-points/useDisplayTemperaturePoints.ts',
  async (importOriginal) => {
    const actualHooks =
      await importOriginal<
        typeof import('../../temperature-points/useDisplayTemperaturePoints.ts')
      >();

    useDisplayTemperaturePoints.mockImplementation(
      actualHooks.useDisplayTemperaturePoints,
    );

    const mockedHooks = { useDisplayTemperaturePoints };

    return mockedHooks;
  },
);

vi.mock(
  '../../adapters/map-libre/temperatures/applyTemperaturePoints.ts',
  () => {
    const renderer = { applyTemperaturePoints: vi.fn() };

    return renderer;
  },
);

vi.mock('../../mapPage.css.ts', () => ({
  map: 'map',
  page: 'page',
}));

import { MapPage } from '../../MapPage.tsx';

describe('MapPage', () => {
  const initializedMap: InitializedMap = {
    id: 'initialized-map',
  };

  const mapContainerRef = createRef<HTMLDivElement>();

  const temperatureData: TemperatureData = {
    generatedAt: '2026-08-01T12:00:00.000Z',
    nationalParks: {},
  };

  const temperaturePointFeatureCollection: TemperaturePointFeatureCollection = {
    type: 'FeatureCollection',
    features: [],
  };

  beforeEach(() => {
    vi.clearAllMocks();

    const mapViewModel: MapViewModel<InitializedMap> = {
      initializedMap,
      mapContainerRef,
    };

    useMapViewModel.mockReturnValue(mapViewModel);
    useWeatherDataCache.mockReturnValue({
      data: temperatureData,
      isError: false,
      isLoading: false,
    });
  });

  it('renders the map and coordinates each independent data-flow stage', () => {
    render(<MapPage />);

    const mapPage = screen.getByRole('main');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapPageContainsMapElement = mapPage.contains(mapElement);

    expect(useMapViewModel).toHaveBeenCalledWith();
    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
    );
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith();
    expect(useTemperaturePointFeatureCollection.mock.results[0].value).toEqual(
      temperaturePointFeatureCollection,
    );
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(initializedMap);
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });

  it('prepares boundaries while weather data is loading', () => {
    useWeatherDataCache.mockReturnValue({
      data: undefined,
      isError: false,
      isLoading: true,
    });

    render(<MapPage />);

    expect(screen.queryByRole('status')).toBeNull();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
    );
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith();
    expect(
      useTemperaturePointFeatureCollection.mock.results[0].value,
    ).toBeUndefined();
  });

  it('fetches data and prepares GeoJSON while the base map initializes', () => {
    useMapViewModel.mockReturnValue({
      initializedMap: null,
      mapContainerRef,
    });

    render(<MapPage />);

    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledOnce();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(null);
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(null);
  });

  it('keeps configured boundaries available when weather data fails', () => {
    useWeatherDataCache.mockReturnValue({
      data: undefined,
      isError: true,
      isLoading: false,
    });

    render(<MapPage />);

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    expect(screen.queryByRole('alert')).toBeNull();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
    );
    expect(mapElement.hasAttribute('hidden')).toBe(false);
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith();
    expect(
      useTemperaturePointFeatureCollection.mock.results[0].value,
    ).toBeUndefined();
  });
});
