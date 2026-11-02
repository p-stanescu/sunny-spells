import { style } from '@vanilla-extract/css';

export { nationalParksHeading } from '../../global-styles/blocks/headings.css.ts';

export const nationalParksPage = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',
  width: 'calc(100% - 2rem)',
  maxWidth: '64rem',
  marginInline: 'auto',
  padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
});
