import type { ReactNode } from 'react';

import * as styles from './loadingSpinner.css.ts';

/**
 * Displays an animated, decorative progress indicator.
 *
 * @returns A spinner hidden from assistive technology.
 */
export function LoadingSpinner(): ReactNode {
  return <span className={styles.spinner} aria-hidden="true" />;
}
