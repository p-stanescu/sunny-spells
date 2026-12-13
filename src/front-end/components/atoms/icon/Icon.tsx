import * as styles from './icon.css.ts';

type IconProps = {
  name: 'tent' | 'mapPin' | 'forest';
};

export function Icon({ name }: IconProps) {
  return <span className={styles[name]} aria-hidden="true" />;
}
