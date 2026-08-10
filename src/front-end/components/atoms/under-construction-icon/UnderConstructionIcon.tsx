import type { ReactNode } from 'react';

import underConstructionIcon from '../../../assets/icons/under-construction-svgrepo-com.svg';
import * as styles from './underConstructionIcon.css.ts';

/**
 * Displays the decorative icon used when a page's content is still being built.
 *
 * @returns An under-construction icon hidden from assistive technology.
 */
export function UnderConstructionIcon(): ReactNode {
  return (
    <img
      className={styles.icon}
      src={underConstructionIcon}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}
