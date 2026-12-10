import { fetchSession } from "@/server/functions/auth";

type SessionResult = Awaited<ReturnType<typeof fetchSession>>;

/** Longest the browser reuses a session before asking the server again. */
const MAX_AGE_MS = 2 * 60 * 1000;

/** Refetch this long before the access token expires, so it never goes out stale. */
const EXPIRY_SKEW_MS = 30 * 1000;

let cached: { result: SessionResult; expiresAt: number } | null = null;
let inflight: Promise<SessionResult> | null = null;

/** Expiry (ms since epoch) of a JWT access token, or null if it is not a JWT. */
const tokenExpiry = (token: string | null | undefined): number | null => {
  const payload = token?.split(".")[1];
  if (!payload) return null;

  try {
    const { exp } = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    ) as { exp?: unknown };

    return typeof exp === "number" ? exp * 1000 : null;
  } catch {
    return null;
  }
};

/** Store a session result, expiring before its access token does. */
export const setCachedSession = (result: SessionResult) => {
  if (typeof window === "undefined") return;

  const now = Date.now();
  const tokenExpiresAt = tokenExpiry(result.session?.accessToken);

  cached = {
    result,
    expiresAt: Math.min(
      now + MAX_AGE_MS,
      tokenExpiresAt
        ? tokenExpiresAt - EXPIRY_SKEW_MS
        : Number.POSITIVE_INFINITY,
    ),
  };
};

/** Drop the cached session, so the next read asks the server. */
export const clearCachedSession = () => {
  cached = null;
};

/**
 * Resolve the session (user, organizations, access token).
 *
 * `fetchSession` is a server round trip, and it used to run before every
 * GraphQL request and every navigation, adding a serial request to each vote,
 * filter change, and page. In the browser the result is reused until shortly
 * before the access token expires (and at most a couple of minutes), and
 * concurrent callers share one request. Signing in or out reloads the page,
 * which starts a fresh cache. On the server every call resolves live.
 */
export const getSession = async ({
  fresh = false,
}: {
  fresh?: boolean;
} = {}): Promise<SessionResult> => {
  if (typeof window === "undefined") return fetchSession();

  if (!fresh && cached && Date.now() < cached.expiresAt) return cached.result;

  if (!inflight) {
    inflight = fetchSession()
      .then((result) => {
        setCachedSession(result);
        return result;
      })
      .finally(() => {
        inflight = null;
      });
  }

  return inflight;
};
