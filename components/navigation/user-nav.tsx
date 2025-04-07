"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function UserNav() {
  return (
    <div className="flex items-center space-x-4">
      <Link href="/signin">
        <Button variant="ghost" size="sm">
          Sign In
        </Button>
      </Link>
      <Link href="/signup">
        <Button size="sm">
          Sign Up
        </Button>
      </Link>
    </div>
  );
}