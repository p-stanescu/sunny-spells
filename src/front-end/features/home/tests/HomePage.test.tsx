import type { PropsWithChildren, ReactNode } from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock(
  '../../../components/molecules/banner-container/BannerContainer.tsx',
  () => ({
    BannerContainer: ({ children }: PropsWithChildren) => <div>{children}</div>,
  }),
);

vi.mock(
  '../../../components/molecules/home-page-container/HomePageContainer.tsx',
  () => ({
    HomePageContainer: ({ children }: PropsWithChildren) => (
      <main>{children}</main>
    ),
  }),
);

vi.mock('../../../components/molecules/section-intro/SectionIntro.tsx', () => ({
  SectionIntro: ({
    children,
    heading,
  }: PropsWithChildren<{ heading: ReactNode }>) => (
    <header>
      <h2>{heading}</h2>
      {children}
    </header>
  ),
}));

vi.mock(
  '../national-parks-carousel/NationalParksCarouselContainer.tsx',
  () => ({
    NationalParksCarouselContainer: () => (
      <div data-testid="national-parks-carousel-container" />
    ),
  }),
);

vi.mock('../homePage.css.ts', () => ({
  bannerImage: 'bannerImage',
  intro: 'intro',
  introContent: 'introContent',
  introHeading: 'introHeading',
  introOverlay: 'introOverlay',
}));

import { HomePage } from '../HomePage.tsx';

describe('HomePage', () => {
  it('renders a standalone introduction before the national parks carousel', () => {
    render(<HomePage />);

    const heading = screen.getByRole('heading', {
      name: 'National parks near you',
    });

    const intro = heading.closest('header');

    const nationalParksCarouselContainer = screen.getByTestId(
      'national-parks-carousel-container',
    );

    expect(intro).not.toBeNull();
    expect(intro?.contains(nationalParksCarouselContainer)).toBe(false);
    expect(intro?.parentElement).toBe(
      nationalParksCarouselContainer.parentElement,
    );
  });
});
