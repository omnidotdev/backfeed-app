import { useSessionRefresh } from "@omnidotdev/providers/react";
import { AppUpdateNotice } from "@omnidotdev/thornberry/app-update";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";
import { Toaster } from "sonner";

import CommandPalette from "@/components/layout/CommandPalette";
import DefaultCatchBoundary from "@/components/layout/DefaultCatchBoundary";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NotFound from "@/components/layout/NotFound";
import { getSession } from "@/lib/auth/sessionCache";
import app from "@/lib/config/app.config";
import { isDevEnv } from "@/lib/config/env.config";
import appCss from "@/lib/styles/app.css?url";
import createMetaTags from "@/lib/util/createMetaTags";
import ThemeProvider from "@/providers/ThemeProvider";
import { getTheme } from "@/server/functions/theme";

import type { QueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";

interface ExtendedUser {
  id: string;
  email: string;
  name?: string;
  image?: string;
  rowId?: string;
  identityProviderId?: string;
  username?: string;
}

import type { OrganizationClaim } from "@/lib/auth/getAuth";

/** The browser-safe session shape returned by `fetchSession` (via `getSession`) */
interface ExtendedSession {
  user: ExtendedUser;
  accessToken?: string;
  organizations?: OrganizationClaim[];
}

dayjs.extend(relativeTime);
dayjs.extend(utc);

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
  session: ExtendedSession | null;
  authDegraded: boolean;
}>()({
  beforeLoad: async () => {
    const { session, authDegraded, authStatus, idpSessionHash, authBaseUrl } =
      await getSession();

    return { session, authDegraded, authStatus, idpSessionHash, authBaseUrl };
  },
  loader: () => getTheme(),
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "apple-mobile-web-app-title",
        content: app.name,
      },
      ...createMetaTags(),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: app.productionUrl },
      // Icons come from the synced catalog brand kit (`bun brand:sync`)
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/brand/mark.svg",
      },
      // .ico fallback for surfaces that don't read SVG favicons (link previews, iMessage)
      {
        rel: "icon",
        href: "/brand/favicon.ico",
        sizes: "any",
      },
      {
        rel: "apple-touch-icon",
        href: "/brand/apple-touch-icon.png",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: app.name,
          url: app.productionUrl,
          description: app.description,
        }),
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  // Render 404s in-shell: a thrown `notFound()` renders here inside RootDocument
  // (globals + layout), not as a bare unstyled page. Pairs with the router's
  // `defaultNotFoundComponent` for unmatched routes.
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
});

function RootComponent() {
  // Keep the OAuth access token fresh while the user is idle
  useSessionRefresh(() => getSession({ fresh: true }));

  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  const theme = Route.useLoaderData();

  return (
    <html lang="en" className={theme}>
      <head>
        <HeadContent />
      </head>

      <body>
        <ThemeProvider theme={theme}>
          <div
            className="fixed top-0 z-50 h-[var(--sizes-header)] w-full"
            style={{ backdropFilter: "blur(12px)" }}
          >
            <Header />
          </div>

          {/* at least the viewport tall, never capped to it: a capped shell
              collapses the page's scroll height while an overlay locks the
              page, which jumps it back to the top */}
          <div className="relative flex min-h-dvh w-full flex-col">
            <main className="mt-[var(--sizes-header)] w-full flex-1">
              {children}
            </main>

            <Footer />

            <CommandPalette />

            <Toaster
              theme={theme as "light" | "dark" | "system"}
              position="bottom-right"
              richColors
              closeButton
            />
            {/* Pick up a new deploy in a tab left open across it */}
            <AppUpdateNotice
              product="Backfeed"
              build={import.meta.env.VITE_BUILD_ID}
            />
          </div>
        </ThemeProvider>

        {isDevEnv && (
          <TanStackDevtools
            plugins={[
              {
                name: "Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
              {
                name: "Query",
                render: <ReactQueryDevtoolsPanel />,
              },
            ]}
          />
        )}

        <Scripts />
      </body>
    </html>
  );
}
