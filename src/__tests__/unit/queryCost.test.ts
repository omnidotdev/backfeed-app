import { describe, expect, it } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { costLimitRule } from "@escape.tech/graphql-armor-cost-limit";
import { Kind, parse } from "graphql";

import type {
  FragmentDefinitionNode,
  OperationDefinitionNode,
  ValidationContext,
} from "graphql";

/**
 * GraphQL query cost budget
 * backfeed-api rejects any operation whose graphql-armor cost exceeds its limit
 * before running it, so an over-budget document fails every time it is sent.
 * This prices every operation the app ships with the API's cost settings, so a
 * selection that grows past the budget fails here instead of breaking a page
 * in production
 */

/** Production limit (backfeed-api GRAPHQL_MAX_COMPLEXITY_COST) */
const MAX_COST = 6000;

/** backfeed-api's cost settings (src/lib/graphql/plugins/armor.plugin.ts) */
const API_COST_OPTIONS = {
  objectCost: 2,
  scalarCost: 1,
  depthCostFactor: 1.5,
  flattenFragments: true,
};

const graphqlDir = join(import.meta.dir, "../../lib/graphql");

const definitions = readdirSync(graphqlDir, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".graphql"))
  .flatMap(
    (file) => parse(readFileSync(join(graphqlDir, file), "utf8")).definitions,
  );

const fragments = new Map(
  definitions
    .filter(
      (d): d is FragmentDefinitionNode => d.kind === Kind.FRAGMENT_DEFINITION,
    )
    .map((d) => [d.name.value, d]),
);

const operations = definitions.filter(
  (d): d is OperationDefinitionNode => d.kind === Kind.OPERATION_DEFINITION,
);

/** Cost graphql-armor assigns an operation under backfeed-api's settings */
const costOf = (operation: OperationDefinitionNode) => {
  let cost = Number.NaN;

  // the rule only reads fragments from its context
  const context = {
    getFragment: (name: string) => fragments.get(name),
  } as unknown as ValidationContext;

  const visitor = costLimitRule({
    ...API_COST_OPTIONS,
    maxCost: Number.POSITIVE_INFINITY,
    onAccept: [
      (_ctx, { n }) => {
        cost = n;
      },
    ],
  })(context) as unknown as {
    OperationDefinition: { enter: (node: OperationDefinitionNode) => void };
  };

  visitor.OperationDefinition.enter(operation);

  return cost;
};

describe("GraphQL query cost", () => {
  it("finds the app's operations", () => {
    expect(operations.map((op) => op.name?.value)).toContain("RecentFeedback");
  });

  for (const operation of operations) {
    it(`${operation.name?.value} fits backfeed-api's cost limit`, () => {
      expect(costOf(operation)).toBeLessThanOrEqual(MAX_COST);
    });
  }
});
