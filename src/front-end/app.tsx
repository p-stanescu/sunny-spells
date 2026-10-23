import { RouterProvider } from '@tanstack/react-router';

import { router } from './router.tsx';

function App() {
  const app = <RouterProvider router={router} />;

  return app;
}

export default App;
