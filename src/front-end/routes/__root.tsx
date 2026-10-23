import { createRootRoute, Outlet } from '@tanstack/react-router';
import { useState } from 'react';

import { SplashScreen } from '../components/organisms/splash-screen/splashScreen.tsx';
import { NavigationBar } from '../components/molecules/navigation-bar/NavigationBar.tsx';
import * as navigationStyles from '../components/molecules/navigation-bar/navigationBar.css.ts';
import { navigationItems } from '../components/template/navigationItems.tsx';
import * as layoutStyles from '../components/template/appLayout.css.ts';
import { lightTheme } from '../theme/theme.css.ts';

export const Route = createRootRoute({
  component: AppLayout,
});

function AppLayout() {
  const [showSplash] = useState(() => window.location.pathname === '/');

  return (
    <div className={lightTheme}>
      {showSplash ? <SplashScreen /> : null}

      <div className={layoutStyles.layout}>
        <div className={layoutStyles.content}>
          <Outlet />
        </div>

        <NavigationBar
          items={navigationItems}
          className={navigationStyles.navigation}
          listClassName={navigationStyles.navigationList}
          itemClassName={navigationStyles.navigationItem}
          linkClassName={navigationStyles.navigationLink}
          activeLinkClassName={navigationStyles.activeNavigationLink}
          iconClassName={navigationStyles.navigationIcon}
          labelClassName={navigationStyles.navigationLabel}
        />
      </div>
    </div>
  );
}
