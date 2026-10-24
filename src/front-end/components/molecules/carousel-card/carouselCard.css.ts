import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const card = style({
  display: 'grid',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gap: '1.5rem',

  width: '100%',
  height: '100%',
  minWidth: 0,
  padding: '0.75rem',
  overflow: 'hidden',

  border: '0.0625rem solid #243C328B',
  borderRadius: '2rem',
  backgroundColor: '#FCFCF8',
  boxShadow: '0 1.035rem 2.76rem #243C321C',
  color: '#29332C',

  textAlign: 'left',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      gridTemplateRows: 'minmax(0, 1fr) auto',
      gap: '1rem',
      borderRadius: '1.5rem',
    },
  },
});
