import { describe, expect, it } from "bun:test";

type Redirect = { href?: string; statusCode?: number };

/** Where the workspace layout's `beforeLoad` sent `href`, or undefined */
const redirectFor = async (href: string): Promise<Redirect | undefined> => {
  const { Route } = await import("@/routes/_app/@{$workspaceSlug}/_layout");
  const beforeLoad = Route.options.beforeLoad as unknown as (ctx: {
    context: Record<string, unknown>;
    params: { workspaceSlug: string };
    location: { href: string };
  }) => Promise<unknown>;

  try {
    // a lowercase address carries on to the workspace lookup, which this
    // stub fails before any network call
    await beforeLoad({
      context: {
        session: null,
        queryClient: {
          fetchQuery: () => Promise.reject(new Error("lookup")),
        },
      },
      params: { workspaceSlug: "acme" },
      location: { href },
    });
    return undefined;
  } catch (error) {
    return (error as { options?: Redirect }).options;
  }
};

describe("workspace handle addresses", () => {
  it("move a capitalized handle to its lowercase form for good", async () => {
    expect(await redirectFor("/@Acme/Roadmap?status=Open#Top")).toEqual(
      expect.objectContaining({
        href: "/@acme/Roadmap?status=Open#Top",
        statusCode: 301,
      }),
    );
    expect(await redirectFor("/@ACME/~/settings")).toEqual(
      expect.objectContaining({ href: "/@acme/~/settings", statusCode: 301 }),
    );
  });

  it("leave a lowercase handle alone", async () => {
    expect(await redirectFor("/@acme/roadmap?status=Open")).toBeUndefined();
  });
});
