import { Link } from '@tanstack/react-router';
import { type ReactNode } from 'react';

import { IconLabel } from '../../atoms/icon-label/IconLabel.tsx';
import { Icon } from '../../atoms/icon/Icon.tsx';

type NavigationItem = {
  label: string;
  to: '/home' | '/map' | '/national-parks';
  icon: ReactNode;
};

type NavigationBarProps = {
  items: NavigationItem[];
  className: string;
  listClassName: string;
  itemClassName: string;
  linkClassName: string;
  activeLinkClassName: string;
  iconClassName: string;
  labelClassName: string;
};

export function NavigationBar({
  items,
  className,
  listClassName,
  itemClassName,
  linkClassName,
  activeLinkClassName,
  iconClassName,
  labelClassName,
}: NavigationBarProps) {
  const navigationItems = items.map(({ label, to, icon }) => (
    <li key={to} className={itemClassName}>
      <Link
        to={to}
        className={linkClassName}
        activeProps={{ className: activeLinkClassName }}
      >
        <Icon className={iconClassName}>{icon}</Icon>
        <IconLabel className={labelClassName}>{label}</IconLabel>
      </Link>
    </li>
  ));

  return (
    <nav className={className} aria-label="Primary navigation">
      <ul className={listClassName}>{navigationItems}</ul>
    </nav>
  );
}
