"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavItem } from "./nav-item";
import type { NavItem as NavItemType } from "@/types/nav";

interface NavGroupProps {
  group: {
    title: string;
    items: NavItemType[];
  };
  isCollapsed: boolean;
}

export function NavGroup({ group, isCollapsed }: NavGroupProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="space-y-1">
      {!isCollapsed && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex w-full items-center justify-between rounded-lg px-3 py-2",
            "text-xs font-medium text-black hover:bg-gray-100"
          )}
        >
          {group.title}
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", !isOpen && "-rotate-90")}
          />
        </button>
      )}
      {(isOpen || isCollapsed) && (
        <div className="grid gap-1">
          {group.items.map((item, i) => (
            <NavItem key={i} {...item} isCollapsed={isCollapsed} />
          ))}
        </div>
      )}
    </div>
  );
}