import { NavigationItem } from '../../molecules/navigation-item/NavigationItem.tsx';
import type { NavigationItemData } from '../../molecules/navigation-item/types/navigationItemTypes.ts';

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
    <nav className={styles.navbar} aria-label="Primary navigation">
      <ul className={styles.navigationList}>
        {navigationItems.map(({ label, destination }) => (
          <NavigationItem
            key={destination}
            label={label}
            destination={destination}
          />
        ))}
      </ul>
    </nav>
  );
}
