import type { ReactNode } from 'react';

import { LoadingSpinner } from '../../atoms/loading-spinner/LoadingSpinner.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './loadingStatusCard.css.ts';

type LoadingStatusCardProps = {
  className: string;
  heading: string;
  description: string;
};

/**
 * Presents a readable loading state while content is being retrieved.
 *
 * @param props - The loading operation's heading and supporting description.
 * @returns An accessible live status containing a spinner and loading message.
 */
export function LoadingStatusCard({
  className,
  heading,
  description,
}: LoadingStatusCardProps): ReactNode {
  return (
    <div
      className={`${styles.card} ${className}`}
      role="status"
      aria-label={heading}
      aria-live="polite"
      aria-busy="true"
    >
      <LoadingSpinner />

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
