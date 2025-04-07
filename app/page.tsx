import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MetricsGrid } from "@/components/landing/metrics-grid";
import { HeroImage } from "@/components/landing/hero-image";
import { FeaturesSection } from "@/components/landing/features-section";
import { TrustedCompanies } from "@/components/landing/trusted-companies";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main>
        {/* Hero Section */}
        <section className="container relative grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-8 pt-6 md:grid-cols-2 md:py-10">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full border bg-background/95 px-3 py-1 text-sm backdrop-blur">
                <span className="flex h-2 w-2 rounded-full bg-success animate-pulse-slow" />
                <span className="ml-2 text-muted-foreground">Launching in Q2 2025</span>
              </div>
              
              <h1 className="hero-title font-sans">
                Autonomous Marketing
                <br />
                <span className="mt-4 mb-6 inline-flex rounded-xl bg-primary/10 p-3 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                  with AI Agents
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground md:text-xl">
                Let AI-powered agents handle your X presence
              </p>
            </div>

            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Link href="/signup">
                <Button size="lg" className="group w-full min-[400px]:w-auto button-hover">
                  Start Growing
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/features">
                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto">
                  See Features
                </Button>
              </Link>
            </div>

            <TrustedCompanies />
          </div>

          <div className="relative hidden md:block">
            <HeroImage />
          </div>
        </section>

        {/* Metrics Grid */}
        <MetricsGrid />

        {/* Features Section */}
        <FeaturesSection />
      </main>

      <Link
        href="/signup"
        className="fixed bottom-8 right-8 z-50"
      >
        <Button
          size="lg"
          className="button-hover"
        >
          Get Started
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
    </div>
  );
}