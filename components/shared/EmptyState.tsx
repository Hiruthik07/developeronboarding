"use client";

import { Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#30363D] bg-[#0D1117] p-10 text-center">
      <Inbox className="mb-3 h-10 w-10 text-[#484F58]" />
      <h3 className="font-syne text-xl font-semibold text-[#E6EDF3]">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-[#8B949E]">{description}</p>
      {actionLabel && onAction ? (
        <Button className="mt-5 bg-[#2F81F7] hover:bg-[#1f6feb]" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
