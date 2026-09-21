import type { PutJsonToStorageArgs } from '../../../../application/weather-data-cache/types/createWeatherDataCacheTypes.ts';

export type LocalCachePaths = Readonly<{
  cacheDirectory: string;
  cacheFilePath: string;
}>;

export type PutJsonToLocalFileArgs = PutJsonToStorageArgs &
  Readonly<{
    localCachePaths?: LocalCachePaths;
  }>;
