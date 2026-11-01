import { Outlet } from '@tanstack/react-router';
import { useState } from 'react';

import { SplashScreen } from '../organisms/splash-screen/splashScreen.tsx';
import { NavigationBar } from '../molecules/navigation-bar/NavigationBar.tsx';
import * as layoutStyles from './appLayout.css.ts';

export function AppLayout() {
  const [showSplash] = useState(() => window.location.pathname === '/');

  return (
    <>
      {showSplash ? <SplashScreen /> : null}

      <div className={layoutStyles.layout}>
        <div className={layoutStyles.content}>
          <Outlet />
        </div>

        <NavigationBar />
      </div>
    </>
  );
}
