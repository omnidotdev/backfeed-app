/**
 * The page a signed-out visitor asked for, carried through sign-in in the
 * `redirect` search param. The value is user-controlled, so only a same-origin
 * relative path is honored: it must start with a single `/`, and may not hold
 * `//`, a backslash, a scheme, or a control character (browsers strip tabs
 * and newlines, which would turn `/\t/host` into `//host`). Anything else
 * answers null, so a crafted link can never redirect off-site
 */
export const safeReturnPath = (value: unknown): string | null => {
  if (typeof value !== "string" || value.length > 2048) return null;
  if (!value.startsWith("/")) return null;
  if (value.includes("//") || value.includes("\\")) return null;
  // biome-ignore lint/suspicious/noControlCharactersInRegex: rejecting them is the point
  if (/[\u0000-\u001f\u007f]/.test(value)) return null;
  if (/^\/[a-z][a-z0-9+.-]*:/i.test(value)) return null;

  return value;
};
