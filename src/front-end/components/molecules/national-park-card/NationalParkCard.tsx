import type { ComponentProps, ReactNode } from 'react';
import type { NationalPark } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import { Image } from '../../atoms/image/Image.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './nationalParkCard.css.ts';

type NationalParkCardProps = Readonly<{
  name: NationalPark['name'];
  description: string;
  imageSrc: string;
  loading?: ComponentProps<'img'>['loading'];
  fetchPriority?: ComponentProps<'img'>['fetchPriority'];
}>;

export function NationalParkCard({
  name,
  description,
  imageSrc,
  loading = 'lazy',
  fetchPriority = 'auto',
}: NationalParkCardProps): ReactNode {
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={imageSrc}
        alt={`${name} landscape`}
        loading={loading}
        fetchPriority={fetchPriority}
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
