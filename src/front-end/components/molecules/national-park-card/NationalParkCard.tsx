import type { ReactNode } from 'react';
import type { NationalPark } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import { Image } from '../../atoms/image/Image.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './nationalParkCard.css.ts';

type NationalParkCardProps = Readonly<{
  name: NationalPark['name'];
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
        <Heading headingSize="h2" className={styles.heading}>
          {name}
        </Heading>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
