"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavGroup } from "./nav-group";
import { navigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "relative flex h-screen flex-col border-r bg-white",
        isCollapsed ? "w-16" : "w-64",
        "transition-all duration-300"
      )}
    >
      <div className="flex h-14 items-center justify-between border-b px-3 py-2">
        <div className={cn("flex items-center gap-x-2", isCollapsed && "justify-center w-full")}>
          {!isCollapsed && <span className="font-semibold text-black">TweetAI</span>}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn("h-8 w-8", isCollapsed && "absolute -right-4 top-6 rounded-full border bg-white")}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3 py-2">
        <div className="space-y-4">
          {navigation.map((group, i) => (
            <NavGroup key={i} group={group} isCollapsed={isCollapsed} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}