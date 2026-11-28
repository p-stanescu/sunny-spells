import type { HTMLAttributes, ReactNode } from 'react';

export type StatusCardStatus = 'loading' | 'error' | 'location-error';

export type StatusCardProps = {
  variant: StatusCardStatus;
  className: string;
  heading: string;
  description: string;
};

export type StatusCardConfiguration = Pick<
  HTMLAttributes<HTMLDivElement>,
  'role'
> & {
  appearance: 'loading' | 'error';
  illustration: ReactNode;
};
