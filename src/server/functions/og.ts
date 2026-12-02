import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  loadFeedbackCardInput,
  loadProjectCardInput,
} from "@/lib/og/cardSource";
import { ogCardVersion } from "@/lib/og/cardVersion";
import { OG_RENDERER_FINGERPRINT } from "@/lib/og/rendererFingerprint";

const ogCardTargetSchema = z.union([
  z.tuple([z.literal("project"), z.string().min(1), z.string().min(1)]),
  z.tuple([
    z.literal("feedback"),
    z.string().min(1),
    z.string().min(1),
    z.string().min(1),
  ]),
]);

/**
 * A share card, as the path segments of its `/api/og/...` URL: a project's
 * `[workspace, project]` or a feedback post's `[workspace, project, number]`
 */
export type OgCardTarget = z.infer<typeof ogCardTargetSchema>;

/**
 * Content version for a page's share card, for its `og:image` URL. Null when
 * the card's subject is unknown (an unversioned URL then gets the short
 * caching). Public: share cards describe public pages only.
 */
export const getOgCardVersion = createServerFn({ method: "POST" })
  .inputValidator((data) => ogCardTargetSchema.parse(data))
  .handler(async ({ data }) => {
    const input =
      data[0] === "project"
        ? await loadProjectCardInput(data[1], data[2])
        : await loadFeedbackCardInput(data[1], data[2], data[3]);

    return input ? ogCardVersion(input, OG_RENDERER_FINGERPRINT) : null;
  });
