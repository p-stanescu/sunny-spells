import { RouterProvider } from '@tanstack/react-router';

import { SplashScreen } from './components/organisms/splash-screen/splashScreen.tsx';
import { router } from './router.tsx';
import { lightTheme } from './theme/theme.css.ts';

function App() {
  return (
    <div className={lightTheme}>
      <SplashScreen />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
