import { style } from '@vanilla-extract/css';

export const card = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(8.5rem, 46%) minmax(0, 1fr)',
  height: '100%',
  minHeight: '15rem',
  minWidth: 0,
  overflow: 'hidden',

  border: '0.0625rem solid rgba(117, 126, 113, 0.24)',
  borderRadius: '2rem',
  backgroundColor: '#FFFEFA',
  boxShadow:
    '0 0.125rem 0.3rem rgba(36, 60, 50, 0.04), 0 0.75rem 2rem rgba(36, 60, 50, 0.09)',
  color: '#29332C',
});

export const image = style({
  display: 'block',
  width: 'calc(100% - 1.25rem)',
  height: 'auto',
  aspectRatio: '4 / 3',
  margin: '0.625rem',
  borderRadius: '1.5rem',
  objectFit: 'cover',
  backgroundColor: '#B8C3B1',
});

export const content = style({
  display: 'grid',
  alignContent: 'start',
  gap: '1.25rem',
  padding: 'clamp(1rem, 3vw, 1.5rem)',
});

export const heading = style({
  margin: 0,
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(2rem, 4.5vw, 3rem)',
  fontWeight: 400,
  lineHeight: 1.1,
  textWrap: 'balance',
});

export const description = style({
  margin: 0,
  color: '#526158',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1.25rem, 3vw, 2rem)',
  lineHeight: 1.45,
});
