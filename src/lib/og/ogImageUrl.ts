import { BASE_URL } from "@/lib/config/env.config";

import type { OgCardTarget } from "@/server/functions/og";

/**
 * Absolute URL of a page's share card, for `createMetaTags({ image })`.
 * @param target - Card kind and its path segments (slugs, post number).
 * @param version - The card's content version (`getOgCardVersion`), so the URL
 * changes whenever the card does; omitted when it could not be resolved.
 */
const ogImageUrl = (target: OgCardTarget, version?: string | null): string => {
  const url = `${BASE_URL}/api/og/${target.join("/")}`;

  return version ? `${url}?v=${version}` : url;
};

export default ogImageUrl;
