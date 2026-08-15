import type { Result } from '../../../../result-utils/result.ts';
import type { GeoLocationWeatherData } from './weatherDataCacheTypes.ts';

export type PutJsonToStorageArgs = Readonly<{
  key: string;
  objectData: GeoLocationWeatherData;
}>;

export type PutJsonToStorage = (
  args: PutJsonToStorageArgs,
) => Promise<Result<null, unknown>>;

export type CreateWeatherDataCacheArgs = Readonly<{
  putToStorage: PutJsonToStorage;
  key: string;
}>;
