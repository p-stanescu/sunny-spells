import { createMapPageContainer } from '../containers/createMapPageContainer.ts';
import { mapLibreMapLifecycleAdapter } from '../map-runtime/adapters/map-libre/mapLibreMapLifecycleAdapter.ts';
import { createMapContainer } from '../map-runtime/containers/createMapContainer.ts';
import { createUseMapViewModel } from '../map-runtime/map-lifecycle/view-models/createUseMapViewModel.ts';

/**
 * Configured map lifecycle view-model hook bound to the concrete MapLibre
 * adapter.
 *
 * @param parameters - The current map container reference.
 * @returns `void`; the hook owns the initialized map lifecycle.
 */
const useMapViewModel = createUseMapViewModel(mapLibreMapLifecycleAdapter);

/**
 * Configured map container that connects the map lifecycle model to its
 * presentation.
 *
 * @returns A `ReactElement` containing the map presentation.
 */
const MapContainer = createMapContainer({
  useMapViewModel,
});

/**
 * Configured route component that composes the map within its page layout.
 *
 * @returns A `ReactElement` containing the complete map page.
 */
export const MapPage = createMapPageContainer({
  MapContainer,
});
