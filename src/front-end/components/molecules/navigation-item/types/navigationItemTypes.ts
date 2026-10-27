export type NavigationItemData = {
  label: string;
  destination: '/home' | '/map' | '/national-parks';
};

export type NavigationItemProps = NavigationItemData & {
  hasSeparator: boolean;
};
