import { type PropsWithChildren } from 'react';

import { NavigationBar } from '../../molecules/navigation-bar/NavigationBar.tsx';

import * as styles from './appLayout.css.ts';
import * as navigationStyles from '../../molecules/navigation-bar/navigationBar.css.ts';
import { navigationItems } from './navigationItems.tsx';

type AppLayoutProps = PropsWithChildren<{
  className?: string;
}>;

export function AppLayout({ children, className }: AppLayoutProps) {
  const layoutClassName = className
    ? `${styles.layout} ${className}`
    : styles.layout;

  return (
    <div className={layoutClassName}>
      <div className={styles.content}>{children}</div>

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
  );
}
