"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LoaderCircle } from "lucide-react";

interface AuthFormProps {
  mode: "login" | "register";
}

interface AuthResponse {
  error?: string;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [demoBusy, setDemoBusy] = useState(false);
  const isRegister = mode === "register";
  const demoEnabled = process.env.NEXT_PUBLIC_DEMO_LOGIN_ENABLED === "true";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json()) as AuthResponse;
      if (!response.ok) {
        setError(result.error ?? "Unable to sign in. Please try again.");
        return;
      }
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function demoLogin() {
    setError("");
    setDemoBusy(true);
    try {
      const response = await fetch("/api/auth/demo", { method: "POST" });
      const result = (await response.json()) as AuthResponse;
      if (!response.ok) {
        setError(result.error ?? "Demo login is unavailable.");
        return;
      }
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setDemoBusy(false);
    }
  }

  return (
    <div>
      <form className="mt-7 space-y-4" onSubmit={submit}>
        {isRegister && (
          <label className="form-label">
            Full name
            <input className="form-input" name="name" type="text" autoComplete="name" placeholder="Alex Morgan" minLength={2} maxLength={80} required />
          </label>
        )}
        <label className="form-label">
          Email address
          <input className="form-input" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
        </label>
        <label className="form-label">
          Password
          <input className="form-input" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "At least 8 characters" : "Enter your password"} minLength={isRegister ? 8 : 1} maxLength={72} required />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button-primary w-full !py-3.5" type="submit" disabled={busy || demoBusy}>
          {busy ? <LoaderCircle className="animate-spin" size={17} /> : null}
          {busy ? "Please wait..." : isRegister ? "Create account" : "Log in"}
          {!busy && <ArrowRight size={17} />}
        </button>
      </form>

      {!isRegister && demoEnabled && (
        <div className="mt-5">
          <div className="relative flex items-center">
            <span className="h-px flex-1 bg-slate-200" />
            <span className="px-3 text-xs font-medium text-slate-400">or take a look around</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <button className="button-secondary mt-4 w-full !py-3.5" type="button" onClick={demoLogin} disabled={busy || demoBusy}>
            {demoBusy ? <LoaderCircle className="animate-spin" size={17} /> : null}
            {demoBusy ? "Opening demo..." : "Continue with demo account"}
          </button>
        </div>
      )}
    </div>
  );
}
