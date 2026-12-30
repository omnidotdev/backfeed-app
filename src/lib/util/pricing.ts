/** A product marketing feature (matches the billing provider's product shape). */
type MarketingFeature = { name?: string | null };

/**
 * Default product details for the free tier.
 */
// catalog-snapshot: backfeed features (omni-api planConfigs.ts)
export const FREE_PRODUCT_DETAILS = {
  description: "Start collecting feedback",
  marketing_features: [
    { name: "Up to 2 projects" },
    { name: "Unlimited feedback submissions" },
    { name: "Feedback boards with voting" },
    { name: "Feedback widget for your website" },
    { name: "Email feedback capture (coming soon)" },
    { name: "Unlimited members" },
  ],
};

/**
 * Sort benefits to put "Everything in..." at the front.
 */
export const sortBenefits = (benefits: MarketingFeature[]) => {
  const everythingInPrefix = "Everything in";
  let everythingInBenefit: MarketingFeature | undefined;
  const otherBenefits: MarketingFeature[] = [];

  for (const benefit of benefits) {
    if (benefit.name?.startsWith(everythingInPrefix)) {
      everythingInBenefit = benefit;
    } else {
      otherBenefits.push(benefit);
    }
  }

  if (everythingInBenefit) {
    return [everythingInBenefit, ...otherBenefits];
  }

  return otherBenefits;
};
