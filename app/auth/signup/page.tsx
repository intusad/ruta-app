"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSignup(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    if (!acceptTerms) {
      setError("You must accept the Terms to create an account.");
      setLoading(false);
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      setError(error.message);
    } else {
      setMessage(
        "Check your email inbox to confirm your account and finish signup."
      );
      setEmail("");
      setPassword("");
      setConfirm("");
      setAcceptTerms(false);
    }

    setLoading(false);
  }

  return (
    <div className="w-[420px] max-w-full mx-auto p-8 rounded-3xl bg-[#151515]/92 border border-[#262626] shadow-xl shadow-black/60 text-center flex flex-col gap-4 overflow-y-auto">

      {/* LOGO – klik vraća na početnu */}
      <Link href="/" className="mx-auto">
        <Image
          src="/rutalogo.svg"
          width={60}
          height={60}
          alt="RUTA Logo"
          className="object-contain mx-auto mb-1 hover:opacity-90 transition-opacity"
        />
      </Link>

      <p className="text-[11px] font-semibold tracking-[0.22em] text-[#cc2d2d] uppercase">
        Beta riders entry
      </p>

      <h1 className="text-xl font-semibold text-[#f5d86b]">
        Create your RUTA account
      </h1>

      <p className="text-xs text-slate-300 mb-2">
        One email, one password — and you’re ready to ride with the crew.
      </p>

      <form onSubmit={handleSignup} className="space-y-4 text-sm text-left">
        {/* Email */}
        <div>
          <label className="mb-1 block text-slate-200" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full rounded-xl border border-[#333] bg-[#111] px-3 py-2 text-sm text-slate-50 outline-none focus:border-[#f5d86b]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        {/* Password */}
        <div>
          <label className="mb-1 block text-slate-200" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              required
              className="w-full rounded-xl border border-[#333] bg-[#111] px-3 py-2 pr-20 text-sm text-slate-50 outline-none focus:border-[#f5d86b]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-300 hover:text-[#f5d86b]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {/* Confirm password */}
        <div>
          <label className="mb-1 block text-slate-200" htmlFor="confirm">
            Confirm password
          </label>
          <div className="relative">
            <input
              id="confirm"
              type={showConfirm ? "text" : "password"}
              required
              className="w-full rounded-xl border border-[#333] bg-[#111] px-3 py-2 pr-20 text-sm text-slate-50 outline-none focus:border-[#f5d86b]"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-slate-300 hover:text-[#f5d86b]"
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2 pt-1">
          <input
            id="terms"
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border border-[#444] bg-[#111] text-[#f5d86b] focus:ring-0"
          />
          <label htmlFor="terms" className="text-xs text-slate-300">
            I accept the{" "}
            <Link
              href="/rules"
              className="text-[#f5d86b] hover:text-[#ffe28a] underline underline-offset-2"
            >
              community rules
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="text-[#f5d86b] hover:text-[#ffe28a] underline underline-offset-2"
            >
              Terms of Use
            </Link>
            .
          </label>
        </div>

        {/* Poruke */}
        {error && (
          <p className="text-xs text-red-400 bg-red-950/40 border border-red-800/60 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        {message && (
          <p className="text-xs text-emerald-300 bg-emerald-950/30 border border-emerald-700/60 rounded-xl px-3 py-2">
            {message}
          </p>
        )}

        {/* Gumb */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full border border-[#cc2d2d] bg-[#151515] py-2 text-sm font-semibold text-[#f5d86b] hover:border-[#ff4545] hover:text-[#ffe28a] disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Start with the crew"}
        </button>

        <p className="text-[10px] text-slate-500 mt-2 text-center">
          By creating an account you agree to ride with respect — online and on
          the road.
        </p>
      </form>

      <p className="mt-2 text-xs text-slate-400">
        Already riding with us?{" "}
        <Link href="/auth/login" className="text-[#f5d86b] hover:text-[#ffe28a]">
          Log in
        </Link>
      </p>
    </div>
  );
}
