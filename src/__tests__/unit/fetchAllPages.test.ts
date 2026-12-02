import { describe, expect, it } from "bun:test";

import { fetchAllPages } from "@/lib/graphql/fetchAllPages";

import type { ConnectionPage } from "@/lib/graphql/fetchAllPages";

/** A fake connection of `total` rows served `size` at a time */
const pages = (total: number, size: number) => {
  const calls: Array<string | null> = [];
  const fetchPage = async (
    after: string | null,
  ): Promise<ConnectionPage<number>> => {
    calls.push(after);
    const start = after === null ? 0 : Number(after);
    const nodes = Array.from(
      { length: Math.max(0, Math.min(size, total - start)) },
      (_, i) => start + i,
    );
    const end = start + nodes.length;

    return {
      nodes,
      pageInfo: { hasNextPage: end < total, endCursor: String(end) },
    };
  };

  return { calls, fetchPage };
};

describe("fetchAllPages", () => {
  it("follows the cursor across two pages", async () => {
    const { calls, fetchPage } = pages(155, 100);

    const rows = await fetchAllPages(fetchPage);

    expect(rows).toHaveLength(155);
    expect(rows.at(-1)).toBe(154);
    expect(calls).toEqual([null, "100"]);
  });

  it("stops once maxRows rows are read", async () => {
    const { calls, fetchPage } = pages(1000, 100);

    const rows = await fetchAllPages(fetchPage, 150);

    expect(rows).toHaveLength(150);
    expect(calls).toEqual([null, "100"]);
  });

  it("reads a single page when there is no next page", async () => {
    const { calls, fetchPage } = pages(3, 100);

    expect(await fetchAllPages(fetchPage)).toEqual([0, 1, 2]);
    expect(calls).toEqual([null]);
  });

  it("stops on a missing connection or a stuck cursor", async () => {
    expect(await fetchAllPages(async () => null)).toEqual([]);

    let calls = 0;
    const stuck = await fetchAllPages(async () => {
      calls++;
      return { nodes: [1], pageInfo: { hasNextPage: true, endCursor: "x" } };
    });

    expect(stuck).toEqual([1, 1]);
    expect(calls).toBe(2);
  });
});
