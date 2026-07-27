import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { MapViewModel } from '../../map-lifecycle/types/mapViewModelTypes.ts';
import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

type LoadedMap = {
  id: string;
};

type BoundaryQuery = {
  data: NationalParkBoundary | null | undefined;
  isError: boolean;
  isPending: boolean;
};

const {
  applyNationalParkBoundary,
  mountMap,
  unmountMap,
  useDisplayNationalParkBoundary,
  useMapViewModel,
  useNorthYorkMoorsBoundary,
} = vi.hoisted(() => ({
  applyNationalParkBoundary: vi.fn(),
  mountMap: vi.fn(),
  unmountMap: vi.fn(),
  useDisplayNationalParkBoundary: vi.fn(),
  useMapViewModel:
    vi.fn<
      (
        mountMapDependency: unknown,
        unmountMapDependency: unknown,
      ) => MapViewModel<LoadedMap>
    >(),
  useNorthYorkMoorsBoundary: vi.fn<(mapIsReady: boolean) => BoundaryQuery>(),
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

vi.mock('../../national-park-boundary/applyNationalParkBoundary.ts', () => ({
  applyNationalParkBoundary,
}));

vi.mock(
  '../../national-park-boundary/useDisplayNationalParkBoundary.ts',
  () => ({
    useDisplayNationalParkBoundary,
  }),
);

vi.mock('../../national-park-boundary/useNorthYorkMoorsBoundary.ts', () => ({
  useNorthYorkMoorsBoundary,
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

  const mapContainerRef = createRef<HTMLDivElement>();

  beforeEach(() => {
    vi.clearAllMocks();

    const mapViewModel: MapViewModel<LoadedMap> = {
      loadedMap,
      mapContainerRef,
    };

    useMapViewModel.mockReturnValue(mapViewModel);
    useNorthYorkMoorsBoundary.mockReturnValue({
      data: nationalParkBoundary,
      isError: false,
      isPending: false,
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
    expect(useNorthYorkMoorsBoundary).toHaveBeenCalledWith(true);
    expect(useDisplayNationalParkBoundary).toHaveBeenCalledWith(
      loadedMap,
      nationalParkBoundary,
      applyNationalParkBoundary,
    );
    expect(mapPageContainsMapElement).toBe(true);
    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapPage.className).not.toBe('');
    expect(mapElement.className).not.toBe('');
  });

  it('shows boundary loading progress after the base map loads', () => {
    useNorthYorkMoorsBoundary.mockReturnValue({
      data: undefined,
      isError: false,
      isPending: true,
    });

    render(<MapPage />);

    const loadingStatus = screen.getByRole('status');

    expect(loadingStatus.textContent).toBe('Loading national park boundaries…');
    expect(loadingStatus.hasAttribute('hidden')).toBe(false);
  });

  it('does not show boundary loading progress before the base map loads', () => {
    useMapViewModel.mockReturnValue({
      loadedMap: null,
      mapContainerRef,
    });

    useNorthYorkMoorsBoundary.mockReturnValue({
      data: undefined,
      isError: false,
      isPending: true,
    });

    render(<MapPage />);

    expect(useNorthYorkMoorsBoundary).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('reports a boundary request failure without removing the map', () => {
    useNorthYorkMoorsBoundary.mockReturnValue({
      data: undefined,
      isError: true,
      isPending: false,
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
  });
});
