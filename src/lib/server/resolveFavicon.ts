import { safeFetch } from "@omnidotdev/providers/net";
import sharp from "sharp";

import type { SafeFetchOptions } from "@omnidotdev/providers/net";

/**
 * How a site's page and icons are fetched, through the shared SSRF guard: http
 * or https on the standard web ports, public addresses only (an IP literal
 * judged by its address), every redirect hop checked, one 5 second deadline
 */
const FAVICON_FETCH: SafeFetchOptions = {
  requireHttps: false,
  allowedPorts: [80, 443],
  allowIpLiterals: true,
  maxRedirects: 3,
  timeoutMs: 5_000,
  requireOk: true,
};

const USER_AGENT = "BackfeedFaviconBot/1.0 (+https://backfeed.omni.dev)";

/** A favicon ready to serve: image bytes plus the content type to send. */
export interface ResolvedFavicon {
  body: Uint8Array;
  contentType: string;
}

/** Score boost for apple-touch icons: author-designed app tiles, reliably framed. */
const APPLE_TOUCH_BOOST = 1_000;

/** Score for scalable (SVG) icons: a last resort, since emoji/tight-viewBox SVGs clip. */
const SCALABLE_SCORE = 1;

/** Output dimension for normalized raster favicons. */
const RASTER_SIZE = 64;

/** Transparent margin kept on each side so an icon never renders edge to edge. */
const PADDING_RATIO = 0.08;

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 } as const;

/**
 * Pull candidate icon URLs out of a page's HTML, best first. Considers any
 * <link> whose rel mentions "icon" (icon, shortcut icon, apple-touch-icon,
 * mask-icon). Prefers author-sized raster icons (apple-touch, then largest PNG)
 * over SVG, because scalable icons are often emoji or logos in tight viewBoxes
 * that touch the edge and are unreliable to rasterize server-side.
 */
const parseIconLinks = (html: string, baseUrl: URL): string[] => {
  const candidates: { href: string; score: number }[] = [];

  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    const rel = tag.match(/\brel=["']([^"']+)["']/i)?.[1];
    if (!rel || !/icon/i.test(rel)) continue;

    const href = tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (!href) continue;

    const sizes = tag.match(/\bsizes=["']([^"']+)["']/i)?.[1] ?? "";
    const isScalable = /\.svg(?:[?#]|$)/i.test(href) || /mask-icon/i.test(rel);
    const declared = Number(sizes.match(/(\d+)x\d+/i)?.[1]) || 0;

    let score: number;
    if (/apple-touch/i.test(rel)) score = APPLE_TOUCH_BOOST + declared;
    else if (isScalable) score = SCALABLE_SCORE;
    else score = declared || 16;

    try {
      candidates.push({ href: new URL(href, baseUrl).toString(), score });
    } catch {
      // skip hrefs that will not resolve against the page URL
    }
  }

  return candidates
    .sort((a, b) => b.score - a.score)
    .map((candidate) => candidate.href);
};

/** Standardize raster icons to a padded square PNG; pass SVG and formats sharp cannot read through untouched. */
const normalizeIcon = async (
  body: Uint8Array,
  contentType: string,
): Promise<ResolvedFavicon> => {
  if (contentType.includes("svg"))
    return { body, contentType: "image/svg+xml" };

  try {
    const inner = Math.round(RASTER_SIZE * (1 - PADDING_RATIO * 2));
    const margin = Math.round((RASTER_SIZE - inner) / 2);
    const png = await sharp(body)
      .resize(inner, inner, { fit: "contain", background: TRANSPARENT })
      .extend({
        top: margin,
        bottom: margin,
        left: margin,
        right: margin,
        background: TRANSPARENT,
      })
      .png()
      .toBuffer();
    return { body: new Uint8Array(png), contentType: "image/png" };
  } catch {
    // sharp cannot decode .ico and a few exotic formats; serve the original bytes
    return { body, contentType: contentType || "image/x-icon" };
  }
};

/**
 * Resolve and normalize the favicon for an arbitrary website URL. Tries icons
 * declared in the page's HTML first, then the conventional /favicon.ico, and
 * returns null when nothing usable can be fetched.
 *
 * @param rawUrl - The website URL whose favicon to resolve
 */
export const resolveFavicon = async (
  rawUrl: string,
): Promise<ResolvedFavicon | null> => {
  let origin: URL;
  try {
    origin = new URL(rawUrl);
  } catch {
    return null;
  }

  const iconUrls: string[] = [];

  try {
    const page = await safeFetch(origin, {
      ...FAVICON_FETCH,
      headers: {
        accept: "text/html,application/xhtml+xml",
        "user-agent": USER_AGENT,
      },
      maxBytes: 1_000_000,
    });
    iconUrls.push(...parseIconLinks(page.text(), page.url));
  } catch {
    // page fetch or parse failed; the conventional fallback below still applies
  }

  iconUrls.push(new URL("/favicon.ico", origin).toString());

  for (const iconUrl of [...new Set(iconUrls)]) {
    try {
      const icon = await safeFetch(iconUrl, {
        ...FAVICON_FETCH,
        headers: { accept: "image/*", "user-agent": USER_AGENT },
        maxBytes: 512_000,
      });
      if (!icon.body.byteLength) continue;
      return await normalizeIcon(icon.body, icon.contentType);
    } catch {
      // try the next candidate
    }
  }

  return null;
};
