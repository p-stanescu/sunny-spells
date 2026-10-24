import { Link } from '@tanstack/react-router';
import { type ReactNode } from 'react';

import { IconLabel } from '../../atoms/icon-label/IconLabel.tsx';
import { Icon } from '../../atoms/icon/Icon.tsx';

import * as styles from './navigationBar.css.ts';
import * as linkStyles from './navigationLink.css.ts';

type NavigationItem = {
  label: string;
  destination: '/home' | '/map' | '/national-parks';
  icon: ReactNode;
};

type NavigationBarProps = {
  items: NavigationItem[];
  className: string;
};

export function NavigationBar({ items, className }: NavigationBarProps) {
  const navigationItems = items.map(({ label, destination, icon }) => (
    <li key={destination} className={styles.navigationItem}>
      <Link
        to={destination}
        className={linkStyles.navigationLink}
        activeProps={{ className: linkStyles.activeNavigationLink }}
      >
        <Icon className={linkStyles.navigationIcon}>{icon}</Icon>
        <IconLabel className={linkStyles.navigationLabel}>{label}</IconLabel>
      </Link>
    </li>
  ));

  const navigationClassName = `${className} ${styles.navigation}`;

  const navigationBar = (
    <nav className={navigationClassName} aria-label="Primary navigation">
      <ul className={styles.navigationList}>{navigationItems}</ul>
    </nav>
  );

  return navigationBar;
}
