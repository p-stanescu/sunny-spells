import { Link } from '@tanstack/react-router';

import { Icon } from '../../atoms/icon/Icon.tsx';
import { IconLabel } from '../../atoms/icon-label/IconLabel.tsx';
import type { NavigationItemData } from './types/navigationItemTypes.ts';

import * as styles from './navigationItem.css.ts';

export function NavigationItem({ label, destination }: NavigationItemData) {
  const iconNames = {
    '/home': 'tent',
    '/map': 'mapPin',
    '/national-parks': 'forest',
  } as const;

  const iconName = iconNames[destination];

  const navigationItem = (
    <li>
      <Link
        to={destination}
        viewTransition
        aria-label={label}
        className={styles.navigationLink}
      >
        <span className={styles.iconSurface}>
          <Icon name={iconName} />
        </span>
        <IconLabel label={label} />
      </Link>
    </li>
  );

  return navigationItem;
}
