import { describe, expect, test } from "bun:test";

import auth from "@/lib/auth/auth";

type OAuthConfig = {
  providerId: string;
  prompt?: string;
  authorizationUrlParams?: Record<string, string>;
};

/** The Omni provider as registered with the generic OAuth plugin */
const omniConfig = () => {
  const plugin = auth.options.plugins.find((p) => p.id === "generic-oauth") as
    | { options?: { config?: OAuthConfig[] } }
    | undefined;

  return plugin?.options?.config?.find((c) => c.providerId === "omni");
};

describe("Omni sign-in provider", () => {
  test("does not force the password screen when an Omni session is live", () => {
    const config = omniConfig();

    expect(config).toBeDefined();
    expect(config?.prompt).toBeUndefined();
    expect(config?.authorizationUrlParams?.prompt).toBeUndefined();
  });
});
