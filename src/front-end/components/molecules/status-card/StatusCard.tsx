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
    cardStyle: styles.card,
    messageStyle: styles.message,
    descriptionStyle: styles.description,
    role: 'status',
    illustration: <LoadingSpinner />,
  },
  error: {
    cardStyle: styles.errorCard,
    messageStyle: styles.errorMessage,
    descriptionStyle: styles.errorDescription,
    role: 'alert',
    illustration: <ErrorIcon />,
  },
  'location-error': {
    cardStyle: styles.errorCard,
    messageStyle: styles.errorMessage,
    descriptionStyle: styles.errorDescription,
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
  const { cardStyle, messageStyle, descriptionStyle, role, illustration } =
    statusCardConfiguration[variant];

  return (
    <div
      className={`${cardStyle} ${className}`}
      aria-label={heading}
      role={role}
    >
      {illustration}

      <div className={messageStyle}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={descriptionStyle}>{description}</p>
      </div>
    </div>
  );
}
