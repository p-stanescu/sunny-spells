import { style } from '@vanilla-extract/css';

export const page = style({
  width: '100%',
  minHeight: '100dvh',
});

export const bannerFrame = style({
  position: 'relative',
  overflow: 'hidden',
  borderRadius: '0 0 0.25rem 0.25rem',

  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      boxShadow: 'inset 0 0 24px 6px #37413CA6',
    },
  },
});

export const banner = style({
  display: 'block',
  width: '100%',
  aspectRatio: '4 / 1',
  objectFit: 'cover',
  objectPosition: 'center 55%',
});
