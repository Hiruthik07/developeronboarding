"use client";

export function LoadingSpinner({ label = "Loading...", skeleton = false }: { label?: string; skeleton?: boolean }) {
  if (skeleton) {
    return (
      <div className="space-y-3">
        <div className="skeleton h-10 rounded-lg" />
        <div className="skeleton h-20 rounded-lg" />
        <div className="skeleton h-20 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 text-[#8B949E]">
      <span className="relative inline-flex h-6 w-6 items-center justify-center">
        <span className="absolute h-6 w-6 animate-spin rounded-full border-2 border-[#2F81F7]/30 border-t-[#2F81F7]" />
        <span className="absolute h-3 w-3 animate-spin rounded-full border-2 border-[#56D364]/40 border-b-[#56D364]" />
      </span>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
