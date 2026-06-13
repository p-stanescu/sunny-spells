/**
 * Represents a successful operation result.
 */
export type Success<T> = {
  readonly ok: true;
  readonly value: T;
};

/**
 * Represents a failed operation result.
 */
export type Failure<E> = {
  readonly ok: false;
  readonly error: E;
};

/**
 * Represents the outcome of an operation that may succeed or fail.
 *
 * A Result is either a Success containing a value, or a Failure containing
 * an error.
 *
 * The `ok` field acts as the discriminant for narrowing.
 */
export type Result<T, E> = Success<T> | Failure<E>;

/**
 * A deferred synchronous computation.
 */
export type Thunk<T> = () => T;

/**
 * A deferred asynchronous computation.
 */
export type AsyncThunk<T> = () => Promise<T>;

/**
 * Wraps a value in a successful Result.
 *
 * Use this to move a produced value onto the success track.
 */
export function success<T>(value: T): Success<T> {
  return { ok: true, value };
}

/**
 * Wraps an error in a failed Result.
 *
 * Use this to move an error onto the failure track.
 */
export function failure<E>(error: E): Failure<E> {
  return { ok: false, error };
}

/**
 * Executes a synchronous thunk and captures thrown errors as a Result.
 *
 * If the thunk returns normally, the returned value is wrapped in Success.
 * If the thunk throws, the thrown error is wrapped in Failure.
 */
export function tryCatchThunk<T>(fn: Thunk<T>): Result<T, unknown> {
  try {
    return success(fn());
  } catch (error) {
    return failure(error);
  }
}

/**
 * Executes an asynchronous thunk and captures rejected errors as a Result.
 *
 * If the thunk resolves, the resolved value is wrapped in Success.
 * If the thunk throws or rejects, the error is wrapped in Failure.
 */
export async function tryCatchAsyncThunk<T>(
  fn: AsyncThunk<T>,
): Promise<Result<T, unknown>> {
  try {
    return success(await fn());
  } catch (error) {
    return failure(error);
  }
}
