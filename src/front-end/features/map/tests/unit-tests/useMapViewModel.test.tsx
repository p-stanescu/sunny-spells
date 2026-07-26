import type { ReactElement } from 'react';
import { render, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useMapViewModel } from '../../map-runtime/map-lifecycle/view-models/useMapViewModel.ts';

function setupMapViewModelTest() {
  const unmountMap = vi.fn();

  const dependencies = {
    mountMap: vi.fn(() => unmountMap),
  };

  return {
    dependencies,
    unmountMap,
  };
}

describe('useMapViewModel', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not mount a map when its returned container ref is not rendered', () => {
    const { dependencies } = setupMapViewModelTest();

    const { result } = renderHook(() => useMapViewModel(dependencies));

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(dependencies.mountMap).not.toHaveBeenCalled();
  });

  it('mounts one map in its rendered container', () => {
    const { dependencies } = setupMapViewModelTest();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel(dependencies);

      return <div ref={mapContainerRef} />;
    };

    const { rerender } = render(<MapViewModelConsumer />);

    rerender(<MapViewModelConsumer />);

    expect(dependencies.mountMap).toHaveBeenCalledOnce();
    expect(dependencies.mountMap).toHaveBeenCalledWith(
      expect.any(HTMLDivElement),
    );
  });

  it('runs the map cleanup when its consumer unmounts', () => {
    const { dependencies, unmountMap } = setupMapViewModelTest();

    /**
     * Attaches the view-model's render data to a test-only map element.
     *
     * @returns A `ReactElement` using the map container reference.
     */
    const MapViewModelConsumer = (): ReactElement => {
      const { mapContainerRef } = useMapViewModel(dependencies);

      return <div ref={mapContainerRef} />;
    };

    const { unmount } = render(<MapViewModelConsumer />);

    unmount();

    expect(unmountMap).toHaveBeenCalledOnce();
  });
});
