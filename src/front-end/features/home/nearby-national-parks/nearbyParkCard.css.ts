import { style } from '@vanilla-extract/css';

import {
  parkCard,
  parkCardImage,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';

export const card = style([
  parkCard,
  {
    // Structure
    containerType: 'inline-size',
    gridTemplateRows: '1fr',
    gridAutoColumns: '2fr 1fr',
    scrollSnapAlign: 'start',
    scrollSnapStop: 'always',

    // Skin
    color: secondaryTextColor,
    fontSize: smallTextSize,
  },
]);

export const image = style([
  parkCardImage,
  {
    alignSelf: 'stretch',
    aspectRatio: '4 / 3',
    '@container': {
      '(min-width: 22rem) and (width > 100dvh)': { aspectRatio: '2 / 1' },
    },
  },
]);

export const summary = style({
  display: 'grid',
  gridTemplateRows: 'auto 1fr auto',
  gap: '0.5rem',
  padding: '0 0.5rem 0.5rem',
  '@container': {
    '(min-width: 22rem) and (width > 100dvh)': { gridColumn: 2, padding: 0 },
  },
});

export const details = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'end',
  gap: '0.5rem',
  overflowWrap: 'normal',
  borderTop: '0.0625rem solid #243C3233',
  paddingTop: '0.75rem',
});

export const distance = style({ flex: 1 });
