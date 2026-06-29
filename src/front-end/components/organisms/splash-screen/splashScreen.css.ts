import { style } from '@vanilla-extract/css';

export const splash = style({
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  overflow: 'hidden',
  opacity: 1,
  filter: 'blur(0)',
  transition: 'opacity 900ms ease',
});

export const splashLeaving = style([
  splash,
  {
    opacity: 0,
    filter: 'blur(18px)',
    pointerEvents: 'none',
  },
]);
