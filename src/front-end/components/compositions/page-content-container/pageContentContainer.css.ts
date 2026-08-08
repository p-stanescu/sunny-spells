import { style } from '@vanilla-extract/css';

/**
 * Centers a Home page content block and gives it a consistent responsive
 * inset from the viewport edges.
 */
export const pageContentContainer = style({
  width: 'calc(100% - clamp(2rem, 8vw, 4rem))',
  minWidth: 0,
  margin: '1.5rem auto clamp(1.5rem, 5vw, 3rem)',
  boxSizing: 'border-box',
});
