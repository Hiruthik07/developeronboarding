"use client";

import { ArrowUpRight, FolderGit2, GitPullRequest, ListChecks, Network } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function OverviewCards({
  stats
}: {
  stats: {
    repos: number;
    openPRs: number;
    checklistProgress: number;
    modules: number;
  };
}) {
  const cards = [
    { label: "Connected Repos", value: stats.repos, icon: FolderGit2, trend: "+12%", positive: true, color: "#2F81F7" },
    { label: "PRs Analyzed", value: stats.openPRs, icon: GitPullRequest, trend: "+6%", positive: true, color: "#56D364" },
    { label: "Checklist Progress", value: `${stats.checklistProgress}%`, icon: ListChecks, trend: "-3%", positive: false, color: "#d29922" },
    { label: "Modules Mapped", value: stats.modules, icon: Network, trend: "+9%", positive: true, color: "#a371f7" }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} className="glass-card hover-lift border-[#21262D] bg-[#0D1117] shadow-none hover:shadow-glow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-[#8B949E]">{card.label}</CardTitle>
            <div className="grid h-8 w-8 place-items-center rounded-full" style={{ backgroundColor: `${card.color}22`, color: card.color }}>
              <card.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-2xl font-semibold text-[#E6EDF3]" data-metric="true">{card.value}</p>
            <p className={`mt-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs ${card.positive ? "bg-[#56D364]/15 text-[#56D364]" : "bg-[#F78166]/15 text-[#F78166]"}`}>
              <ArrowUpRight className={`mr-1 h-3 w-3 ${!card.positive ? "rotate-180" : ""}`} /> {card.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
