import { style } from '@vanilla-extract/css';

import {
  cardTitle,
  parkCard,
  parkCardImage,
  pillRadius,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';
import {
  MOBILE_LANDSCAPE,
  TABLET_LANDSCAPE,
  TABLET_PORTRAIT,
} from '../../../global-styles/mediaQueries.ts';

const horizontalCard = '(min-width: 22rem) and (width > 100dvh)';

export const card = style([
  parkCard,
  {
    // Structure
    containerType: 'inline-size',
    gridTemplateRows: '1fr',
    gridAutoColumns: '2fr 1fr',
    gap: '1rem',
    padding: '0.75rem',
    '@media': {
      [`${MOBILE_LANDSCAPE}, ${TABLET_PORTRAIT}`]: { gap: '1.5rem' },
      [TABLET_LANDSCAPE]: { gap: '1rem' },
    },

    // Skin
    border: '0.0625rem solid #243C328B',
    backgroundColor: '#FCFCF8',
    color: '#29332C',
    fontSize: smallTextSize,
  },
]);

export const parkName = style([cardTitle, { maxWidth: '18ch' }]);

export const image = style([
  parkCardImage,
  {
    // Structure
    gridArea: '1 / 1',
    width: '100%',
    maxHeight: '100dvh',
    aspectRatio: '1',
    '@container': {
      [horizontalCard]: { height: '68dvh' },
    },
  },
]);

export const distanceBadge = style({
  // Structure
  gridArea: '1 / 1',
  placeSelf: 'start',
  margin: '0.75rem',
  padding: '0.25em 0.75em',

  // Skin
  border: '0.0625rem solid #243C321A',
  borderRadius: pillRadius,
  backgroundColor: '#F6F8EFF0',
  color: '#3F4C43',

  '@container': {
    '(max-width: 12rem)': {
      gridArea: 'auto',
      margin: '0 0.5rem',
      padding: 0,
      border: 0,
      background: 'none',
    },
  },
});

export const summary = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: '1fr',
  alignItems: 'start',
  gap: 'min(0.5rem, 2.5dvh) 1rem',
  padding: '0 0.5rem 0.5rem',
  '@container': {
    '(max-width: 12rem)': { display: 'flex', flexDirection: 'column' },
    '(width > 600px)': {
      padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
    },
    [horizontalCard]: {
      gridColumn: 2,
      alignContent: 'center',
      padding: 0,
    },
  },
});

export const pointName = style({
  color: secondaryTextColor,
  fontWeight: 600,
});

export const temperature = style({
  gridArea: '1 / 2 / 3',
  // WebKit can keep the old grid position on height-only resizes if this size is inherited.
  fontSize: smallTextSize,
  '@container': {
    [horizontalCard]: {
      gridArea: 'auto',
      fontSize: 'clamp(1.5rem, 8dvh, 1.75rem)',
    },
  },
});
