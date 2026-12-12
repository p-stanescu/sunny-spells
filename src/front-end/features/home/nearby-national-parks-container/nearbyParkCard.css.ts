import { style } from '@vanilla-extract/css';

import {
  cardTitle,
  cornerRadius,
  pillRadius,
} from '../../../global-styles/global.css.ts';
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
  borderRadius: cornerRadius,
  backgroundColor: '#FCFCF8',
  boxShadow: '0 0.125rem 0.3rem #243C320A, 0 0.75rem 2rem #243C3217',
  color: '#29332C',

  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${WIDE_MEDIA_QUERY}`]: { gap: '1rem' },
  },
});

export const parkName = style([
  cardTitle,
  {
    maxWidth: '18ch',
    textWrap: 'balance',
    overflowWrap: 'anywhere',
  },
]);

export const imagePanel = style({
  // Structure
  position: 'relative',
  width: '100%',
  aspectRatio: '1',
  alignSelf: 'stretch',
  overflow: 'hidden',
});

export const image = style({
  // Structure
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',

  // Skin
  borderRadius: cornerRadius,
  backgroundColor: '#B8C3B1',
});

export const distanceBadge = style({
  // Structure
  position: 'absolute',
  top: '1rem',
  left: '1rem',
  padding: '0.5rem 1rem',

  // Skin
  border: '0.0625rem solid #243C321A',
  borderRadius: pillRadius,
  backgroundColor: '#F6F8EFF0',
  color: '#3F4C43',
  fontWeight: 600,

  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${WIDE_MEDIA_QUERY}`]: {
      top: '0.75rem',
      left: '0.75rem',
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
  color: '#788176',
  fontWeight: 600,
  overflowWrap: 'anywhere',
});

export const temperature = style({
  gridColumn: 2,
  gridRow: '1 / 3',
});
