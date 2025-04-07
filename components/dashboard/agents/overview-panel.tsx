"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Bot, MessageSquare, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface AgentStats {
  totalAgents: number;
  activeAgents: number;
  totalTweets: number;
  uptime: string;
}

export function AgentOverviewPanel() {
  const [stats, setStats] = useState<AgentStats>({
    totalAgents: 0,
    activeAgents: 0,
    totalTweets: 0,
    uptime: "0h 0m",
  });

  useEffect(() => {
    // Fetch initial stats
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // This will be replaced with actual API calls
    setStats({
      totalAgents: 2,
      activeAgents: 1,
      totalTweets: 147,
      uptime: "24h 30m",
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="p-6">
        <div className="flex items-center space-x-4">
          <div className="rounded-full bg-primary/10 p-3">
            <Bot className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Active Agents</p>
            <h3 className="text-2xl font-bold">
              {stats.activeAgents}/{stats.totalAgents}
            </h3>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center space-x-4">
          <div className="rounded-full bg-primary/10 p-3">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Tweets</p>
            <h3 className="text-2xl font-bold">{stats.totalTweets}</h3>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center space-x-4">
          <div className="rounded-full bg-primary/10 p-3">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Runtime</p>
            <h3 className="text-2xl font-bold">{stats.uptime}</h3>
          </div>
        </div>
      </Card>
    </div>
  );
}