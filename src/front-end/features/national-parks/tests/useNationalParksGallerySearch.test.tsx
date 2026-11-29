import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { nationalParks } from '../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import type { NationalPark } from '../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import { nationalParkSummaries } from '../nationalParkSummaries.ts';
import { useNationalParksGallerySearch } from '../useNationalParksGallerySearch.ts';

describe('useNationalParksGallerySearch', () => {
  const { lakeDistrict, newForest, peakDistrict } = nationalParks;

  const invalidSearchParameter = 'volcano';

  describe('success test cases', () => {
    it('returns an empty query and the complete park catalogue initially', () => {
      const { result } = renderHook(useNationalParksGallerySearch);

      expect(result.current.nationalParkSearchQuery).toBe('');
      expect(result.current.matchingParks).toEqual(nationalParkSummaries);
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
      'finds parks using $description while preserving the entered query',
      ({ testSearchParameter, expectedParkNameResult }) => {
        const { result } = renderHook(useNationalParksGallerySearch);

        act(() =>
          result.current.setNationalParkSearchQuery(testSearchParameter),
        );

        const actualParkNames = result.current.matchingParks.map(
          ({ name }) => name,
        );

        expect(result.current.nationalParkSearchQuery).toBe(
          testSearchParameter,
        );
        expect(actualParkNames).toEqual(expectedParkNameResult);
      },
    );

    it('returns every park when the query contains only whitespace', () => {
      const { result } = renderHook(useNationalParksGallerySearch);

      const whitespaceSearchParameter = '   ';

      act(() =>
        result.current.setNationalParkSearchQuery(whitespaceSearchParameter),
      );

      expect(result.current.nationalParkSearchQuery).toBe(
        whitespaceSearchParameter,
      );
      expect(result.current.matchingParks).toEqual(nationalParkSummaries);
    });

    it('restores every park when an unsuccessful search is cleared', () => {
      const { result } = renderHook(useNationalParksGallerySearch);

      act(() =>
        result.current.setNationalParkSearchQuery(invalidSearchParameter),
      );
      act(() => result.current.setNationalParkSearchQuery(''));

      expect(result.current.nationalParkSearchQuery).toBe('');
      expect(result.current.matchingParks).toEqual(nationalParkSummaries);
    });
  });

  describe('failure test cases', () => {
    const unsuccessfulSearchTestCases = [
      {
        description: 'an unknown park name',
        testSearchParameter: invalidSearchParameter,
      },
      // New Forest's description mentions ponies; no park name does.
      {
        description: 'a word found only in a description',
        testSearchParameter: 'ponies',
      },
    ];

    it.each(unsuccessfulSearchTestCases)(
      'returns no matches for $description',
      ({ testSearchParameter }) => {
        const { result } = renderHook(useNationalParksGallerySearch);

        act(() =>
          result.current.setNationalParkSearchQuery(testSearchParameter),
        );

        expect(result.current.nationalParkSearchQuery).toBe(
          testSearchParameter,
        );
        expect(result.current.matchingParks).toEqual([]);
      },
    );
  });
});
