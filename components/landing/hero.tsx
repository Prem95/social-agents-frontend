import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { HeroImages } from "./hero-images";
import { HeroFeatures } from "./hero-features";
import { HeroStats } from "./hero-stats";
import { HeroBadge } from "./hero-badge";

export function LandingHero() {
  return (
    <section className="container relative grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-8 pt-6 md:grid-cols-2 md:py-10">
      <div className="flex flex-col justify-center space-y-8">
        <div className="space-y-6">
          <HeroBadge />
          
          <h1 className="font-heading text-left tracking-tighter">
            Supercharge Your
            <br />
            <span className="text-gradient animate-gradient bg-[length:200%_auto]">
              Twitter Growth
            </span>
          </h1>
          
          <p className="text-left text-lg text-muted-foreground md:text-xl">
            Let AI-powered agents handle your Twitter presence. Get more engagement,
            grow your following, and save hours every day.
          </p>
        </div>

        <div className="flex flex-col gap-4 min-[400px]:flex-row">
          <Link href="/sign-up">
            <Button size="lg" className="group w-full min-[400px]:w-auto">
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

        <HeroStats />
        <HeroFeatures />
      </div>

      <div className="relative hidden md:block">
        <div className="sticky top-8">
          <HeroImages />
          <div className="absolute -left-12 -top-12 h-72 w-72 bg-primary/10 blur-3xl animate-pulse" />
        </div>
      </div>
    </section>
  );
}