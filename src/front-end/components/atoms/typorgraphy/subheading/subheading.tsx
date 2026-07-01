import { type ReactNode } from 'react';

type SubheadingSize = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

type SubheadingProps = {
  children: ReactNode;
  subheadingSize: SubheadingSize;
  className?: string;
};

export function Subheading({
  children,
  subheadingSize,
  className,
}: SubheadingProps) {
  const SubheadingTag = subheadingSize;

  return <SubheadingTag className={className}>{children}</SubheadingTag>;
}
