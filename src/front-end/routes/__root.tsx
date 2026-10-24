import { createRootRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';

import { SplashScreen } from '../components/organisms/splash-screen/splashScreen.tsx';
import { NavigationBar } from '../components/molecules/navigation-bar/NavigationBar.tsx';
import { navigationItems } from '../navigation/navigationItems.tsx';
import * as layoutStyles from '../components/template/appLayout.css.ts';

export const Route = createRootRoute({
  component: AppLayout,
});

function AppLayout() {
  const [showSplash] = useState(() => window.location.pathname === '/');

  return (
    <>
      {showSplash ? <SplashScreen /> : null}

      <div className={layoutStyles.layout}>
        <div className={layoutStyles.content}>
          <Outlet />
        </div>

        <NavigationBar
          items={navigationItems}
          className={layoutStyles.navigation}
        />
      </div>
    </>
  );
}
