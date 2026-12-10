import { useQuery } from "@tanstack/react-query";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import Comments from "@/components/feedback/Comments";
import FeedbackCard from "@/components/feedback/FeedbackCard";
import PostBackReferences from "@/components/feedback/PostBackReferences";
import PostTags from "@/components/feedback/PostTags";
import ReactionBar from "@/components/feedback/ReactionBar";
import StatusTimeline from "@/components/feedback/StatusTimeline";
import StatusUpdateComposer from "@/components/feedback/StatusUpdateComposer";
import Page from "@/components/layout/Page";
import { BASE_URL } from "@/lib/config/env.config";
import loadOgVersion from "@/lib/og/loadOgVersion";
import ogImageUrl from "@/lib/og/ogImageUrl";
import {
  freeTierCommentsOptions,
  infiniteCommentsOptions,
} from "@/lib/options/comments";
import {
  feedbackByIdOptions,
  feedbackByNumberOptions,
} from "@/lib/options/feedback";
import { projectOptions, projectStatusesOptions } from "@/lib/options/projects";
import createMetaTags from "@/lib/util/createMetaTags";
import { buildFeedbackKey, parseFeedbackParam } from "@/lib/util/feedbackUrl";
import stripHtml from "@/lib/util/stripHtml";

import type { InfiniteData, QueryClient } from "@tanstack/react-query";
import type {
  FeedbackFragment,
  PostsQuery,
  PostsQueryVariables,
} from "@/generated/graphql";
import type { OgCardTarget } from "@/server/functions/og";

/**
 * A post already loaded by a feedback list (board, roadmap) under the same
 * viewer, so opening it can render without waiting on a fetch.
 */
const findListedPost = (
  queryClient: QueryClient,
  {
    projectId,
    number,
    userId,
  }: { projectId: string; number: number; userId: string | undefined },
): FeedbackFragment | undefined => {
  for (const [key, data] of queryClient.getQueriesData<
    InfiniteData<PostsQuery>
  >({ queryKey: ["Posts.infinite"] })) {
    // vote state is per viewer, so only reuse a list fetched for this user
    const variables = key[1] as PostsQueryVariables | undefined;
    if ((variables?.userId ?? undefined) !== userId) continue;

    for (const page of data?.pages ?? [])
      for (const post of page.posts?.nodes ?? [])
        if (post?.project?.rowId === projectId && post.number === number)
          return post;
  }

  return undefined;
};

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/_layout/$projectSlug/$feedbackId",
)({
  loader: async ({
    context: { session, queryClient, organizationId },
    params: { workspaceSlug, projectSlug, feedbackId: feedbackParam },
    preload,
  }) => {
    const userId = session?.user?.rowId;

    const { projects } = await queryClient.ensureQueryData({
      ...projectOptions({
        organizationId,
        projectSlug,
      }),
      revalidateIfStale: true,
    });

    if (!projects?.nodes.length) throw notFound();

    const project = projects.nodes[0]!;

    const parsed = parseFeedbackParam(feedbackParam);
    if (parsed.type === "invalid") throw notFound();

    // opening a post from a list: show the list's copy at once (same fragment)
    // and refresh it in the background, instead of blocking on a fetch
    if (parsed.type === "number") {
      const key = feedbackByNumberOptions({
        projectId: project.rowId,
        number: parsed.number,
        userId,
      }).queryKey;
      const cached = findListedPost(queryClient, {
        projectId: project.rowId,
        number: parsed.number,
        userId,
      });
      if (cached && !queryClient.getQueryData(key))
        queryClient.setQueryData(
          key,
          { postByProjectIdAndNumber: cached },
          // stale on arrival, so ensureQueryData below revalidates it
          { updatedAt: 0 },
        );
    }

    // resolve the post (and its canonical rowId) from either the legacy UUID
    // permalink or the vanity {number}-{slug} key
    let feedback: FeedbackFragment | null | undefined;
    if (parsed.type === "uuid") {
      const data = await queryClient.ensureQueryData({
        ...feedbackByIdOptions({ rowId: parsed.rowId, userId }),
        revalidateIfStale: true,
      });
      feedback = data?.post;
    } else {
      const data = await queryClient.ensureQueryData({
        ...feedbackByNumberOptions({
          projectId: project.rowId,
          number: parsed.number,
          userId,
        }),
        revalidateIfStale: true,
      });
      feedback = data?.postByProjectIdAndNumber;
      // seed the by-id cache so the page and its mutations stay keyed by rowId
      if (feedback) {
        queryClient.setQueryData(
          feedbackByIdOptions({ rowId: feedback.rowId, userId }).queryKey,
          { post: feedback },
        );
      }
    }

    if (!feedback) throw notFound();

    // redirect legacy UUID permalinks and stale title slugs to the canonical
    // key (skipped only in the theoretical case of a post without a number)
    if (feedback.number != null) {
      const canonicalKey = buildFeedbackKey({
        prefix: feedback.project?.prefix,
        number: feedback.number,
        title: feedback.title,
      });
      // skip the canonical redirect during preload (hover) so it doesn't
      // navigate on hover; the real navigation still canonicalizes the URL
      if (!preload && feedbackParam !== canonicalKey) {
        throw redirect({
          to: "/@{$workspaceSlug}/$projectSlug/$feedbackId",
          params: { workspaceSlug, projectSlug, feedbackId: canonicalKey },
          replace: true,
        });
      }
    }

    const feedbackId = feedback.rowId;
    const ogTarget: OgCardTarget = [
      "feedback",
      workspaceSlug,
      projectSlug,
      String(feedback.number),
    ];

    const comments = Promise.all([
      queryClient.ensureInfiniteQueryData({
        ...infiniteCommentsOptions({ feedbackId }),
        revalidateIfStale: true,
      }),
      queryClient.ensureQueryData({
        ...freeTierCommentsOptions({
          organizationId,
          projectSlug,
          feedbackId,
        }),
        revalidateIfStale: true,
      }),
    ]);

    // the server awaits comments so the SSR page is complete; in the browser the
    // post renders right away and the comments fill in as they arrive
    if (import.meta.env.SSR) await comments;
    else comments.catch(() => {});

    const ogVersion = await loadOgVersion(ogTarget);

    return {
      projectName: project.name,
      feedbackId,
      feedbackTitle: feedback.title,
      feedbackDescription: stripHtml(feedback.description) || undefined,
      ogImageUrl: ogImageUrl(ogTarget, ogVersion),
    };
  },
  head: ({ loaderData, params }) => {
    // surface the project in social previews: "[post] | [project] | Backfeed"
    const title =
      loaderData?.feedbackTitle && loaderData?.projectName
        ? `${loaderData.feedbackTitle} | ${loaderData.projectName}`
        : (loaderData?.feedbackTitle ?? loaderData?.projectName);

    return {
      meta: createMetaTags({
        title,
        description: loaderData?.feedbackDescription ?? undefined,
        image: loaderData?.ogImageUrl,
        // canonical per-post URL; without it og:url falls back to the site
        // root, so crawlers dedupe the preview under the homepage
        url: `${BASE_URL}/@${params.workspaceSlug}/${params.projectSlug}/${params.feedbackId}`,
      }),
    };
  },
  component: FeedbackPage,
});

