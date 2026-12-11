import type { ReactNode } from 'react';

export type CarouselProps = {
  label: string;
  children: ReactNode;
  layout?: 'carousel' | 'responsive-grid';
};
