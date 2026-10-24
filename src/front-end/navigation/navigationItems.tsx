import * as styles from '../components/molecules/navigation-bar/navigationLink.css.ts';

export const navigationItems = [
  {
    label: 'Home',
    destination: '/home' as const,
    icon: <span className={styles.homeNavigationIcon} aria-hidden="true" />,
  },
  {
    label: 'Map',
    destination: '/map' as const,
    icon: <span className={styles.mapNavigationIcon} aria-hidden="true" />,
  },
  {
    label: 'National Parks',
    destination: '/national-parks' as const,
    icon: (
      <span className={styles.nationalParkNavigationIcon} aria-hidden="true" />
    ),
  },
];
