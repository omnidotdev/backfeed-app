import { getOgCardVersion } from "@/server/functions/og";

import type { OgCardTarget } from "@/server/functions/og";

/**
 * A page's share-card version, for a route loader. Only server renders need
 * it: link-preview crawlers read the server-rendered `og:image`, so client
 * navigations skip the extra API round trip. Never throws; null leaves the
 * card URL unversioned
 * @param target - Card kind and its path segments.
 */
const loadOgVersion = async (target: OgCardTarget): Promise<string | null> => {
  if (!import.meta.env.SSR) return null;

  try {
    return await getOgCardVersion({ data: target });
  } catch {
    return null;
  }
};

export default loadOgVersion;
