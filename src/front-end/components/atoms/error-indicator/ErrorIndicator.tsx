import type { ReactNode } from 'react';

import * as styles from './errorIndicator.css.ts';

/**
 * Displays a decorative error indicator without duplicating the adjacent
 * accessible error message.
 *
 * @returns A warning mark hidden from assistive technology.
 */
export function ErrorIndicator(): ReactNode {
  return (
    <span className={styles.indicator} aria-hidden="true">
      !
    </span>
  );
}
