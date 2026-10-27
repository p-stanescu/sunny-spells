import * as styles from './icon.css.ts';

type IconProps = {
  name: 'tent' | 'mapPin' | 'forest';
};

export function Icon({ name }: IconProps) {
  const maskClassName = styles[name];

  return (
    <span className={styles.icon} aria-hidden="true">
      <span className={maskClassName} />
    </span>
  );
}
