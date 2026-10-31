import type { ReactNode } from 'react';

import { Image } from '../../atoms/image/Image.tsx';

import * as styles from './nationalParkCard.css.ts';

type NationalParkCardProps = Readonly<{
  name: string;
  description: string;
  imageSrc: string;
}>;

export function NationalParkCard({
  name,
  description,
  imageSrc,
}: NationalParkCardProps): ReactNode {
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={imageSrc}
        alt={`${name} landscape`}
        loading="lazy"
      />
      <div className={styles.content}>
        <h2 className={styles.heading}>{name}</h2>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
