import { style } from '@vanilla-extract/css';
import { cornerRadius, pageHeading } from '../../global-styles/global.css.ts';
import {
  TABLET_PORTRAIT_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const nationalParksHeading = style([pageHeading, { color: '#243C32' }]);

const wideColumns = 'repeat(auto-fill, minmax(min(100%, 28rem), 1fr))';

export const gallery = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',
});

export const header = style({
  // Structure
  display: 'grid',
  gap: 'inherit',
  alignItems: 'center',
  '@media': {
    [WIDE_MEDIA_QUERY]: {
      gridTemplateColumns: wideColumns,
      marginBottom: '1.5rem',
    },
  },
});

export const parkGrid = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '1.25rem',

  margin: 0,
  padding: 0,

  // Skin
  listStyle: 'none',
  '@media': {
    [TABLET_PORTRAIT_MEDIA_QUERY]: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 20rem), 1fr))',
      gap: 'inherit',
    },
    [WIDE_MEDIA_QUERY]: {
      gridTemplateColumns: wideColumns,
      gap: 'inherit',
    },
  },
});

export const emptySearchState = style({
  // Structure
  padding: '2rem 1.25rem',

  // Skin
  border: '0.0625rem dashed #AEB8B0',
  borderRadius: cornerRadius,

  color: '#526158',
  textAlign: 'center',
});
