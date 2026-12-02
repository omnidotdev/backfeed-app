/** One page of a GraphQL connection */
export interface ConnectionPage<T> {
  nodes: ReadonlyArray<T>;
  pageInfo: { hasNextPage: boolean; endCursor?: string | null };
}

/**
 * Read a connection page by page, following `endCursor` until the last page
 * or until `maxRows` rows are read. The API refuses a page larger than 100
 * rows, so a caller that needs more rows pages for them
 */
export const fetchAllPages = async <T>(
  fetchPage: (
    after: string | null,
  ) => Promise<ConnectionPage<T> | null | undefined>,
  maxRows = Number.POSITIVE_INFINITY,
): Promise<T[]> => {
  const rows: T[] = [];
  let after: string | null = null;

  while (rows.length < maxRows) {
    const page: ConnectionPage<T> | null | undefined = await fetchPage(after);
    if (!page) break;

    rows.push(...page.nodes);

    const next = page.pageInfo.endCursor ?? null;
    // stop on the last page, and on a cursor that does not move, so a
    // misbehaving server can never loop forever
    if (!page.pageInfo.hasNextPage || next === null || next === after) break;

    after = next;
  }

  return rows.slice(0, maxRows);
};
