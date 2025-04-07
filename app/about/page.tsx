import { Metadata } from "next";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { AboutHero } from "@/components/about/about-hero";
import { TeamSection } from "@/components/about/team-section";
import { StatsSection } from "@/components/about/stats-section";
import { ValuesSection } from "@/components/about/values-section";

export const metadata: Metadata = {
  title: "About Us - TweetAI",
  description: "Learn more about TweetAI and our mission",
};

export default function AboutPage() {
  return (
    <DashboardShell>
      <div className="space-y-16">
        <AboutHero />
        <StatsSection />
        <ValuesSection />
        <TeamSection />
      </div>
    </DashboardShell>
  );
}