import { createFileRoute } from "@tanstack/react-router";

import cardResponse from "@/lib/og/cardResponse";
import { loadFeedbackCardInput } from "@/lib/og/cardSource";

export const Route = createFileRoute(
  "/api/og/feedback/$workspaceSlug/$projectSlug/$number",
)({
  server: {
    handlers: {
      GET: async ({ params, request }) =>
        cardResponse(
          await loadFeedbackCardInput(
            params.workspaceSlug,
            params.projectSlug,
            params.number,
          ),
          request,
        ),
    },
  },
});
