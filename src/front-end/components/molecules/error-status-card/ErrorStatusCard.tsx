import type { ReactNode } from 'react';

import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './errorStatusCard.css.ts';

type ErrorStatusCardProps = {
  className: string;
  heading: string;
  description: string;
  children: ReactNode;
};

/**
 * Presents a readable terminal error when requested content cannot be loaded.
 *
 * @param props - The failed operation's illustration, heading, and supporting guidance.
 * @returns An accessible alert containing a visible error message.
 */
export function ErrorStatusCard({
  className,
  heading,
  description,
  children,
}: ErrorStatusCardProps): ReactNode {
  return (
    <article
      className={`${styles.card} ${className}`}
      role="alert"
      aria-label={heading}
    >
      {children}

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
