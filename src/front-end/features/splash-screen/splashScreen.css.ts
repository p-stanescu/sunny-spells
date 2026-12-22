import { style } from '@vanilla-extract/css';

import moorlandBackground from '../../images/background/splash-page/moorland_splash_background.webp';
import splashRouteOverlay from '../../images/overlays/sunny-spells-overlay.svg';

const artworkWidth = 'min(92vw, 70dvh, 40rem)';

export const splash = style({
  // Structure
  position: 'fixed',
  inset: 0,
  zIndex: 2,
  display: 'grid',
  justifyItems: 'center',

  // Skin
  background: `url("${moorlandBackground}") center / cover no-repeat`,
  transition: 'opacity 900ms ease',
});

export const splashLeaving = style([
  splash,
  {
    opacity: 0,
    pointerEvents: 'none',
  },
]);

export const overlay = style({
  // Structure
  display: 'grid',
  alignContent: 'center',
  gap: 'min(2rem, 3dvh)',
  width: artworkWidth,
  // The 810 × 1440 SVG has 328 more units below the circle than above it.
  paddingBottom: `calc(${artworkWidth} * 328 / 810)`,

  // Skin
  background: `url("${splashRouteOverlay}") center / 100% no-repeat`,
  color: '#FFFFFF',
  textAlign: 'center',
});

export const heading = style({
  fontSize: 'clamp(1.5rem, min(8vw, 7dvh), 4rem)',
  lineHeight: 1,
});

export const subheading = style({
  fontSize: 'clamp(0.625rem, 2.8dvmin, 1.25rem)',
  lineHeight: 1.3,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
});
