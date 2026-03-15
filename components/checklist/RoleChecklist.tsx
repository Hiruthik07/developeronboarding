"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ChecklistItemView {
  id: string;
  title: string;
  description: string | null;
  category: string;
  completed: boolean;
}

export function RoleChecklist({
  items,
  onItemUpdated
}: {
  items: ChecklistItemView[];
  onItemUpdated: (itemId: string, completed: boolean) => void;
}) {
  const [updatingIds, setUpdatingIds] = useState<Record<string, boolean>>({});
  const [flashId, setFlashId] = useState<string | null>(null);

  const grouped = useMemo(() => {
    return items.reduce<Record<string, ChecklistItemView[]>>((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});
  }, [items]);

  const toggle = async (itemId: string, completed: boolean) => {
    setUpdatingIds((prev) => ({ ...prev, [itemId]: true }));
    try {
      const response = await fetch("/api/checklist", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, completed: !completed })
      });

      if (!response.ok) throw new Error("Failed to update checklist item");
      if (!completed) {
        setFlashId(itemId);
        setTimeout(() => setFlashId(null), 550);
      }
      onItemUpdated(itemId, !completed);
    } catch (error) {
      console.error(error);
    } finally {
      setUpdatingIds((prev) => ({ ...prev, [itemId]: false }));
    }
  };

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, categoryItems]) => (
        <div key={category}>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#8B949E]">
              <span className="h-2 w-2 rounded-full bg-[#2F81F7]" />
              {category}
            </h3>
            <Badge variant="secondary" className="bg-[#161B22] text-[#8B949E]">{categoryItems.length} items</Badge>
          </div>
          <div className="space-y-3">
            {categoryItems.map((item) => (
              <Card
                key={item.id}
                className={cn(
                  "border-[#21262D] bg-[#0D1117] hover:bg-[#121823]",
                  flashId === item.id && "border-[#56D364]/60 bg-[#56D364]/10"
                )}
              >
                <CardContent className="flex items-start gap-3 p-4">
                  <button
                    disabled={Boolean(updatingIds[item.id])}
                    onClick={() => void toggle(item.id, item.completed)}
                    className={cn(
                      "mt-0.5 text-[#2F81F7]",
                      !item.completed && "hover:scale-105",
                      item.completed && "animate-check-bounce"
                    )}
                  >
                    {item.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </button>
                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <p className={cn("font-medium", item.completed ? "text-[#8B949E] line-through" : "text-[#E6EDF3]")}>{item.title}</p>
                      <span className="rounded-full border border-[#21262D] bg-[#161B22] px-2 py-0.5 text-[11px] text-[#8B949E]">{item.category}</span>
                    </div>
                    {item.description ? <p className="mt-1 text-sm text-[#8B949E]">{item.description}</p> : null}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
