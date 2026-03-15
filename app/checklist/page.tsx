import { redirect } from "next/navigation";
import { CheckSquare } from "lucide-react";

import { ChecklistPageClient } from "@/components/checklist/ChecklistPageClient";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ChecklistPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const repository = await prisma.repository.findFirst({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" }
  });

  return (
    <DashboardLayout user={session.user} connectedRepoName={repository?.fullName}>
      <div className="space-y-5 pb-20 md:pb-6">
        <div className="rounded-2xl border border-[#21262D] bg-[#0D1117] p-5">
          <h1 className="inline-flex items-center gap-2 font-syne text-3xl font-bold text-[#E6EDF3]">
            <CheckSquare className="h-5 w-5 text-[#2F81F7]" />
            Onboarding Checklist
          </h1>
          <p className="mt-1 text-sm text-[#8B949E]">Choose a role and track onboarding completion with measurable progress.</p>
        </div>

        <ChecklistPageClient repositoryId={repository?.id} defaultRole={session.user.role} />
      </div>
    </DashboardLayout>
  );
}
