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
