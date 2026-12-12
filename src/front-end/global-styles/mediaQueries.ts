export const MOBILE_MEDIA_QUERY = '(max-width: 600px)';

export const TABLET_PORTRAIT_MEDIA_QUERY =
  '(min-width: 768px) and (orientation: portrait)';

export const WIDE_MEDIA_QUERY =
  '(min-width: 1024px) and (min-height: 600px) and (orientation: landscape)';

/**
 * Matches a phone rotated to landscape, without matching wide desktop
 * browser windows (which are also wider than tall, but not short enough
 * to satisfy the height constraint).
 */
export const MOBILE_LANDSCAPE_MEDIA_QUERY =
  '(orientation: landscape) and (max-height: 500px)';
