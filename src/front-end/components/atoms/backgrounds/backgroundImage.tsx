import * as styles from './backgroundImage.css.ts';

type BackgroundImageProps = {
  src: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
};

export function BackgroundImage({
  src,
  alt = '',
  loading = 'eager',
}: BackgroundImageProps) {
  return (
    <img
      className={styles.backgroundImage}
      src={src}
      alt={alt}
      loading={loading}
    />
  );
}
