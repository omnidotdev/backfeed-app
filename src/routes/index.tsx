import { createFileRoute, redirect } from "@tanstack/react-router";
import { z } from "zod";

import { CTA, Features, Hero, SocialProof } from "@/components/landing";
import { safeReturnPath } from "@/lib/auth/returnTo";

// `returnTo` is user-controlled: keep it only when it is a same-origin path,
// so a crafted link can never send a signed-in visitor off-site
const searchSchema = z.object({
  returnTo: z
    .string()
    .optional()
    .transform((value) => safeReturnPath(value) ?? undefined),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  beforeLoad: async ({ context: { session }, search }) => {
    if (session?.user?.rowId) {
      const destination = search.returnTo || "/dashboard";
      throw redirect({ to: destination });
    }
  },
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex w-full flex-col bg-background">
      <Hero />
      <Features />
      <SocialProof />
      <CTA />
    </div>
  );
}
