import { type PropsWithChildren } from 'react';

import { NavigationBar } from '../../molecules/navigation-bar/NavigationBar.tsx';

import * as styles from './appLayout.css.ts';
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
        className={styles.navigation}
        listClassName={styles.navigationList}
        itemClassName={styles.navigationItem}
        linkClassName={styles.navigationLink}
        activeLinkClassName={styles.activeNavigationLink}
        iconClassName={styles.navigationIcon}
        labelClassName={styles.navigationLabel}
      />
    </div>
  );
}
