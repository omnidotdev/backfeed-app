import { describe, expect, test } from "bun:test";

import {
  MAX_POST_TITLE_LENGTH,
  isFlagged,
  pageUrlOf,
  suggestDescription,
  suggestTitle,
  toPostDescription,
} from "./signalDraft";

describe("feedback to post", () => {
  test("only feedback marked by the check is hidden at first", () => {
    expect(isFlagged({ flagged: true })).toBe(true);
    expect(isFlagged({ flagged: "true" })).toBe(false);
    expect(isFlagged({ pageUrl: "https://example.com" })).toBe(false);
    expect(isFlagged(null)).toBe(false);
  });

  test("short feedback becomes the title alone", () => {
    expect(suggestTitle(" Add dark mode ")).toBe("Add dark mode");
    expect(suggestDescription(" Add dark mode ")).toBe("");
  });

  test("long feedback is cut at a word and kept in full below", () => {
    const text = "please ".repeat(30).trim();
    expect(suggestTitle(text).length).toBeLessThanOrEqual(
      MAX_POST_TITLE_LENGTH,
    );
    expect(suggestTitle(text)).toEndWith("please...");
    expect(suggestDescription(text)).toBe(text);
  });

  test("a tag someone typed stays text", () => {
    expect(toPostDescription("one\ntwo")).toBe("one\ntwo");
    expect(toPostDescription("a <img src=x onerror=alert(1)>\nb & c")).toBe(
      "<p>a &lt;img src=x onerror=alert(1)&gt;<br>b &amp; c</p>",
    );
  });

  test("only a web address is linked", () => {
    expect(pageUrlOf({ pageUrl: "https://a.example/b" })).toBe(
      "https://a.example/b",
    );
    expect(pageUrlOf({ pageUrl: "javascript:alert(1)" })).toBeNull();
    expect(pageUrlOf(null)).toBeNull();
  });
});
