"use client";

import { AlertTriangle, FileCode2, Folder, X } from "lucide-react";
import type { FlowNode } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export function NodeDetailsPanel({ selectedNode, onClose }: { selectedNode: FlowNode | null; onClose: () => void }) {
  const isCritical = selectedNode?.data.importance === "critical";

  return (
    <Sheet open={Boolean(selectedNode)} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-[320px] overflow-hidden border-l border-[#21262D] bg-[#0D1117] p-0 animate-slide-in-right">
        {selectedNode ? (
          <ScrollArea className="h-full p-6">
            <button className="ml-auto block text-[#8B949E] hover:text-[#E6EDF3]" onClick={onClose}>
              <X className="h-4 w-4" />
            </button>

            <div className="mt-2 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#161B22] text-[#2F81F7]">
                {selectedNode.data.type === "folder" ? <Folder className="h-6 w-6" /> : <FileCode2 className="h-6 w-6" />}
              </div>
              <div>
                <h3 className="font-syne text-xl font-semibold text-[#E6EDF3]">{selectedNode.data.label}</h3>
                <p className="mt-1 font-mono text-[11px] text-[#8B949E]">{selectedNode.data.path}</p>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Badge className="bg-[#2F81F7]/20 text-[#79C0FF]">{selectedNode.data.category}</Badge>
              <Badge variant={selectedNode.data.importance === "critical" ? "destructive" : "secondary"} className="capitalize">
                {selectedNode.data.importance}
              </Badge>
            </div>

            {isCritical ? (
              <div className="mt-4 rounded-lg border border-[#F78166]/40 bg-[#F78166]/10 p-3 text-xs text-[#f2a391]">
                <p className="inline-flex items-center gap-2 font-medium">
                  <AlertTriangle className="h-4 w-4" /> ⚡ Critical Module
                </p>
              </div>
            ) : null}

            <Separator className="my-4" />

            <div>
              <p className="text-sm font-medium text-[#E6EDF3]">Summary</p>
              <p className="mt-1 text-sm text-[#8B949E]">
                {selectedNode.data.summary ??
                  "This module contributes to the codebase architecture and should be reviewed during onboarding."}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-[#E6EDF3]">Module Insights</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#8B949E]">
                <li>Review ownership and change frequency before editing.</li>
                <li>Trace dependency edges to understand blast radius.</li>
                <li>Prioritize this node in role-based onboarding tasks.</li>
              </ul>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-[#E6EDF3]">Related Modules</p>
              <div className="mt-2 space-y-2">
                {(selectedNode.data.relatedFiles ?? []).slice(0, 8).map((file) => (
                  <div key={file} className="rounded-md border border-[#21262D] bg-[#161B22] px-3 py-2 font-mono text-[11px] text-[#8B949E] hover:border-[#2F81F7]/40">
                    {file}
                  </div>
                ))}
              </div>
            </div>
          </ScrollArea>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
