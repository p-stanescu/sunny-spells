import type { Failure, Success } from './types/resultTypes.ts';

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
