import type { ReactNode } from 'react';

import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './constructionStatusCard.css.ts';

type ConstructionStatusCardProps = {
  heading: string;
  description: string;
  icon: ReactNode;
};

/**
 * Presents a readable placeholder for a page whose content is still being built.
 *
 * @param props - The under-construction page's icon, heading, and supporting message.
 * @returns An accessible status containing a visible under-construction message.
 */
export function ConstructionStatusCard({
  heading,
  description,
  icon,
}: ConstructionStatusCardProps): ReactNode {
  return (
    <article className={styles.card} role="status" aria-label={heading}>
      {icon}

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
