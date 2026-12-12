import { buildIdpLogoutUrl } from "@omnidotdev/providers/auth";
import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import auth from "@/lib/auth/auth";
import { toClientSession } from "@/lib/auth/clientSession";
import { getAuth } from "@/lib/auth/getAuth";
import { isSessionDegraded } from "@/lib/auth/sessionState";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  BASE_URL,
} from "@/lib/config/env.config";

import type { IdpLogoutConfig } from "@omnidotdev/providers/auth";

/**
 * Resolve the current session and its degraded state.
 *
 * `forceRefreshOrgs` bypasses getAuth's in-memory org display cache and
 * re-hydrates the organization list live from userinfo, so a workspace created
 * out-of-band (in the account portal) is reflected immediately instead of after
 * the cache TTL. The fresh result is written back, so subsequent normal reads
 * benefit too.
 */
const loadSession = async (forceRefreshOrgs = false) => {
  const request = getRequest();

  const session = await getAuth(request, { forceRefreshOrgs });

  // Recover the IDP user id (OIDC `sub` == a backfeed user's
  // `identityProviderId`) when getAuth could not supply it. getAuth derives it
  // from a short-lived auth-cache cookie or, failing that, a freshly minted id
  // token; in a degraded session (refresh-token grant failed) there is no fresh
  // token, so once the cache cookie has expired the id goes missing and every
  // id-dependent surface breaks (owner/admin controls hide, vote/comment
  // ownership, the profile link). The IDP id is also persisted as the `omni`
  // account's id on the Better Auth user, readable from the session cookie alone
  // (no access token), so read it back from there as the durable fallback.
  if (session && !session.user.identityProviderId) {
    try {
      const accounts = await auth.api.listUserAccounts({
        headers: request.headers,
      });
      const sub = accounts?.find(
        (account) => account.providerId === "omni",
      )?.accountId;
      if (sub) session.user.identityProviderId = sub;
    } catch (error) {
      console.error(
        "[fetchSession] Failed to recover identityProviderId from account:",
        error instanceof Error ? error.message : String(error),
      );
    }
  }

  // A degraded session is authenticated (getAuth returned it) but carries no
  // access token: the refresh-token grant failed, so getAuth served the session
  // without a fresh token and userinfo org hydration was skipped, leaving
  // organizations empty. This is distinct from a genuinely workspace-less user
  // (who has a valid access token), and the workspaces page uses it to prompt a
  // re-login instead of the silent "Create a workspace to get started" state.
  // A sign-in Omni ended (the identity provider refused the token, e.g. after
  // signing out elsewhere) comes back without a token too. `authStatus` tells
  // the two apart for the browser, which restores the sign-in once
  // (useIdentitySync), and `idpSessionHash` lets it notice the Omni session
  // was replaced by the same account
  return {
    session: toClientSession(session),
    authDegraded: isSessionDegraded(session),
    authStatus: session?.authStatus,
    idpSessionHash: session?.idpSessionHash,
    // Identity provider base URL, so the browser can check its Omni session
    // (read at runtime rather than baked into the client bundle)
    authBaseUrl: AUTH_BASE_URL as string | undefined,
  };
};

/**
 * Fetch the current user session.
 * Returns session with user info if authenticated, null otherwise.
 */
export const fetchSession = createServerFn({ method: "POST" }).handler(() =>
  loadSession(),
);

/**
 * Fetch the session with a live organization re-hydration (bypasses the org
 * display cache). Used by the workspaces list so a workspace just created in
 * the account portal appears without waiting out the cache TTL.
 */
export const fetchFreshSession = createServerFn({ method: "POST" }).handler(
  () => loadSession(true),
);

/**
 * Build the IDP end_session URL for federated logout
 * @param idTokenHint - The user's id token, required by the end-session endpoint
 * @param accounts - Which accounts on the browser to sign out of
 */
export function getIdpLogoutUrl(
  idTokenHint?: string,
  accounts?: IdpLogoutConfig["accounts"],
): string | null {
  // Returns null (falling back to a local-only sign-out) unless every part is
  // present, including the id token: Gatekeeper's end-session endpoint requires
  // id_token_hint, so redirecting without it 400s and breaks sign-out. The id
  // token may be absent after a token refresh, which does not re-issue one.
  return buildIdpLogoutUrl({
    authBaseUrl: AUTH_BASE_URL,
    clientId: AUTH_CLIENT_ID,
    redirectUri: BASE_URL,
    idTokenHint,
    accounts,
  });
}

/**
 * Sign out from the local session (server-side)
 * Returns the IDP logout URL for federated logout redirect. `accounts` picks
 * which accounts that URL signs out of (see `getIdpLogoutUrl`)
 */
export const signOutLocal = createServerFn({ method: "POST" })
  .validator(
    (data?: { accounts?: unknown }): Pick<IdpLogoutConfig, "accounts"> => ({
      accounts:
        data?.accounts === "current" || data?.accounts === "all"
          ? data.accounts
          : undefined,
    }),
  )
  .handler(async ({ data }) => {
    const request = getRequest();
    const headers = request.headers;

    // Grab the ID token before we destroy the local session
    let idToken: string | undefined;
    try {
      const tokenResult = await auth.api.getAccessToken({
        body: { useAccountCookie: true },
        headers,
      });
      idToken = tokenResult?.idToken;
    } catch {
      // Token may already be expired — proceed with logout anyway
    }

    await auth.api.signOut({ headers });

    return { idpLogoutUrl: getIdpLogoutUrl(idToken, data.accounts) };
  });
