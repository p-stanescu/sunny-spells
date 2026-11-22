import { Outlet } from '@tanstack/react-router';

import { SplashScreen } from '../organisms/splash-screen/splashScreen.tsx';
import { NavigationBar } from '../molecules/navigation-bar/NavigationBar.tsx';
import * as layoutStyles from './appLayout.css.ts';

export function AppLayout() {
  return (
    <>
      <SplashScreen />

      <div className={layoutStyles.layout}>
        <div className={layoutStyles.content}>
          <Outlet />
        </div>

        <NavigationBar />
      </div>
    </>
  );
}
