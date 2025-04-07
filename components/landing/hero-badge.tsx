"use client";

import { Bot } from "lucide-react";

export function HeroBadge() {
  return (
    <div className="inline-flex items-center rounded-full border bg-background/95 px-3 py-1 text-sm backdrop-blur">
      <span className="flex h-2 w-2 rounded-full bg-success animate-pulse-slow" />
      <span className="ml-2 text-muted-foreground">Now in public beta</span>
    </div>
  );
}