function FeedbackPage() {
  const {
    session,
    hasAdminPrivileges,
    organizationId,
    workspaceName,
    workspaceLogo,
  } = Route.useRouteContext();
  const { workspaceSlug, projectSlug } = Route.useParams();
  const { projectName, feedbackId } = Route.useLoaderData();

  const { data: feedback } = useQuery({
    ...feedbackByIdOptions({ rowId: feedbackId, userId: session?.user?.rowId }),
    select: (data) => data?.post,
  });

  const { data: projectStatuses } = useQuery({
    ...projectStatusesOptions({
      organizationId,
    }),
    enabled: !!hasAdminPrivileges,
    select: (data) =>
      data?.statusTemplates?.nodes.map((status) => ({
        rowId: status?.rowId,
        name: status?.name,
        displayName: status?.displayName,
        color: status?.color,
      })),
  });

  return (
    <Page
      header={{
        title: projectName,
        breadcrumbs: [
          {
            label: workspaceName,
            image: workspaceLogo,
            to: "/@{$workspaceSlug}",
            params: { workspaceSlug },
          },
          {
            label: projectName,
            to: "/@{$workspaceSlug}/$projectSlug",
            params: { workspaceSlug, projectSlug },
          },
          {
            label: feedback?.number ? `#${feedback.number}` : "Feedback",
          },
        ],
      }}
    >
      <FeedbackCard
        canManageFeedback={hasAdminPrivileges}
        feedback={feedback!}
        projectStatuses={projectStatuses}
        disableHover
      />

      {/* align the reaction row under the card's voting rail (card has p-4) */}
      <div className="-mt-2 px-4">
        <ReactionBar
          postId={feedbackId}
          userId={session?.user?.rowId}
          canReact={!!session?.user?.rowId}
        />
      </div>

      {feedback?.project?.rowId && (
        <PostTags
          postId={feedbackId}
          projectId={feedback.project.rowId}
          canAssign={!!session?.user?.rowId}
          canCreate={hasAdminPrivileges}
        />
      )}

      {hasAdminPrivileges && feedback?.project?.rowId && (
        <StatusUpdateComposer
          postId={feedbackId}
          projectId={feedback.project.rowId}
          currentStatusId={feedback.statusTemplate?.rowId}
          statuses={projectStatuses}
          currentUser={{
            username: session?.user?.username ?? null,
            avatarUrl: session?.user?.image ?? null,
          }}
        />
      )}

      {feedback?.project?.rowId && feedback.number != null && (
        <PostBackReferences
          rowId={feedbackId}
          number={feedback.number}
          projectId={feedback.project.rowId}
          workspaceSlug={workspaceSlug}
          projectSlug={projectSlug}
        />
      )}

      <StatusTimeline postId={feedbackId} canManage={hasAdminPrivileges} />

      <Comments />
    </Page>
  );
}
