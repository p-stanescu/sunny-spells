import { style } from '@vanilla-extract/css';

export const label = style({
  // Structure
  position: 'absolute',
  width: '0.0625rem',
  height: '0.0625rem',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
});

export const input = style({
  // Structure
  width: '100%',
  scrollMarginBlock: '0.25rem',
  padding: '0.75em 1em',

  // Skin
  outline: 'none',
  border: '0.0625rem solid #757E7147',
  borderRadius: '1.75rem',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.65rem 1.5rem #243C3214',
});
