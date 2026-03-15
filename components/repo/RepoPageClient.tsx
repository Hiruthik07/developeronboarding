"use client";

import { useEffect, useState } from "react";
import type { CommitItem, ContributorItem, PRItem, RepoDetails } from "@/types";
import { RepoConnectForm } from "@/components/repo/RepoConnectForm";
import { RepoOverview } from "@/components/repo/RepoOverview";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { summarizeReadme } from "@/lib/summarizer";

interface RepoBundle {
  repositoryId: string;
  details: RepoDetails;
  contributors: ContributorItem[];
  commits: CommitItem[];
  prs: PRItem[];
  readme: string;
}

export function RepoPageClient({ initialRepositoryId, initialBundle }: { initialRepositoryId?: string; initialBundle?: RepoBundle | null }) {
  const [repositoryId, setRepositoryId] = useState<string | null>(initialRepositoryId ?? null);
  const [bundle, setBundle] = useState<RepoBundle | null>(initialBundle ?? null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!repositoryId) return;

    const load = async () => {
      setLoading(true);
      try {
        const [prsResponse] = await Promise.all([
          fetch(`/api/repo/prs?repositoryId=${repositoryId}`),
          fetch(`/api/repo/analyze`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ repositoryId })
          })
        ]);

        if (!prsResponse.ok) throw new Error("Failed to refresh repository insights");

        if (!bundle) {
          const connect = await fetch(`/api/map?repositoryId=${repositoryId}`);
          if (!connect.ok) throw new Error("Failed to load repository map");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [repositoryId]);

  return (
    <div className="space-y-6">
      <RepoConnectForm
        onConnected={(id) => {
          setRepositoryId(id);
          setBundle(null);
        }}
      />

      {loading ? <LoadingSpinner label="Syncing repository insights..." /> : null}

      {bundle ? (
        <RepoOverview
          repo={bundle.details}
          contributors={bundle.contributors}
          commits={bundle.commits}
          prs={bundle.prs}
          readmeSummary={summarizeReadme(bundle.readme)}
        />
      ) : repositoryId ? (
        <EmptyState
          title="Repository connected"
          description="Run analysis and PR sync from the dashboard to populate full repository overview details."
        />
      ) : (
        <EmptyState title="No repository connected" description="Connect your first GitHub repository to start onboarding analysis." />
      )}
    </div>
  );
}
