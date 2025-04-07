"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AgentTable } from "./agent-table";

const mockAgents = [
  {
    id: "1",
    name: "Tech News Bot",
    startedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    tweetsPosted: 147,
    tags: ["tech", "ai", "news"],
    model: "GPT-4",
  },
  {
    id: "2",
    name: "Marketing Assistant",
    startedAt: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
    tweetsPosted: 45,
    tags: ["marketing", "growth"],
    model: "Claude",
  },
];

export function ActiveAgentsCard() {
  const handleStopAgent = (id: string) => {
    console.log("Stopping agent:", id);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {mockAgents.map((agent) => (
        <Card key={agent.id} className="overflow-hidden transition-all hover:shadow-lg">
          <CardHeader className="bg-gray-50 dark:bg-gray-800">
            <CardTitle className="text-lg font-medium text-black">{agent.name}</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Tweets Posted</span>
                <span className="font-medium text-black">{agent.tweetsPosted}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Model</span>
                <span className="font-medium text-black">{agent.model}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {agent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => handleStopAgent(agent.id)}
                className="w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
              >
                Stop Agent
              </button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}