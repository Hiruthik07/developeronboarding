"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Eye, EyeOff, ShieldCheck, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("Demo User");
  const [email, setEmail] = useState("demo@devonboard.com");
  const [password, setPassword] = useState("demo123");
  const [confirmPassword, setConfirmPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const strength =
    password.length > 10 && /[A-Z]/.test(password) && /\d/.test(password)
      ? "strong"
      : password.length >= 7
        ? "medium"
        : "weak";

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agree) {
      setError("You must accept the terms.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error || "Registration failed");
      }

      router.push("/auth/signin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-[#E6EDF3]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="grid place-items-center p-5 sm:p-10">
          <Card className="w-full max-w-md border-[#21262D] bg-[#0D1117] text-[#E6EDF3]">
            <CardHeader>
              <CardTitle className="font-syne text-3xl">Create your account</CardTitle>
              <p className="text-sm text-[#8B949E]">Start onboarding your team with precision.</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4">
                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Name</span>
                  <Input value={name} onChange={(e) => setName(e.target.value)} required className="h-11 border-[#21262D] bg-[#161B22] text-[#E6EDF3]" />
                </label>

                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Email</span>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11 border-[#21262D] bg-[#161B22] text-[#E6EDF3]" />
                </label>

                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Password</span>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="h-11 border-[#21262D] bg-[#161B22] pr-10 text-[#E6EDF3]"
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E]" onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </label>

                <div className="space-y-1">
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#21262D]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: strength === "strong" ? "100%" : strength === "medium" ? "65%" : "35%",
                        backgroundColor: strength === "strong" ? "#56D364" : strength === "medium" ? "#d29922" : "#F78166"
                      }}
                    />
                  </div>
                  <p className="text-xs text-[#8B949E]">Password strength: {strength}</p>
                </div>

                <label className="relative block">
                  <span className="absolute -top-2 left-3 rounded bg-[#0D1117] px-1 text-[11px] text-[#8B949E]">Confirm Password</span>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="h-11 border-[#21262D] bg-[#161B22] text-[#E6EDF3]"
                  />
                </label>

                <label className="flex items-start gap-2 text-sm text-[#8B949E]">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5" />
                  I agree to the terms and privacy policy.
                </label>

                {error ? <p className="text-sm text-[#F78166]">{error}</p> : null}
                <Button className="h-11 w-full bg-[#2F81F7] hover:bg-[#1f6feb]" type="submit" disabled={loading}>
                  {loading ? "Creating account..." : "Create account"}
                </Button>

                <p className="text-center text-sm text-[#8B949E]">
                  Already have an account? <Link className="text-[#2F81F7]" href="/auth/signin">Sign in</Link>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="noise-overlay hidden bg-gradient-to-bl from-[#0D1117] via-[#0A1221] to-[#0D1117] p-10 lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="mb-8 inline-flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-md bg-[#2F81F7]/20 text-[#2F81F7]">
                <Zap className="h-4 w-4" />
              </div>
              <span className="font-syne text-lg font-bold">DevOnboard</span>
            </div>
            <h2 className="max-w-md font-syne text-4xl font-bold">Build onboarding systems your team will actually use.</h2>
            <ul className="mt-8 space-y-4 text-sm text-[#8B949E]">
              {[
                "Project context from repo structure + PR history",
                "Role-specific paths for frontend, backend, fullstack, and QA",
                "Progress tracking with actionable milestones"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 text-[#56D364]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#8B949E]">
            <ShieldCheck className="h-4 w-4 text-[#56D364]" /> Secure auth with GitHub OAuth + credentials
          </div>
        </div>
      </div>
    </div>
  );
}
