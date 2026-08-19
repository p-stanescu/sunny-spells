import { useEffect, useRef, useState } from 'react';

import type {
  MapViewModel,
  MountMap,
  UnmountMap,
} from '../types/mapViewModelTypes.ts';

/**
 * Coordinates the map container, initialization state, creation, and cleanup
 * using supplied MapLibre-independent lifecycle operations.
 *
 * @param mountMap - The operation that mounts one map and returns its instance.
 * @param unmountMap - The operation that unmounts a previously mounted map.
 * @returns The container ref that MapPage attaches to its map div and the
 * initialized map instance, or `null` while the map is not ready.
 */
export function useMapViewModel<MapInstance>(
  mountMap: MountMap<MapInstance>,
  unmountMap: UnmountMap<MapInstance>,
): MapViewModel<MapInstance> {
  // MapPage attaches this ref to its map <div>. MapLibre is an imperative
  // JavaScript library rather than a React component, so React only creates
  // the container. MapLibre then creates and updates its own canvas, controls,
  // and other DOM elements inside that container.
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // setInitializedMap is passed into mountMap below as a callback. mountMap
  // calls it with the MapLibre instance after the map finishes loading. This
  // stores that initialized map in state and rerenders MapPage.
  const [initializedMap, setInitializedMap] = useState<MapInstance | null>(
    null,
  );

  useEffect(() => {
    // React assigns the rendered map <div> to current before this effect runs.
    const mapContainer = mapContainerRef.current;

    // There is nowhere to render the map if MapPage did not attach the ref to
    // its map <div>.
    if (mapContainer === null) {
      return;
    }

    // Passes the container <div> to mountMap. MapLibre creates a map instance
    // and appends its canvas and internal DOM elements inside that container.
    // mountedMap is the actual JavaScript map instance returned by mountMap.
    // The instance controls the visible map through methods such as addLayer
    // and remove, but it is not the container <div> or the rendered canvas.
    // It stays in this closure so the same map can be removed later.
    const mountedMap: MapInstance = mountMap(mapContainer, setInitializedMap);

    // This cleanup runs when the user navigates away and MapPage unmounts, or
    // before the effect reruns because mountMap or unmountMap was replaced. It
    // passes the exact mounted map instance to unmountMap, releasing MapLibre's
    // WebGL context, event listeners, controls, and generated DOM. Without this
    // cleanup, the browser could keep those unused resources after the visible
    // map is gone. Repeated visits or effect reruns would accumulate them,
    // causing a resource leak. Those retained objects can also prevent memory
    // from being reclaimed, creating a memory leak that increases browser and
    // GPU usage, slows the page, and can eventually exhaust available
    // resources or crash the tab. Another effect run could also create a
    // duplicate map while the previous instance is still retained.
    const useMapViewModelCleanUp = (): void => {
      unmountMap(mountedMap);
      setInitializedMap(null);
    };

    return useMapViewModelCleanUp;
    // mountMap and unmountMap are dependencies because this effect calls them.
    // MapPage passes stable imported functions, so the effect normally mounts
    // once and only reruns if those lifecycle operations are replaced.
  }, [mountMap, unmountMap]);

  return {
    initializedMap,
    mapContainerRef,
  };
}
