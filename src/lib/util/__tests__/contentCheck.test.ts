import { describe, expect, it } from "bun:test";

import { ClientError } from "graphql-request";

import { contentCheckToastFor } from "../contentCheck";

import type { GraphQLError } from "graphql";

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

describe("contentCheckToastFor", () => {
  it("titles a refused comment with the shared content check summary", () => {
    const toast = contentCheckToastFor(
      clientError([
        { message: "older copy", extensions: { code: "CONTENT_REFUSED" } },
      ]),
      "text",
    );

    expect(toast?.title).toBe("This text didn't pass Omni's content check.");
    expect(toast?.duration).toBe(Number.POSITIVE_INFINITY);
  });

  it("titles an unavailable check apart from a refusal", () => {
    const toast = contentCheckToastFor(
      clientError([
        { message: "down", extensions: { code: "SCREENING_UNAVAILABLE" } },
      ]),
      "text",
    );

    expect(toast?.title).toBe("This text couldn't be checked right now.");
  });

  it("reads the upload route's code off a failed upload", () => {
    const error = Object.assign(new Error("refused"), {
      code: "content_refused",
    });

    expect(contentCheckToastFor(error, "image")?.title).toBe(
      "This image didn't pass Omni's content check.",
    );
  });

  it("ignores other GraphQL errors", () => {
    expect(
      contentCheckToastFor(clientError([{ message: "Unexpected error." }])),
    ).toBeUndefined();
  });

  it("ignores errors that are not content check outcomes", () => {
    expect(contentCheckToastFor(new Error("network"))).toBeUndefined();
  });
});
