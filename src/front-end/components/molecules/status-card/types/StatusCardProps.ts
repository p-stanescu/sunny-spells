import type { HTMLAttributes, ReactNode } from 'react';

export type StatusCardProps = {
  className: string;
  heading: string;
  description: string;
} & (
  | { variant: 'loading'; children?: never }
  | { variant: 'error'; children: ReactNode }
);

export type StatusCardStatus = StatusCardProps['variant'];

export type StatusCardConfiguration = Pick<
  HTMLAttributes<HTMLDivElement>,
  'role'
> & {
  illustration?: ReactNode;
};
