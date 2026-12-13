import { Outlet } from '@tanstack/react-router';

import { NavigationBar } from '../../organisms/navigation-bar/NavigationBar.tsx';
import { SplashScreen } from '../../../features/home/splash-screen/splashScreen.tsx';
import * as styles from './appLayout.css.ts';

export function AppLayout() {
  return (
    <>
      {/* Keep the home splash mounted through the redirect from / to /home. */}
      <SplashScreen />

      <div className={`${styles.pageLayout} ${styles.pageScroll}`}>
        <Outlet />
        <NavigationBar />
      </div>
    </>
  );
}
