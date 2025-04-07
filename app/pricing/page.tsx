import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { PricingTiers } from "@/components/pricing/pricing-tiers";

export const metadata = {
  title: "Pricing - TweetAI",
  description: "Simple, transparent pricing for everyone",
};

export default function PricingPage() {
  return (
    <DashboardShell>
      <Breadcrumb />
      <DashboardHeader
        heading="Pricing"
        text="Choose the perfect plan for your Twitter growth"
      />
      <PricingTiers />
    </DashboardShell>
  );
}