import { style } from '@vanilla-extract/css';

import {
  cardTitle,
  cornerRadius,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';
import {
  MOBILE_MEDIA_QUERY,
  GALLERY_TABLET_MEDIA_QUERY,
  GALLERY_WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const card = style({
  // Structure
  display: 'grid',
  height: '100%',
  gridTemplateColumns: 'minmax(8.5rem, 46%) minmax(0, 1fr)',
  overflow: 'hidden',

  // Skin
  border: '0.0625rem solid #757E713D',
  borderRadius: cornerRadius,
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.3rem #243C320A, 0 0.75rem 2rem #243C3217',
  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${GALLERY_TABLET_MEDIA_QUERY}`]: {
      // Structure
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: 'auto 1fr',
    },
  },
});

export const image = style({
  // Structure
  width: 'calc(100% - 1.25rem)',
  aspectRatio: '4 / 3',
  alignSelf: 'stretch',
  margin: '0.625rem',
  objectFit: 'cover',

  // Skin
  borderRadius: cornerRadius,
  backgroundColor: '#B8C3B1',
  '@media': {
    [GALLERY_TABLET_MEDIA_QUERY]: {
      aspectRatio: '6 / 5',
      width: 'calc(100% - 2rem)',
      margin: '1rem',
    },
    [GALLERY_WIDE_MEDIA_QUERY]: { aspectRatio: '1' },
  },
});

export const content = style({
  // Structure
  display: 'grid',
  alignContent: 'start',
  gap: 'clamp(0.75rem, 0.5rem + 1vw, 1.25rem)',
  padding: 'clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${GALLERY_TABLET_MEDIA_QUERY}`]: {
      // Structure
      padding: '0.5rem 1rem 1.25rem',
    },
    [GALLERY_WIDE_MEDIA_QUERY]: {
      gap: '1rem',
      padding: '1.25rem 1.25rem 1.25rem 0.5rem',
    },
  },
});

export const heading = style([
  cardTitle,
  {
    color: '#243C32',
    fontWeight: 400,
  },
]);

export const description = style({
  color: secondaryTextColor,
  fontSize: smallTextSize,
});
