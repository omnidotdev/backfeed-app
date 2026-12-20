import { describe, expect, test } from "bun:test";

import { betterAuthIpAddress } from "@/lib/auth/clientIp";

describe("betterAuthIpAddress", () => {
  test("trusts no provider header off Kubernetes by default", () => {
    expect(betterAuthIpAddress({})).toEqual({
      ipAddressHeaders: ["x-forwarded-for"],
    });
  });

  test("trusts cf-connecting-ip on Kubernetes by default", () => {
    expect(
      betterAuthIpAddress({ KUBERNETES_SERVICE_HOST: "10.96.0.1" }),
    ).toEqual({ ipAddressHeaders: ["cf-connecting-ip", "x-forwarded-for"] });
  });

  test("uses the configured headers in order", () => {
    expect(
      betterAuthIpAddress({
        TRUSTED_PROXY_HEADERS: " CF-Connecting-IP , x-real-ip",
      }),
    ).toEqual({
      ipAddressHeaders: ["cf-connecting-ip", "x-real-ip", "x-forwarded-for"],
    });
  });

  test("none or empty turns provider headers off, even on Kubernetes", () => {
    for (const value of ["none", ""]) {
      expect(
        betterAuthIpAddress({
          KUBERNETES_SERVICE_HOST: "10.96.0.1",
          TRUSTED_PROXY_HEADERS: value,
        }),
      ).toEqual({ ipAddressHeaders: ["x-forwarded-for"] });
    }
  });

  test("passes trusted proxies through for a multi-hop chain", () => {
    expect(
      betterAuthIpAddress({ TRUSTED_PROXIES: "10.0.0.0/8, 192.0.2.10" }),
    ).toEqual({
      ipAddressHeaders: ["x-forwarded-for"],
      trustedProxies: ["10.0.0.0/8", "192.0.2.10"],
    });
  });
});
