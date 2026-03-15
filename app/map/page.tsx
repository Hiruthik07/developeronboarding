import { redirect } from "next/navigation";
import { Network } from "lucide-react";
import Link from "next/link";

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MapPageClient } from "@/components/map/MapPageClient";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function MapPage({ searchParams }: { searchParams?: { repoId?: string } }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const repositories = await prisma.repository.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" }
  });

  const repository =
    repositories.find((repo) => repo.id === searchParams?.repoId) ||
    repositories[0] ||
    null;

  return (
    <DashboardLayout user={session.user} connectedRepoName={repository?.fullName}>
      <div className="-m-4 md:-m-6">
        <div className="flex h-[calc(100vh-56px)] flex-col bg-[#080C14]">
          <div className="border-b border-[#21262D] bg-[#0D1117] px-5 py-3">
            <div className="flex items-center justify-between">
              <h1 className="inline-flex items-center gap-2 font-syne text-2xl font-bold text-[#E6EDF3]">
                <Network className="h-5 w-5 text-[#2F81F7]" />
                Codebase Map
              </h1>
              <span className="rounded-full border border-[#21262D] bg-[#161B22] px-3 py-1 text-xs text-[#8B949E]">
                {repository?.updatedAt.toLocaleString() ?? "No repository"}
              </span>
            </div>
            {repositories.length > 1 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {repositories.map((repo) => (
                  <Button key={repo.id} asChild variant="outline" className={`border-[#21262D] bg-[#161B22] text-[#E6EDF3] hover:bg-[#1b2230] ${repo.id === repository?.id ? "ring-1 ring-[#2F81F7]" : ""}`}>
                    <Link href={`/map?repoId=${repo.id}`}>{repo.fullName}</Link>
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="flex-1 p-3">
            {repository ? (
              <MapPageClient repositoryId={repository.id} />
            ) : (
              <EmptyState
                title="No repository connected"
                description="Connect a repository on the Repo page, then return here to view a real codebase map."
              />
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
