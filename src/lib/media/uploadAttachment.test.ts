import { afterEach, describe, expect, it, mock } from "bun:test";

import { contentCheckCodeOf } from "@omnidotdev/providers/content-check";

// Keep the rest of the module real, since bun shares module mocks across files
const actualSession = await import("@/lib/auth/sessionCache");
mock.module("@/lib/auth/sessionCache", () => ({
  ...actualSession,
  getSession: async () => ({ session: null }),
}));

const { uploadAttachment } = await import("./uploadAttachment");

const realFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = realFetch;
});

const respondWith = (status: number, body: unknown) => {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    })) as unknown as typeof fetch;
};

describe("uploadAttachment", () => {
  it("carries the content check code of a refused image", async () => {
    respondWith(422, {
      code: "content_refused",
      error: "This image didn't pass Omni's content check.",
    });

    const error = await uploadAttachment(
      new File(["x"], "a.png", { type: "image/png" }),
    ).catch((err: unknown) => err);

    expect(contentCheckCodeOf(error)).toBe("content_refused");
  });

  it("keeps the server message for other failures", async () => {
    respondWith(413, { error: "File too large" });

    const error = await uploadAttachment(
      new File(["x"], "a.png", { type: "image/png" }),
    ).catch((err: unknown) => err);

    expect((error as Error).message).toBe("File too large");
    expect(contentCheckCodeOf(error)).toBeNull();
  });
});
