import { Outlet } from '@tanstack/react-router';

import { SplashScreen } from '../../../features/home/splash-screen/splashScreen.tsx';
import { NavigationBar } from '../../organisms/navigation-bar/NavigationBar.tsx';
import * as styles from './appLayout.css.ts';

export function AppLayout() {
  return (
    <>
      <SplashScreen />

      <div id="app-layout" className={styles.appPageLayout}>
        <div id="app-page" className={styles.appPageContainer}>
          <Outlet />
        </div>
        <NavigationBar />
      </div>
    </>
  );
}
