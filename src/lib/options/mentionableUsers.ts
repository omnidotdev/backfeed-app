import { queryOptions } from "@tanstack/react-query";

import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type { MentionableUser } from "@/lib/hooks/useMentionableUsers";

interface ProjectParticipantsData {
  users: {
    nodes: Array<{ rowId: string; username: string | null }>;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  } | null;
}

interface ProjectParticipantsVars {
  projectId: string;
  after: string | null;
}

/** Most participants offered as mentions, read 100 per request */
const MAX_PROJECT_PARTICIPANTS = 200;

// raw document (no codegen needed); the project's post authors, offered as
// `@`-mention candidates in the post composer (a new post has no comment thread
// to source participants from)
const PROJECT_PARTICIPANTS_QUERY = `
  query ProjectParticipants($projectId: UUID!, $after: Cursor) {
    users(
      filter: { posts: { some: { projectId: { equalTo: $projectId } } } }
      orderBy: USERNAME_ASC
      first: 100
      after: $after
    ) {
      nodes {
        rowId
        username
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

/** Query key for a project's `@`-mention candidates. */
export const projectParticipantsQueryKey = (projectId: string) =>
  ["ProjectParticipants", projectId] as const;

/**
 * Backfeed users who have authored a post in the project, shaped for the
 * shared `@`-mention builder. Keyed on the backfeed user rowId so the mention
 * link matches the comment-thread participant source.
 */
export const projectParticipantsOptions = (params: { projectId?: string }) =>
  queryOptions({
    queryKey: projectParticipantsQueryKey(params.projectId ?? ""),
    queryFn: (): Promise<MentionableUser[]> =>
      fetchAllPages(
        async (after) =>
          (
            await graphqlFetch<
              ProjectParticipantsData,
              ProjectParticipantsVars
            >(PROJECT_PARTICIPANTS_QUERY, {
              projectId: params.projectId ?? "",
              after,
            })()
          ).users,
        MAX_PROJECT_PARTICIPANTS,
      ),
    enabled: Boolean(params.projectId),
  });
