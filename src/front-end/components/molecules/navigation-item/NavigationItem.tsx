import { Link } from '@tanstack/react-router';

import { Icon } from '../../atoms/icon/Icon.tsx';
import { IconLabel } from '../../atoms/icon-label/IconLabel.tsx';
import type { NavigationItemProps } from './types/navigationItemTypes.ts';

import * as styles from './navigationItem.css.ts';

export function NavigationItem({
  label,
  destination,
  hasSeparator,
}: NavigationItemProps) {
  const iconNames = {
    '/home': 'tent',
    '/map': 'mapPin',
    '/national-parks': 'forest',
  } as const;

  const iconName = iconNames[destination];

  let navigationItemClassName: string;

  if (hasSeparator === true) {
    navigationItemClassName = styles.navigationItemWithSeparator;
  } else {
    navigationItemClassName = styles.navigationItem;
  }

  const navigationItem = (
    <li className={navigationItemClassName}>
      <Link
        to={destination}
        aria-label={label}
        className={styles.navigationLink}
        activeProps={{ className: styles.activeNavigationLink }}
      >
        <Icon name={iconName} />
        <IconLabel label={label} />
      </Link>
    </li>
  );

  return navigationItem;
}
