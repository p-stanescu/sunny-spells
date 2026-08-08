import { style } from '@vanilla-extract/css';
import { pageContentContainer } from '../../compositions/page-content-container/pageContentContainer.css.ts';

export const card = style([
  pageContentContainer,
  {
    display: 'grid',
    alignContent: 'center',
    justifyItems: 'center',
    gap: 'clamp(2rem, 7vw, 3.5rem)',

    maxWidth: '55.8rem',
    minHeight: 'clamp(32rem, 70dvh, 73.6rem)',
    padding: 'clamp(2rem, 8vw, 5rem)',

    color: '#29332C',
    textAlign: 'center',
  },
]);

export const message = style({
  display: 'grid',
  justifyItems: 'center',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',
});

export const heading = style({
  margin: 0,
  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
  fontWeight: 700,
  lineHeight: 1.1,
  textWrap: 'balance',
});

export const description = style({
  maxWidth: '27ch',
  margin: 0,
  color: '#6A706A',
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.4,
  textWrap: 'balance',
});
