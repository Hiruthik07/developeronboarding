"use client";

import { Database, KeyRound, Rocket, Server, Workflow } from "lucide-react";
import type { ArchitecturalDecision } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const iconMap: Record<ArchitecturalDecision["category"], React.ComponentType<{ className?: string }>> = {
  Auth: KeyRound,
  Database: Database,
  "API Design": Server,
  "State Management": Workflow,
  Deployment: Rocket,
  Architecture: Workflow
};

export function DecisionHighlights({ decisions }: { decisions: ArchitecturalDecision[] }) {
  const categoryColor: Record<ArchitecturalDecision["category"], string> = {
    Auth: "#2F81F7",
    Database: "#56D364",
    "API Design": "#d29922",
    "State Management": "#a371f7",
    Deployment: "#79c0ff",
    Architecture: "#F78166"
  };

  return (
    <div className="columns-1 gap-4 md:columns-2">
      {decisions.map((decision, index) => {
        const Icon = iconMap[decision.category] ?? Workflow;
        const color = categoryColor[decision.category] ?? "#2F81F7";
        return (
          <Card
            key={`${decision.title}-${index}`}
            className="mb-4 break-inside-avoid border-[#21262D] bg-[#0D1117]"
            style={{ borderLeftColor: color, borderLeftWidth: 3 }}
          >
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-syne text-base text-[#E6EDF3]">{decision.title}</CardTitle>
              <div className="grid h-8 w-8 place-items-center rounded-full" style={{ backgroundColor: `${color}22`, color }}>
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-[#8B949E]">{decision.description}</p>
              <div className="mt-3">
                <Badge variant="secondary" className="bg-[#161B22] text-[#8B949E]">{decision.inferredFrom}</Badge>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
