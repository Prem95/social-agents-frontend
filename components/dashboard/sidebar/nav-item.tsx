"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DivideIcon as LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItemProps {
  href: string;
  icon: LucideIcon;
  title: string;
  isCollapsed: boolean;
}

export function NavItem({ href, icon: Icon, title, isCollapsed }: NavItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-x-2 rounded-lg px-3 py-2 text-sm transition-all",
        "hover:bg-gray-100",
        isActive ? "bg-gray-100 text-black font-medium" : "text-gray-600",
        isCollapsed && "justify-center px-2"
      )}
    >
      <Icon className={cn("h-4 w-4", isCollapsed && "h-5 w-5")} />
      {!isCollapsed && <span>{title}</span>}
    </Link>
  );
}