import type { ReactNode } from 'react';

import * as styles from './errorIcon.css.ts';

/**
 * Displays the generic icon used for an error without a more specific icon.
 *
 * @returns A decorative error icon hidden from assistive technology.
 */
export function ErrorIcon(): ReactNode {
  return (
    <span className={styles.icon} aria-hidden="true">
      !
    </span>
  );
}
