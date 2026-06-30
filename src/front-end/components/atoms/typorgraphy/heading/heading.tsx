import { type ReactNode } from 'react';

import * as styles from './heading.css.ts';

type HeadingSize = 'h1' | 'h2' | 'h3';

type HeadingProps = {
  children: ReactNode;
  headingSize: HeadingSize;
  className?: string;
};

export function Heading({
  children,
  headingSize,
  className = '',
}: HeadingProps) {
  const HeadingTag = headingSize;

  return (
    <HeadingTag className={`${styles.heading} ${className}`}>
      {children}
    </HeadingTag>
  );
}
