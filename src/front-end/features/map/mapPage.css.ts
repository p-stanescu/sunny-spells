import { style } from '@vanilla-extract/css';

export const page = style({
  position: 'relative',
  width: '100%',
  height: 'calc(100dvh - 9rem)',
  minHeight: 0,
});

export const map = style({
  width: '100%',
  height: '100%',
});
