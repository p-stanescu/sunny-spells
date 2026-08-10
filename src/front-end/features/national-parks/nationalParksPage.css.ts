import { style } from '@vanilla-extract/css';

export const page = style({
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  minHeight: 'calc(100dvh - 9rem)',
});
