import { style } from '@vanilla-extract/css';

export const card = style({
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1.725fr) minmax(0, 0.85fr)',
  gap: '1.5rem',

  width: '100%',
  height: '100%',
  minWidth: 0,
  padding: '0.75rem',
  overflow: 'hidden',

  border: '0.0625rem solid rgba(36, 60, 50, 0.544)',
  borderRadius: '2rem',
  backgroundColor: '#FCFCF8',
  boxShadow: '0 1.035rem 2.76rem rgba(36, 60, 50, 0.1104)',
  color: '#29332C',

  textAlign: 'left',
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

  border: '0.0625rem solid rgba(36, 60, 50, 0.1)',
  borderRadius: '9999px',
  backgroundColor: 'rgba(246, 248, 239, 0.94)',

  color: '#3F4C43',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
});

export const content = style({
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  gap: '1.75rem',

  width: '100%',
  minHeight: 0,
  padding: '0 clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem)',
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
});

export const temperature = style({
  flexShrink: 0,

  margin: 0,

  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
  lineHeight: 1,
});

export const conditions = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  alignSelf: 'end',
  gap: '0.75rem',

  margin: 0,
  paddingTop: '1.5rem',

  borderTop: '0.0625rem solid rgba(36, 60, 50, 0.544)',
});

export const condition = style({
  display: 'grid',
  alignContent: 'start',
  justifyItems: 'center',
  gap: '0.4rem',

  minWidth: 0,
  margin: 0,
  paddingInline: '0.75rem',

  textAlign: 'center',

  selectors: {
    '&:not(:first-child)': {
      borderLeft: '0.0625rem solid rgba(36, 60, 50, 0.544)',
    },
  },
});

export const conditionLabel = style({
  color: '#899086',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.25,
});

export const conditionValue = style({
  margin: 0,

  color: '#566157',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
});
