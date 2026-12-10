import { ogCardVersion } from "./cardVersion";
import { OG_RENDERER_FINGERPRINT } from "./rendererFingerprint";
import { renderOgImage } from "./renderOgImage";

import type { OgCardInput } from "./renderOgImage";

/**
 * A request carrying the card's current content version never changes: any
 * change to the card gives it a new URL, so it can be cached for good
 */
const CACHE_VERSIONED = "public, max-age=31536000, immutable";

/** An unversioned (or stale-version) card: an hour in browsers, a day at the edge */
const CACHE_UNVERSIONED = "public, max-age=3600, s-maxage=86400";

/**
 * Render a card as a PNG response, cached for good when the request carries
 * the card's current version
 * @param input - The card's resolved inputs, or null for a 404.
 * @param request - The incoming card request.
 */
const cardResponse = async (
  input: OgCardInput | null,
  request: Request,
): Promise<Response> => {
  if (!input) return new Response("Not found", { status: 404 });

  const imageBuffer = await renderOgImage(input);
  const requested = new URL(request.url).searchParams.get("v");

  return new Response(imageBuffer as unknown as BodyInit, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control":
        requested === ogCardVersion(input, OG_RENDERER_FINGERPRINT)
          ? CACHE_VERSIONED
          : CACHE_UNVERSIONED,
    },
  });
};

export default cardResponse;
