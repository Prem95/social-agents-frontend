"use client";

import Link from "next/link";
import { Bot } from "lucide-react";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Bot className="h-6 w-6" />
          <span className="font-bold">TweetAI</span>
        </Link>
        
        <MainNav />

        <div className="flex items-center gap-4">
          <ModeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}