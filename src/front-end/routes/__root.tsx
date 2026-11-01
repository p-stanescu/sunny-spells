import { createRootRoute } from '@tanstack/react-router';

import { AppLayout } from '../components/template/AppLayout.tsx';

export const Route = createRootRoute({
  component: AppLayout,
});
