"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const supabase = createClient();
    const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
    });
    if (resetErr) setError(resetErr.message);
    else setSent(true);
  }

  return (
    <div className="max-w-md mx-auto px-4 py-14">
      <div className="pp-card rounded-[2rem] p-8 space-y-5">
        <h1 className="text-2xl font-extrabold">Reset Your Password</h1>
        {sent ? (
          <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
            Password reset link sent to {email}. Check your inbox.
          </p>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your account email"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#060913] px-3.5 py-2.5 text-sm"
            />
            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 py-2.5 text-sm font-bold"
            >
              Send Reset Link
            </button>
          </form>
        )}
        <Link href="/auth/signin" className="block text-center text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}
