import { style } from '@vanilla-extract/css';

export const field = style({
  display: 'grid',
  gap: '0.5rem',
  width: '100%',
  fontFamily: 'system-ui, sans-serif',
});

export const label = style({
  position: 'absolute',
  width: '0.0625rem',
  height: '0.0625rem',
  margin: '-0.0625rem',
  padding: 0,
  overflow: 'hidden',
  border: 0,
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
});

export const input = style({
  width: '100%',
  minHeight: '4.5rem',
  padding: '1rem 1.25rem',

  border: '0.0625rem solid rgba(117, 126, 113, 0.28)',
  borderRadius: '1.75rem',
  backgroundColor: '#FFFEFA',
  boxShadow:
    '0 0.125rem 0.25rem rgba(36, 60, 50, 0.04), 0 0.65rem 1.5rem rgba(36, 60, 50, 0.08)',

  color: '#243C32',
  fontSize: 'clamp(1.25rem, 2.75vw, 1.75rem)',
  lineHeight: 1.3,

  selectors: {
    '&::placeholder': {
      color: '#68756F',
      opacity: 1,
    },
    '&:focus-visible': {
      borderColor: '#476756',
      outline: '0.1875rem solid rgba(71, 103, 86, 0.25)',
      outlineOffset: '0.1875rem',
    },
  },
});
