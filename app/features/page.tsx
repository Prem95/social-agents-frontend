import { Metadata } from "next";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { FeatureHero } from "@/components/features/feature-hero";
import { FeatureGrid } from "@/components/features/feature-grid";

export const metadata: Metadata = {
  title: "Features - TweetAI",
  description: "Enhance your social media management with our cutting-edge features",
};

export default function FeaturesPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <Breadcrumb />
        <FeatureHero />
        <FeatureGrid />
      </div>
    </DashboardShell>
  );
}