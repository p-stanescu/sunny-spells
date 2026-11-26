import type { Locator, Page } from '@playwright/test';

export async function scrollToPageEnd(
  page: Page,
  route: string,
): Promise<Locator> {
  await page
    .getByRole('main')
    .locator('..')
    .evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });

  if (route === '/home') {
    return page.getByRole('button', { name: 'Show slide 3' });
  }

  return page.locator('article').last();
}
