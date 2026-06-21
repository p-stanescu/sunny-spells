import type { Result } from '../../../../result-utils/result.ts';
import type { JsonValue } from '../../../object-storage/r2/validation-schemas/r2StorageValidationSchemas.ts';

export type PutJsonToStorageArgs<TBucket> = Readonly<{
  bucket: TBucket;
  key: string;
  value: JsonValue;
}>;

export type PutJsonToStorageResult = Readonly<{
  key: string;
}>;

export type PutJsonToStorage<TBucket> = (
  args: PutJsonToStorageArgs<TBucket>,
) => Promise<Result<PutJsonToStorageResult, unknown>>;

export type CreateWeatherDataCacheArgs<TBucket> = Readonly<{
  putToStorage: PutJsonToStorage<TBucket>;
  bucket: TBucket;
  key: string;
}>;
