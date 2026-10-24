import { NavigationItem } from '../navigation-item/NavigationItem.tsx';
import type { NavigationItemData } from '../navigation-item/types/navigationItemTypes.ts';

import * as styles from './navigationBar.css.ts';

type NavigationBarProps = {
  className: string;
};

export function NavigationBar({ className }: NavigationBarProps) {
  const navigationItems: NavigationItemData[] = [
    {
      label: 'Home',
      destination: '/home',
    },
    {
      label: 'Map',
      destination: '/map',
    },
    {
      label: 'National Parks',
      destination: '/national-parks',
    },
  ];

  const navigationLinks = navigationItems.map(({ label, destination }) => (
    <NavigationItem
      key={destination}
      label={label}
      destination={destination}
      className={styles.navigationItem}
    />
  ));

  const navigationClassName = `${className} ${styles.navigation}`;

  const navigationBar = (
    <nav className={navigationClassName} aria-label="Primary navigation">
      <ul className={styles.navigationList}>{navigationLinks}</ul>
    </nav>
  );

  return navigationBar;
}
