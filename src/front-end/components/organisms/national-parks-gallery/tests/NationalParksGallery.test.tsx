import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import type { NationalPark } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { nationalParkSummaries } from '../../../../features/national-parks/nationalParkSummaries.ts';
import { NationalParksGallery } from '../NationalParksGallery.tsx';
import type { NationalParksGalleryProps } from '../types/nationalParksGalleryTypes.ts';

describe('NationalParksGallery unit test cases', () => {
  const { lakeDistrict, newForest, peakDistrict } = nationalParks;

  const invalidSearchParameter = 'volcano';

  const expectedAllParkNamesResult = Object.values(nationalParks)
    .map(({ name }) => name)
    .sort();

  const setupNationalParksGallery = (
    parks: NationalParksGalleryProps['parks'] = nationalParkSummaries,
  ) => {
    const user = userEvent.setup();

    render(<NationalParksGallery parks={parks} />);

    const searchBox = screen.getByRole('searchbox', {
      name: 'Search parks',
    });

    return { user, searchBox };
  };

  describe('success test cases', () => {
    it('should show every supplied park before a search is entered', () => {
      const { searchBox } = setupNationalParksGallery();

      const displayedParkNames = screen
        .getAllByRole('heading', { level: 2 })
        .map(({ textContent }) => textContent);

      expect(searchBox).toHaveValue('');
      expect(displayedParkNames.sort()).toEqual(expectedAllParkNamesResult);
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    const searchParkNamesTestCases: ReadonlyArray<{
      description: string;
      testSearchParameter: string;
      expectedParkNameResult: ReadonlyArray<NationalPark['name']>;
    }> = [
      {
        description: 'a complete park name',
        testSearchParameter: lakeDistrict.name,
        expectedParkNameResult: [lakeDistrict.name],
      },
      {
        description: 'a partial name matching one park',
        testSearchParameter: 'fores',
        expectedParkNameResult: [newForest.name],
      },
      {
        description: 'a partial name shared by multiple parks',
        testSearchParameter: 'district',
        expectedParkNameResult: [lakeDistrict.name, peakDistrict.name],
      },
      {
        description: 'case differences and surrounding whitespace',
        testSearchParameter: `  ${newForest.name.toUpperCase()}  `,
        expectedParkNameResult: [newForest.name],
      },
    ];

    it.each(searchParkNamesTestCases)(
      'should filter the cards when searching for $description',
      async ({ testSearchParameter, expectedParkNameResult }) => {
        const { user, searchBox } = setupNationalParksGallery();

        await user.type(searchBox, testSearchParameter);

        const displayedParkNames = screen
          .getAllByRole('heading', { level: 2 })
          .map(({ textContent }) => textContent);

        expect(searchBox).toHaveValue(testSearchParameter);
        expect(displayedParkNames).toEqual(expectedParkNameResult);
      },
    );

    it('should restore every park and remove no-match guidance when the search is cleared', async () => {
      const { user, searchBox } = setupNationalParksGallery();

      await user.type(searchBox, invalidSearchParameter);
      await user.clear(searchBox);

      const displayedParkNames = screen
        .getAllByRole('heading', { level: 2 })
        .map(({ textContent }) => textContent);

      expect(displayedParkNames.sort()).toEqual(expectedAllParkNamesResult);
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('should show every park when the search contains only whitespace', async () => {
      const { user, searchBox } = setupNationalParksGallery();

      const whitespaceSearchParameter = '   ';

      await user.type(searchBox, whitespaceSearchParameter);

      const actualParkNames = screen
        .getAllByRole('heading', { level: 2 })
        .map(({ textContent }) => textContent)
        .sort();

      expect(actualParkNames).toEqual(expectedAllParkNamesResult);
    });
  });

  describe('failure test cases', () => {
    it('should not find a park using words found only in its description', async () => {
      const { user, searchBox } = setupNationalParksGallery();

      // New Forest's description mentions ponies; no park name does.
      const descriptionOnlySearchParameter = 'ponies';

      await user.type(searchBox, descriptionOnlySearchParameter);

      const actualParkCards = screen.queryAllByRole('article');

      expect(actualParkCards).toHaveLength(0);
    });

    it('should show no-match guidance when no park names match the search', async () => {
      const { user, searchBox } = setupNationalParksGallery();

      const expectedNoMatchMessage = `No national parks match “${invalidSearchParameter}”. Try another search.`;

      await user.type(searchBox, invalidSearchParameter);

      expect(screen.queryAllByRole('article')).toHaveLength(0);
      expect(screen.getByRole('status')).toHaveTextContent(
        expectedNoMatchMessage,
      );
    });

    it('should keep the search usable when no parks are supplied', async () => {
      const emptyNationalParksArray: NationalParksGalleryProps['parks'] = [];

      const { user, searchBox } = setupNationalParksGallery(
        emptyNationalParksArray,
      );

      const testSearchParameter = lakeDistrict.name;

      const expectedNoMatchMessage = `No national parks match “${testSearchParameter}”. Try another search.`;

      await user.type(searchBox, testSearchParameter);

      expect(screen.queryAllByRole('article')).toHaveLength(0);
      expect(screen.getByRole('status')).toHaveTextContent(
        expectedNoMatchMessage,
      );
    });
  });
});
