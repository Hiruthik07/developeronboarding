"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink, Folder, FolderOpen, GitPullRequest, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type RepositoryType = {
  id: string;
  owner: string;
  name: string;
  fullName: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
  openIssues?: number;
  watchers?: number;
  topics?: string[];
};

type AnalysisResultType = {
  nodes: unknown[];
  edges: unknown[];
  summaries: Array<{ path: string; summary: string; category: string; importance: string }>;
  decisions: Array<{ title: string; description: string; inferredFrom: string; category: string; icon?: string }>;
  structure: { name: string; path: string; type: "file" | "folder"; children: AnalysisResultType["structure"][] };
  stats: { totalFiles: number; totalFolders: number; languages: Record<string, number>; mainCategory: string };
  readmeSummary?: string;
};

type Contributor = { login: string; avatarUrl?: string; contributions: number; profileUrl?: string };
type Commit = { sha: string; shortSha?: string; message: string; author: string; authorAvatar?: string; date: string; htmlUrl?: string };
type PullRequest = {
  number: number;
  title: string;
  author: string;
  state: string;
  labels: string[];
  createdAt: string;
  mergedAt?: string | null;
  isImportant?: boolean;
};

function relativeDate(dateStr: string): string {
  const date = new Date(dateStr).getTime();
  const delta = Math.floor((Date.now() - date) / 1000);
  if (delta < 60) return "just now";
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`;
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`;
  return `${Math.floor(delta / 86400)}d ago`;
}

function hashColor(seed: string): string {
  const sum = seed.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const palette = ["#2F81F7", "#56D364", "#d29922", "#F78166", "#a371f7", "#79c0ff"];
  return palette[sum % palette.length];
}

