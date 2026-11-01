import type { ReactNode } from 'react';

import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';

import type { StatusCardProps } from './types/StatusCardProps.ts';

export function StatusCard({
  element: CardElement,
  role,
  className,
  styles,
  heading,
  description,
  children,
  'aria-live': ariaLive,
  'aria-busy': ariaBusy,
}: StatusCardProps): ReactNode {
  return (
    <CardElement
      className={className}
      role={role}
      aria-label={heading}
      aria-live={ariaLive}
      aria-busy={ariaBusy}
    >
      {children}

      <div className={styles.message}>
        <Heading headingSize="h2" className={styles.heading}>
          {heading}
        </Heading>

        <p className={styles.description}>{description}</p>
      </div>
    </CardElement>
  );
}
