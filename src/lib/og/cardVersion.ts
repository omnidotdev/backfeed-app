import { createHash } from "node:crypto";

import type { OgCardInput } from "./renderOgImage";

/**
 * Content version of a share card: a short hash of everything that decides
 * its pixels (the card's text and the renderer's own fingerprint). It goes in
 * the card's URL, so the URL changes exactly when the card does and link
 * previews, which cache by URL, pick up the change
 * @param input - The card's resolved inputs.
 * @param renderer - Fingerprint of the rendering code and assets.
 */
export const ogCardVersion = (input: OgCardInput, renderer: string): string =>
  createHash("sha256")
    .update(
      JSON.stringify([
        renderer,
        input.title,
        input.description ?? null,
        input.workspaceSlug,
        input.eyebrow ?? null,
      ]),
    )
    .digest("hex")
    .slice(0, 12);
