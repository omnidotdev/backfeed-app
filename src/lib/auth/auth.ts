import { redactSessionToken } from "@omnidotdev/providers/auth";
import { getCookie } from "@tanstack/react-start/server";
import { betterAuth } from "better-auth";
import { customSession, genericOAuth } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";

import { authCache } from "@/lib/auth/authCache";
import { betterAuthIpAddress } from "@/lib/auth/clientIp";
import {
  AUTH_BASE_URL,
  AUTH_CLIENT_ID,
  AUTH_CLIENT_SECRET,
  BASE_URL,
} from "@/lib/config/env.config";

const { AUTH_SECRET } = process.env;

/**
 * Auth server client.
 */
const auth = betterAuth({
  advanced: {
    // Resolve the client IP for Better Auth's per-IP rate limits and session
    // IPs. Provider headers such as `cf-connecting-ip` are believed only when
    // TRUSTED_PROXY_HEADERS names them (by default only on Kubernetes, where
    // the Fractal edge overwrites them), so a self-hosted install never keys a
    // limit on an IP the client chose (see lib/auth/clientIp)
    ipAddress: betterAuthIpAddress(),
    // use custom cookie prefix to avoid collision with IDP cookies
    cookiePrefix: "backfeed",
  },
  baseURL: BASE_URL,
  basePath: "/api/auth",
  secret: AUTH_SECRET,
  // Trust the app's own origin for auth requests
  trustedOrigins: BASE_URL ? [BASE_URL] : [],
  session: {
    // extend session expiration to 30 days
    expiresIn: 60 * 60 * 24 * 30,
    // refresh session if older than 1 day
    updateAge: 60 * 60 * 24,
    // enable cookie caching for stateless session validation
    cookieCache: {
      enabled: true,
      // Match session expiration so OAuth tokens (stored in account_data cookie
      // with the same maxAge) don't expire before the session itself
      maxAge: 60 * 60 * 24 * 30,
      // use encrypted JWE for security
      strategy: "jwe",
      // auto-refresh cookie before expiry (critical for stateless mode)
      refreshCache: true,
    },
  },
  account: {
    // store OAuth tokens (access token, refresh token) in a signed cookie for stateless mode to enable automatic token refresh without a database
    storeAccountCookie: true,
  },
  plugins: [
    genericOAuth({
      config: [
        {
          providerId: "omni",
          clientId: AUTH_CLIENT_ID!,
          clientSecret: AUTH_CLIENT_SECRET!,
          discoveryUrl: `${AUTH_BASE_URL}/.well-known/openid-configuration`,
          scopes: [
            "openid",
            "profile",
            "email",
            "offline_access",
            "organization",
          ],
          accessType: "offline",
          pkce: true,
          // No forced `prompt`: a live Omni session signs the user straight
          // in. Switching accounts goes through `switchAccount`
          // (`prompt=select_account`), and sign-out ends the Omni session too,
          // so another account can sign in afterwards
          // Map OIDC standard claims to Better Auth user fields
          // TODO: Check if BA genericOAuth should auto-map `picture` → `image` by default
          mapProfileToUser: (profile) => ({
            name: profile.name,
            email: profile.email,
            emailVerified:
              typeof profile.email_verified === "boolean"
                ? profile.email_verified
                : undefined,
            image:
              typeof profile.picture === "string" ? profile.picture : undefined,
          }),
        },
      ],
    }),
    redactSessionToken(),
    customSession(async ({ user, session }) => {
      // Try to get cached auth data (rowId, identityProviderId).
      // This avoids API calls on every request.
      let rowId: string | null = null;
      let identityProviderId: string | null = null;

      const cachedValue = getCookie(authCache.cookieName);
      if (cachedValue) {
        const cached = await authCache.decrypt(cachedValue);
        if (cached) {
          rowId = cached.rowId ?? null;
          identityProviderId = cached.identityProviderId;
        }
      }

      // If cache miss, getAuth() will sync with the API and populate the cache.

      return {
        user: {
          ...user,
          rowId,
          identityProviderId,
        },
        session,
      };
    }),
    // NB: must be the last plugin in the array
    tanstackStartCookies(),
  ],
});

export default auth;
