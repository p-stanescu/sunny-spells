import type { ReactNode } from 'react';

import locationServicesDisabledIcon from '../../../assets/icons/location-services-disabled.svg';
import { Image } from '../../atoms/image/Image.tsx';

import * as styles from './locationErrorIcon.css.ts';

export function LocationErrorIcon(): ReactNode {
  return (
    <Image
      src={locationServicesDisabledIcon}
      alt=""
      loading="eager"
      className={styles.icon}
    />
  );
}
