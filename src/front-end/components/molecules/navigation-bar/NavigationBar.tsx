import { NavigationItem } from '../navigation-item/NavigationItem.tsx';
import type { NavigationItemData } from '../navigation-item/types/navigationItemTypes.ts';

import * as styles from './navigationBar.css.ts';

export function NavigationBar() {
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
    <nav className={styles.navigation} aria-label="Primary navigation">
      <ul className={styles.navigationList}>
        {navigationItems.map(({ label, destination }, index) => (
          <NavigationItem
            key={destination}
            label={label}
            destination={destination}
            hasSeparator={index > 0}
          />
        ))}
      </ul>
    </nav>
  );
}
