import { style } from '@vanilla-extract/css';

const artworkWidth = 'min(92vw, 50dvh, 40rem)';

export const splash = style({
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  overflow: 'hidden',
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr)',
  gridTemplateColumns: 'minmax(0, 1fr)',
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
  minHeight: 0,
  minWidth: 0,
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
  width: '100%',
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
  width: artworkWidth,
  height: 'auto',
  pointerEvents: 'none',
  userSelect: 'none',
  transform: 'translate(-50%, -50%)',
});

export const heading = style({
  position: 'relative',
  zIndex: 1,
  margin: 0,
  color: '#FFFFFF',
  fontSize: 'clamp(1.5rem, min(8vw, 7dvh), 5rem)',
  lineHeight: 1,
});

export const subheading = style({
  margin: 0,
  display: 'grid',
  justifyItems: 'center',
  gap: '0.15em',
  color: '#FFFFFF',
  fontSize: 'clamp(0.625rem, min(2.8vw, 2.8dvh), 1.25rem)',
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
  gap: 'min(2rem, 3dvh)',
  // The circle is centred at y=556 in the SVG's 810 × 1440 viewBox.
  // Align the whole text group with it, accounting for the empty space below.
  transform: `translateY(calc(${artworkWidth} * -0.2024691358))`,
});
