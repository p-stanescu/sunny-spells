import type { putJsonToR2 } from '../../../object-storage/r2/putJsonToR2.ts';

export type CreateWeatherDataCacheArgs = Readonly<{
  putToStorage: typeof putJsonToR2;
  bucket: R2Bucket;
  key: string;
}>;
