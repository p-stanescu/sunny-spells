export type Success<T> = { readonly ok: true; readonly value: T };

export type Failure<E> = { readonly ok: false; readonly error: E };

export type Result<T, E> = Success<T> | Failure<E>;

export type Thunk<T> = () => T;

export type AsyncThunk<T> = () => Promise<T>;

export const success = <T>(value: T): Success<T> => ({ ok: true, value });

export const failure = <E>(error: E): Failure<E> => ({ ok: false, error });

export const tryCatchThunk = <T>(fn: Thunk<T>): Result<T, unknown> => {
  try {
    return success(fn());
  } catch (error) {
    return failure(error);
  }
};

export const tryCatchAsyncThunk = async <T>(
  fn: AsyncThunk<T>,
): Promise<Result<T, unknown>> => {
  try {
    return success(await fn());
  } catch (error) {
    return failure(error);
  }
};
