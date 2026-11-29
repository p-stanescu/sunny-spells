import { globalStyle, style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const card = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gap: '1.5rem',
  padding: '0.75rem',
  overflow: 'hidden',

  // Skin
  border: '0.0625rem solid #243C328B',
  borderRadius: '2rem',
  backgroundColor: '#FCFCF8',
  boxShadow: '0 1.035rem 2.76rem #243C3238',
  color: '#29332C',
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.2,

  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '1rem', borderRadius: '1.5rem' },
  },
});

// The card's grid and flex gaps own spacing between its text elements.
globalStyle(`${card} :where(h3, p)`, { margin: 0 });

globalStyle(`${card} h3`, {
  // Structure
  maxWidth: '18ch',

  // Skin
  font: 'inherit',
  lineHeight: 1.05,
  textWrap: 'balance',
});

export const imagePanel = style({
  // Structure
  position: 'relative',
  overflow: 'hidden',

  // Skin
  borderRadius: '1.5rem',
  backgroundColor: '#B8C3B1',
});

globalStyle(`${imagePanel} > img`, {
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
  padding: '0.5rem 1rem',

  // Skin
  border: '0.0625rem solid #243C321A',
  borderRadius: '999rem',
  backgroundColor: '#F6F8EFF0',
  color: '#3F4C43',
  fontSize: '2rem',
  fontWeight: 600,

  '@media': {
    [MOBILE_MEDIA_QUERY]: { top: '0.75rem', left: '0.75rem', fontSize: '1rem' },
  },
});

export const summary = style({
  // Structure
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'start',
  gap: '1rem',
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { padding: '0 0.5rem 0.5rem' },
  },
});

export const location = style({
  // Structure
  display: 'grid',
  gap: '0.5rem',
});

export const pointName = style({
  // Skin
  color: '#788176',
  fontSize: '2rem',
  fontWeight: 600,
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1.25rem', overflowWrap: 'anywhere' },
  },
});

export const temperature = style({
  // Skin
  lineHeight: 1,
});
