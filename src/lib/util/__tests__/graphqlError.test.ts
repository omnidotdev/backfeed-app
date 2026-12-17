import { describe, expect, it } from "bun:test";

import { ClientError } from "graphql-request";

import { contentRefusedMessage } from "../graphqlError";

import type { GraphQLError } from "graphql";

const REFUSED =
  "This doesn't meet our content guidelines. Edit it and try again.";

/** A graphql-request error carrying the given GraphQL errors */
const clientError = (
  errors: { message: string; extensions?: Record<string, unknown> }[],
) =>
  new ClientError(
    {
      status: 200,
      headers: new Headers(),
      body: "",
      errors: errors as unknown as GraphQLError[],
    },
    { query: "mutation { createComment }" },
  );

describe("contentRefusedMessage", () => {
  it("returns the server message when moderation refuses the text", () => {
    const error = clientError([
      { message: REFUSED, extensions: { code: "CONTENT_REFUSED" } },
    ]);

    expect(contentRefusedMessage(error)).toBe(REFUSED);
  });

  it("ignores other GraphQL errors", () => {
    const error = clientError([{ message: "Unexpected error." }]);

    expect(contentRefusedMessage(error)).toBeUndefined();
  });

  it("ignores errors that are not GraphQL responses", () => {
    expect(contentRefusedMessage(new Error("network"))).toBeUndefined();
  });
});
