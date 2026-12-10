import { parse } from "graphql";
import { ClientError, GraphQLClient, gql } from "graphql-request";

import { getSession } from "@/lib/auth/sessionCache";
import { API_GRAPHQL_URL } from "@/lib/config/env.config";

import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import type { Variables } from "graphql-request";

type FetchOptions = {
  /** Request cache setting. */
  cache?: RequestCache;
};

/**
 * GraphQL fetch wrapper. This is a wrapper around `graphql-request` that adds support for request options.
 * ! NB: this wrapper is not meant to be used directly. It is intended to be used by GraphQL Code Generator as a custom fetch implementation.
 *
 * Attaches the access token from the session cache, which reuses the session
 * until shortly before the token expires. A request rejected as
 * unauthenticated retries once with a freshly fetched session (the token may
 * have been revoked or rotated early) before signing out.
 */
export const graphqlFetch =
  <TData, TVariables>(
    // typescript-react-query v7 emits operations as string-like `TypedDocumentString`
    // instances (they extend `String`) rather than plain strings, so accept either
    query: string | { toString(): string },
    variables?: TVariables,
    options?: (HeadersInit & FetchOptions) | FetchOptions,
  ) =>
  async (): Promise<TData> => {
    const { cache, ...restOptions } = options || {};

    const client = new GraphQLClient(API_GRAPHQL_URL!, {
      headers: { "Content-Type": "application/json" },
      cache,
    });

    const document: TypedDocumentNode<TData, Variables> = parse(gql`${query}`);

    const request = async (fresh: boolean) => {
      const { session } = await getSession({ fresh });
      const accessToken = session?.accessToken;

      return client.request({
        document,
        variables: variables as Variables,
        requestHeaders: {
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
          ...restOptions,
        },
      });
    };

    /** Only a genuine 401 / UNAUTHENTICATED from the server counts. */
    const isUnauthenticated = (error: unknown) =>
      // Network errors (aborted requests, timeouts during page transitions) are
      // not ClientErrors and must never trigger sign-out; guarding `response`
      // also avoids throwing a TypeError over the original error
      error instanceof ClientError &&
      !!error.response &&
      (error.response.status === 401 ||
        !!error.response.errors?.some(
          (e) => e.extensions?.code === "UNAUTHENTICATED",
        ));

    try {
      return await request(false);
    } catch (error) {
      if (typeof window === "undefined" || !isUnauthenticated(error))
        throw error;

      // the cached token may have been revoked or rotated early; retry once
      // with a fresh session before treating the user as signed out
      try {
        return await request(true);
      } catch (retryError) {
        if (isUnauthenticated(retryError)) {
          await fetch("/api/auth/sign-out", { method: "POST" });
          window.location.href = "/";
          return new Promise(() => {}) as Promise<TData>;
        }

        throw retryError;
      }
    }
  };
