import { pageHeight } from '../../components/template/appLayoutVariables.css.ts';
import { style } from '@vanilla-extract/css';

export { pageHeading as heading } from '../../global-styles/blocks/headings.css.ts';

export const page = style({
  // Structure
  width: '100%',
  height: pageHeight,
  minHeight: '24rem',
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  scrollbarGutter: 'stable',
  WebkitOverflowScrolling: 'touch',
});

export const pageContent = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',

  width: 'min(calc(100% - 2rem), 64rem)',
  marginInline: 'auto',
  padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
});
