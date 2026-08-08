import type { ReactNode } from 'react';

import locationServicesDisabledIcon from '../../../assets/icons/location-services-disabled.svg';
import * as styles from './locationServicesDisabledIcon.css.ts';

/**
 * Displays the decorative icon used when a device location cannot be read.
 *
 * @returns A location-services-disabled icon hidden from assistive technology.
 */
export function LocationServicesDisabledIcon(): ReactNode {
  return (
    <img
      className={styles.icon}
      src={locationServicesDisabledIcon}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}
