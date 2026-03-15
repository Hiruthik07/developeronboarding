"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#F78166]/35 bg-[#2d1715] p-8 text-center">
      <AlertTriangle className="mb-3 h-8 w-8 text-[#F78166]" />
      <p className="text-sm font-medium text-[#f2a391]">{message}</p>
      {onRetry ? (
        <Button className="mt-4 bg-[#F78166] text-black hover:bg-[#f69a83]" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
