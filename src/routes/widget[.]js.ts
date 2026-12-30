import { createFileRoute } from "@tanstack/react-router";

import { API_BASE_URL, BASE_URL } from "@/lib/config/env.config";
import renderWidget from "@/lib/widget/renderWidget";

/**
 * `/widget.js`: the feedback widget other sites embed. Any origin may load it,
 * and it is cached for an hour, so a fix reaches every site soon
 */
export const Route = createFileRoute("/widget.js")({
  server: {
    handlers: {
      GET: () => {
        if (!API_BASE_URL || !BASE_URL) {
          return new Response(null, { status: 404 });
        }

        return new Response(
          renderWidget({ apiUrl: API_BASE_URL, homeUrl: BASE_URL }),
          {
            headers: {
              "content-type": "text/javascript; charset=utf-8",
              "cache-control": "public, max-age=3600",
              "access-control-allow-origin": "*",
              "cross-origin-resource-policy": "cross-origin",
              "x-content-type-options": "nosniff",
            },
          },
        );
      },
    },
  },
});
