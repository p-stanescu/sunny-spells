import type { ReactNode } from 'react';

import { Image } from '../../../components/atoms/image/Image.tsx';
import { Heading } from '../../../components/atoms/typorgraphy/heading/heading.tsx';
import { cardTitle } from '../../../global-styles/global.css.ts';
import type { NationalParkCardProps } from './types/nationalParkCardTypes.ts';

import * as styles from './nationalParkCard.css.ts';

export function NationalParkCard({
  park,
  loading = 'lazy',
  fetchPriority = 'auto',
}: NationalParkCardProps): ReactNode {
  return (
    <article className={styles.nationalParkCard}>
      <Image
        className={styles.nationalParkImage}
        src={park.imageSrc}
        alt={`${park.name} landscape`}
        loading={loading}
        fetchPriority={fetchPriority}
      />
      <div className={styles.nationalParkContent}>
        <Heading headingSize="h2" className={cardTitle}>
          {park.name}
        </Heading>
        <p>{park.description}</p>
      </div>
    </article>
  );
}
