import { RouterProvider } from '@tanstack/react-router';

import { router } from './router.tsx';
import { lightTheme } from './theme/theme.css.ts';

function App() {
  return (
    <div className={lightTheme}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
