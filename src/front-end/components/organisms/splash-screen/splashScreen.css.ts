import { style } from '@vanilla-extract/css';

const artworkWidth = 'min(92vw, 50dvh, 40rem)';

export const splash = style({
  // Structure
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  display: 'grid',
  placeItems: 'center',

  // Skin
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
  // Structure
  position: 'absolute',
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
});

export const content = style({
  // Skin
  color: '#FFFFFF',
  textAlign: 'center',
});

export const overlay = style({
  // Structure
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: artworkWidth,
  pointerEvents: 'none',
  userSelect: 'none',
  transform: 'translate(-50%, -50%)',
});

export const heading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(1.5rem, min(8vw, 7dvh), 5rem)',
  lineHeight: 1,
});

export const subheading = style({
  // Structure
  margin: 0,
  display: 'grid',
  gap: '0.15em',

  // Skin
  fontSize: 'clamp(0.625rem, min(2.8vw, 2.8dvh), 1.25rem)',
  lineHeight: 1.15,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
});

export const textStack = style({
  // Structure
  display: 'grid',
  gap: 'min(2rem, 3dvh)',
  // The circle is centred at y=556 in the SVG's 810 × 1440 viewBox.
  // Align the whole text group with it, accounting for the empty space below.
  transform: 'translateY(max(-18.63vw, -10.12dvh, -8.1rem))',
});
