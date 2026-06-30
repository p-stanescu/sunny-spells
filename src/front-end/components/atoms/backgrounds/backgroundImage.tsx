import * as styles from './backgroundImage.css.ts';

type BackgroundImageProps = {
  src: string;
  alt?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
};

export function BackgroundImage({
  src,
  alt = '',
  loading = 'eager',
  className,
}: BackgroundImageProps) {
  return (
    <img
      className={[styles.backgroundImage, className].filter(Boolean).join(' ')}
      src={src}
      alt={alt}
      loading={loading}
    />
  );
}
