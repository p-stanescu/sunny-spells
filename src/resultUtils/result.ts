export type Success<T> = { readonly ok: true; readonly value: T };

export type Failure<E> = { readonly ok: false; readonly error: E };

export type Result<T, E> = Success<T> | Failure<E>;

export type Thunk<T> = () => T;

export type AsyncThunk<T> = () => Promise<T>;

export function success<T>(value: T): Success<T> {
  return { ok: true, value };
}

export function failure<E>(error: E): Failure<E> {
  return { ok: false, error };
}

export function tryCatchThunk<T>(fn: Thunk<T>): Result<T, unknown> {
  try {
    return success(fn());
  } catch (error) {
    return failure(error);
  }
}

export async function tryCatchAsyncThunk<T>(
  fn: AsyncThunk<T>,
): Promise<Result<T, unknown>> {
  try {
    return success(await fn());
  } catch (error) {
    return failure(error);
  }
}
