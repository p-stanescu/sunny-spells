# Global Styles

This folder contains shared styling foundations for the front-end application.
Styles use vanilla-extract and are organised by responsibility as the code moves
towards CUBE composition, utilities, blocks and exceptions.

## Current structure

```txt
global-styles/
  blocks/
    headings.css.ts
  tools/
    mediaQueries.ts
  global.css.ts
```

`global.css.ts` supplies global box sizing, the body font and margin reset, and
font inheritance for form controls. It is imported once by `main.tsx`.

`blocks/headings.css.ts` owns the shared heading treatments. Callers supply the
resulting classes to the unstyled `Heading` component.

`tools/mediaQueries.ts` supplies the shared mobile-landscape condition.

## Styling ownership

Keep page-specific compositions in the page stylesheet and shared styling rules
here. Presentational atoms accept classes from their callers rather than choosing
their own appearance. Within a styling rule, place structure before skin.

The app has no light/dark theme system. Its appearance is defined directly in the
stylesheets; there is no theme contract or theme class to apply.

## Checking a CSS refactor

Run `pnpm test:visual` before and after styling changes. It compares the current
Home, National Parks, splash, carousel, search, loading, and error presentations
against committed Chromium/macOS screenshots at desktop, mobile, narrow-mobile,
and landscape sizes. It also checks responsive navigation, content overflow,
keyboard focus, and carousel alignment. The pre-commit hook runs the complete
browser suite, including these checks and the existing map checks.

Run `pnpm test:e2e` for the complete browser suite, including the existing map
screenshots and interactions. Run `pnpm test:visual:production` to build the app
and check the same DOM screenshots against the production output. This command
supplies a local API URL intercepted by the fixtures, so it needs no backend or
deployment credentials.

Visual failures write expected, actual, and diff images under `test-results`.
During a behaviour-preserving CSS refactor, fix the regression instead of updating
the baseline. Use `pnpm test:visual:update` only for an intentional, reviewed visual
change, and inspect the resulting PNG changes. The new DOM comparisons allow no
differing pixels above a 0.1 per-pixel colour threshold, which tolerates small
image rasterisation differences observed on repeated runs. The existing map
tolerance is unchanged.

Weather and location are mocked, images are loaded before capture, and splash
timers are paused for its screenshot. The new tests fix the native main scrollbar
width at 15px with a transparent background to avoid macOS overlay-scrollbar
preferences changing the layout between runs. App overflow and gutter rules remain
active, but native scrollbar appearance is outside this coverage. Baselines depend on browser and operating
system rendering; these tests do not establish Safari, Firefox, or physical-device
coverage. A new platform needs its own reviewed baselines. Never automatically
accept new baselines as part of a normal test run.

### Existing layout issue captured before refactoring

At a viewport width of 601px, the fixed navigation overlaps the final Home
pagination by about 32px and the last National Parks card by about 45px, even
at maximum scroll. Two narrowly scoped `test.fail` assertions record this existing
behaviour in `responsive-layout.spec.ts`; ordinary screenshot comparisons also
protect its current appearance from further changes. Remove the expected-failure
annotations when fixing the layout. No production CSS was changed to create these
baselines.
