import type { ComponentProps } from 'react';

import type { NationalParkSummary } from '../../types/nationalParkSummaryTypes.ts';

export type NationalParkCardProps = Readonly<{
  park: NationalParkSummary;
  loading?: ComponentProps<'img'>['loading'];
  fetchPriority?: ComponentProps<'img'>['fetchPriority'];
}>;
