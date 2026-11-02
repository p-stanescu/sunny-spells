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
