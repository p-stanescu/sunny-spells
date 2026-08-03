import { createRef } from 'react';

import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-lifecycle/types/mapViewModelTypes.ts';
import type {
  NationalParkBoundaryFeatureCollection,
  NationalParks,
} from '../../national-park-boundary/nationalParkBoundaryTypes.ts';
import type {
  TemperatureData,
  TemperaturePointFeatureCollection,
} from '../../temperature-points/temperaturePointTypes.ts';

type InitializedMap = {
  id: string;
};

const {
  getNationalParkBoundaries,
  getTemperatureData,
  mountMap,
  unmountMap,
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
  useMapViewModel,
  useNationalParkBoundaryData,
  useNationalParkBoundaryFeatureCollection,
  useTemperatureData,
  useTemperaturePointFeatureCollection,
} = vi.hoisted(() => ({
  getNationalParkBoundaries: vi.fn(),
  getTemperatureData: vi.fn(),
  mountMap: vi.fn(),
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
  useNationalParkBoundaryData: vi.fn(),
  useNationalParkBoundaryFeatureCollection: vi.fn(),
  useTemperatureData: vi.fn(),
  useTemperaturePointFeatureCollection: vi.fn(),
}));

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

vi.mock('../../national-park-boundary/getNationalParkBoundaries.ts', () => ({
  getNationalParkBoundaries,
}));

vi.mock('../../national-park-boundary/useNationalParkBoundaryData.ts', () => ({
  useNationalParkBoundaryData,
}));

vi.mock(
  '../../national-park-boundary/useNationalParkBoundaryFeatureCollection.ts',
  () => ({
    useNationalParkBoundaryFeatureCollection,
  }),
);

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);

vi.mock('../../temperature-points/getTemperatureData.ts', () => ({
  getTemperatureData,
}));

vi.mock('../../temperature-points/useTemperatureData.ts', () => ({
  useTemperatureData,
}));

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
  boundaryError: 'boundaryError',
  boundarySpinner: 'boundarySpinner',
  boundaryStatus: 'boundaryStatus',
  map: 'map',
  page: 'page',
}));

import { MapPage } from '../../MapPage.tsx';

describe('MapPage', () => {
  const initializedMap: InitializedMap = {
    id: 'initialized-map',
  };

  const mapContainerRef = createRef<HTMLDivElement>();

  const nationalParks: NationalParks = {};

  const nationalParkBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
    {
      type: 'FeatureCollection',
      features: [],
    };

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
    useNationalParkBoundaryData.mockReturnValue({
      nationalParks,
      isError: false,
      isLoading: false,
    });
    useNationalParkBoundaryFeatureCollection.mockReturnValue(
      nationalParkBoundaryFeatureCollection,
    );
    useTemperatureData.mockReturnValue({
      temperatureData,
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
    expect(useNationalParkBoundaryData).toHaveBeenCalledWith(
      getNationalParkBoundaries,
    );
    expect(useNationalParkBoundaryFeatureCollection).toHaveBeenCalledWith(
      nationalParks,
    );
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
      nationalParkBoundaryFeatureCollection,
    );
    expect(useTemperatureData).toHaveBeenCalledWith(getTemperatureData);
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

  it('shows boundary loading progress after the base map loads', () => {
    useNationalParkBoundaryData.mockReturnValue({
      nationalParks: undefined,
      isError: false,
      isLoading: true,
    });

    render(<MapPage />);

    const loadingStatus = screen.getByRole('status');

    expect(loadingStatus.textContent).toBe('Loading national park boundaries…');
    expect(loadingStatus.hasAttribute('hidden')).toBe(false);
    expect(useTemperatureData).toHaveBeenCalledOnce();
  });

  it('fetches data and prepares GeoJSON while the base map initializes', () => {
    useMapViewModel.mockReturnValue({
      initializedMap: null,
      mapContainerRef,
    });

    render(<MapPage />);

    expect(useNationalParkBoundaryData).toHaveBeenCalledOnce();
    expect(useNationalParkBoundaryFeatureCollection).toHaveBeenCalledOnce();
    expect(useTemperatureData).toHaveBeenCalledOnce();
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

  it('reports a boundary request failure without removing the map', () => {
    useNationalParkBoundaryData.mockReturnValue({
      nationalParks: undefined,
      isError: true,
      isLoading: false,
    });

    render(<MapPage />);

    const boundaryError = screen.getByRole('alert');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    expect(boundaryError.textContent).toBe(
      'National park boundaries could not be loaded.',
    );
    expect(boundaryError.hasAttribute('hidden')).toBe(false);
    expect(mapElement.hasAttribute('hidden')).toBe(false);
    expect(useTemperatureData).toHaveBeenCalledOnce();
  });
});
