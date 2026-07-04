import { type PropsWithChildren } from 'react';

import * as styles from './appLayout.css.ts';

type AppLayoutProps = PropsWithChildren<{
  className?: string;
}>;

export function AppLayout({ children, className }: AppLayoutProps) {
  const layoutClassName = className
    ? `${styles.layout} ${className}`
    : styles.layout;

  return <div className={layoutClassName}>{children}</div>;
}
