import { describe, expect, it } from "bun:test";

import { safeReturnPath } from "./returnTo";

describe("safeReturnPath", () => {
  it("keeps a same-origin path with its query", () => {
    expect(safeReturnPath("/dashboard")).toBe("/dashboard");
    expect(safeReturnPath("/@acme/roadmap/~/settings")).toBe(
      "/@acme/roadmap/~/settings",
    );
  });

  it("rejects anything that could leave the site", () => {
    for (const value of [
      "//evil.example",
      "/\\evil.example",
      "\\\\evil.example",
      "https://evil.example",
      "javascript:alert(1)",
      "/javascript:alert(1)",
      "/\t/evil.example",
      "/\n/evil.example",
      "/a//b",
      "evil.example",
      "",
      undefined,
      42,
    ]) {
      expect(safeReturnPath(value)).toBeNull();
    }
  });
});
