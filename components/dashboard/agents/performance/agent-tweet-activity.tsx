"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDistanceToNow } from "date-fns";

interface AgentTweetActivityProps {
  agentId: string;
}

// Mock data - replace with actual API call
const mockTweets = [
  {
    id: "1",
    url: "https://twitter.com/user/status/123",
    content: "Exciting developments in AI today! Check out the latest breakthroughs in machine learning...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    likes: 45,
    views: 1200,
  },
  {
    id: "2",
    url: "https://twitter.com/user/status/124",
    content: "The future of tech is here! New innovations in blockchain technology are revolutionizing...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    likes: 32,
    views: 980,
  },
];

export function AgentTweetActivity({ agentId }: AgentTweetActivityProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("timestamp");

  const filteredTweets = mockTweets.filter(tweet =>
    tweet.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tweet Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-center gap-4">
          <Input
            placeholder="Search tweets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-sm"
          />
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="timestamp">Time</SelectItem>
              <SelectItem value="likes">Likes</SelectItem>
              <SelectItem value="views">Views</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tweet</TableHead>
                <TableHead>Time</TableHead>
                <TableHead className="text-right">Likes</TableHead>
                <TableHead className="text-right">Views</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTweets.map((tweet) => (
                <TableRow key={tweet.id}>
                  <TableCell>
                    <a
                      href={tweet.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {tweet.content.length > 100
                        ? tweet.content.substring(0, 100) + "..."
                        : tweet.content}
                    </a>
                  </TableCell>
                  <TableCell>
                    {formatDistanceToNow(tweet.timestamp)} ago
                  </TableCell>
                  <TableCell className="text-right">{tweet.likes}</TableCell>
                  <TableCell className="text-right">{tweet.views}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}