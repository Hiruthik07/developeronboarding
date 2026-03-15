import Link from "next/link";
import { redirect } from "next/navigation";
import { Github, Repeat2, Sparkles } from "lucide-react";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { RepoConnectForm } from "@/components/repo/RepoConnectForm";
import { RepoOverview } from "@/components/repo/RepoOverview";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";

type RepoPageProps = {
  searchParams?: {
    repoId?: string;
  };
};

export default async function RepoPage({ searchParams }: RepoPageProps) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const repositories = await prisma.repository.findMany({
    where: { userId: session.user.id },
    include: { analysisResult: true, moduleSummaries: true },
    orderBy: { updatedAt: "desc" }
  });

  const activeRepository =
    repositories.find((repo) => repo.id === searchParams?.repoId) ||
    repositories[0] ||
    null;

  const analysisResult = activeRepository?.analysisResult
    ? {
        nodes: safeJsonParse(activeRepository.analysisResult.nodes, []),
        edges: safeJsonParse(activeRepository.analysisResult.edges, []),
        summaries: (activeRepository.moduleSummaries ?? []).map((item) => ({
          path: item.path,
          summary: item.summary,
          category: item.category ?? "Core",
          importance: item.importance
        })),
        decisions: safeJsonParse(activeRepository.analysisResult.decisions, []),
        structure: safeJsonParse(activeRepository.analysisResult.structure, {
          name: "root",
          path: "",
          type: "folder" as const,
          children: []
        }),
        stats: {
          totalFiles: 0,
          totalFolders: 0,
          languages: {},
          mainCategory: "Core"
        },
        readmeSummary: ""
      }
    : null;

  return (
    <DashboardLayout user={session.user} connectedRepoName={activeRepository?.fullName}>
      <div className="space-y-5 pb-20 md:pb-6">
        <div className="gradient-border rounded-2xl p-[1px]">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0D1117] p-5">
            <div>
              <h1 className="font-syne text-3xl font-bold text-[#E6EDF3]">Repository Intelligence</h1>
              <p className="mt-1 text-sm text-[#8B949E]">Connect, analyze, and explore your project foundations.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#21262D] bg-[#161B22] px-3 py-1 text-xs text-[#8B949E]">
                <Github className="h-3.5 w-3.5 text-[#2F81F7]" />
                {activeRepository?.fullName ?? "No repository connected"}
              </div>
              {repositories.length > 1 ? (
                <Button asChild variant="outline" className="border-[#21262D] bg-[#161B22] text-[#E6EDF3] hover:bg-[#1b2230]">
                  <a href="#repo-list" className="inline-flex items-center gap-2">
                    <Repeat2 className="h-4 w-4" />
                    Switch Repository
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        {repositories.length > 1 ? (
          <div id="repo-list" className="rounded-2xl border border-[#21262D] bg-[#0D1117] p-4">
            <p className="mb-3 text-xs uppercase tracking-wider text-[#8B949E]">Connected Repositories</p>
            <div className="flex flex-wrap gap-2">
              {repositories.map((repo) => (
                <Button
                  key={repo.id}
                  asChild
                  variant="outline"
                  className={`border-[#21262D] bg-[#161B22] text-[#E6EDF3] hover:bg-[#1b2230] ${activeRepository?.id === repo.id ? "ring-1 ring-[#2F81F7]" : ""}`}
                >
                  <Link href={`/repo?repoId=${repo.id}`}>{repo.fullName}</Link>
                </Button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="glass-card rounded-2xl p-4 sm:p-5">
          <div className="mb-4 inline-flex items-center gap-2 text-sm text-[#8B949E]">
            <Sparkles className="h-4 w-4 text-[#56D364]" />
            Auto-insights include PR importance, architecture summary, and codebase topology.
          </div>

          {!activeRepository ? (
            <RepoConnectForm />
          ) : analysisResult ? (
            <RepoOverview
              repository={{
                id: activeRepository.id,
                owner: activeRepository.owner,
                name: activeRepository.name,
                fullName: activeRepository.fullName,
                description: activeRepository.description,
                stars: activeRepository.stars,
                forks: activeRepository.forks,
                language: activeRepository.language,
                url: activeRepository.url
              }}
              analysis={analysisResult}
            />
          ) : (
            <div className="space-y-4">
              <RepoConnectForm />
              <EmptyState
                title="Repository connected"
                description="Run analysis from the connect form to populate complete repository insights."
              />
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
