/**
 * Share-card font: Inter Bold (latin) from the exact-pinned `@fontsource/inter`
 * package, inlined into the server bundle at build time (Vite `?inline`). A
 * card never fetches a font while rendering, so its pixels change only when
 * this pin does, and the renderer fingerprint hashes these bytes so that
 * change also changes every card's `?v=`
 */

import interBold from "@fontsource/inter/files/inter-latin-700-normal.woff?inline";

/** The font as the data URI Vite inlines, hashed by the renderer fingerprint */
export const OG_FONT_DATA_URI = interBold;

let fontCache: ArrayBuffer | null = null;

/**
 * Inter Bold bytes for satori, decoded once per server process
 */
export const getOgFont = (): ArrayBuffer => {
  if (fontCache) return fontCache;

  const bytes = Buffer.from(
    interBold.slice(interBold.indexOf(",") + 1),
    "base64",
  );
  fontCache = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;

  return fontCache;
};
