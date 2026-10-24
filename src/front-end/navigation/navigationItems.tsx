import * as styles from '../components/molecules/navigation-bar/navigationBar.css.ts';

export const navigationItems = [
  {
    label: 'Home',
    to: '/home' as const,
    icon: <span className={styles.homeNavigationIcon} aria-hidden="true" />,
  },
  {
    label: 'Map',
    to: '/map' as const,
    icon: <span className={styles.mapNavigationIcon} aria-hidden="true" />,
  },
  {
    label: 'National Parks',
    to: '/national-parks' as const,
    icon: (
      <span className={styles.nationalParkNavigationIcon} aria-hidden="true" />
    ),
  },
];
