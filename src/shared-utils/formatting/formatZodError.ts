import type { $ZodError } from 'zod/v4/core';

/**
Formats a ZodError into a human-readable string.

Each issue is represented as a dot-separated path followed by the error message,
with multiple issues separated by a comma.

@param error - The ZodError to format.
@returns A formatted string representation of the ZodError issues.

@example
"name: Invalid input: expected string, received number"
"user.age: Invalid input: expected number, received string"
*/

export function formatZodError(error: $ZodError): string {
  const issueMessages = error.issues.map((issue) => {
    const fieldPath = issue.path.join('.');

    return `${fieldPath}: ${issue.message}`;
  });

  const formattedIssues = issueMessages.join(', ');

  return formattedIssues;
}
