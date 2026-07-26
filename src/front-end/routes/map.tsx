import { createFileRoute } from '@tanstack/react-router';

import { MapPage } from '../features/map/composition/MapPage.ts';

export const Route = createFileRoute('/map')({
  component: MapPage,
});
