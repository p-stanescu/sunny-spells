import { type ReactNode } from 'react';

type IconProps = {
  children: ReactNode;
  className: string;
};

export function Icon({ children, className }: IconProps) {
  return (
    <span className={className} aria-hidden="true">
      {children}
    </span>
  );
}
