"use client";

import { Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type AdminLoginClientProps = {
  isConfigured: boolean;
};

export function AdminLoginClient({ isConfigured }: AdminLoginClientProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [magicSent, setMagicSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isConfigured || busy) {
      return;
    }
    setBusy(true);
    setError(null);
    setMagicSent(false);

    try {
      const supabase = createBrowserSupabaseClient();
      if (mode === "magic") {
        const redirectTo = `${window.location.origin}/admin`;
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: redirectTo },
        });
        if (otpError) {
          setError(otpError.message);
          setBusy(false);
          return;
        }
        setMagicSent(true);
        setBusy(false);
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setBusy(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not reach authentication service.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border-2 border-ink bg-card p-6 shadow-truck sm:p-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-ink">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink">Foundation Team Login</h1>
            <p className="text-xs text-muted">Amar Swarup Foundation · Nagpur</p>
          </div>
        </div>

        {!isConfigured ? (
          <div className="mt-5 rounded-xl border border-warning/50 bg-gold/20 p-4 text-sm text-ink">
            Supabase environment variables are not configured yet. Follow{" "}
            <code className="font-mono text-xs">docs/SETUP.md</code> to connect your project and
            create your first admin account.
          </div>
        ) : null}

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-bg p-1">
          <button
            type="button"
            onClick={() => setMode("password")}
            className={`min-h-[40px] rounded-lg text-sm font-bold ${
              mode === "password" ? "bg-card text-ink shadow-card" : "text-muted"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => setMode("magic")}
            className={`min-h-[40px] rounded-lg text-sm font-bold ${
              mode === "magic" ? "bg-card text-ink shadow-card" : "text-muted"
            }`}
          >
            Email Magic Link
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error ? (
            <div
              role="alert"
              className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger"
            >
              {error}
            </div>
          ) : null}

          {magicSent ? (
            <div className="flex items-center gap-2 rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Magic link sent! Check your email on this device to sign in.</span>
            </div>
          ) : null}

          <label className="block text-sm font-bold text-ink">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
            />
          </label>

          {mode === "password" ? (
            <label className="block text-sm font-bold text-ink">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
              />
            </label>
          ) : null}

          <button
            type="submit"
            disabled={!isConfigured || busy}
            className="min-h-[48px] w-full rounded-xl border-2 border-ink bg-gold px-5 text-base font-bold text-ink disabled:opacity-50"
          >
            {busy ? "Please wait..." : mode === "password" ? "Sign In" : "Send Magic Link"}
          </button>
        </form>

        <div className="mt-5 text-center">
          <Link href="/en" className="text-sm font-semibold text-pink hover:underline">
            ← Back to Public Impact Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
