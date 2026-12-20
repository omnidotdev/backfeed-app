import { afterEach, beforeEach, describe, expect, it } from "bun:test";

import { contentCheckCodeOf } from "@omnidotdev/providers/content-check";

import { clearCachedSession, setCachedSession } from "@/lib/auth/sessionCache";
import { uploadAttachment } from "./uploadAttachment";

// seed the session cache rather than mocking its module: bun shares module
// mocks across files, which would break the session cache's own tests
type CachedSession = Parameters<typeof setCachedSession>[0];

const realFetch = globalThis.fetch;

beforeEach(() => {
  setCachedSession({ session: null } as unknown as CachedSession);
});

afterEach(() => {
  globalThis.fetch = realFetch;
  clearCachedSession();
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
