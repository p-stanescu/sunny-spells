import { style } from '@vanilla-extract/css';

export const splash = style({
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  overflow: 'hidden',
  display: 'grid',
  opacity: 1,
  transition: 'opacity 900ms ease',
});

export const splashLeaving = style([
  splash,
  {
    opacity: 0,
    pointerEvents: 'none',
  },
]);

export const background = style({
  gridArea: '1 / 1',
});

export const content = style({
  gridArea: '1 / 1',
  zIndex: 1,
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: '2rem',
  textAlign: 'center',
  transform: 'translateY(-15vh)',
});

export const heading = style({
  color: '#fff',
  fontSize: 'clamp(2rem, 8vw, 5rem)',
});

export const subheading = style({
  color: '#fff',
  fontSize: 'clamp(1rem, 4vw, 2rem)',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
});
