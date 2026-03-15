"use client";

import { useEffect, useMemo, useState } from "react";
import { Layers, Monitor, Server, TestTube } from "lucide-react";

import { ProgressTracker } from "@/components/checklist/ProgressTracker";
import { RoleChecklist } from "@/components/checklist/RoleChecklist";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/EmptyState";

interface ChecklistItemDto {
  id: string;
  title: string;
  description: string | null;
  category: string;
  completed: boolean;
}

const roles = [
  { key: "frontend", label: "Frontend Dev", icon: Monitor, color: "#2F81F7" },
  { key: "backend", label: "Backend Dev", icon: Server, color: "#56D364" },
  { key: "fullstack", label: "Full Stack", icon: Layers, color: "#a371f7" },
  { key: "qa", label: "QA Engineer", icon: TestTube, color: "#f0883e" }
] as const;

export function ChecklistPageClient({ repositoryId, defaultRole = "fullstack" }: { repositoryId?: string; defaultRole?: string }) {
  const [role, setRole] = useState(defaultRole);
  const [items, setItems] = useState<ChecklistItemDto[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!repositoryId) return;

    const loadChecklist = async () => {
      setLoading(true);
      try {
        let response = await fetch(`/api/checklist?repositoryId=${repositoryId}&role=${role}`);
        if (!response.ok) throw new Error("Failed to load checklist");
        let data = (await response.json()) as { checklist?: { items: ChecklistItemDto[] } | null };

        if (!data.checklist) {
          const create = await fetch("/api/checklist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ repositoryId, role })
          });
          if (!create.ok) throw new Error("Failed to generate checklist");
          data = (await create.json()) as { checklist?: { items: ChecklistItemDto[] } | null };
        }

        setItems(data.checklist?.items ?? []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    void loadChecklist();
  }, [repositoryId, role]);

  const completed = useMemo(() => items.filter((item) => item.completed).length, [items]);
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;
  const remaining = Math.max(items.length - completed, 0);

  if (!repositoryId) {
    return <EmptyState title="No repository connected" description="Connect a repository before generating role-based onboarding checklists." />;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-4">
        {roles.map((option) => (
          <Card
            key={option.key}
            className={`cursor-pointer border-[#21262D] bg-[#0D1117] transition hover:border-[#30363D] ${role === option.key ? "shadow-glow-sm" : ""}`}
            style={{ borderColor: role === option.key ? option.color : undefined }}
            onClick={() => setRole(option.key)}
          >
            <CardContent className="flex items-center gap-3 p-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ backgroundColor: `${option.color}22`, color: option.color }}>
                <option.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-[#E6EDF3]">{option.label}</p>
                <p className="text-xs text-[#8B949E]">Role-specific checklist</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="rounded-xl border border-[#21262D] bg-[#0D1117] p-4">
        <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#21262D]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2F81F7] to-[#56D364] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs text-[#8B949E]">{completed} of {items.length} tasks completed</p>
          <p className="text-xs text-[#8B949E]">Est. time remaining: {remaining * 2}-{remaining * 4} hours</p>
        </div>
      </div>

      <ProgressTracker completed={completed} total={items.length} />

      {loading ? (
        <p className="text-sm text-slate-500">Loading checklist...</p>
      ) : (
        <RoleChecklist
          items={items}
          onItemUpdated={(itemId, completedValue) =>
            setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, completed: completedValue } : item)))
          }
        />
      )}
    </div>
  );
}
