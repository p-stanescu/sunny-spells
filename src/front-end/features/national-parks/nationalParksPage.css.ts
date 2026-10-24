import { style } from '@vanilla-extract/css';

export { pageHeading as heading } from '../../global-styles/blocks/headings.css.ts';

export const pageContent = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',
  width: 'min(calc(100% - 2rem), 64rem)',
  marginInline: 'auto',
  padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
});
