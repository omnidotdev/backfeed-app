import { useQuery } from "@tanstack/react-query";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { LuSettings } from "react-icons/lu";

import Page from "@/components/layout/Page";
import FeedbackInbox from "@/components/project/FeedbackInbox";
import app from "@/lib/config/app.config";
import { projectOptions } from "@/lib/options/projects";
import createMetaTags from "@/lib/util/createMetaTags";

export const Route = createFileRoute(
  "/_app/@{$workspaceSlug}/_layout/$projectSlug/~/inbox",
)({
  beforeLoad: async ({
    context: { session, hasAdminPrivileges },
    location,
  }) => {
    if (!session?.user?.rowId) {
      throw redirect({ to: "/", search: { returnTo: location.href } });
    }
    if (!hasAdminPrivileges) throw notFound();
  },
  loader: async ({
    context: { queryClient, organizationId },
    params: { projectSlug },
  }) => {
    const { projects } = await queryClient.ensureQueryData({
      ...projectOptions({ organizationId, projectSlug }),
      revalidateIfStale: true,
    });

    if (!projects?.nodes.length) throw notFound();

    return { projectName: projects.nodes[0]?.name };
  },
  head: ({ loaderData }) => ({
    meta: createMetaTags({ title: `${loaderData?.projectName} Inbox` }),
  }),
  component: ProjectInboxPage,
});

function ProjectInboxPage() {
  const { organizationId, workspaceName, workspaceLogo } =
    Route.useRouteContext();
  const { workspaceSlug, projectSlug } = Route.useParams();

  const { data: project } = useQuery({
    ...projectOptions({ organizationId, projectSlug }),
    select: (data) => data?.projects?.nodes?.[0],
  });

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
            label: project?.name,
            to: "/@{$workspaceSlug}/$projectSlug",
            params: { workspaceSlug, projectSlug },
          },
          { label: "Inbox" },
        ],
        title: "Inbox",
        description:
          "Feedback people sent you in private. Add it to the board or dismiss it.",
        cta: [
          {
            label: app.projectPage.header.cta.settings.label,
            icon: <LuSettings />,
            variant: "outline",
            linkOptions: {
              to: "/@{$workspaceSlug}/$projectSlug/~/settings",
              params: { workspaceSlug, projectSlug },
            },
          },
        ],
      }}
    >
      {project?.rowId && <FeedbackInbox projectId={project.rowId} />}
    </Page>
  );
}
