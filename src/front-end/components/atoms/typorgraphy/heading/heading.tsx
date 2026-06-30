import { type ReactNode } from 'react';

import * as styles from './heading.css.ts';

type HeadingSize = 'h1' | 'h2' | 'h3';

type HeadingProps = {
  children: ReactNode;
  headingSize: HeadingSize;
};

export function Heading({ children, headingSize }: HeadingProps) {
  const HeadingTag = headingSize;

  return <HeadingTag className={styles.heading}>{children}</HeadingTag>;
}
