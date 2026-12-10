/**
 * Pull this product's logo kit from the Omni catalog into `public/brand`.
 *
 * omni-api owns every product logo. Instead of keeping its own copies, the app
 * syncs the kit (mark, favicon, app icons, `brand.json`) and commits it, so
 * builds never touch the network. The favicon links, web manifest, and header
 * `LogoLockup` all read from `/brand/...`.
 *
 * The product id comes from `productId` in `src/lib/config/app.config.ts`.
 * A missing id, an unknown product, or a network failure warns and exits 0,
 * leaving the committed kit in place, so this never breaks local dev.
 */
import { copyFile } from "node:fs/promises";
import { join } from "node:path";

import { syncBrandKit } from "@omnidotdev/providers/brand-sync";

import app from "../src/lib/config/app.config";

const PUBLIC_DIR = join(import.meta.dir, "..", "public");
const BRAND_DIR = join(PUBLIC_DIR, "brand");

/** Catalog request timeout, so an unreachable API cannot hang the script. */
const CATALOG_TIMEOUT_MS = 15_000;

const fetchWithTimeout: typeof fetch = Object.assign(
  (input: Parameters<typeof fetch>[0], init?: RequestInit) =>
    fetch(input, { ...init, signal: AbortSignal.timeout(CATALOG_TIMEOUT_MS) }),
  { preconnect: fetch.preconnect },
);

const syncBrand = async () => {
  const productId = app.productId.trim();

  if (!productId) {
    console.warn(
      "brand:sync: `productId` is not set in src/lib/config/app.config.ts, skipping (the committed kit in public/brand is unchanged)",
    );
    return;
  }

  try {
    const { version, changed } = await syncBrandKit(productId, {
      outDir: BRAND_DIR,
      fetch: fetchWithTimeout,
    });

    // Mirror the favicon at the site root for clients that request
    // `/favicon.ico` directly instead of reading the `<link>` tags
    await copyFile(
      join(BRAND_DIR, "favicon.ico"),
      join(PUBLIC_DIR, "favicon.ico"),
    );

    // biome-ignore lint/suspicious/noConsole: dev-time script reporting its result
    console.info(
      changed
        ? `brand:sync: updated "${productId}" brand kit to ${version}, commit public/brand and public/favicon.ico`
        : `brand:sync: "${productId}" brand kit is current (${version})`,
    );
  } catch (err) {
    console.warn(
      `brand:sync: could not sync "${productId}", keeping the committed kit: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
};

await syncBrand();
