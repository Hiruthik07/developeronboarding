"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronDown, ChevronRight, Search, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/repo": "Repository",
  "/map": "Codebase Map",
  "/checklist": "Checklist"
};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const title = pageTitles[pathname] ?? "DevOnboard";

  return (
    <header className="sticky top-0 z-20 hidden h-14 items-center border-b border-[#21262D] bg-[#0D1117]/95 px-6 backdrop-blur-xl md:flex">
      <div className="flex min-w-[200px] items-center text-xs text-[#8B949E]">
        <Link href="/dashboard" className="hover:text-[#E6EDF3]">
            Home
          </Link>
          <ChevronRight className="mx-1 h-3 w-3" />
        <span className="text-[#E6EDF3]">{title}</span>
      </div>

      <div className="mx-6 flex flex-1 items-center justify-center">
        <button
          className="group flex h-9 w-full max-w-md items-center justify-between rounded-xl border border-[#21262D] bg-[#161B22] px-3 text-left text-sm text-[#8B949E] hover:border-[#2F81F7]/60"
          onClick={() => router.refresh()}
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-4 w-4" />
            Search modules, PRs, files...
          </span>
          <span className="rounded border border-[#30363D] px-1.5 py-0.5 font-mono text-[11px] text-[#8B949E]">⌘K</span>
        </button>
      </div>

      <div className="flex min-w-[290px] items-center justify-end gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="relative text-[#8B949E] hover:bg-[#161B22] hover:text-[#E6EDF3]"
          onClick={() => router.refresh()}
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#F78166]" />
        </Button>

        <div className="w-44">
          <Select defaultValue="active-repo">
            <SelectTrigger className="h-9 border-[#21262D] bg-[#161B22] text-[#E6EDF3]">
              <SelectValue placeholder="Select repo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active-repo">Active repository</SelectItem>
              <SelectItem value="no-repo">No repo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <button
            className="flex items-center gap-2 rounded-lg border border-[#21262D] bg-[#161B22] px-2 py-1.5"
            onClick={() => setOpenUserMenu((prev: boolean) => !prev)}
          >
            <Avatar className="h-7 w-7">
              <AvatarImage src="" />
              <AvatarFallback>DU</AvatarFallback>
            </Avatar>
            <ChevronDown className="h-3.5 w-3.5 text-[#8B949E]" />
          </button>

          {openUserMenu ? (
            <div className="absolute right-0 top-11 z-30 w-40 rounded-lg border border-[#21262D] bg-[#161B22] p-1">
              <button
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#E6EDF3] hover:bg-[#0D1117]"
                onClick={() => signOut({ callbackUrl: "/auth/signin" })}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
