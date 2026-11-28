import type { ReactNode } from 'react';

import { LoadingSpinner } from '../../atoms/loading-spinner/LoadingSpinner.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import * as styles from './statusCard.css.ts';
import type {
  StatusCardConfiguration,
  StatusCardProps,
  StatusCardStatus,
} from './types/StatusCardProps.ts';

const statusCardConfiguration: Record<
  StatusCardStatus,
  StatusCardConfiguration
> = {
  loading: {
    role: 'status',
    illustration: <LoadingSpinner />,
  },
  error: {
    role: 'alert',
  },
};

export function StatusCard({
  variant,
  className,
  heading,
  description,
  children,
}: StatusCardProps): ReactNode {
  const { role, illustration } = statusCardConfiguration[variant];

  const cardIllustration = variant === 'loading' ? illustration : children;

  return (
    <div
      className={`${styles.card} ${className}`}
      data-variant={variant}
      aria-label={heading}
      role={role}
    >
      {cardIllustration}

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
