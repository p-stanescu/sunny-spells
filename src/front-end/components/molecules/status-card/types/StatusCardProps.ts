import type { HTMLAttributes, ReactNode } from 'react';

export type StatusCardStatus = 'loading' | 'error' | 'location-error';

export type StatusCardProps = {
  statusType: StatusCardStatus;
  className: string;
  heading: string;
  description: string;
};

export type StatusCardConfiguration = Pick<
  HTMLAttributes<HTMLDivElement>,
  'role'
> & {
  cardStyle: string;
  messageStyle: string;
  descriptionStyle: string;
  illustration: ReactNode;
};
