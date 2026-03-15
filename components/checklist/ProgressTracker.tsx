"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProgressTracker({ completed, total }: { completed: number; total: number }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const remainingItems = Math.max(total - completed, 0);
  const estimatedHours = `${remainingItems * 2}-${remainingItems * 4} hours`;

  return (
    <Card className="border-[#21262D] bg-[#0D1117]">
      <CardHeader>
        <CardTitle className="font-syne text-xl text-[#E6EDF3]">Onboarding Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <svg width="130" height="130" className="-rotate-90">
            <circle cx="65" cy="65" r={radius} stroke="#21262D" strokeWidth="10" fill="none" />
            <circle
              cx="65"
              cy="65"
              r={radius}
              stroke="#6366f1"
              strokeWidth="10"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div>
            <p className="font-mono text-3xl font-semibold text-[#E6EDF3]" data-metric="true">{percentage}%</p>
            <p className="text-sm text-[#8B949E]">{completed} of {total} completed</p>
            <p className="mt-3 text-sm text-[#8B949E]">Estimated remaining: {estimatedHours}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
