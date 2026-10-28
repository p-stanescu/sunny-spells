import { style } from '@vanilla-extract/css';

export const icon = style({
  // Structure
  display: 'grid',
  alignItems: 'center',
  justifyItems: 'center',
  width: 'clamp(5rem, 18vw, 8rem)',
  height: 'clamp(5rem, 18vw, 8rem)',

  // Skin
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid #243C3247',
  borderRadius: '50%',
  color: '#315D4F',
  fontSize: 'clamp(3rem, 10vw, 5rem)',
  fontWeight: 700,
});
