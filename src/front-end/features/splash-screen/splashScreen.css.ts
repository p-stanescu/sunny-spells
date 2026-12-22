import { style } from '@vanilla-extract/css';

import moorlandBackground from '../../images/background/splash-page/moorland_splash_background.webp';
import splashRouteOverlay from '../../images/overlays/sunny-spells-overlay.svg';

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
  gap: 'min(2rem, 3vh)',
  width: 'min(92vw, 70vh, 40rem)',

  // Skin
  background: `url("${splashRouteOverlay}") center / 100% no-repeat`,
  color: '#FFFFFF',
  textAlign: 'center',
});

export const heading = style({
  fontSize: 'clamp(1.5rem, 8vmin, 4rem)',
  lineHeight: 1,
});

export const subheading = style({
  fontSize: 'clamp(0.65rem, 3vmin, 1.25rem)',
  lineHeight: 1.3,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
});
