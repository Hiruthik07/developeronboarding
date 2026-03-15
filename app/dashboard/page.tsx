import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, CheckCircle2, Clock3, GitBranch } from "lucide-react";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { OverviewCards } from "@/components/dashboard/OverviewCards";
import { PRInsightsList } from "@/components/dashboard/PRInsightsList";
import { DecisionHighlights } from "@/components/dashboard/DecisionHighlights";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { extractDecisions } from "@/lib/pr-insights";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const repositories = await prisma.repository.findMany({
    where: { userId: session.user.id },
    include: { pullRequests: true, moduleSummaries: true, checklists: { include: { items: true } } },
    orderBy: { updatedAt: "desc" }
  });

  const openPRs = repositories.reduce((acc, repo) => acc + repo.pullRequests.filter((pr) => pr.state === "open").length, 0);
  const modules = repositories.reduce((acc, repo) => acc + repo.moduleSummaries.length, 0);

  const allChecklistItems = repositories.flatMap((repo) => repo.checklists.flatMap((checklist) => checklist.items));
  const checklistCompleted = allChecklistItems.filter((item) => item.completed).length;
  const checklistProgress = allChecklistItems.length > 0 ? Math.round((checklistCompleted / allChecklistItems.length) * 100) : 0;

  const importantPRs = repositories
    .flatMap((repo) => repo.pullRequests)
    .filter((pr) => pr.isImportant)
    .slice(0, 8)
    .map((pr) => ({
      number: pr.number,
      title: pr.title,
      body: pr.body,
      state: pr.state,
      author: pr.author,
      labels: JSON.parse(pr.labels) as string[],
      createdAt: pr.createdAt.toISOString(),
      mergedAt: pr.mergedAt?.toISOString() ?? null,
      importanceReason: ["Persisted as important"]
    }));

  const decisions = extractDecisions(importantPRs, "", []).slice(0, 6);
  const activeRepo = repositories[0]?.fullName ?? null;

  return (
    <DashboardLayout user={session.user} connectedRepoName={activeRepo}>
      <div className="space-y-6 pb-20 md:pb-6">
        <div className="animate-fadeInUp rounded-2xl border border-[#21262D] bg-[#0D1117] p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-syne text-3xl font-bold">Good morning, {session.user.name ?? "Developer"} 👋</h1>
              <p className="mt-1 text-sm text-[#8B949E]">Here&apos;s your onboarding overview</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#21262D] bg-[#161B22] px-3 py-1 text-xs text-[#8B949E]">
              <Clock3 className="h-3.5 w-3.5" /> Last analyzed {repositories[0]?.updatedAt.toLocaleString() ?? "N/A"}
            </span>
          </div>
        </div>

        <OverviewCards stats={{ repos: repositories.length, openPRs, checklistProgress, modules }} />

        <div className="grid gap-6 xl:grid-cols-5">
          <div className="space-y-6 xl:col-span-3">
            <Card className="border-[#21262D] bg-[#0D1117]">
              <CardHeader>
                <CardTitle className="font-syne text-xl text-[#E6EDF3]">Recent Repositories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="border-b border-[#21262D] text-left text-[#8B949E]">
                      <tr>
                        <th className="py-2">Repository</th>
                        <th className="py-2">Language</th>
                        <th className="py-2">Stars</th>
                        <th className="py-2">Last analyzed</th>
                        <th className="py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {repositories.map((repo) => (
                        <tr key={repo.id} className="border-b border-[#21262D]/80 last:border-0">
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#161B22] text-xs">{repo.name[0]?.toUpperCase()}</span>
                              <span className="font-medium text-[#E6EDF3]">{repo.fullName}</span>
                            </div>
                          </td>
                          <td className="py-3">
                            <span className="rounded-full border border-[#21262D] bg-[#161B22] px-2 py-0.5 text-xs text-[#8B949E]">{repo.language ?? "-"}</span>
                          </td>
                          <td className="py-3 font-mono text-[#E6EDF3]">{repo.stars}</td>
                          <td className="py-3 text-[#8B949E]">{repo.updatedAt.toLocaleDateString()}</td>
                          <td className="py-3">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#56D364]/40 bg-[#56D364]/15 px-2 py-0.5 text-xs text-[#7ee787]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#56D364]" /> Active
                            </span>
                          </td>
                        </tr>
                      ))}
                      {repositories.length === 0 ? (
                        <tr>
                          <td className="py-6 text-[#8B949E]" colSpan={5}>No repositories yet.</td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#21262D] bg-[#0D1117]">
              <CardHeader>
                <CardTitle className="font-syne text-xl text-[#E6EDF3]">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  `${openPRs} pull requests currently open across connected repositories`,
                  `${modules} modules mapped and indexed for onboarding`,
                  `${importantPRs.length} important PRs flagged for review`
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-lg border border-[#21262D] bg-[#161B22]/70 p-3">
                    <Activity className="mt-0.5 h-4 w-4 text-[#2F81F7]" />
                    <p className="text-sm text-[#8B949E]">{item}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 xl:col-span-2">
            <Card className="border-[#21262D] bg-[#0D1117]">
              <CardHeader>
                <CardTitle className="font-syne text-xl text-[#E6EDF3]">Onboarding Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex justify-center">
                  <div className="relative grid h-40 w-40 place-items-center">
                    <svg viewBox="0 0 120 120" className="h-40 w-40 -rotate-90">
                      <circle cx="60" cy="60" r="48" stroke="#21262D" strokeWidth="10" fill="none" />
                      <circle
                        cx="60"
                        cy="60"
                        r="48"
                        stroke="#2F81F7"
                        strokeWidth="10"
                        fill="none"
                        strokeDasharray={301.59}
                        strokeDashoffset={301.59 - (301.59 * checklistProgress) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute font-mono text-3xl font-semibold">{checklistProgress}%</span>
                  </div>
                </div>
                <p className="text-center text-sm text-[#8B949E]">{checklistCompleted} completed items</p>
                <div className="mt-4 flex justify-center">
                  <Button asChild className="bg-[#2F81F7] hover:bg-[#1f6feb]"><Link href="/checklist">Continue</Link></Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#21262D] bg-[#0D1117]">
              <CardHeader>
                <CardTitle className="font-syne text-xl text-[#E6EDF3]">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="outline" className="h-auto w-full justify-start border-[#21262D] bg-[#161B22] p-3 text-left text-[#E6EDF3] hover:bg-[#1b2230]">
                  <Link href="/repo" className="flex items-start gap-3">
                    <GitBranch className="mt-0.5 h-4 w-4 text-[#2F81F7]" />
                    <span><span className="block text-sm font-medium">Connect Repo</span><span className="text-xs text-[#8B949E]">Link GitHub repository and sync metadata</span></span>
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-auto w-full justify-start border-[#21262D] bg-[#161B22] p-3 text-left text-[#E6EDF3] hover:bg-[#1b2230]">
                  <Link href="/map" className="flex items-start gap-3">
                    <Activity className="mt-0.5 h-4 w-4 text-[#56D364]" />
                    <span><span className="block text-sm font-medium">View Map</span><span className="text-xs text-[#8B949E]">Explore architecture visually</span></span>
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-auto w-full justify-start border-[#21262D] bg-[#161B22] p-3 text-left text-[#E6EDF3] hover:bg-[#1b2230]">
                  <Link href="/checklist" className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#d29922]" />
                    <span><span className="block text-sm font-medium">Generate Checklist</span><span className="text-xs text-[#8B949E]">Create role-specific onboarding tasks</span></span>
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <PRInsightsList prs={importantPRs} />
        <DecisionHighlights decisions={decisions} />
      </div>
    </DashboardLayout>
  );
}
