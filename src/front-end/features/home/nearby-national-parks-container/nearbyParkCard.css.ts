import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const card = style({
  // Structure
  display: 'grid',
  gridTemplateRows: '1fr auto',
  gap: '1.5rem',
  padding: '0.75rem',
  overflow: 'hidden',

  // Skin
  border: '0.0625rem solid #243C328B',
  borderRadius: '2rem',
  backgroundColor: '#FCFCF8',
  boxShadow: '0 0.125rem 0.3rem #243C320A, 0 0.75rem 2rem #243C3217',
  color: '#29332C',
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.2,

  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '1rem', borderRadius: '1.5rem' },
    [WIDE_MEDIA_QUERY]: {
      gap: '1rem',
      fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
    },
  },
});

export const parkName = style({
  // Structure
  margin: 0,
  maxWidth: '18ch',

  // Skin
  font: 'inherit',
  lineHeight: 1.05,
  textWrap: 'balance',
});

export const imagePanel = style({
  // Structure
  position: 'relative',
  width: '100%',
  aspectRatio: '1',
  alignSelf: 'stretch',
  overflow: 'hidden',

  // Skin
  borderRadius: '1.5rem',
  backgroundColor: '#B8C3B1',
});

export const image = style({
  // Structure
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const distanceBadge = style({
  // Structure
  position: 'absolute',
  top: '1rem',
  left: '1rem',
  margin: 0,
  padding: '0.5rem 1rem',

  // Skin
  border: '0.0625rem solid #243C321A',
  borderRadius: '999rem',
  backgroundColor: '#F6F8EFF0',
  color: '#3F4C43',
  fontSize: '2rem',
  fontWeight: 600,

  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${WIDE_MEDIA_QUERY}`]: {
      top: '0.75rem',
      left: '0.75rem',
      fontSize: '1rem',
    },
  },
});

export const summary = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'start',
  gap: '0.5rem 1rem',
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${WIDE_MEDIA_QUERY}`]: {
      padding: '0 0.5rem 0.5rem',
    },
  },
});

export const pointName = style({
  // Structure
  margin: 0,

  // Skin
  color: '#788176',
  fontSize: '2rem',
  fontWeight: 600,
  overflowWrap: 'anywhere',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1.25rem' },
    [WIDE_MEDIA_QUERY]: { fontSize: 'inherit' },
  },
});

export const temperature = style({
  // Structure
  gridColumn: 2,
  gridRow: '1 / 3',
  margin: 0,

  // Skin
  lineHeight: 1,
});
