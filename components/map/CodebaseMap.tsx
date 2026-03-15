"use client";

import "@xyflow/react/dist/style.css";

import { useMemo } from "react";
import {
  Background,
  Controls,
  Handle,
  Position,
  MiniMap,
  type Node,
  type Edge,
  type NodeTypes,
  ReactFlow,
  ReactFlowProvider,
  type NodeProps
} from "@xyflow/react";
import { FileCode2, Folder, Layers3 } from "lucide-react";

import type { FlowEdge, FlowNode } from "@/types";
import { cn } from "@/lib/utils";

function BaseNode({ data, className }: { data: FlowNode["data"]; className: string }) {
  const nodeData = data;
  return (
    <div className={cn("min-w-40 rounded-lg border px-3 py-2 text-xs shadow-sm", className)}>
      <p className="font-semibold">{nodeData.label}</p>
      <p className="mt-1 truncate opacity-80">{nodeData.path}</p>
    </div>
  );
}

const nodeTypes: NodeTypes = {
  folderNode: ({ data }: NodeProps) => {
    const nodeData = data as FlowNode["data"];
    return (
      <div className="min-w-48 rounded-xl border border-[#21262D] bg-[#161B22] px-3 py-2 shadow-sm">
        <Handle type="target" position={Position.Left} style={{ background: "#2F81F7" }} />
        <div className="flex items-center gap-2">
          <Folder className="h-4 w-4 text-[#56D364]" />
          <p className="truncate text-sm font-semibold text-[#E6EDF3]">{nodeData.label}</p>
          <span className="ml-auto rounded-full border border-[#30363D] px-1.5 py-0.5 font-mono text-[10px] text-[#8B949E]">
            {nodeData.relatedFiles?.length ?? 0}
          </span>
        </div>
        <p className="mt-1 truncate text-[11px] text-[#8B949E]">{nodeData.path}</p>
        <div className="mt-2 h-1 w-full rounded-full" style={{ backgroundColor: nodeData.color }} />
        <Handle type="source" position={Position.Right} style={{ background: "#2F81F7" }} />
      </div>
    );
  },
  fileNode: ({ data }: NodeProps) => {
    const nodeData = data as FlowNode["data"];
    const ext = nodeData.path.split(".").pop()?.toLowerCase();
    const extColor = ext === "ts" ? "#2F81F7" : ext === "css" ? "#ff7bce" : ext === "json" ? "#d29922" : "#8B949E";
    return (
      <div className="min-w-44 rounded-lg border border-[#21262D] bg-[#0D1117] px-3 py-2 hover:shadow-glow-sm">
        <Handle type="target" position={Position.Left} style={{ background: "#30363D" }} />
        <div className="flex items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5" style={{ color: extColor }} />
          <p className="truncate font-mono text-xs text-[#E6EDF3]">{nodeData.label}</p>
        </div>
        <p className="mt-1 truncate text-[11px] text-[#8B949E]">{nodeData.path}</p>
        <Handle type="source" position={Position.Right} style={{ background: "#30363D" }} />
      </div>
    );
  },
  categoryNode: ({ data }: NodeProps) => {
    const nodeData = data as FlowNode["data"];
    return (
      <div className="rounded-2xl border border-dashed border-[#30363D] bg-[#0D1117]/70 px-3 py-2">
        <p className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: nodeData.color }}>
          <Layers3 className="h-3.5 w-3.5" />
          {nodeData.label}
        </p>
      </div>
    );
  }
};

export function CodebaseMap({
  nodes,
  edges,
  onNodeSelect
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  onNodeSelect: (node: FlowNode | null) => void;
}) {
  const memoNodes = useMemo(() => nodes as unknown as Node[], [nodes]);
  const memoEdges = useMemo(() => edges as unknown as Edge[], [edges]);

  return (
    <div className="h-full w-full rounded-xl border border-[#21262D] bg-[#080C14]">
      <ReactFlowProvider>
        <ReactFlow
          nodes={memoNodes}
          edges={memoEdges}
          nodeTypes={nodeTypes}
          fitView
          onNodeClick={(_, node) => onNodeSelect(node as unknown as FlowNode)}
          onPaneClick={() => onNodeSelect(null)}
        >
          <MiniMap zoomable pannable style={{ background: "#0D1117", border: "1px solid #21262D" }} />
          <Controls
            showInteractive={false}
            style={{ background: "#0D1117", border: "1px solid #21262D", color: "#E6EDF3" }}
          />
          <Background gap={22} size={1} color="#21262D" />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}
