import type { ReactElement } from 'react';
import type { HomeTemplateProps } from './types/homeTemplateTypes.ts';
import * as styles from './homeTemplate.css.ts';

export function HomeTemplate({ children }: HomeTemplateProps): ReactElement {
  return <main className={styles.homePageLayout}>{children}</main>;
}
