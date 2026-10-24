import { pageHeight } from '../../components/template/appLayoutVariables.css.ts';
import { globalStyle, style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../global-styles/mediaQueries.ts';

export { introHeading } from '../../global-styles/blocks/headings.css.ts';

export const homePage = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'auto auto minmax(0, 1fr)',

  width: '100%',
  minWidth: 0,
  minHeight: pageHeight,
  boxSizing: 'border-box',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

export const bannerContainer = style({
  // Structure
  overflow: 'hidden',

  // Skin
  borderRadius: '0 0 0.25rem 0.25rem',
});

export const bannerImage = style({
  display: 'block',
  width: '100%',
  aspectRatio: '4 / 1',
  objectFit: 'cover',
  objectPosition: 'center 55%',
});

export const intro = style({
  display: 'grid',
  minWidth: 0,
  padding:
    'clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem) 0 clamp(1rem, 4vw, 2rem)',
});

export const introContent = style({
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.45,
});

globalStyle(`${introContent} > *`, {
  margin: 0,
});

export const introOverlay = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  marginTop: '0.75rem',
});

export const nearbyParks = style({
  width: 'calc(100% - clamp(2rem, 8vw, 4rem))',
  minWidth: 0,
  margin: '1.5rem auto clamp(1.5rem, 5vw, 3rem)',
  boxSizing: 'border-box',
});
