import { style } from '@vanilla-extract/css';

export const card = style({
  position: 'relative',
  isolation: 'isolate',

  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr) auto',

  width: '100%',
  height: '100%',
  minWidth: 0,
  overflow: 'hidden',

  borderRadius: '0.75rem',
  backgroundColor: '#243c32',
  color: '#f6f8ef',

  textAlign: 'left',
});

export const pointName = style({
  margin: 0,
  fontSize: 'clamp(1rem, 3vw, 1.5rem)',
  lineHeight: 1.2,
});

export const image = style({
  position: 'absolute',
  inset: 0,
  zIndex: -2,

  display: 'block',
  width: '100%',
  height: '100%',

  objectFit: 'cover',
});

export const imageOverlay = style({
  position: 'absolute',
  inset: 0,
  zIndex: -1,

  background:
    'linear-gradient(to bottom, transparent 30%, rgba(20, 30, 26, 0.35) 55%, rgba(20, 30, 26, 0.94) 100%)',
});

export const content = style({
  gridRow: 2,

  display: 'grid',
  gap: '1.5rem',

  width: '100%',
  padding: 'clamp(1.25rem, 5vw, 2.5rem)',
});

export const heading = style({
  maxWidth: '18ch',
  margin: 0,

  fontSize: 'clamp(2rem, 8vw, 4rem)',
  lineHeight: 1,
  textWrap: 'balance',
});

export const conditions = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '1rem',

  margin: 0,
});

export const condition = style({
  display: 'grid',
  alignContent: 'start',
  gap: '0.25rem',

  minWidth: 0,
  margin: 0,
});

export const conditionLabel = style({
  fontSize: 'clamp(0.875rem, 2.5vw, 1.125rem)',
  lineHeight: 1.25,
  opacity: 0.8,
});

export const temperature = style({
  margin: 0,

  fontSize: 'clamp(2rem, 8vw, 3.75rem)',
  fontWeight: 700,
  lineHeight: 1,
});

export const distance = style({
  margin: 0,

  fontSize: 'clamp(1.125rem, 4vw, 1.75rem)',
  fontWeight: 700,
  lineHeight: 1.15,
});
