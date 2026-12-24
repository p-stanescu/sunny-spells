import { expect, test } from '@playwright/test';

test('The gallery header and park cards align in one or two columns', async ({
  page,
}) => {
  await page.goto('/national-parks');

  const heading = page.getByRole('heading', {
    level: 1,
    name: 'National Parks',
  });

  const search = page.getByRole('searchbox', { name: 'Search parks' });

  const cards = page.getByRole('article');

  await expect(search).toBeInViewport({ ratio: 1 });
  const title = (await heading.boundingBox())!;

  const field = (await search.boundingBox())!;

  const first = (await cards.first().boundingBox())!;

  const second = (await cards.nth(1).boundingBox())!;

  // The cards line up with the header in both layouts.
  expect(first).toMatchObject({ x: title.x, width: title.width });
  expect(second).toMatchObject({ x: field.x, width: field.width });
  expect(first.y).toBeGreaterThanOrEqual(field.y + field.height);

  if (page.viewportSize()!.width < 768) {
    expect(field.y).toBeGreaterThanOrEqual(title.y + title.height);
    expect(second.y).toBeGreaterThanOrEqual(first.y + first.height);
  } else {
    expect(field.y).toBe(title.y);
    expect(field.x).toBeGreaterThanOrEqual(title.x + title.width);
    expect(second.y).toBe(first.y);
    const third = (await cards.nth(2).boundingBox())!;
    expect(third.x).toBe(first.x);
  }
});
