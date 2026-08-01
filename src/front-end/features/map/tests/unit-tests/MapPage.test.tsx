import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-lifecycle/types/mapViewModelTypes.ts';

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

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundaries.ts',
  () => ({
    useDisplayNationalParkBoundaries,
  }),
);

vi.mock('../../temperature-points/getTemperatureData.ts', () => ({
  getTemperatureData,
}));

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

  beforeEach(() => {
    vi.clearAllMocks();

    const mapViewModel: MapViewModel<InitializedMap> = {
      initializedMap,
      mapContainerRef,
    };

    useMapViewModel.mockReturnValue(mapViewModel);
    useDisplayNationalParkBoundaries.mockReturnValue({
      isError: false,
      isLoading: false,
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
    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
      getNationalParkBoundaries,
    );
    expect(useDisplayTemperaturePoints).toHaveBeenCalledWith(
      initializedMap,
      getTemperatureData,
    );
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });

  it('shows boundary loading progress after the base map loads', () => {
    useDisplayNationalParkBoundaries.mockReturnValue({
      isError: false,
      isLoading: true,
    });

    render(<MapPage />);

    const loadingStatus = screen.getByRole('status');

    expect(loadingStatus.textContent).toBe('Loading national park boundaries…');
    expect(loadingStatus.hasAttribute('hidden')).toBe(false);
    expect(useDisplayTemperaturePoints).toHaveBeenCalledOnce();
  });

  it('shows boundary loading progress while the base map initializes', () => {
    useMapViewModel.mockReturnValue({
      initializedMap: null,
      mapContainerRef,
    });

    useDisplayNationalParkBoundaries.mockReturnValue({
      isError: false,
      isLoading: true,
    });

    render(<MapPage />);

    expect(useDisplayNationalParkBoundaries).toHaveBeenCalledOnce();
    expect(useDisplayTemperaturePoints).toHaveBeenCalledOnce();
    expect(screen.getByRole('status')).not.toBeNull();
  });

  it('reports a boundary request failure without removing the map', () => {
    useDisplayNationalParkBoundaries.mockReturnValue({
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
    expect(useDisplayTemperaturePoints).toHaveBeenCalledOnce();
  });
});
