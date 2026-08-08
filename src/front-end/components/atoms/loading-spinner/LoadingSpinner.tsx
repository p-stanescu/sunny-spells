import type { ReactNode } from 'react';

import * as styles from './loadingSpinner.css.ts';

type LoadingSpinnerProps = {
  className?: string;
};

/**
 * Displays an animated, decorative progress indicator.
 *
 * @param props - Optional presentation classes supplied by the parent.
 * @returns A spinner hidden from assistive technology.
 */
export function LoadingSpinner({ className }: LoadingSpinnerProps): ReactNode {
  const spinnerClassName = [styles.spinner, className]
    .filter(Boolean)
    .join(' ');

  return <span className={spinnerClassName} aria-hidden="true" />;
}
