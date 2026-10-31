import { style } from '@vanilla-extract/css';

export const backgroundImage = style({
  position: 'absolute',
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
});
