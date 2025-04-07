"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const metrics = [
  {
    title: "Total Tweets",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive"
  },
  {
    title: "Engagement Rate",
    value: "4.6%",
    change: "+0.8%",
    changeType: "positive"
  },
  {
    title: "Average Response Time",
    value: "28m",
    change: "-5m",
    changeType: "positive"
  },
  {
    title: "Active Conversations",
    value: "156",
    change: "+23",
    changeType: "positive"
  }
];

export function PerformanceMetrics() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {metric.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <p className={`text-xs ${
              metric.changeType === "positive" 
                ? "text-green-600" 
                : "text-red-600"
            }`}>
              {metric.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}