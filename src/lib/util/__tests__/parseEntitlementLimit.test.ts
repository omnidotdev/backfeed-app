import { describe, expect, it } from "bun:test";

import parseEntitlementLimit from "../parseEntitlementLimit";

describe("parseEntitlementLimit", () => {
  it("reads the numeric limits Aether sends", () => {
    expect(parseEntitlementLimit(5)).toBe(5);
    expect(parseEntitlementLimit(-1)).toBe(-1);
  });

  it("enforces an explicit 0, numeric or string", () => {
    expect(parseEntitlementLimit(0)).toBe(0);
    expect(parseEntitlementLimit("0")).toBe(0);
  });

  it("reads numeric strings from older payloads", () => {
    expect(parseEntitlementLimit("25")).toBe(25);
    expect(parseEntitlementLimit(" -1 ")).toBe(-1);
    expect(parseEntitlementLimit("unlimited")).toBe(-1);
  });

  it("returns null for absent or unparseable values", () => {
    expect(parseEntitlementLimit(null)).toBeNull();
    expect(parseEntitlementLimit("")).toBeNull();
    expect(parseEntitlementLimit("lots")).toBeNull();
    expect(parseEntitlementLimit(Number.NaN)).toBeNull();
    expect(parseEntitlementLimit(true)).toBeNull();
    expect(parseEntitlementLimit(false)).toBeNull();
  });
});