function FileTreeNode({ node }: { node: AnalysisResultType["structure"] }) {
  const [open, setOpen] = useState(false);
  const isFolder = node.type === "folder";
  const hasChildren = (node.children?.length ?? 0) > 0;

  return (
    <div className="ml-2">
      <button
        type="button"
        className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm text-[#8B949E] hover:bg-[#161B22]"
        onClick={() => isFolder && setOpen((prev) => !prev)}
      >
        {isFolder ? (open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />) : <span className="w-3.5" />}
        {isFolder ? (open ? <FolderOpen className="h-4 w-4 text-[#56D364]" /> : <Folder className="h-4 w-4 text-[#56D364]" />) : <span className="font-mono text-xs text-[#79C0FF]">{node.name.split(".").pop()}</span>}
        <span className="truncate">{node.name || node.path}</span>
        {isFolder ? (
          <Badge variant="secondary" className="ml-auto bg-[#0D1117] text-[#8B949E]">
            {node.children.length}
          </Badge>
        ) : null}
      </button>
      {isFolder && open && hasChildren ? (
        <div className="ml-3 border-l border-[#21262D] pl-2">
          {node.children.slice(0, 40).map((child) => (
            <FileTreeNode key={child.path} node={child} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function RepoOverview({
  repository,
  analysis
}: {
  repository: RepositoryType;
  analysis: AnalysisResultType;
}) {
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [commits, setCommits] = useState<Commit[]>([]);
  const [prs, setPrs] = useState<PullRequest[]>([]);
  const [importantPRs, setImportantPRs] = useState<PullRequest[]>([]);
  const [languages, setLanguages] = useState<Record<string, number>>(analysis.stats.languages || {});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const languageEntries = useMemo(() => {
    const merged = { ...(analysis.stats.languages || {}), ...languages };
    return Object.entries(merged).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [analysis.stats.languages, languages]);

  const loadTabData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [contributorsRes, commitsRes, prsRes, languagesRes] = await Promise.all([
        fetch(`/api/repo/contributors?repositoryId=${repository.id}`),
        fetch(`/api/repo/commits?repositoryId=${repository.id}`),
        fetch(`/api/repo/prs?repositoryId=${repository.id}`),
        fetch(`/api/repo/languages?repositoryId=${repository.id}`)
      ]);

      if (!contributorsRes.ok || !commitsRes.ok || !prsRes.ok || !languagesRes.ok) {
        throw new Error("Failed to load repository tabs data");
      }

      const contributorsData = (await contributorsRes.json()) as { contributors: Contributor[] };
      const commitsData = (await commitsRes.json()) as { commits: Commit[] };
      const prsData = (await prsRes.json()) as { prs: PullRequest[]; importantPRs: PullRequest[] };
      const languagesData = (await languagesRes.json()) as { languages: Record<string, number> };

      setContributors(contributorsData.contributors);
      setCommits(commitsData.commits);
      setPrs(prsData.prs);
      setImportantPRs(prsData.importantPRs);
      setLanguages(languagesData.languages);
    } catch (fetchError) {
      console.error("RepoOverview loadTabData", fetchError);
      setError(fetchError instanceof Error ? fetchError.message : "Failed to load repository data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTabData();
  }, [repository.id]);

  return (
    <Card className="border-[#21262D] bg-[#0D1117]">
      <CardContent className="p-6">
        <Tabs defaultValue="overview" className="space-y-5">
          <TabsList className="h-11 w-full justify-start gap-1 overflow-x-auto rounded-xl bg-[#161B22] p-1">
            <TabsTrigger value="overview" className="rounded-lg text-[#8B949E] data-[state=active]:bg-[#0D1117] data-[state=active]:text-[#E6EDF3]">Overview</TabsTrigger>
            <TabsTrigger value="contributors" className="rounded-lg text-[#8B949E] data-[state=active]:bg-[#0D1117] data-[state=active]:text-[#E6EDF3]">Contributors</TabsTrigger>
            <TabsTrigger value="commits" className="rounded-lg text-[#8B949E] data-[state=active]:bg-[#0D1117] data-[state=active]:text-[#E6EDF3]">Commits</TabsTrigger>
            <TabsTrigger value="structure" className="rounded-lg text-[#8B949E] data-[state=active]:bg-[#0D1117] data-[state=active]:text-[#E6EDF3]">Structure</TabsTrigger>
            <TabsTrigger value="prs" className="rounded-lg text-[#8B949E] data-[state=active]:bg-[#0D1117] data-[state=active]:text-[#E6EDF3]">PRs</TabsTrigger>
          </TabsList>

          {loading ? <LoadingSpinner label="Loading repository details..." /> : null}
          {error ? <ErrorState message={error} onRetry={() => void loadTabData()} /> : null}

          <TabsContent value="overview">
            <div className="space-y-4">
              <div className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-syne text-3xl font-bold text-[#E6EDF3]">{repository.fullName}</h3>
                  <a href={repository.url} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-[#E6EDF3]">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <p className="mt-2 text-sm text-[#8B949E]">{repository.description ?? "No description provided."}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(repository.topics || []).map((topic) => (
                    <Badge key={topic} className="bg-[#1f6feb]/20 text-[#79C0FF]">{topic}</Badge>
                  ))}
                  <Badge variant="secondary" className="bg-[#0D1117] text-[#79C0FF]">{repository.language ?? "Unknown"}</Badge>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
                  <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3 text-sm text-[#8B949E]">⭐ Stars <span className="block font-mono text-[#E6EDF3]">{repository.stars}</span></div>
                  <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3 text-sm text-[#8B949E]">🍴 Forks <span className="block font-mono text-[#E6EDF3]">{repository.forks}</span></div>
                  <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3 text-sm text-[#8B949E]">🐛 Issues <span className="block font-mono text-[#E6EDF3]">{repository.openIssues ?? 0}</span></div>
                  <div className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3 text-sm text-[#8B949E]">👁 Watchers <span className="block font-mono text-[#E6EDF3]">{repository.watchers ?? 0}</span></div>
                </div>
              </div>

              <div className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-4">
                <p className="mb-2 text-xs uppercase tracking-wider text-[#8B949E]">Languages</p>
                <div className="flex flex-wrap gap-2">
                  {languageEntries.length > 0 ? (
                    languageEntries.map(([lang, value]) => (
                      <Badge key={lang} variant="secondary" className="bg-[#0D1117] text-[#8B949E]">
                        {lang} ({value})
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-[#8B949E]">No language data</span>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-4">
                <p className="mb-2 text-xs uppercase tracking-wider text-[#8B949E]">README Preview</p>
                <p className="text-sm leading-6 text-[#8B949E]">{analysis.readmeSummary || "README summary not available."}</p>
              </div>

              {analysis.decisions.length > 0 ? (
                <div className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-4">
                  <p className="mb-2 text-xs uppercase tracking-wider text-[#8B949E]">Architecture Decisions</p>
                  <div className="space-y-2">
                    {analysis.decisions.slice(0, 4).map((decision) => (
                      <div key={`${decision.title}-${decision.inferredFrom}`} className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3">
                        <p className="text-sm font-medium text-[#E6EDF3]">{decision.title}</p>
                        <p className="mt-1 text-xs text-[#8B949E]">{decision.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </TabsContent>

          <TabsContent value="contributors">
            {contributors.length === 0 ? (
              <EmptyState title="No contributors found" description="Contributor data will appear after successful repository sync." />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {contributors.map((contributor) => {
                  const color = hashColor(contributor.login);
                  return (
                    <a
                      key={contributor.login}
                      href={contributor.profileUrl || `https://github.com/${contributor.login}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-4"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={contributor.avatarUrl} />
                          <AvatarFallback style={{ backgroundColor: `${color}33`, color }}>
                            {contributor.login.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-[#E6EDF3]">{contributor.login}</span>
                      </div>
                      <Badge variant="secondary" className="mb-3 bg-[#0D1117] text-[#8B949E]">
                        {contributor.contributions} contributions
                      </Badge>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#21262D]">
                        <div className="h-full rounded-full" style={{ width: `${Math.min(100, contributor.contributions)}%`, backgroundColor: color }} />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="commits">
            {commits.length === 0 ? (
              <EmptyState title="No commits found" description="Commit history will show here after fetching repository activity." />
            ) : (
              <div className="space-y-3">
                {commits.map((commit) => (
                  <a
                    key={commit.sha}
                    href={commit.htmlUrl || `${repository.url}/commit/${commit.sha}`}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block rounded-lg border border-[#21262D] bg-[#161B22]/70 p-3 pl-6"
                  >
                    <span className="absolute left-2 top-5 h-2 w-2 rounded-full bg-[#2F81F7]" />
                    <p className="font-medium text-[#E6EDF3]">{commit.message}</p>
                    <p className="mt-1 text-xs text-[#8B949E]">
                      <span className="font-mono text-[#79C0FF]">{commit.shortSha || commit.sha.slice(0, 7)}</span> • {commit.author} • {relativeDate(commit.date)}
                    </p>
                  </a>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="structure">
            <div className="rounded-xl border border-[#21262D] bg-[#161B22]/70 p-3">
              {analysis.structure?.children?.length ? (
                analysis.structure.children.slice(0, 40).map((child) => <FileTreeNode key={child.path} node={child} />)
              ) : (
                <EmptyState title="No structure available" description="Run analysis to build the repository tree." />
              )}
            </div>
          </TabsContent>

          <TabsContent value="prs">
            {prs.length === 0 ? (
              <EmptyState title="No pull requests found" description="PR details will appear after repository sync." />
            ) : (
              <div className="overflow-x-auto rounded-xl border border-[#21262D] bg-[#161B22]/70">
                <table className="min-w-full text-sm">
                  <thead className="border-b border-[#21262D] text-left text-[#8B949E]">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Title</th>
                      <th className="px-3 py-2">Author</th>
                      <th className="px-3 py-2">Date</th>
                      <th className="px-3 py-2">Labels</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prs.map((pr) => {
                      const important = importantPRs.some((item) => item.number === pr.number) || pr.isImportant;
                      return (
                        <tr key={pr.number} className={`border-b border-[#21262D]/80 last:border-0 ${important ? "bg-[#d29922]/10" : ""}`}>
                          <td className="px-3 py-2 font-mono text-[#79C0FF]">{important ? "⭐ " : ""}#{pr.number}</td>
                          <td className="px-3 py-2 text-[#E6EDF3]">
                            <a href={`${repository.url}/pull/${pr.number}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#79C0FF]">
                              <GitPullRequest className="h-3.5 w-3.5" />
                              {pr.title}
                            </a>
                          </td>
                          <td className="px-3 py-2 text-[#8B949E]">
                            <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" />{pr.author}</span>
                          </td>
                          <td className="px-3 py-2 text-[#8B949E]">{new Date(pr.createdAt).toLocaleDateString()}</td>
                          <td className="px-3 py-2">
                            <div className="flex flex-wrap gap-1">
                              {pr.labels.slice(0, 3).map((label) => (
                                <Badge key={`${pr.number}-${label}`} variant="secondary" className="bg-[#0D1117] text-[#8B949E]">
                                  {label}
                                </Badge>
                              ))}
                            </div>
                          </td>
                          <td className="px-3 py-2 text-[#8B949E]">{pr.state}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

        </Tabs>
      </CardContent>
    </Card>
  );
}
