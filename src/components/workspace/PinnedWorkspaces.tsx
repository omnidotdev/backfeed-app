import { useQueries } from "@tanstack/react-query";
import { Link, getRouteApi } from "@tanstack/react-router";
import { LuBuilding2, LuPlus } from "react-icons/lu";

import WorkspaceCard from "@/components/dashboard/WorkspaceCard";
import app from "@/lib/config/app.config";
import { AUTH_BASE_URL } from "@/lib/config/env.config";
import { workspaceMetricsOptions } from "@/lib/options/workspaces";

const dashboardRoute = getRouteApi("/_app/dashboard");

/**
 * Pinned workspaces section.
 *
 * Shows the user's organizations from JWT claims. Organizations are managed
 * by Gatekeeper (IDP), not the local database.
 */
const PinnedWorkspaces = () => {
  const { session } = dashboardRoute.useRouteContext();

  // Organizations come from JWT claims, not a local workspace table
  const organizations = session?.organizations ?? [];

  // Fetch project counts for each organization in parallel
  const metricsQueries = useQueries({
    queries: organizations.map((org) =>
      workspaceMetricsOptions({ organizationId: org.id }),
    ),
  });

  // Create a map of organization ID to project count
  // Undefined until a workspace's count has loaded, so it never reads 0 first
  const projectCountsByOrgId = organizations.reduce<
    Record<string, number | undefined>
  >((acc, org, index) => {
    const query = metricsQueries[index];
    acc[org.id] = query?.isPending
      ? undefined
      : (query?.data?.projects?.totalCount ?? 0);
    return acc;
  }, {});

  // Show all of the user's organizations inline
  const pinnedOrgs = organizations;

  if (!pinnedOrgs.length) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border-subtle border-dashed p-8 text-center">
        <LuBuilding2 className="size-8 text-foreground-subtle" />

        <p className="text-foreground-subtle text-sm">
          {app.dashboardPage.workspaces.emptyState.message}
        </p>

        <a href={AUTH_BASE_URL}>
          <span className="mt-1 flex items-center gap-1.5 font-medium text-foreground text-sm hover:underline">
            <LuPlus className="size-4" />
            Create Workspace
          </span>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pinnedOrgs.map((org) => (
          <Link
            key={org.id}
            to="/@{$workspaceSlug}"
            params={{ workspaceSlug: org.slug }}
            role="group"
            className="group"
          >
            <WorkspaceCard
              workspace={{
                rowId: org.id,
                name: org.name ?? org.slug,
                slug: org.slug,
                organizationId: org.id,
                type: org.type,
                logo: org.logo,
                projects: {
                  totalCount: projectCountsByOrgId[org.id],
                },
              }}
              className="min-h-32"
            />
          </Link>
        ))}

        {pinnedOrgs.length < 4 && (
          <a href={AUTH_BASE_URL}>
            <div className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-xl border border-border-subtle border-dashed p-5 text-center text-foreground-subtle transition-all hover:border-border hover:text-foreground">
              <LuPlus className="size-5" />
              <span className="font-medium text-sm">Add Workspace</span>
              <span className="text-muted-foreground text-xs">
                via Omni Workspaces
              </span>
            </div>
          </a>
        )}
      </div>
    </div>
  );
};

export default PinnedWorkspaces;
