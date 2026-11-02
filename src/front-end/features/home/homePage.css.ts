import { globalStyle, style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../global-styles/mediaQueries.ts';

export { homeHeading } from '../../global-styles/blocks/headings.css.ts';

export const homePage = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'auto auto 1fr',
  minHeight: '100%',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'column',
    },
  },
});

export const bannerImage = style({
  // Structure
  width: '100%',
  aspectRatio: '4 / 1',
  objectFit: 'cover',
  objectPosition: 'center 55%',

  // Skin
  borderRadius: '0 0 0.25rem 0.25rem',
});

export const header = style({
  // Structure
  display: 'grid',
  minWidth: 0,
  paddingTop: '2rem',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
});

export const headerContent = style({
  // Skin
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.45,
});

globalStyle(`${headerContent} > *`, {
  margin: 0,
});

export const introOverlay = style({
  // Structure
  width: '100%',
  marginTop: '0.75rem',
});

export const nearbyParks = style({
  // Structure
  width: 'calc(100% - 3rem)',
  minWidth: 0,
  marginTop: '1.5rem',
  marginBottom: '2rem',
  marginLeft: 'auto',
  marginRight: 'auto',
});
