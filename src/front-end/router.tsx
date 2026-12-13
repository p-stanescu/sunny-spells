import { createRouter } from '@tanstack/react-router';

import { routeTree } from './routeTree.gen.ts';

export const router = createRouter({
  routeTree,
  scrollToTopSelectors: ['#app-layout'],
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
