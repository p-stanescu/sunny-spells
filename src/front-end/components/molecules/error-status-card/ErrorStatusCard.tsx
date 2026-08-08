import type { ReactNode } from 'react';

import { ErrorIndicator } from '../../atoms/error-indicator/ErrorIndicator.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './errorStatusCard.css.ts';

type ErrorStatusCardProps = {
  heading: string;
  description: string;
};

/**
 * Presents a readable terminal error when requested content cannot be loaded.
 *
 * @param props - The failed operation's heading and supporting guidance.
 * @returns An accessible alert containing a visible error message.
 */
export function ErrorStatusCard({
  heading,
  description,
}: ErrorStatusCardProps): ReactNode {
  return (
    <article className={styles.card} role="alert" aria-label={heading}>
      <ErrorIndicator />

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
