import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { HomePageContainer } from '../HomePageContainer.tsx';

vi.mock('../homePageContainer.css.ts', () => ({
  homePageContainer: 'home-page-container',
}));

describe('HomePageContainer', () => {
  it('renders the Home page inside the semantic main landmark', () => {
    render(
      <HomePageContainer>
        <h1>Home page content</h1>
      </HomePageContainer>,
    );

    const homePageContainer = screen.getByRole('main');

    expect(homePageContainer.className).toBe('home-page-container');
    expect(
      screen.getByRole('heading', { name: 'Home page content' }),
    ).toBeDefined();
  });
});
