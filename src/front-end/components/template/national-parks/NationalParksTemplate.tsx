import type { ReactElement } from 'react';
import type { NationalParksTemplateProps } from './types/nationalParksTemplateTypes.ts';
import * as styles from './nationalParksTemplate.css.ts';

export function NationalParksTemplate({
  children,
}: NationalParksTemplateProps): ReactElement {
  return <main className={styles.layout}>{children}</main>;
}
