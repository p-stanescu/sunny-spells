import * as styles from './backgroundImage.css.ts';

type BackgroundImageProps = {
  src: string;
  alt?: string;
};

export function BackgroundImage({ src, alt = '' }: BackgroundImageProps) {
  return <img className={styles.backgroundImage} src={src} alt={alt} />;
}
