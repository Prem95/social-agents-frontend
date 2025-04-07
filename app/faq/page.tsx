import { Metadata } from "next";
import { DashboardHeader } from "@/components/dashboard/header";
import { DashboardShell } from "@/components/dashboard/shell";
import { FaqContent } from "@/components/faq/faq-content";
import { SupportSection } from "@/components/faq/support-section";

export const metadata: Metadata = {
  title: "FAQ - TweetAI",
  description: "Find answers to commonly asked questions about TweetAI",
};

export default function FaqPage() {
  return (
    <DashboardShell>
      <div className="mx-auto max-w-4xl">
        <DashboardHeader
          heading="Frequently Asked Questions"
          text="Find answers to common questions about TweetAI"
        />
        <div className="mt-8">
          <FaqContent />
          <SupportSection />
        </div>
      </div>
    </DashboardShell>
  );
}