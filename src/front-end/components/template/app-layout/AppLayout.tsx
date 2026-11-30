import { Outlet } from '@tanstack/react-router';

import { NavigationBar } from '../../molecules/navigation-bar/NavigationBar.tsx';
import { SplashScreen } from '../../organisms/splash-screen/splashScreen.tsx';
import * as layoutStyles from './appLayout.css.ts';

/**
 Lives in the template folder because it defines the shared structure for the other three feature pages.
 The root route keeps this layout mounted while Outlet renders the current page,
 so home, national parks and map share the same navigation and content layout.
 */
export function AppLayout() {
  return (
    <>
      <SplashScreen />

      <div className={layoutStyles.layout}>
        <div className={layoutStyles.content}>
          {/* The Outlet component renders the current route's page inside this shared layout */}
          <Outlet />
        </div>

        <NavigationBar />
      </div>
    </>
  );
}
