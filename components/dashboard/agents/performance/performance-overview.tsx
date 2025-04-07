"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, Bot, MessageSquare, Users, Repeat2 } from "lucide-react";

const stats = [
  {
    title: "Active Agents",
    value: "12",
    change: "+2",
    trend: "up",
    icon: Bot,
  },
  {
    title: "Total Tweets",
    value: "1,234",
    change: "+15%",
    trend: "up",
    icon: MessageSquare,
  },
  {
    title: "New Followers",
    value: "856",
    change: "+23%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Engagement Rate",
    value: "3.2%",
    change: "-0.4%",
    trend: "down",
    icon: Repeat2,
  },
];

export function PerformanceOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const isUp = stat.trend === "up";
        
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="flex items-center text-xs text-muted-foreground">
                {isUp ? (
                  <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
                ) : (
                  <ArrowDownRight className="mr-1 h-4 w-4 text-destructive" />
                )}
                <span className={isUp ? "text-success" : "text-destructive"}>
                  {stat.change}
                </span>
                <span className="ml-1">from last month</span>
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}