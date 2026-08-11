const MINIMUM_TYPO_LENGTH = 4;

function normalise(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-GB')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function isWithinOneEdit(query: string, candidate: string): boolean {
  if (Math.abs(query.length - candidate.length) > 1) {
    return false;
  }

  if (query.length === candidate.length) {
    let differences = 0;

    for (let index = 0; index < query.length; index += 1) {
      if (query[index] !== candidate[index]) {
        differences += 1;
      }
    }

    return differences <= 1;
  }

  const shorter = query.length < candidate.length ? query : candidate;

  const longer = query.length < candidate.length ? candidate : query;

  let shorterIndex = 0;

  let longerIndex = 0;

  let differences = 0;

  while (shorterIndex < shorter.length && longerIndex < longer.length) {
    if (shorter[shorterIndex] === longer[longerIndex]) {
      shorterIndex += 1;
    } else {
      differences += 1;
    }

    longerIndex += 1;
  }

  return differences <= 1;
}

function tokenMatches(queryToken: string, candidateToken: string): boolean {
  if (candidateToken.includes(queryToken)) {
    return true;
  }

  return (
    queryToken.length >= MINIMUM_TYPO_LENGTH &&
    isWithinOneEdit(queryToken, candidateToken)
  );
}

/**
 * Matches whole phrases, partial words and single-character typing mistakes.
 */
export function fuzzyMatch(query: string, candidate: string): boolean {
  const normalisedQuery = normalise(query);

  if (normalisedQuery.length === 0) {
    return true;
  }

  const normalisedCandidate = normalise(candidate);

  if (normalisedCandidate.includes(normalisedQuery)) {
    return true;
  }

  const candidateTokens = normalisedCandidate.split(' ');

  return normalisedQuery
    .split(' ')
    .every((queryToken) =>
      candidateTokens.some((candidateToken) =>
        tokenMatches(queryToken, candidateToken),
      ),
    );
}
