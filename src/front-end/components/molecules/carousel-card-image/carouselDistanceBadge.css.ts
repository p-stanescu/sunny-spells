import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const distanceBadge = style({
  position: 'absolute',
  top: '1rem',
  left: '1rem',

  margin: 0,
  padding: '0.5rem 1rem',

  border: '0.0625rem solid #243C321A',
  borderRadius: '9999px',
  backgroundColor: '#F6F8EFF0',

  color: '#3F4C43',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1rem', top: '0.75rem', left: '0.75rem' },
  },
});
