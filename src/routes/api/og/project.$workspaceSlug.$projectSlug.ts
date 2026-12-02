import { createFileRoute } from "@tanstack/react-router";

import cardResponse from "@/lib/og/cardResponse";
import { loadProjectCardInput } from "@/lib/og/cardSource";

export const Route = createFileRoute(
  "/api/og/project/$workspaceSlug/$projectSlug",
)({
  server: {
    handlers: {
      GET: async ({ params, request }) =>
        cardResponse(
          await loadProjectCardInput(params.workspaceSlug, params.projectSlug),
          request,
        ),
    },
  },
});
