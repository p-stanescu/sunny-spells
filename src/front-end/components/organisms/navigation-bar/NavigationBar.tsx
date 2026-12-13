import { NavigationItem } from '../../molecules/navigation-item/NavigationItem.tsx';
import { navigationItems } from './navigationItems.ts';

import * as styles from './navigationBar.css.ts';

export function NavigationBar() {
  return (
    <nav
      className={`${styles.navbarLayout} ${styles.navbarAppearance}`}
      aria-label="Primary navigation"
    >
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
