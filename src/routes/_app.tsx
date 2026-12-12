import {
  SessionRecoveryNotice,
  useIdentitySync,
} from "@omnidotdev/providers/react";
import { buttonVariants } from "@omnidotdev/thornberry/button";
import { Outlet, createFileRoute, useRouter } from "@tanstack/react-router";

import NotFound from "@/components/layout/NotFound";
import { followSignOut, followSwitch } from "@/lib/auth/followIdentity";
import { clearCachedSession } from "@/lib/auth/sessionCache";
import { EventsProvider } from "@/providers/EventsProvider";
import WorkspaceProvider from "@/providers/WorkspaceProvider";

// Noop provider for client-side (main @omnidotdev/providers entry requires Node.js)
const eventsProvider = {
  async emit() {
    return {
      eventId: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
  },
};

/**
 * App route layout.
 *
 * This layout allows both authenticated and unauthenticated access.
 * Routes under this layout render differently based on auth state:
 * - Authenticated: Full features with EventsProvider and WorkspaceProvider
 * - Unauthenticated: Read-only view with login prompts
 */
export const Route = createFileRoute("/_app")({
  // No beforeLoad auth check - accessible to all users
  notFoundComponent: () => <NotFound />,
  component: AppLayout,
});

function AppLayout() {
  const { session, authBaseUrl, authDegraded, authStatus, idpSessionHash } =
    Route.useRouteContext();
  const router = useRouter();

  // Stay signed in as the same account as Omni: follow a switch or sign-out
  // made in another app, and restore a sign-in Omni ended (signed out and in
  // again elsewhere), once and in one tab only. Does nothing for signed-out
  // visitors
  const { recovery, signInAgain } = useIdentitySync({
    authBaseUrl,
    subject: session?.user?.identityProviderId,
    authStatus,
    idpSessionHash,
    onSignedOut: followSignOut,
    onSwitched: followSwitch,
    // the browser reuses a session for a while; ask the server again
    recheck: async () => {
      clearCachedSession();
      await router.invalidate();
    },
  });

  // A signed-in page whose sign-in ended never renders as an empty page. With
  // no identity to restore it for, offer to sign in again straight away
  const sessionRecovery =
    recovery === "idle" && session && authDegraded ? "failed" : recovery;

  if (sessionRecovery !== "idle") {
    return (
      <SessionRecoveryNotice
        recovery={sessionRecovery}
        onSignIn={signInAgain}
        className="container mx-auto flex flex-col items-center gap-3 px-4 py-24 text-center"
        titleClassName="font-semibold text-lg"
        textClassName="max-w-sm text-muted-foreground text-sm"
        buttonClassName={buttonVariants({ className: "mt-2" })}
      />
    );
  }

  // Wrap with providers if authenticated
  if (session?.user?.rowId) {
    return (
      <EventsProvider provider={eventsProvider}>
        <WorkspaceProvider workspaces={session?.organizations ?? []}>
          <Outlet />
        </WorkspaceProvider>
      </EventsProvider>
    );
  }

  return <Outlet />;
}
