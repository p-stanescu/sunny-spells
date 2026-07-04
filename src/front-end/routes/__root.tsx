import { createRootRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';

import { SplashScreen } from '../components/organisms/splash-screen/splashScreen.tsx';
import { AppLayout } from '../components/template/app-layout/AppLayout.tsx';
import { lightTheme } from '../theme/theme.css.ts';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const [showSplash] = useState(() => window.location.pathname === '/');

  return (
    <div className={lightTheme}>
      {showSplash ? <SplashScreen /> : null}

      <AppLayout>
        <Outlet />
      </AppLayout>
    </div>
  );
}
