import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import MAX_NUMBER_OF_PROJECTS from "@/lib/constants/numberOfProjects.constant";
import billing from "@/lib/providers/billing";
import parseEntitlementLimit from "@/lib/util/parseEntitlementLimit";
import { authMiddleware } from "@/server/middleware";

import type {
  EntitlementValue,
  EntitlementsResponse,
} from "@/lib/providers/billing";

/** Feature keys for Backfeed entitlements */
export const FeatureKey = {
  MaxProjects: "max_projects",
  // catalog SSOT key; previously "max_unique_users", which never resolved, so
  // the form fell back to a stale cap and hid after 15 unique submitters
  MaxFeedbackUsers: "max_feedback_users",
  // must match the catalog SSOT key (omni-api planConfigs) and the backfeed-api
  // entitlement check; previously "max_comments", which never resolved
  MaxComments: "max_comments_per_post",
} as const;

/**
 * FALLBACK ONLY -- source of truth is Omni API plan_feature. Each value mirrors
 * the catalog free tier (omni-api planConfigs, backfeed block)
 */
// catalog-snapshot: backfeed max_projects max_feedback_users max_comments_per_post (omni-api planConfigs.ts)
const FALLBACK_LIMITS: Record<string, number> = {
  [FeatureKey.MaxProjects]: MAX_NUMBER_OF_PROJECTS,
  // feedback is unlimited on every tier (-1)
  [FeatureKey.MaxFeedbackUsers]: -1,
  // catalog free tier = 50; paid tiers are unlimited (-1) via entitlements
  [FeatureKey.MaxComments]: 50,
};

const entitySchema = z.object({
  entityType: z.string(),
  entityId: z.string(),
  productId: z.string().optional(),
});

const checkEntitlementSchema = z.object({
  entityType: z.string(),
  entityId: z.string(),
  productId: z.string(),
  featureKey: z.string(),
});

const checkLimitSchema = z.object({
  organizationId: z.string(),
  featureKey: z.string(),
  currentCount: z.number(),
});

/**
 * Get all entitlements for an entity.
 */
export const getEntitlements = createServerFn({ method: "POST" })
  .validator((data) => entitySchema.parse(data))
  .middleware([authMiddleware])
  .handler(async ({ data, context }): Promise<EntitlementsResponse | null> => {
    return billing.getEntitlements(
      data.entityType,
      data.entityId,
      data.productId,
      context.session.accessToken,
    );
  });

/**
 * Check if an entity has a specific entitlement.
 * Returns the entitlement value if found, null otherwise.
 */
export const checkEntitlement = createServerFn({ method: "POST" })
  .validator((data) => checkEntitlementSchema.parse(data))
  .middleware([authMiddleware])
  .handler(async ({ data, context }): Promise<EntitlementValue> => {
    return billing.checkEntitlement(
      data.entityType,
      data.entityId,
      data.productId,
      data.featureKey,
      context.session.accessToken,
    );
  });

/**
 * Check whether an entity is within its entitlement limit for a given feature.
 * Falls back to hardcoded constants if Aether is unreachable.
 */
export const checkLimit = createServerFn({ method: "POST" })
  .validator((data) => checkLimitSchema.parse(data))
  .middleware([authMiddleware])
  .handler(
    async ({
      data,
    }): Promise<{ allowed: boolean; limit: number; current: number }> => {
      const { organizationId, featureKey, currentCount } = data;

      let limit: number;

      try {
        const value = await billing.checkEntitlement(
          "backfeed/organization",
          organizationId,
          "backfeed",
          featureKey,
        );

        // an explicit numeric 0 is a real cap, so only absent or unparseable
        // values fall back
        limit =
          parseEntitlementLimit(value) ?? FALLBACK_LIMITS[featureKey] ?? 0;
      } catch {
        // FALLBACK ONLY -- use hardcoded limit when Aether is unreachable
        limit = FALLBACK_LIMITS[featureKey] ?? 0;
      }

      return {
        // a negative limit means unlimited (paid tiers use -1)
        allowed: limit < 0 || currentCount < limit,
        limit,
        current: currentCount,
      };
    },
  );
