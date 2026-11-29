import { style } from '@vanilla-extract/css';

export { nationalParksHeading } from '../../global-styles/blocks/headings.css.ts';

export const gallery = style({
  // Structure
  display: 'grid',
  gap: '1.5rem',
});

export const nationalParksPage = style([
  gallery,
  {
    width: 'calc(100% - 2rem)',
    maxWidth: '64rem',
    marginInline: 'auto',
    padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
  },
]);

export const parkGrid = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '1.25rem',

  margin: 0,
  padding: 0,

  // Skin
  listStyle: 'none',
});

export const emptySearchState = style({
  // Structure
  margin: 0,
  padding: '2rem 1.25rem',

  // Skin
  border: '0.0625rem dashed #AEB8B0',
  borderRadius: '1rem',

  color: '#526158',
  fontSize: '1.125rem',
  lineHeight: 1.5,
  textAlign: 'center',
});
