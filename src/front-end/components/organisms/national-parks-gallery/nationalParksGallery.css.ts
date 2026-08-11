import { style } from '@vanilla-extract/css';

export const gallery = style({
  display: 'grid',
  gap: '1.5rem',
  width: '100%',
});

export const parkGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '1.25rem',

  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const parkGridItem = style({
  minWidth: 0,
});

export const emptyState = style({
  margin: '1.5rem 0',
  padding: '2rem 1.25rem',

  border: '0.0625rem dashed #AEB8B0',
  borderRadius: '1rem',

  color: '#526158',
  fontSize: '1.125rem',
  lineHeight: 1.5,
  textAlign: 'center',
});
