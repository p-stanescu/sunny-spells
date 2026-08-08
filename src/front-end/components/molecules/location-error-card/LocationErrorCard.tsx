import type { ReactNode } from 'react';

import locationServicesDisabledIcon from '../../../assets/icons/location-services-disabled.svg';
import { OverlayImage } from '../../atoms/overlays/overlayImage.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './locationErrorCard.css.ts';

type LocationErrorCardProps = {
  heading: string;
  description: string;
};

/**
 * Explains why nearby national park cards cannot be shown when the user's
 * current location cannot be obtained.
 *
 * @param props - The heading and recovery guidance for the location failure.
 * @returns An accessible replacement for the national-parks carousel.
 */
export function LocationErrorCard({
  heading,
  description,
}: LocationErrorCardProps): ReactNode {
  return (
    <article className={styles.card} aria-label={heading}>
      <OverlayImage
        className={styles.icon}
        src={locationServicesDisabledIcon}
        alt=""
      />

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
