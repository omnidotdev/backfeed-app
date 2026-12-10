import { createFileRoute, notFound } from "@tanstack/react-router";

import Page from "@/components/layout/Page";
import Changelog from "@/components/project/Changelog";
import { BASE_URL } from "@/lib/config/env.config";
import loadOgVersion from "@/lib/og/loadOgVersion";
import ogImageUrl from "@/lib/og/ogImageUrl";
import { changelogOptions } from "@/lib/options/changelog";
import { projectOptions } from "@/lib/options/projects";
import createMetaTags from "@/lib/util/createMetaTags";

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/_layout/$projectSlug/changelog",
)({
  loader: async ({
    context: { session, queryClient, organizationId },
    params: { workspaceSlug, projectSlug },
  }) => {
    // started now so the API round trip overlaps the page's own queries
    const ogVersion = loadOgVersion(["project", workspaceSlug, projectSlug]);
    const { projects } = await queryClient.ensureQueryData({
      ...projectOptions({ organizationId, projectSlug }),
      revalidateIfStale: true,
    });

    if (!projects?.nodes.length) throw notFound();

    const project = projects.nodes[0]!;

    // gate private boards for unauthenticated visitors (public boards are shareable)
    if (!project.isPublic && !session?.user) throw notFound();

    // the changelog is a per-project toggle; a hidden changelog 404s for everyone
    if (project.showChangelog === false) throw notFound();

    await queryClient.ensureInfiniteQueryData({
      ...changelogOptions(project.rowId),
      revalidateIfStale: true,
    });

    return {
      projectName: project.name,
      projectId: project.rowId,
      ogVersion: await ogVersion,
    };
  },
  head: ({ loaderData, params }) => ({
    meta: loaderData
      ? createMetaTags({
          title: `${loaderData.projectName} Changelog`,
          url: `${BASE_URL}/@${params.workspaceSlug}/${params.projectSlug}/changelog`,
          image: ogImageUrl(
            ["project", params.workspaceSlug, params.projectSlug],
            loaderData.ogVersion,
          ),
        })
      : undefined,
  }),
  component: ChangelogPage,
});

function ChangelogPage() {
  const { workspaceSlug, projectSlug } = Route.useParams();
  const { projectId, projectName } = Route.useLoaderData();
  const { workspaceName, workspaceLogo } = Route.useRouteContext();

  return (
    <Page
      header={{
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
          { label: "Changelog" },
        ],
        title: `${projectName} Changelog`,
        description: "Recently shipped, newest first.",
      }}
    >
      <Changelog projectId={projectId} />
    </Page>
  );
}
