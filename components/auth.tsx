"use client";
import Link from "next/link";
import { useState } from "react";
import { browser } from "@/lib/supabase/client";
import { Logo, Face } from "./art";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: ["Sign in to your workspace", "Log in"], signup: ["Create your workspace", "Create account"],
  forgot: ["Reset your password", "Send reset link"], reset: ["Choose a new password", "Save password"],
} as const;

export function AuthForm({ mode }: { mode: Mode }) {
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || ""), password = String(f.get("password") || "");
    setBusy(true); setMsg(null);
    const wanted = new URLSearchParams(location.search).get("next");
    const next = wanted?.startsWith("/app") || wanted?.startsWith("/checkout?plan=") ? wanted : "/app";
    try {
    const db = browser();
    const callback = (next: string) => `${location.origin}/auth/callback?next=${next}`;
    if (mode === "login") {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) setMsg({ text: error.message, bad: true });
      else {
        location.assign(next);
      }
    } else if (mode === "signup") {
      const { data, error } = await db.auth.signUp({ email, password, options: { data: { company: f.get("company") }, emailRedirectTo: callback(encodeURIComponent(next)) } });
      if (error) setMsg({ text: error.message, bad: true });
      else if (data.session) location.assign(next);
      else setMsg({ text: "Check your inbox to confirm your email address." });
    } else if (mode === "forgot") {
      const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: callback("/reset-password") });
      setMsg(error ? { text: error.message, bad: true } : { text: "If an account exists for that address, a reset link is on its way." });
    } else {
      const { error } = await db.auth.updateUser({ password });
      if (error) setMsg({ text: error.message, bad: true }); else location.assign("/app");
    }
    } catch { setMsg({ text: "The connection failed. Please try again.", bad: true }); }
    setBusy(false);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        <Link href="/"><Logo dark/></Link>
        <form onSubmit={submit} className="m-auto w-full max-w-sm space-y-4 py-10" action="#" method="post">
          <h1 className="text-4xl">{copy[mode][0]}</h1>
          {mode === "signup" && <label className="block"><span className="label">Company name</span><input className="input" name="company" required maxLength={120}/></label>}
          {mode !== "reset" && <label className="block"><span className="label">Email</span><input className="input" type="email" name="email" autoComplete="email" required/></label>}
          {mode !== "forgot" && <label className="block"><span className="label">{mode === "reset" ? "New password" : "Password"}</span><input className="input" type="password" name="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required/></label>}
          {msg && <p role="alert" className={`text-sm ${msg.bad ? "text-red-700" : "text-leaf"}`}>{msg.text}</p>}
          <button className="btn btn-brand w-full" disabled={busy}>{busy ? "Please wait…" : copy[mode][1]}</button>
          <div className="flex justify-between text-sm text-muted">
            {mode === "login" ? <><Link href="/forgot-password">Forgot password?</Link><Link href="/signup">Create an account</Link></> : <Link href="/login">Back to log in</Link>}
          </div>
          {mode === "signup" && <p className="text-xs text-muted">By creating an account you agree to the <Link className="underline" href="/legal/terms">terms</Link> and <Link className="underline" href="/legal/privacy">privacy policy</Link>.</p>}
        </form>
      </div>
      <div className="purple hidden flex-col items-center justify-end overflow-hidden lg:flex">
        <p className="display max-w-sm pb-10 text-center text-4xl">AI that turns market data into revenue decisions.</p>
        <div className="flex"><Face who="nova" className="h-56 xl:h-80"/><Face who="miles" className="h-56 xl:h-80"/></div>
      </div>
    </div>
  );
}
