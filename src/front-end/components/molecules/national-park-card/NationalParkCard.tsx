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
    <article className={styles.nationalParkCard}>
      <Image
        className={styles.nationalParkImage}
        src={imageSrc}
        alt={`${name} landscape`}
        loading={loading}
        fetchPriority={fetchPriority}
      />
      <div className={styles.nationalParkContent}>
        <Heading headingSize="h2" className={styles.nationalParkHeading}>
          {name}
        </Heading>
        <p>{description}</p>
      </div>
    </article>
  );
}
