import {
  afterAll,
  beforeEach,
  describe,
  expect,
  mock,
  setSystemTime,
  test,
} from "bun:test";

// Module mocks are process-wide in bun, so keep every other export real and
// put the original back once this file is done
const actualAuthFns = { ...(await import("@/server/functions/auth")) };

let calls = 0;
let nextToken: string | undefined = "opaque-token";

mock.module("@/server/functions/auth", () => ({
  ...actualAuthFns,
  fetchSession: async () => {
    calls++;
    return {
      session: nextToken ? { accessToken: nextToken } : null,
      authDegraded: false,
      authBaseUrl: undefined,
    };
  },
}));

const { clearCachedSession, getSession } = await import("./sessionCache");

/** A JWT whose payload carries only `exp` (seconds since epoch). */
const jwtExpiringAt = (ms: number) =>
  `h.${btoa(JSON.stringify({ exp: Math.floor(ms / 1000) }))}.s`;

describe("getSession (browser cache)", () => {
  afterAll(() => {
    setSystemTime();
    mock.module("@/server/functions/auth", () => actualAuthFns);
  });

  beforeEach(() => {
    setSystemTime(new Date("2026-01-01T00:00:00Z"));
    clearCachedSession();
    calls = 0;
    nextToken = "opaque-token";
  });

  test("reuses the session instead of a round trip per call", async () => {
    await getSession();
    await getSession();
    await getSession();

    expect(calls).toBe(1);
  });

  test("concurrent callers share one request", async () => {
    await Promise.all([getSession(), getSession(), getSession()]);

    expect(calls).toBe(1);
  });

  test("refetches after the cache window", async () => {
    await getSession();
    setSystemTime(new Date("2026-01-01T00:02:01Z"));
    await getSession();

    expect(calls).toBe(2);
  });

  test("refetches before a short-lived access token expires", async () => {
    nextToken = jwtExpiringAt(Date.parse("2026-01-01T00:01:00Z"));
    await getSession();

    // inside the token's last 30s, the cached token is no longer handed out
    setSystemTime(new Date("2026-01-01T00:00:31Z"));
    await getSession();

    expect(calls).toBe(2);
  });

  test("`fresh` bypasses the cache", async () => {
    await getSession();
    await getSession({ fresh: true });

    expect(calls).toBe(2);
  });
});
