"use client";

import { ExternalLink, Star } from "lucide-react";
import type { ImportantPR } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/EmptyState";

function relativeDate(input: string) {
  const date = new Date(input).getTime();
  const diff = Date.now() - date;
  const day = Math.floor(diff / 86400000);
  if (day <= 0) return "today";
  if (day === 1) return "1 day ago";
  if (day < 30) return `${day} days ago`;
  const month = Math.floor(day / 30);
  return `${month} month${month > 1 ? "s" : ""} ago`;
}

function avatarColor(name: string) {
  const hash = name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const palette = ["#2F81F7", "#56D364", "#F78166", "#a371f7", "#79c0ff"];
  return palette[hash % palette.length];
}

export function PRInsightsList({ prs }: { prs: ImportantPR[] }) {
  if (prs.length === 0) {
    return <EmptyState title="No important PRs yet" description="Connect and analyze a repository to identify high-impact pull requests." />;
  }

  return (
    <Card className="border-[#21262D] bg-[#0D1117]">
      <CardHeader>
        <CardTitle className="font-syne text-xl text-[#E6EDF3]">Important Pull Requests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {prs.map((pr) => (
            <div
              key={pr.number}
              className="flex items-start justify-between gap-4 rounded-xl border border-[#21262D] bg-[#161B22]/80 p-4"
              style={{ borderLeftColor: "#2F81F7", borderLeftWidth: 2 }}
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-[#E6EDF3]">
                  <span className="mr-2 font-mono text-xs text-[#8B949E]">#{pr.number}</span>
                  {pr.title.slice(0, 60)}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#8B949E]">
                  <span>{relativeDate(pr.createdAt)}</span>
                  <span>•</span>
                  <span>{pr.importanceReason.join(", ")}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge variant="warning" className="inline-flex items-center gap-1 bg-[#F78166]/15 text-[#F78166]"><Star className="h-3 w-3" /> Important Decision</Badge>
                  {pr.labels.slice(0, 3).map((label) => (
                    <Badge key={label} variant="secondary" className="bg-[#0D1117] text-[#8B949E]">{label}</Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={pr.authorAvatar} />
                  <AvatarFallback style={{ backgroundColor: `${avatarColor(pr.author)}33`, color: avatarColor(pr.author) }}>
                    {pr.author.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <ExternalLink className="h-4 w-4 text-[#8B949E]" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
