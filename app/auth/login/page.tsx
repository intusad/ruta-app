"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setError(error.message);
    else window.location.href = "/";

    setLoading(false);
  }

  return (
    <div className="relative z-10 w-[420px] h-[480px] mx-auto p-8 rounded-3xl bg-[#151515]/92 border border-[#262626] shadow-xl shadow-black/60 text-center flex flex-col overflow-y-auto">

      <p className="text-[11px] font-semibold tracking-[0.22em] text-[#cc2d2d] mb-2 uppercase">
        Welcome back
      </p>

      <h1 className="text-xl font-semibold text-[#f5d86b] mb-2">
        Log in to{" "}
        <a
          href="/"
          className="text-[#f5d86b] underline underline-offset-4 decoration-[#cc2d2d] hover:opacity-80"
        >
          RUTA
        </a>
      </h1>

      <p className="text-xs text-slate-300 mb-6">
        Continue with your crew, routes and stories.
      </p>

      <form onSubmit={handleLogin} className="space-y-4 text-sm flex-1">
        <div>
          <label className="mb-1 block text-slate-200">Email</label>
          <input
            type="email"
            required
            className="w-full rounded-xl border border-[#333] bg-[#111] px-3 py-2 text-sm text-slate-50 outline-none focus:border-[#f5d86b]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="mb-1 block text-slate-200">Password</label>
          <input
            type="password"
            required
            className="w-full rounded-xl border border-[#333] bg-[#111] px-3 py-2 text-sm text-slate-50 outline-none focus:border-[#f5d86b]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
          />
        </div>

        {error && (
          <p className="text-xs text-red-400 bg-red-950/40 border border-red-800/60 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full border border-[#cc2d2d] bg-[#151515] py-2 text-sm font-semibold text-slate-100 hover:border-[#ff4545] hover:text-white disabled:opacity-60"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-4 text-xs text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/auth/signup"
          className="text-[#f5d86b] hover:text-[#ffe28a]"
        >
          Start with the crew
        </Link>
      </p>
    </div>
  );
}
