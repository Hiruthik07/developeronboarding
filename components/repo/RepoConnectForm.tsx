"use client";

import { useMemo, useState } from "react";
import { AtSign, Eye, EyeOff, Github, KeyRound } from "lucide-react";
import { useRouter } from "next/navigation";

import { RepoOverview } from "@/components/repo/RepoOverview";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { parseRepoInput } from "@/lib/utils";

type RepositoryShape = {
  id: string;
  owner: string;
  name: string;
  fullName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
  githubToken?: string | null;
  openIssues?: number;
  watchers?: number;
  topics?: string[];
};

type AnalysisShape = {
  structure: TreeNodeShape;
  nodes: unknown[];
  edges: unknown[];
  summaries: Array<{ path: string; summary: string; category: string; importance: string }>;
  decisions: Array<{ title: string; description: string; inferredFrom: string; category: string; icon?: string }>;
  stats: { totalFiles: number; totalFolders: number; languages: Record<string, number>; mainCategory: string };
  readmeSummary?: string;
};

type TreeNodeShape = {
  name: string;
  path: string;
  type: "file" | "folder";
  children: TreeNodeShape[];
};

const PROGRESS_STEPS = [
  "Fetching repository details...",
  "Analyzing file structure...",
  "Generating module summaries...",
  "Fetching pull requests..."
];

async function parseApiPayload(response: Response): Promise<Record<string, unknown>> {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return (await response.json()) as Record<string, unknown>;
  }

  const text = await response.text();
  const cleaned = text.replace(/\s+/g, " ").trim();
  return {
    error: cleaned.startsWith("<!DOCTYPE")
      ? "Server returned an unexpected HTML error. Check backend logs and API route status."
      : cleaned || "Unexpected server response"
  };
}

export function RepoConnectForm({ onConnected }: { onConnected?: (repositoryId: string) => void }) {
  const router = useRouter();
  const [repoInput, setRepoInput] = useState("");
  const [token, setToken] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectedRepo, setConnectedRepo] = useState<RepositoryShape | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisShape | null>(null);
  const [usingMock, setUsingMock] = useState(false);

  const parsedPreview = useMemo(() => parseRepoInput(repoInput), [repoInput]);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setAnalysis(null);
    setUsingMock(false);

    const parsed = parseRepoInput(repoInput);
    if (!parsed) {
      setError("Enter owner/repo or a valid GitHub URL.");
      return;
    }

    setIsConnecting(true);
    try {
      const response = await fetch("/api/repo/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoUrl: repoInput,
          owner: parsed.owner,
          name: parsed.name,
          githubToken: token || undefined
        })
      });

      const data = await parseApiPayload(response);
      const repository = data.repository as RepositoryShape | undefined;
      const connectError = typeof data.error === "string" ? data.error : undefined;

      if (!response.ok || !repository?.id) {
        throw new Error(connectError || "Failed to connect repository");
      }

      setConnectedRepo(repository);
      setUsingMock(response.headers.get("x-using-mock") === "true");
      setIsConnecting(false);
      setIsAnalyzing(true);

      const analyzeResponse = await fetch("/api/repo/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repositoryId: repository.id })
      });

      const analyzeData = await parseApiPayload(analyzeResponse);
      const analysisData = analyzeData as AnalysisShape;
      const analyzeError = typeof analyzeData.error === "string" ? analyzeData.error : undefined;
      if (!analyzeResponse.ok) {
        throw new Error(analyzeError || "Failed to analyze repository");
      }

      setUsingMock(usingMock || analyzeResponse.headers.get("x-using-mock") === "true");
      setAnalysis(analysisData);
      onConnected?.(repository.id);
      router.refresh();
    } catch (error) {
      console.error("RepoConnectForm submit", error);
      setError(error instanceof Error ? error.message : "Unable to connect repository");
    } finally {
      setIsConnecting(false);
      setIsAnalyzing(false);
    }
  };

  const completedSteps = isAnalyzing ? 2 : analysis ? 4 : isConnecting ? 1 : 0;

  return (
    <div className="space-y-6">
      <Card className="gradient-border border-none bg-transparent p-[1px]">
        <div className="rounded-xl bg-[#0D1117]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-syne text-2xl text-[#E6EDF3]">
              <Github className="h-5 w-5 text-[#2F81F7]" /> Connect a Repository
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div>
                <label className="mb-1 block text-sm font-medium text-[#8B949E]">Repository</label>
                <div className="relative">
                  <AtSign className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B949E]" />
                  <Input
                    value={repoInput}
                    onChange={(e) => setRepoInput(e.target.value)}
                    placeholder="https://github.com/owner/repo or owner/repo"
                    onBlur={() => setRepoInput((prev) => prev.trim())}
                    className="h-11 border-[#21262D] bg-[#161B22] pl-9 text-[#E6EDF3]"
                  />
                </div>
                <p className="mt-1 text-xs text-[#8B949E]">Works with any public GitHub repository</p>
                {parsedPreview ? (
                  <p className="mt-2 text-xs text-[#79C0FF]">Preview: {parsedPreview.owner}/{parsedPreview.name}</p>
                ) : null}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-[#8B949E]">GitHub Personal Access Token (optional)</label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B949E]" />
                  <Input
                    type={showToken ? "text" : "password"}
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="ghp_..."
                    className="h-11 border-[#21262D] bg-[#161B22] pl-9 pr-10 text-[#E6EDF3]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E]"
                  >
                    {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="mt-1 text-xs text-[#8B949E]">Optional - increases rate limit to 5000 req/hr</p>
              </div>

              <Button
                disabled={isConnecting || isAnalyzing}
                type="submit"
                className="glow-btn h-11 w-full bg-[#2F81F7] hover:bg-[#1f6feb]"
              >
                {isConnecting || isAnalyzing ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
                    {isConnecting ? "Connecting to GitHub..." : "Analyzing repository..."}
                  </span>
                ) : (
                  "Connect & Analyze"
                )}
              </Button>

              {isAnalyzing ? (
                <div className="rounded-lg border border-[#21262D] bg-[#161B22] p-3 text-sm text-[#8B949E]">
                  {PROGRESS_STEPS.map((step, index) => {
                    const done = index < completedSteps;
                    const loading = index === completedSteps;
                    return (
                      <div key={step} className="mb-2 flex items-center gap-2 last:mb-0">
                        <span className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-xs ${done ? "bg-[#56D364] text-[#0D1117]" : "bg-[#21262D] text-[#8B949E]"}`}>
                          {done ? "✓" : loading ? "•" : "-"}
                        </span>
                        <span>{step}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {usingMock ? (
                <div className="rounded-md border border-[#d29922]/40 bg-[#d29922]/15 px-3 py-2 text-xs text-[#f2cc60]">
                  GitHub rate limit reached. Showing demo data. Add a token for real data.
                </div>
              ) : null}
            </form>
          </CardContent>
        </div>
      </Card>

      {(isConnecting || isAnalyzing) && !error ? <LoadingSpinner label={isConnecting ? "Connecting to GitHub..." : "Analyzing repository..."} /> : null}
      {error ? <ErrorState message={error} onRetry={() => setError(null)} /> : null}

      {connectedRepo && analysis ? <RepoOverview repository={connectedRepo} analysis={analysis} /> : null}
    </div>
  );
}
