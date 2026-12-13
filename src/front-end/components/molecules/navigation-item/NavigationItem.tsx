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

  return (
    <Link
      to={destination}
      viewTransition
      aria-label={label}
      className={styles.navigationLink}
    >
      <span className={styles.iconSurface}>
        <Icon name={iconNames[destination]} />
      </span>
      <IconLabel label={label} />
    </Link>
  );
}
