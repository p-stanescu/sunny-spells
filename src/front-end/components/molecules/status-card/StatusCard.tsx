import type { ReactNode } from 'react';

import { ErrorIcon } from '../../atoms/error-icon/ErrorIcon.tsx';
import { LoadingSpinner } from '../../atoms/loading-spinner/LoadingSpinner.tsx';
import { LocationErrorIcon } from '../../atoms/location-error-icon/LocationErrorIcon.tsx';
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
    appearance: 'loading',
    role: 'status',
    illustration: <LoadingSpinner />,
  },
  error: {
    appearance: 'error',
    role: 'alert',
    illustration: <ErrorIcon />,
  },
  'location-error': {
    appearance: 'error',
    role: 'alert',
    illustration: <LocationErrorIcon />,
  },
};

export function StatusCard({
  variant,
  className,
  heading,
  description,
}: StatusCardProps): ReactNode {
  const { appearance, role, illustration } = statusCardConfiguration[variant];

  return (
    <div
      className={`${styles.card} ${className}`}
      data-state={appearance}
      aria-label={heading}
      role={role}
    >
      {illustration}

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
