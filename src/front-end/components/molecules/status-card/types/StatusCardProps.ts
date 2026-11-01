import type { AriaAttributes, ReactNode } from 'react';

export type StatusCardProps = Pick<
  AriaAttributes,
  'aria-live' | 'aria-busy'
> & {
  element: 'div' | 'article';
  role: 'status' | 'alert';
  className: string;
  styles: {
    message: string;
    heading: string;
    description: string;
  };
  heading: string;
  description: string;
  children: ReactNode;
};
