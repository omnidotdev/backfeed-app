import { createLowercaseRedirect } from "@omnidotdev/providers/seo";
import { publicWorkspaceLinks } from "@omnidotdev/providers/workspace-links";
import {
  Outlet,
  createFileRoute,
  notFound,
  redirect,
} from "@tanstack/react-router";

import { isAdminOrOwner, isOwner } from "@/lib/permissions";
import {
  fetchOrganizationBySlug,
  fetchOrganizationMemberRoles,
  getOrganizationBySlug,
} from "@/server/functions/organizations";

import type { IdpRole } from "@/lib/permissions";

const toLowercase = createLowercaseRedirect({ redirect });

/** How long a workspace or member-role lookup is reused across navigations. */
const LOOKUP_STALE_TIME = 60 * 1000;

export const Route = createFileRoute("/_app/@{$workspaceSlug}/_layout")({
  beforeLoad: async ({
    context: { session, queryClient },
    params: { workspaceSlug },
    location,
  }) => {
    // `/@Acme/roadmap` moves to `/@acme/roadmap` for good. Only the handle:
    // project slugs are lowercase from this app, but the API does not enforce it
    toLowercase({ location });

    const isAuthenticated = !!session;
    // The IDP user id; equals a Gatekeeper member row's `userId`.
    const userIdpId = session?.user?.identityProviderId;

    // Resolve the workspace: prefer the JWT claim (carries name/logo/links and
    // the caller's role), then a live authenticated lookup (e.g. a just-created
    // workspace not yet in the claim), then an unauthenticated public read.
    const orgFromClaims = session?.organizations?.find(
      (org) => org.slug === workspaceSlug,
    );

    let org:
      | {
          id: string;
          name?: string | null;
          slug: string;
          logo?: string | null;
        }
      | null
      | undefined = orgFromClaims;

    // Role from the claim (highest privilege), when present.
    let role: IdpRole | null = null;
    if (orgFromClaims) {
      const roles = orgFromClaims.roles ?? [];
      role = roles.includes("owner")
        ? "owner"
        : roles.includes("admin")
          ? "admin"
          : roles.includes("member")
            ? "member"
            : null;
    }

    // beforeLoad runs on every navigation (and filter change) under the
    // workspace, so reuse recent lookups instead of a server round trip each time
    if (!org && isAuthenticated) {
      org = await queryClient.fetchQuery({
        queryKey: ["WorkspaceLayout.org", workspaceSlug, "authenticated"],
        queryFn: () => getOrganizationBySlug({ data: { slug: workspaceSlug } }),
        staleTime: LOOKUP_STALE_TIME,
      });
    }
    if (!org) {
      org = await queryClient.fetchQuery({
        queryKey: ["WorkspaceLayout.org", workspaceSlug, "public"],
        queryFn: () =>
          fetchOrganizationBySlug({ data: { slug: workspaceSlug } }),
        staleTime: LOOKUP_STALE_TIME,
      });
    }
    if (!org) throw notFound();

    // The JWT claim can lag or be missing the workspace entirely (a just-granted
    // role, claim truncation, or a degraded session with no org claims), which
    // would wrongly hide owner/admin controls. When the claim doesn't already
    // confer privileges, confirm the caller's role live via the service-token
    // member lookup so owners/admins are never locked out of their own
    // workspace. Skipped for anonymous visitors and already-privileged users.
    if (isAuthenticated && userIdpId && !isAdminOrOwner(role)) {
      const organizationId = org.id;
      const { data: privilegedRoles } = await queryClient.fetchQuery({
        queryKey: ["WorkspaceLayout.memberRoles", organizationId],
        queryFn: () =>
          fetchOrganizationMemberRoles({ data: { organizationId } }),
        staleTime: LOOKUP_STALE_TIME,
      });
      const mine = privilegedRoles.find(
        (member) => member.userId === userIdpId,
      );
      if (mine) role = mine.role as IdpRole;
    }

    return {
      workspaceName: org.name ?? org.slug,
      workspaceLogo: org.logo ?? null,
      workspaceLinks: publicWorkspaceLinks((org as { links?: unknown }).links),
      organizationId: org.id,
      role,
      isOwner: isOwner(role),
      hasAdminPrivileges: isAdminOrOwner(role),
      isAuthenticated,
      session,
    };
  },
  component: WorkspaceLayout,
});

function WorkspaceLayout() {
  return <Outlet />;
}
