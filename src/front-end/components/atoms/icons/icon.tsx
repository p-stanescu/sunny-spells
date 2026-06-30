import * as styles from './icon.css.ts';

type IconProps = {
  src: string;
  alt?: string;
  size?: number;
};

export function Icon({ src, alt = '', size }: IconProps) {
  return (
    <img
      className={styles.icon}
      src={src}
      alt={alt}
      style={{
        width: `${size}rem`,
        height: `${size}rem`,
      }}
      draggable={false}
    />
  );
}
