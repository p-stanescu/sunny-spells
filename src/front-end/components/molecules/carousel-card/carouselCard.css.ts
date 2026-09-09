import { style } from '@vanilla-extract/css';

export const card = style({
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gap: '1.5rem',

  width: '100%',
  height: '100%',
  minWidth: 0,
  padding: '0.75rem',
  overflow: 'hidden',

  border: '0.0625rem solid #243C328B',
  borderRadius: '2rem',
  backgroundColor: '#FCFCF8',
  boxShadow: '0 1.035rem 2.76rem #243C321C',
  color: '#29332C',

  textAlign: 'left',
  '@media': {
    '(max-width: 600px)': {
      gridTemplateRows: 'minmax(0, 1fr) auto',
      gap: '1rem',
      borderRadius: '1.5rem',
    },
  },
});

export const imagePanel = style({
  position: 'relative',
  minHeight: 0,
  overflow: 'hidden',
  borderRadius: '1.5rem',
  backgroundColor: '#B8C3B1',
});

export const image = style({
  display: 'block',
  width: '100%',
  height: '100%',

  objectFit: 'cover',
});

export const distanceBadge = style({
  position: 'absolute',
  top: '1rem',
  left: '1rem',

  margin: 0,
  padding: '0.5rem 1rem',

  border: '0.0625rem solid #243C321A',
  borderRadius: '9999px',
  backgroundColor: '#F6F8EFF0',

  color: '#3F4C43',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
  '@media': {
    '(max-width: 600px)': { fontSize: '1rem', top: '0.75rem', left: '0.75rem' },
  },
});

export const content = style({
  display: 'grid',
  gridTemplateRows: 'auto',
  gap: '1.75rem',

  width: '100%',
  minHeight: 0,
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    '(max-width: 600px)': { gap: '1rem', padding: '0 0.5rem 0.5rem' },
  },
});

export const summary = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'start',
  gap: '1rem',
});

export const location = style({
  display: 'grid',
  gap: '0.5rem',
  minWidth: 0,
});

export const heading = style({
  maxWidth: '18ch',
  margin: 0,

  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
  lineHeight: 1.05,
  textWrap: 'balance',
});

export const pointName = style({
  margin: 0,

  color: '#788176',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
  '@media': {
    '(max-width: 600px)': { fontSize: '1.25rem', overflowWrap: 'anywhere' },
  },
});

export const temperature = style({
  flexShrink: 0,

  margin: 0,

  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
  lineHeight: 1,
});
