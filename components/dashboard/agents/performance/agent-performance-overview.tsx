"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, ArrowUpRight, Users, Eye } from "lucide-react";

interface AgentPerformanceOverviewProps {
  onAgentSelect: (agentId: string) => void;
}

// Mock data - replace with actual API call
const mockAgents = [
  {
    id: "1",
    name: "Tech News Bot",
    status: "active",
    stats: {
      tweets: 1234,
      engagement: "4.5%",
      followers: 5678,
    },
  },
  {
    id: "2",
    name: "Marketing Assistant",
    status: "paused",
    stats: {
      tweets: 890,
      engagement: "3.8%",
      followers: 3456,
    },
  },
];

export function AgentPerformanceOverview({ onAgentSelect }: AgentPerformanceOverviewProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {mockAgents.map((agent) => (
        <Card key={agent.id} className="relative overflow-hidden p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
          
          <div className="relative space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{agent.name}</h3>
              <Badge variant={agent.status === "active" ? "default" : "secondary"}>
                {agent.status}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Activity className="mr-1 h-4 w-4" />
                  Tweets
                </div>
                <div className="text-xl font-bold">{agent.stats.tweets}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <ArrowUpRight className="mr-1 h-4 w-4" />
                  Engagement
                </div>
                <div className="text-xl font-bold">{agent.stats.engagement}</div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="mr-1 h-4 w-4" />
                  Followers
                </div>
                <div className="text-xl font-bold">{agent.stats.followers}</div>
              </div>
            </div>

            <Button 
              className="w-full"
              onClick={() => onAgentSelect(agent.id)}
            >
              View Details
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}