/**
 * Which request headers the app believes for the client IP.
 *
 * Any client can send a header such as `cf-connecting-ip` or `x-real-ip`, so
 * one is believed only when a proxy in front of the app always overwrites it.
 * `TRUSTED_PROXY_HEADERS` names those headers (comma-separated; `none` or
 * blank for none). Unset, `cf-connecting-ip` is trusted behind the Fractal
 * edge, which sets it to the client address it derived, and nothing is
 * trusted elsewhere, so the client IP comes from `x-forwarded-for`.
 * `TRUSTED_PROXY_HOPS` counts the proxies that append to `x-forwarded-for`
 * (default 1); `0` means no proxy, so no forwarded header is read
 */

type Env = Record<string, string | undefined>;

/** Headers that carry a forwarded chain, read only through the hop count */
const FORWARDED_CHAIN_HEADERS = new Set(["x-forwarded-for", "forwarded"]);

let warnedForwardedChain = false;

/** Split a comma-separated env value into trimmed, non-empty entries */
const parseList = (value: string | undefined): string[] =>
  (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

/**
 * Whether the app runs behind the Fractal edge. `FRACTAL_EDGE` is the
 * explicit signal; until the platform sets it on every service, any
 * Kubernetes pod (`KUBERNETES_SERVICE_HOST`) counts, so a self-hosted cluster
 * sets `TRUSTED_PROXY_HEADERS=none`
 */
const behindFractalEdge = (env: Env): boolean =>
  env.FRACTAL_EDGE === "cloudflare" || Boolean(env.KUBERNETES_SERVICE_HOST);

/**
 * Headers trusted to carry the client IP, in order. Unset falls back to
 * `cf-connecting-ip` behind the Fractal edge and to none elsewhere. `none` or
 * a blank value turns them off. A forwarded chain such as `x-forwarded-for`
 * is never trusted as one address: it is ignored with a warning
 */
const trustedProxyHeaders = (env: Env = process.env): string[] => {
  if (env.TRUSTED_PROXY_HEADERS === undefined)
    return behindFractalEdge(env) ? ["cf-connecting-ip"] : [];

  const headers = parseList(env.TRUSTED_PROXY_HEADERS)
    .map((header) => header.toLowerCase())
    .filter((header) => header !== "none");
  const chains = headers.filter((header) =>
    FORWARDED_CHAIN_HEADERS.has(header),
  );
  if (chains.length > 0 && !warnedForwardedChain) {
    warnedForwardedChain = true;
    console.warn(
      `TRUSTED_PROXY_HEADERS lists ${chains.join(", ")}, ignored: set TRUSTED_PROXY_HOPS for a forwarded chain`,
    );
  }

  return headers.filter((header) => !FORWARDED_CHAIN_HEADERS.has(header));
};

/**
 * Proxies in front of the app that each append to `x-forwarded-for`, from
 * `TRUSTED_PROXY_HOPS` (default 1, a reverse proxy). `0` means the app is
 * reached directly, so no forwarded header is believed
 */
const trustedProxyHops = (env: Env = process.env): number => {
  const value = env.TRUSTED_PROXY_HOPS?.trim();
  if (!value) return 1;
  const hops = Number(value);

  return Number.isInteger(hops) && hops >= 0 ? hops : 1;
};

/**
 * Better Auth's `advanced.ipAddress` options: the trusted headers, then
 * `x-forwarded-for` unless `TRUSTED_PROXY_HOPS` is `0`. Better Auth reads a
 * forwarded chain only when it holds one address (a proxy such as Caddy
 * replaces a client-sent one), or walks it from the right past
 * `TRUSTED_PROXIES` (comma-separated proxy IPs or CIDRs, for a proxy that
 * appends, such as nginx). Better Auth cannot read the socket address, so
 * with no header it keys its limits per path
 * @param env - Environment to read, `process.env` by default
 */
export const betterAuthIpAddress = (env: Env = process.env) => {
  const readsForwarded = trustedProxyHops(env) > 0;
  const trustedProxies = readsForwarded ? parseList(env.TRUSTED_PROXIES) : [];

  return {
    ipAddressHeaders: [
      ...trustedProxyHeaders(env),
      ...(readsForwarded ? ["x-forwarded-for"] : []),
    ],
    ...(trustedProxies.length > 0 && { trustedProxies }),
  };
};
