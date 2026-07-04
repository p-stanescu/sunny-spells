import { type ReactNode } from 'react';

type IconLabelProps = {
  children: ReactNode;
  className: string;
};

export function IconLabel({ children, className }: IconLabelProps) {
  return <span className={className}>{children}</span>;
}
