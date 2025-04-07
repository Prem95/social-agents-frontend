"use client";

import { Button } from "@/components/ui/button";
import { useAuth } from "./auth-provider";

export function SignOutButton() {
  const { signOut } = useAuth();

  return (
    <Button
      variant="ghost"
      onClick={() => signOut()}
    >
      Sign Out
    </Button>
  );
}