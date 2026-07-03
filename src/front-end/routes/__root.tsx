import { createRootRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';

import { SplashScreen } from '../components/organisms/splash-screen/splashScreen.tsx';
import { lightTheme } from '../theme/theme.css.ts';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const [shouldShowSplash] = useState(() => window.location.pathname === '/');

  return (
    <div className={lightTheme}>
      {shouldShowSplash && <SplashScreen />}
      <Outlet />
    </div>
  );
}
