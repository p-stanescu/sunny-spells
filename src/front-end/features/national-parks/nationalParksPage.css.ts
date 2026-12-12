import { style } from '@vanilla-extract/css';
import {
  cornerRadius,
  pageHeading,
  secondaryTextColor,
} from '../../global-styles/global.css.ts';
import {
  GALLERY_TABLET_MEDIA_QUERY,
  GALLERY_WIDE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const nationalParksHeading = style([pageHeading, { color: '#243C32' }]);

const wideColumns = 'repeat(auto-fill, minmax(min(100%, 25rem), 1fr))';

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
    [GALLERY_WIDE_MEDIA_QUERY]: {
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
    '(min-width: 768px)': { gap: 'inherit' },
    [GALLERY_TABLET_MEDIA_QUERY]: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 19rem), 1fr))',
    },
    [GALLERY_WIDE_MEDIA_QUERY]: {
      gridTemplateColumns: wideColumns,
    },
  },
});

export const emptySearchState = style({
  // Structure
  minWidth: 0,
  padding: '2rem 1.25rem',

  // Skin
  border: '0.0625rem dashed #AEB8B0',
  borderRadius: cornerRadius,

  color: secondaryTextColor,
  textAlign: 'center',
});
