"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function SignInInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error: authErr } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (authErr) {
      setError(authErr.message);
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  async function handleGoogleSignIn() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          callbackUrl
        )}`,
      },
    });
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="pp-card rounded-[2rem] p-8 space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-bold uppercase text-blue-600">
            JOIN 50,000+ STUDENTS
          </span>
          <h1 className="text-2xl font-extrabold">Sign in to PrüfungsPilot</h1>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full rounded-full border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 py-2.5 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-zinc-800"
        >
          Continue with Google
        </button>

        <div className="relative text-center text-xs text-slate-400">
          <span className="bg-white dark:bg-zinc-900 px-3 relative z-10">or email</span>
          <div className="absolute inset-x-0 top-1/2 border-t border-slate-200 dark:border-zinc-800" />
        </div>

        <form onSubmit={handleEmailSignIn} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Email address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-semibold">Password</label>
              <Link href="/auth/forgot-password" className="text-xs text-blue-600 hover:underline">
                Forgot?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm"
            />
          </div>
          {error && <p className="text-xs text-rose-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500">
          New to PrüfungsPilot?{" "}
          <Link href="/auth/signup" className="font-bold text-blue-600 hover:underline">
            Start for free
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading...</div>}>
      <SignInInner />
    </Suspense>
  );
}
