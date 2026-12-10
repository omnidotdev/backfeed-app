import { queryOptions } from "@tanstack/react-query";

import { fetchAllPages } from "@/lib/graphql/fetchAllPages";
import { graphqlFetch } from "@/lib/graphql/graphqlFetch";

import type { IssueReferenceItem } from "@omnidotdev/thornberry/rich-text-editor";

interface ProjectIssueRefsData {
  projects: {
    nodes: Array<{
      rowId: string;
      posts: {
        nodes: Array<{
          rowId: string;
          number: number;
          title: string | null;
        }>;
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
      };
    }>;
  } | null;
}

interface ProjectIssueRefsVars {
  projectSlug: string;
  organizationId: string;
}

/** Most recent posts offered for `#` references, read 100 per request */
const MAX_ISSUE_REFS = 200;

// raw document (no codegen needed); offers the project's posts for the `#` typeahead
const PROJECT_ISSUE_REFS_QUERY = `
  query ProjectIssueRefs(
    $projectSlug: String!
    $organizationId: UUID!
    $after: Cursor
  ) {
    projects(
      condition: { slug: $projectSlug, organizationId: $organizationId }
      first: 1
    ) {
      nodes {
        rowId
        posts(orderBy: NUMBER_DESC, first: 100, after: $after) {
          nodes {
            rowId
            number
            title
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  }
`;

/** Query key for a project's issue-reference candidates. */
export const projectIssueRefsQueryKey = (
  projectSlug: string,
  organizationId: string,
) => ["ProjectIssueRefs", projectSlug, organizationId] as const;

/**
 * The current project's posts, shaped as `#`-reference typeahead items (most
 * recent first, capped). Cross-project references are out of scope.
 */
export const projectIssueRefsOptions = (params: ProjectIssueRefsVars) =>
  queryOptions({
    queryKey: projectIssueRefsQueryKey(
      params.projectSlug,
      params.organizationId,
    ),
    queryFn: () =>
      fetchAllPages(
        async (after) =>
          (
            await graphqlFetch<
              ProjectIssueRefsData,
              ProjectIssueRefsVars & { after: string | null }
            >(PROJECT_ISSUE_REFS_QUERY, { ...params, after })()
          ).projects?.nodes?.[0]?.posts,
        MAX_ISSUE_REFS,
      ),
    enabled: Boolean(params.projectSlug && params.organizationId),
    select: (posts): IssueReferenceItem[] =>
      posts.map((post) => ({
        id: post.rowId,
        number: post.number,
        title: post.title ?? "",
      })),
  });
