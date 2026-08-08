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

vi.mock('../nearby-parks/NearbyParksSection.tsx', () => ({
  NearbyParksSection: () => <div data-testid="nearby-parks-content" />,
}));

vi.mock('../homePage.css.ts', () => ({
  bannerImage: 'bannerImage',
  intro: 'intro',
  introContent: 'introContent',
  introHeading: 'introHeading',
  introOverlay: 'introOverlay',
}));

import { HomePage } from '../HomePage.tsx';

describe('HomePage', () => {
  it('renders a standalone introduction before the nearby parks content', () => {
    render(<HomePage />);

    const heading = screen.getByRole('heading', {
      name: 'National parks near you',
    });

    const intro = heading.closest('header');

    const nearbyParksContent = screen.getByTestId('nearby-parks-content');

    expect(intro).not.toBeNull();
    expect(intro?.contains(nearbyParksContent)).toBe(false);
    expect(intro?.parentElement).toBe(nearbyParksContent.parentElement);
  });
});
