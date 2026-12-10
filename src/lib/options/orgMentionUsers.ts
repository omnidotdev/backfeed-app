import { queryOptions } from "@tanstack/react-query";

import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";
import { listOrganizationMembers } from "@/server/functions/organizations";

import type { MentionableUser } from "@/lib/hooks/useMentionableUsers";

interface OrgMentionUsersData {
  users: {
    nodes: Array<{
      rowId: string;
      username: string | null;
      identityProviderId: string;
    }>;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  } | null;
}

/** Most members offered as mentions, read 100 per request */
const MAX_ORG_MENTION_USERS = 500;

// resolve the org roster's IDP identities to their backfeed accounts; the
// mention link must carry the backfeed user rowId so the server-side parser can
// resolve and notify the mentioned user. `identityProviderId` is the OIDC `sub`,
// which equals the IDP member's `userId`
const ORG_MENTION_USERS_QUERY = `
  query OrgMentionUsers($ids: [UUID!]!, $after: Cursor) {
    users(
      filter: { identityProviderId: { in: $ids } }
      orderBy: USERNAME_ASC
      first: 100
      after: $after
    ) {
      nodes {
        rowId
        username
        identityProviderId
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

/** Query key for an organization's `@`-mention roster. */
export const orgMentionUsersQueryKey = (organizationId: string) =>
  ["orgMentionUsers", organizationId] as const;

/**
 * The organization's full member roster (the IDP source of truth), resolved to
 * the backfeed accounts that back them and shaped for the `@`-mention builder.
 * Mirrors GitHub: any org member is mentionable, not just prior participants.
 * Members without a backfeed account (never signed in) are dropped, since a
 * mention can only resolve and notify an existing backfeed user. Falls back to
 * the IDP display name when a member has no backfeed username.
 */
export const orgMentionUsersOptions = (params: {
  organizationId?: string;
  /** Auth-presence gate: the roster is only readable for a signed-in caller. */
  enabled?: boolean;
}) =>
  queryOptions({
    queryKey: orgMentionUsersQueryKey(params.organizationId ?? ""),
    queryFn: async (): Promise<MentionableUser[]> => {
      const { data: members } = await listOrganizationMembers({
        data: { organizationId: params.organizationId! },
      });

      // IDP `userId` is the OIDC `sub`, mapped to backfeed `identityProviderId`
      const nameBySub = new Map<string, string>();
      for (const member of members) {
        nameBySub.set(member.userId, member.user?.name ?? member.user?.email);
      }

      const ids = [...nameBySub.keys()];
      if (!ids.length) return [];

      const users = await fetchAllPages(
        async (after) =>
          (
            await graphqlFetch<
              OrgMentionUsersData,
              { ids: string[]; after: string | null }
            >(ORG_MENTION_USERS_QUERY, { ids, after })()
          ).users,
        MAX_ORG_MENTION_USERS,
      );

      return users.map((user) => ({
        rowId: user.rowId,
        username: user.username ?? nameBySub.get(user.identityProviderId),
      }));
    },
    // `listOrganizationMembers` and `graphqlFetch` resolve the session
    // server-side, so this query never uses a client access token; gating on the
    // transient token (rather than a stable signed-in signal) risks silently
    // emptying the roster. Gate on the org plus an explicit auth-presence flag so
    // the roster is not fetched for anonymous board viewers
    enabled: Boolean(params.organizationId) && (params.enabled ?? true),
  });
