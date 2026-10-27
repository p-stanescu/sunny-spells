import * as styles from './icon.css.ts';

type IconProps = {
  maskClassName: string;
};

export function Icon({ maskClassName }: IconProps) {
  return (
    <span className={styles.icon} aria-hidden="true">
      <span className={maskClassName} />
    </span>
  );
}
