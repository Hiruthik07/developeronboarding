import Link from "next/link";
import {
  ArrowRight,
  CheckSquare,
  Cpu,
  Github,
  GitPullRequest,
  Map,
  PlayCircle,
  Star,
  Users,
  Zap,
  FileText
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Map,
    title: "Codebase Map",
    description: "Visualize architecture instantly with category-aware module mapping.",
    accent: "#2F81F7"
  },
  {
    icon: GitPullRequest,
    title: "PR Insights",
    description: "Highlight high-impact pull requests and inferred technical decisions.",
    accent: "#56D364"
  },
  {
    icon: CheckSquare,
    title: "Role Checklists",
    description: "Generate role-specific onboarding workflows for every contributor type.",
    accent: "#F78166"
  },
  {
    icon: FileText,
    title: "Module Summaries",
    description: "Help new hires understand purpose and ownership of major modules fast.",
    accent: "#7EE787"
  },
  {
    icon: Users,
    title: "Team Access",
    description: "Scale onboarding standards consistently across teams and repositories.",
    accent: "#79C0FF"
  },
  {
    icon: Zap,
    title: "GitHub Integration",
    description: "Connect repos and sync contributors, commits, PRs, and structure insights.",
    accent: "#D2A8FF"
  }
];

export default function LandingPage() {
  return (
    <div className="noise-overlay relative min-h-screen overflow-hidden bg-[#080C14] text-[#E6EDF3]">
      <div className="absolute inset-0 grid-bg" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-md bg-[#2F81F7]/20 text-[#2F81F7]">
            <Zap className="h-4 w-4" />
          </div>
          <span className="font-syne text-lg font-bold">DevOnboard</span>
        </div>
        <Link href="/auth/signin" className="text-sm text-[#8B949E] hover:text-[#E6EDF3]">
          Sign in
        </Link>
      </header>

      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-90px)] max-w-7xl items-center gap-10 px-6 pb-16 pt-10 lg:grid-cols-2">
        <div className="animate-fadeInUp">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#8B949E]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#56D364]" />
            ✦ Now in Beta — Free for teams
          </div>

          <h1 className="font-syne text-5xl font-extrabold leading-[1.04] md:text-7xl">
            Onboard developers
            <br />
            <span className="gradient-text">in minutes, not days</span>
          </h1>

          <p className="mt-6 max-w-[520px] text-xl font-light text-[#8B949E]">
            DevOnboard gives every new engineer architecture clarity, high-signal context, and guided tasks from day one.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="gradient-border glow-btn hover-lift h-12 rounded-xl bg-[#2F81F7] text-white">
              <Link href="/auth/signup">
                Start Onboarding Free <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="hover-lift h-12 rounded-xl border-[#21262D] bg-[#0D1117]/60 text-[#E6EDF3] hover:bg-[#161B22]"
            >
              <Link href="/auth/signin">
                <PlayCircle className="mr-2 h-4 w-4" /> View Demo
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[#8B949E]">
            <span>Trusted by 500+ engineering teams</span>
            <div className="flex -space-x-2">
              {["A", "B", "C", "D", "E"].map((letter, index) => (
                <span
                  key={letter}
                  className="grid h-7 w-7 place-items-center rounded-full border border-[#21262D] bg-[#161B22] text-xs"
                  style={{ zIndex: 5 - index }}
                >
                  {letter}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-[#E6EDF3]">
              <Star className="h-3.5 w-3.5 fill-[#56D364] text-[#56D364]" /> 4.9/5
            </span>
          </div>
        </div>

        <div className="animate-fadeInUp stagger-2">
          <div className="glass-card relative h-[420px] overflow-hidden rounded-2xl border border-white/10 p-5 shadow-glow-sm">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <p className="font-mono text-xs text-[#8B949E]">Codebase Map Preview</p>
              <span className="rounded-full border border-[#2F81F7]/40 bg-[#2F81F7]/15 px-2 py-1 font-mono text-[10px] text-[#79C0FF]">live</span>
            </div>

            <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 500 360" fill="none">
              <path d="M90 90 L210 70" stroke="#2F81F7" strokeOpacity="0.5" />
              <path d="M210 70 L330 120" stroke="#2F81F7" strokeOpacity="0.5" />
              <path d="M210 70 L220 190" stroke="#56D364" strokeOpacity="0.5" />
              <path d="M220 190 L370 230" stroke="#F78166" strokeOpacity="0.5" />
            </svg>

            <div className="absolute left-10 top-16 animate-pulse-glow rounded-lg border border-[#2F81F7]/30 bg-[#2F81F7]/15 px-3 py-2 text-xs">
              app/api
            </div>
            <div className="absolute left-44 top-10 animate-pulse-glow rounded-lg border border-[#56D364]/30 bg-[#56D364]/10 px-3 py-2 text-xs">
              auth
            </div>
            <div className="absolute right-20 top-20 animate-pulse-glow rounded-lg border border-[#79C0FF]/30 bg-[#79C0FF]/10 px-3 py-2 text-xs">
              components
            </div>
            <div className="absolute left-48 top-36 animate-pulse-glow rounded-lg border border-[#D2A8FF]/30 bg-[#D2A8FF]/10 px-3 py-2 text-xs">
              prisma
            </div>
            <div className="absolute right-14 top-52 animate-pulse-glow rounded-lg border border-[#F78166]/30 bg-[#F78166]/10 px-3 py-2 text-xs">
              lib/utils.ts
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#2F81F7]">Features</p>
        <h2 className="mt-3 max-w-2xl font-syne text-4xl font-bold leading-tight md:text-5xl">Everything a new developer needs</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="glass-card hover-lift animate-fadeInUp border-white/10 bg-white/[0.03] shadow-none hover:shadow-glow-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ backgroundColor: `${feature.accent}22`, color: feature.accent }}>
                  <feature.icon className="h-5 w-5" />
                </div>
                <CardTitle className="font-syne text-xl text-[#E6EDF3]">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#8B949E]">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <div className="relative grid gap-6 md:grid-cols-3">
          <div className="pointer-events-none absolute left-1/2 top-[29px] hidden h-px w-[70%] -translate-x-1/2 border-t border-dashed border-[#30363D] md:block" />
          {[
            { icon: Github, title: "Connect", description: "Link your repository securely with OAuth or token." },
            { icon: Cpu, title: "Analyze", description: "Generate structural maps, module summaries, and PR intelligence." },
            { icon: Users, title: "Onboard", description: "Run role-specific onboarding with measurable progress." }
          ].map((step, index) => (
            <div key={step.title} className="glass-card relative rounded-2xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full border border-[#2F81F7]/40 bg-[#2F81F7]/20 font-mono text-xs text-[#79C0FF]">
                  {index + 1}
                </div>
                <step.icon className="h-5 w-5 text-[#2F81F7]" />
              </div>
              <h3 className="font-syne text-xl">{step.title}</h3>
              <p className="mt-2 text-sm text-[#8B949E]">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20">
        <div className="gradient-border rounded-2xl p-[1px]">
          <div className="grid gap-4 rounded-2xl bg-[#0D1117] p-6 md:grid-cols-4">
            {[
              ["10x", "Faster Onboarding"],
              ["500+", "Teams"],
              ["50K+", "Developers"],
              ["4.9★", "Rating"]
            ].map(([value, label]) => (
              <div key={label} className="text-center md:text-left">
                <p className="font-mono text-3xl font-semibold text-[#E6EDF3]">{value}</p>
                <p className="mt-1 text-sm text-[#8B949E]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#21262D] bg-[#0D1117]/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-[#2F81F7]/20 text-[#2F81F7]">
              <Zap className="h-4 w-4" />
            </div>
            <span className="font-syne text-sm font-semibold">DevOnboard</span>
          </div>
          <nav className="flex items-center gap-4 text-sm text-[#8B949E]">
            <Link href="/auth/signin" className="hover:text-[#E6EDF3]">Product</Link>
            <Link href="/auth/signin" className="hover:text-[#E6EDF3]">Docs</Link>
            <Link href="/auth/signin" className="hover:text-[#E6EDF3]">Security</Link>
          </nav>
          <div className="flex items-center gap-4 text-[#8B949E]">
            <span className="text-xs">Built for developers, by developers</span>
            <Github className="h-4 w-4" />
          </div>
        </div>
      </footer>
    </div>
  );
}
