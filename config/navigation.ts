import {
  LayoutDashboard,
  Bot,
  PlusCircle,
  BarChart,
  Settings,
} from "lucide-react";
import type { NavItem } from "@/types/nav";

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navigation: NavGroup[] = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Agent Management",
    items: [
      {
        title: "Active Agents",
        href: "/dashboard/agents",
        icon: Bot,
      },
      {
        title: "Create Agent",
        href: "/dashboard/agents/new",
        icon: PlusCircle,
      },
      {
        title: "Performance",
        href: "/dashboard/agents/performance",
        icon: BarChart,
      },
    ],
  },
  {
    title: "Settings",
    items: [
      {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];