import { Link } from '@tanstack/react-router';

import { Icon } from '../../atoms/icon/Icon.tsx';
import { IconLabel } from '../../atoms/icon-label/IconLabel.tsx';
import type { NavigationItemProps } from './types/navigationItemTypes.ts';

import * as styles from './navigationItem.css.ts';
import * as iconStyles from './navigationIcon.css.ts';
import * as labelStyles from './navigationLabel.css.ts';

export function NavigationItem({
  label,
  destination,
  hasSeparator,
}: NavigationItemProps) {
  const iconClassNames = {
    '/home': iconStyles.homeNavigationIcon,
    '/map': iconStyles.mapNavigationIcon,
    '/national-parks': iconStyles.nationalParkNavigationIcon,
  };

  const iconClassName = iconClassNames[destination];

  const navigationItemClassName =
    hasSeparator === true
      ? styles.navigationItemWithSeparator
      : styles.navigationItem;

  const navigationItem = (
    <li className={navigationItemClassName}>
      <Link
        to={destination}
        className={styles.navigationLink}
        activeProps={{ className: styles.activeNavigationLink }}
      >
        <Icon className={iconStyles.navigationIcon}>
          <span className={iconClassName} aria-hidden="true" />
        </Icon>
        <IconLabel className={labelStyles.navigationLabel}>{label}</IconLabel>
      </Link>
    </li>
  );

  return navigationItem;
}
