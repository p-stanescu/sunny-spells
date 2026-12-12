export const MOBILE_MEDIA_QUERY = '(max-width: 600px)';

export const GALLERY_TABLET_MEDIA_QUERY =
  '(768px <= width < 1024px) and (min-height: 28rem)';

export const GALLERY_WIDE_MEDIA_QUERY = '(min-width: 1024px)';

export const WIDE_MEDIA_QUERY =
  '(min-width: 1024px) and (min-height: 600px) and (orientation: landscape)';

export const HOME_BANNER_MEDIA_QUERY = `(min-width: 768px) and (orientation: portrait), ${WIDE_MEDIA_QUERY}`;

export const LARGE_SIDEBAR_MEDIA_QUERY =
  '(min-width: 960px) and (orientation: landscape)';

// On smaller screens the keyboard alone can make a portrait viewport wider than tall.
export const SIDEBAR_MEDIA_QUERY = `(min-width: 501px) and (min-aspect-ratio: 8/5), ${LARGE_SIDEBAR_MEDIA_QUERY}`;
