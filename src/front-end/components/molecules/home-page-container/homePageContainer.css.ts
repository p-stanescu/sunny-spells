import { style } from '@vanilla-extract/css';

export const homePageContainer = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'auto auto minmax(0, 1fr)',

  width: '100%',
  minWidth: 0,
  minHeight: 'calc(100dvh - 9rem)',
  boxSizing: 'border-box',
});
