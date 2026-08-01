import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-lifecycle/types/mapViewModelTypes.ts';
import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';
import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

type LoadedMap = {
  id: string;
};

type BoundaryQuery = {
  data: NationalParkBoundary[] | undefined;
  isError: boolean;
  isPending: boolean;
  isSuccess: boolean;
};

type TemperatureQuery = {
  data: TemperatureData | undefined;
};

const {
  applyNationalParkBoundaries,
  applyTemperaturePoints,
  mountMap,
  unmountMap,
  useDisplayNationalParkBoundaries,
  useDisplayTemperaturePoints,
  useMapViewModel,
  useNationalParkBoundaries,
  useTemperatureData,
} = vi.hoisted(() => ({
  applyNationalParkBoundaries: vi.fn(),
  applyTemperaturePoints: vi.fn(),
  mountMap: vi.fn(),
  unmountMap: vi.fn(),
  useDisplayNationalParkBoundaries: vi.fn(),
  useDisplayTemperaturePoints: vi.fn(),
  useMapViewModel:
    vi.fn<
      (
        mountMapDependency: unknown,
        unmountMapDependency: unknown,
      ) => MapViewModel<LoadedMap>
    >(),
  useNationalParkBoundaries: vi.fn<(mapIsReady: boolean) => BoundaryQuery>(),
  useTemperatureData: vi.fn<(mapIsReady: boolean) => TemperatureQuery>(),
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

vi.mock('../../national-park-boundary/applyNationalParkBoundaries.ts', () => ({
  applyNationalParkBoundaries,
}));

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);

vi.mock('../../national-park-boundary/useNationalParkBoundaries.ts', () => ({
  useNationalParkBoundaries,
}));

vi.mock('../../temperature-points/applyTemperaturePoints.ts', () => ({
  applyTemperaturePoints,
}));

vi.mock('../../temperature-points/useDisplayTemperaturePoints.ts', () => ({
  useDisplayTemperaturePoints,
}));

vi.mock('../../temperature-points/useTemperatureData.ts', () => ({
  useTemperatureData,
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
  const loadedMap: LoadedMap = {
    id: 'loaded-map',
  };

  const nationalParkBoundary: NationalParkBoundary = {
    id: 'north-york-moors',
    name: 'North York Moors',
    boundary: {
      type: 'Polygon',
      coordinates: [
        [
          [-0.9, 54.2],
          [-0.8, 54.3],
          [-0.9, 54.2],
        ],
      ],
    },
  };

  const nationalParkBoundaries = [nationalParkBoundary];

  const mapContainerRef = createRef<HTMLDivElement>();

  const temperatureData: TemperatureData = {
    generatedAt: '2026-08-01T12:00:00.000Z',
    nationalParks: {},
  };

  beforeEach(() => {
    vi.clearAllMocks();

    const mapViewModel: MapViewModel<LoadedMap> = {
      loadedMap,
      mapContainerRef,
    };

    useMapViewModel.mockReturnValue(mapViewModel);
    useNationalParkBoundaries.mockReturnValue({
      data: nationalParkBoundaries,
      isError: false,
      isPending: false,
      isSuccess: true,
    });
    useTemperatureData.mockReturnValue({
      data: temperatureData,
    });
  });

  it('renders the map and coordinates its independent concerns', () => {
    render(<MapPage />);

    const mapPage = screen.getByRole('main');

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    const mapPageContainsMapElement = mapPage.contains(mapElement);

    expect(useMapViewModel).toHaveBeenCalledOnce();
    expect(useMapViewModel).toHaveBeenCalledWith(mountMap, unmountMap);
    expect(useNationalParkBoundaries).toHaveBeenCalledWith(true);
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      loadedMap,
      nationalParkBoundaries,
      applyNationalParkBoundaries,
    );
    expect(useTemperatureData).toHaveBeenCalledWith(true);
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(
      loadedMap,
      temperatureData,
      applyTemperaturePoints,
    );
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });

  it('shows boundary loading progress after the base map loads', () => {
    useNationalParkBoundaries.mockReturnValue({
      data: undefined,
      isError: false,
      isPending: true,
      isSuccess: false,
    });

    render(<MapPage />);

    const loadingStatus = screen.getByRole('status');

    expect(loadingStatus.textContent).toBe('Loading national park boundaries…');
    expect(loadingStatus.hasAttribute('hidden')).toBe(false);
    expect(useTemperatureData).toHaveBeenCalledWith(true);
  });

  it('does not show boundary loading progress before the base map loads', () => {
    useMapViewModel.mockReturnValue({
      loadedMap: null,
      mapContainerRef,
    });

    useNationalParkBoundaries.mockReturnValue({
      data: undefined,
      isError: false,
      isPending: true,
      isSuccess: false,
    });

    render(<MapPage />);

    expect(useNationalParkBoundaries).toHaveBeenCalledWith(false);
    expect(useTemperatureData).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('reports a boundary request failure without removing the map', () => {
    useNationalParkBoundaries.mockReturnValue({
      data: undefined,
      isError: true,
      isPending: false,
      isSuccess: false,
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
    expect(useTemperatureData).toHaveBeenCalledWith(true);
  });
});
