import { describe, expect, it } from "bun:test";

import resolveDefaultStatus from "../defaultStatus";

import type { ProjectStatusesQuery } from "@/generated/graphql";

const template = (rowId: string, name: string) => ({
  rowId,
  name,
  displayName: name,
});

const config = (
  projectId: string,
  statusTemplateId: string,
  overrides: { isDefault?: boolean; isEnabled?: boolean } = {},
) => ({
  rowId: `${projectId}-${statusTemplateId}`,
  projectId,
  statusTemplateId,
  isDefault: true,
  isEnabled: true,
  ...overrides,
});

const data = (
  templates: ReturnType<typeof template>[],
  configs: ReturnType<typeof config>[] = [],
): ProjectStatusesQuery => ({
  statusTemplates: { nodes: templates },
  projectStatusConfigs: { nodes: configs },
});

const TEMPLATES = [
  template("t-review", "under_review"),
  template("t-open", "open"),
  template("t-planned", "planned"),
];

describe("resolveDefaultStatus", () => {
  it("prefers the project's enabled default config", () => {
    const result = resolveDefaultStatus(
      data(TEMPLATES, [config("p1", "t-planned")]),
      "p1",
    );

    expect(result?.rowId).toBe("t-planned");
  });

  it("ignores another project's default config", () => {
    const result = resolveDefaultStatus(
      data(TEMPLATES, [config("p2", "t-planned")]),
      "p1",
    );

    expect(result?.rowId).toBe("t-open");
  });

  it("ignores a disabled default config", () => {
    const result = resolveDefaultStatus(
      data(TEMPLATES, [config("p1", "t-planned", { isEnabled: false })]),
      "p1",
    );

    expect(result?.rowId).toBe("t-open");
  });

  it("falls back to the first template when there is no open template", () => {
    const result = resolveDefaultStatus(
      data([template("t-review", "under_review"), template("t-x", "x")]),
      "p1",
    );

    expect(result?.rowId).toBe("t-review");
  });

  it("returns undefined when there are no templates", () => {
    expect(resolveDefaultStatus(data([]), "p1")).toBeUndefined();
    expect(resolveDefaultStatus(undefined, "p1")).toBeUndefined();
  });
});
