import { type ReactNode } from 'react';

import * as styles from './subheading.css.ts';

type SubheadingSize = 'h4' | 'h5' | 'h6';

type SubheadingProps = {
  children: ReactNode;
  subheadingSize: SubheadingSize;
  className?: string;
};

export function Subheading({
  children,
  subheadingSize,
  className = '',
}: SubheadingProps) {
  const SubheadingTag = subheadingSize;

  return (
    <SubheadingTag className={`${styles.subheading} ${className}`}>
      {children}
    </SubheadingTag>
  );
}
