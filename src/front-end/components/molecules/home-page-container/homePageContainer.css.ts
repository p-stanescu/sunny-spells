import { style } from '@vanilla-extract/css';

export const homePageContainer = style({
  display: 'grid',
  gridTemplateRows: 'auto auto minmax(0, 1fr)',
  width: '100%',
  minHeight: 'calc(100dvh - 9rem)',
});
