import { style } from '@vanilla-extract/css';

export const imagePanel = style({
  // Structure
  position: 'relative',
  overflow: 'hidden',

  // Skin
  borderRadius: '1.5rem',
  backgroundColor: '#B8C3B1',
});

export const image = style({
  display: 'block',
  width: '100%',
  height: '100%',

  objectFit: 'cover',
});
