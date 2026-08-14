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
  placeSelf: 'center',
  display: 'grid',
  justifyItems: 'center',
  gap: '2rem',
  textAlign: 'center',
  transform: 'translateY(-10vh)',
});

export const titleFrame = style({
  position: 'relative',
  display: 'inline-grid',
  placeItems: 'center',
  isolation: 'isolate',
});

export const overlay = style({
  position: 'absolute',
  left: '50%',
  top: '50%',
  zIndex: -1,
  display: 'block',
  width: 'min(150vmin, 60rem)',
  height: 'auto',
  pointerEvents: 'none',
  userSelect: 'none',
  transform: 'translate(-50%, -50%) translateY(6vh)',
});

export const heading = style({
  position: 'relative',
  zIndex: 1,
  margin: 0,
  color: '#FFFFFF',
  fontSize: 'clamp(2rem, 8vw, 5rem)',
  lineHeight: 1,
});

export const subheading = style({
  margin: 0,
  display: 'grid',
  justifyItems: 'center',
  gap: '0.15em',
  color: '#FFFFFF',
  fontSize: 'clamp(1rem, 4vw, 2rem)',
  lineHeight: 1.15,
  letterSpacing: '0.12em',
  textAlign: 'center',
  textTransform: 'uppercase',
});

export const subheadingLine = style({
  display: 'block',
  whiteSpace: 'nowrap',
});

export const textStack = style({
  gridArea: '1 / 1',
  zIndex: 1,
  display: 'grid',
  justifyItems: 'center',
  gap: '2rem',
  transform: 'translateY(-4vh)',
});
