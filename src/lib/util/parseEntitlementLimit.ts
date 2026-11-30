import type { EntitlementValue } from "@/lib/providers/billing";

/**
 * Read a numeric limit from an entitlement value.
 *
 * Aether sends limits as JSON numbers (`-1` for unlimited), so a numeric `0`
 * is a real cap. Numeric strings and `"unlimited"` are accepted for older
 * payloads.
 * @param value - Raw entitlement value from Aether.
 * @returns The limit (`-1` for unlimited), or null when the value is absent or not a limit.
 */
const parseEntitlementLimit = (value: EntitlementValue): number | null => {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;

  if (typeof value !== "string") return null;

  const trimmed = value.trim();

  if (trimmed === "") return null;

  if (trimmed.toLowerCase() === "unlimited") return -1;

  const parsed = Number(trimmed);

  return Number.isFinite(parsed) ? parsed : null;
};

export default parseEntitlementLimit;
