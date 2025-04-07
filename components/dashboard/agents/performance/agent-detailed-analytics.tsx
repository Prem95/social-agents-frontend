"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface AgentDetailedAnalyticsProps {
  agentId: string;
}

// Mock data - replace with actual API call
const mockData = [
  { date: "2024-01-01", tweets: 45, engagement: 2.8, impressions: 12000 },
  { date: "2024-01-02", tweets: 52, engagement: 3.2, impressions: 15000 },
  { date: "2024-01-03", tweets: 48, engagement: 2.9, impressions: 13500 },
  { date: "2024-01-04", tweets: 60, engagement: 3.5, impressions: 18000 },
  { date: "2024-01-05", tweets: 55, engagement: 3.1, impressions: 16500 },
];

export function AgentDetailedAnalytics({ agentId }: AgentDetailedAnalyticsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tweet Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="tweets"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Engagement Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}