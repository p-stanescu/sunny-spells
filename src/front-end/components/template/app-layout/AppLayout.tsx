import { Outlet } from '@tanstack/react-router';

import { NavigationBar } from '../../organisms/navigation-bar/NavigationBar.tsx';
import { SplashScreen } from '../../../features/home/splash-screen/splashScreen.tsx';
import * as styles from './appLayout.css.ts';

export function AppLayout() {
  return (
    <>
      {/* Keep the home splash mounted through the redirect from / to /home. */}
      <SplashScreen />

      <div
        id="app-layout"
        className={`${styles.appLayout} ${styles.pageScroll}`}
      >
        <div className={styles.pageContainer}>
          <Outlet />
        </div>
        <NavigationBar />
      </div>
    </>
  );
}
