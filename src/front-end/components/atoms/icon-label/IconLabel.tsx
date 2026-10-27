import * as styles from './iconLabel.css.ts';

type IconLabelProps = {
  label: string;
};

export function IconLabel({ label }: IconLabelProps) {
  return <span className={styles.iconLabel}>{label}</span>;
}
