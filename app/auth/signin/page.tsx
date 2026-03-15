"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { Check, Eye, EyeOff, Github, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@devonboard.com");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false
    });

    setLoading(false);
    if (result?.error) {
      setError("Invalid credentials");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-[#E6EDF3]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="noise-overlay hidden bg-gradient-to-br from-[#0D1117] via-[#0A1221] to-[#0D1117] p-10 lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="mb-8 inline-flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-md bg-[#2F81F7]/20 text-[#2F81F7]">
                <Zap className="h-4 w-4" />
              </div>
              <span className="font-syne text-lg font-bold">DevOnboard</span>
            </div>
            <h1 className="max-w-md font-syne text-4xl font-bold leading-tight">Welcome back to your engineering control center.</h1>
            <ul className="mt-8 space-y-4 text-sm text-[#8B949E]">
              {[
                "Visualize architecture and onboarding progress in one place",
                "Extract high-impact PR decisions instantly",
                "Generate role-based onboarding plans in seconds"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#56D364]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-[#484F58]">Built for high-performance engineering teams.</p>
        </div>

        <div className="grid place-items-center p-5 sm:p-10">
          <Card className="w-full max-w-md border-[#21262D] bg-[#0D1117] text-[#E6EDF3]">
            <CardHeader>
              <CardTitle className="font-syne text-3xl">Welcome back</CardTitle>
              <p className="text-sm text-[#8B949E]">Sign in to continue onboarding your team.</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Email</span>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 border-[#21262D] bg-[#161B22] text-[#E6EDF3]"
                  />
                </label>

                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Password</span>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 border-[#21262D] bg-[#161B22] pr-10 text-[#E6EDF3]"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E]"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </label>

                {error ? <p className="text-sm text-[#F78166]">{error}</p> : null}

                <Button className="h-11 w-full bg-[#2F81F7] hover:bg-[#1f6feb]" type="submit" disabled={loading}>
                  {loading ? (
                    <span className="inline-flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" /> Signing in...
                    </span>
                  ) : (
                    "Sign in"
                  )}
                </Button>

                <div className="relative py-1 text-center text-xs text-[#8B949E]">
                  <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#21262D]" />
                  <span className="relative bg-[#0D1117] px-2">or continue with</span>
                </div>

                <Button
                  type="button"
                  className="h-11 w-full border-[#21262D] bg-[#161B22] text-[#E6EDF3] hover:bg-[#1b2230]"
                  variant="outline"
                  onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                >
                  <Github className="mr-2 h-4 w-4" /> Continue with GitHub
                </Button>

                <p className="text-center text-sm text-[#8B949E]">
                  Don&apos;t have an account? <Link className="text-[#2F81F7]" href="/auth/signup">Sign up</Link>
                </p>

                <div className="rounded-md border border-[#21262D] bg-[#161B22] p-3 text-xs text-[#8B949E]">
                  Demo: <span className="font-mono text-[#E6EDF3]">demo@devonboard.com / demo123</span>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
