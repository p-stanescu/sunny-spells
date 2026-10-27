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

  return (
    <nav className={className} aria-label="Primary navigation">
      <ul className={styles.navigationList}>
        {navigationItems.map(({ label, destination }, index) => (
          <NavigationItem
            key={destination}
            label={label}
            destination={destination}
            className={
              index === 0
                ? styles.navigationItem
                : styles.navigationItemWithSeparator
            }
          />
        ))}
      </ul>
    </nav>
  );
}
