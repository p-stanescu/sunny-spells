import type { PropsWithChildren, ReactNode } from 'react';

import * as styles from './bannerContainer.css.ts';

/**
 * Contains banner content and applies its shared visual edge treatment.
 *
 * @param props - The banner content displayed inside the container.
 * @returns The banner content inside its CUBE block container.
 */
export function BannerContainer({ children }: PropsWithChildren): ReactNode {
  return <div className={styles.bannerContainer}>{children}</div>;
}
