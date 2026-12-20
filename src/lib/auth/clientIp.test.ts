import { describe, expect, test } from "bun:test";

import { betterAuthIpAddress } from "@/lib/auth/clientIp";

const onKubernetes = { KUBERNETES_SERVICE_HOST: "10.96.0.1" };

describe("betterAuthIpAddress", () => {
  test("trusts no provider header off the Fractal edge by default", () => {
    expect(betterAuthIpAddress({})).toEqual({
      ipAddressHeaders: ["x-forwarded-for"],
    });
  });

  test("trusts cf-connecting-ip behind the Fractal edge by default", () => {
    const expected = {
      ipAddressHeaders: ["cf-connecting-ip", "x-forwarded-for"],
    };
    expect(betterAuthIpAddress(onKubernetes)).toEqual(expected);
    expect(betterAuthIpAddress({ FRACTAL_EDGE: "cloudflare" })).toEqual(
      expected,
    );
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

  test("none or blank turns provider headers off, even on Kubernetes", () => {
    for (const value of ["none", "", " , "]) {
      expect(
        betterAuthIpAddress({ ...onKubernetes, TRUSTED_PROXY_HEADERS: value }),
      ).toEqual({ ipAddressHeaders: ["x-forwarded-for"] });
    }
  });

  test("never trusts a forwarded chain as a provider header", () => {
    expect(
      betterAuthIpAddress({
        TRUSTED_PROXY_HEADERS: "x-forwarded-for, forwarded, x-real-ip",
      }),
    ).toEqual({ ipAddressHeaders: ["x-real-ip", "x-forwarded-for"] });
  });

  test("TRUSTED_PROXY_HOPS=0 reads no forwarded header", () => {
    expect(
      betterAuthIpAddress({
        TRUSTED_PROXY_HOPS: "0",
        TRUSTED_PROXIES: "10.0.0.0/8",
      }),
    ).toEqual({ ipAddressHeaders: [] });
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
