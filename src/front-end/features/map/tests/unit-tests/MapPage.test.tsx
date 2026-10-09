import { createRef } from 'react';

import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-lifecycle/types/mapViewModelTypes.ts';
import type {
  TemperatureData,
  TemperaturePointFeatureCollection,
} from '../../temperature-points/temperaturePointTypes.ts';

type InitializedMap = {
  id: string;
};

const {
  mountMap,
  nationalParkBoundaryFeatureCollection,
  unmountMap,
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
  useMapViewModel,
  useTemperaturePointFeatureCollection,
  useWeatherDataCache,
} = vi.hoisted(() => ({
  mountMap: vi.fn(),
  nationalParkBoundaryFeatureCollection: {
    type: 'FeatureCollection',
    features: [],
  },
  unmountMap: vi.fn(),
  useDisplayNationalParkBoundaries: vi.fn(),
  useDisplayTemperaturePoints: vi.fn(),
  useMapViewModel:
    vi.fn<
      (
        mountMapDependency: unknown,
        unmountMapDependency: unknown,
      ) => MapViewModel<InitializedMap>
    >(),
  useTemperaturePointFeatureCollection: vi.fn(),
  useWeatherDataCache: vi.fn(),
}));

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache,
  }),
);

vi.mock('../../map-lifecycle/view-models/useMapViewModel.ts', () => ({
  useMapViewModel,
}));

vi.mock(
  '../../map-lifecycle/adapters/map-libre/mapLibreMapLifecycleAdapter.ts',
  () => ({
    mountMap,
    unmountMap,
  }),
);

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);

vi.mock(
  '../../temperature-points/useTemperaturePointFeatureCollection.ts',
  () => ({
    useTemperaturePointFeatureCollection,
  }),
);

vi.mock('../../temperature-points/useDisplayTemperaturePoints.ts', () => ({
  useDisplayTemperaturePoints,
}));

vi.mock('../../mapPage.css.ts', () => ({
  map: 'map',
  page: 'page',
}));

vi.mock(
  '../../national-park-boundary/createNationalParkBoundaryFeatureCollection.ts',
  () => ({
    createNationalParkBoundaryFeatureCollection: vi.fn(
      () => nationalParkBoundaryFeatureCollection,
    ),
  }),
);

vi.mock(
  '../../national-park-boundary/nationalParkBoundariesConfiguration.ts',
  () => ({
    nationalParkBoundariesConfiguration: {},
  }),
);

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
    useTemperaturePointFeatureCollection.mockReturnValue(
      temperaturePointFeatureCollection,
    );
  });

  it('renders the map and coordinates each independent data-flow stage', () => {
    render(<MapPage />);

    const mapPage = screen.getByRole('main');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapPageContainsMapElement = mapPage.contains(mapElement);

    expect(useMapViewModel).toHaveBeenCalledWith(mountMap, unmountMap);
    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
      nationalParkBoundaryFeatureCollection,
    );
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith(
      temperatureData,
    );
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(
      initializedMap,
      temperaturePointFeatureCollection,
    );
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
      nationalParkBoundaryFeatureCollection,
    );
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith(
      undefined,
    );
  });

  it('fetches data and prepares GeoJSON while the base map initializes', () => {
    useMapViewModel.mockReturnValue({
      initializedMap: null,
      mapContainerRef,
    });

    render(<MapPage />);

    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledOnce();
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      null,
      nationalParkBoundaryFeatureCollection,
    );
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(
      null,
      temperaturePointFeatureCollection,
    );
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
      nationalParkBoundaryFeatureCollection,
    );
    expect(mapElement.hasAttribute('hidden')).toBe(false);
    expect(useTemperaturePointFeatureCollection).toHaveBeenCalledWith(
      undefined,
    );
  });
});
