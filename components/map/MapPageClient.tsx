"use client";

import { useEffect, useState } from "react";
import { Cpu, RefreshCcw } from "lucide-react";

import type { FlowEdge, FlowNode } from "@/types";
import { CodebaseMap } from "@/components/map/CodebaseMap";
import { NodeDetailsPanel } from "@/components/map/NodeDetailsPanel";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";

export function MapPageClient({ repositoryId }: { repositoryId?: string }) {
  const [nodes, setNodes] = useState<FlowNode[]>([]);
  const [edges, setEdges] = useState<FlowEdge[]>([]);
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzedAt, setAnalyzedAt] = useState<string | null>(null);

  const loadMap = async () => {
    if (!repositoryId) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/map?repositoryId=${repositoryId}`);
      if (!response.ok) throw new Error("Failed to load map");
      const data = (await response.json()) as { nodes: FlowNode[]; edges: FlowEdge[] };
      setNodes(data.nodes);
      setEdges(data.edges);
      setAnalyzedAt(new Date().toLocaleString());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const analyze = async () => {
    if (!repositoryId) return;
    setLoading(true);
    try {
      await fetch(`/api/repo/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repositoryId })
      });
      await loadMap();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!repositoryId) return;
    void loadMap();
  }, [repositoryId]);

  if (!repositoryId) {
    return <EmptyState title="No repository connected" description="Connect a repository first to generate a codebase map." />;
  }

  return (
    <div className="h-full">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#21262D] bg-[#0D1117] p-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            ["Auth", "#ef4444"],
            ["API", "#3b82f6"],
            ["Database", "#8b5cf6"],
            ["Components", "#22c55e"],
            ["Utils", "#eab308"],
            ["Config", "#f97316"]
          ].map(([label, color]) => (
            <Badge key={label} className="bg-[#161B22] text-[#8B949E]">
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
              {label}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={() => void analyze()} className="h-8 bg-[#2F81F7] text-xs hover:bg-[#1f6feb]" disabled={loading}>
            {nodes.length > 0 ? <RefreshCcw className="mr-1.5 h-3.5 w-3.5" /> : <Cpu className="mr-1.5 h-3.5 w-3.5" />}
            {nodes.length > 0 ? "Re-analyze" : "Analyze"}
          </Button>
          <span className="font-mono text-[11px] text-[#8B949E]">{analyzedAt ?? "Not analyzed"}</span>
        </div>
      </div>

      {loading ? <LoadingSpinner label="Building interactive codebase map..." /> : null}
      {!loading ? <CodebaseMap nodes={nodes} edges={edges} onNodeSelect={setSelectedNode} /> : null}
      <NodeDetailsPanel selectedNode={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}
