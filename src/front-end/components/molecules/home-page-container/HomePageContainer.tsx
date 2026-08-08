import type { PropsWithChildren, ReactNode } from 'react';

import * as styles from './homePageContainer.css.ts';

/**
 * Provides the Home page's semantic main landmark and flow composition.
 *
 * @param props - The Home page content rendered inside the main landmark.
 * @returns The Home page content inside its CUBE composition container.
 */
export function HomePageContainer({ children }: PropsWithChildren): ReactNode {
  return <main className={styles.homePageContainer}>{children}</main>;
}
