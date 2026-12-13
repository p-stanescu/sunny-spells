import { NavigationItem } from '../../molecules/navigation-item/NavigationItem.tsx';
import { navigationItems } from './navigationItems.ts';

import * as styles from './navigationBar.css.ts';

export function NavigationBar() {
  return (
    <nav className={styles.navbar} aria-label="Primary navigation">
      {navigationItems.map((item) => (
        <NavigationItem key={item.destination} {...item} />
      ))}
    </nav>
  );
}
