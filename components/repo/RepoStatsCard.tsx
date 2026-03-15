"use client";

import { AlertCircle, Eye, GitFork, Star } from "lucide-react";
import type { RepoDetails } from "@/types";
import { Card, CardContent } from "@/components/ui/card";

export function RepoStatsCard({ repo }: { repo: RepoDetails }) {
  const stats = [
    { label: "Stars", value: repo.stars, icon: Star, color: "#2F81F7" },
    { label: "Forks", value: repo.forks, icon: GitFork, color: "#56D364" },
    { label: "Watchers", value: repo.watchers, icon: Eye, color: "#d29922" },
    { label: "Open Issues", value: repo.openIssues, icon: AlertCircle, color: "#F78166" }
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="glass-card hover-lift border-[#21262D] bg-[#161B22]/80 shadow-none hover:shadow-glow-sm">
          <CardContent className="flex items-center justify-between p-4">
            <div>
              <p className="text-xs text-[#8B949E]">{stat.label}</p>
              <p className="font-mono text-2xl font-semibold text-[#E6EDF3]" data-metric="true">
                {stat.value}
              </p>
            </div>
            <div className="grid h-9 w-9 place-items-center rounded-full" style={{ backgroundColor: `${stat.color}22`, color: stat.color }}>
              <stat.icon className="h-4 w-4" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
