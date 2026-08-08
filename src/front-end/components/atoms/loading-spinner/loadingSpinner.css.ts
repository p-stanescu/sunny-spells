import { keyframes, style } from '@vanilla-extract/css';

const rotate = keyframes({
  to: {
    transform: 'rotate(360deg)',
  },
});

export const spinner = style({
  display: 'block',
  width: 'clamp(5rem, 18vw, 8rem)',
  height: 'clamp(5rem, 18vw, 8rem)',
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid rgba(36, 60, 50, 0.12)',
  borderTopColor: '#315D4F',
  borderRadius: '50%',
  animation: `${rotate} 900ms linear infinite`,
});
