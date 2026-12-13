"use client";
import { Icon } from "@/components/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { browser } from "@/lib/supabase/client";
import { Logo } from "../art";

export type Org = { id: string; name: string; website: string; product_description: string; ideal_customer: string; tone: string; qualification_rules: string; booking_link: string; widget_key: string; widget_greeting: string };
const Ctx = createContext<{ org: Org; email: string; reload: () => Promise<void> } | null>(null);
export const useOrg = () => useContext(Ctx)!;

const nav = [["Overview","/app"],["Leads","/app/leads"],["Campaigns","/app/campaigns"],["Messages","/app/messages"],["Conversations","/app/conversations"],["Visitors","/app/visitors"],["Meetings","/app/meetings"],["Call desk","/app/calls"],["Ad studio","/app/ads"],["Knowledge","/app/knowledge"],["Analytics","/app/analytics"],["Billing","/app/billing"],["Settings","/app/settings"]];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [org, setOrg] = useState<Org | null>(null);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [alerts, setAlerts] = useState<[string, string][]>([]);

  const reload = useCallback(async () => {
    const db = browser();
    const { data, error } = await db.from("organizations").select("*").limit(1).single();
    if (error) return setError("Your workspace could not be loaded. Please refresh the page.");
    setOrg(data);
    setEmail((await db.auth.getUser()).data.user?.email ?? "");
  }, []);
  useEffect(() => { reload(); }, [reload]);
  useEffect(() => {
    setOpen(false);
    const db = browser();
    const since = new Date(Date.now() - 7 * 864e5).toISOString();
    Promise.all([
      db.from("conversations").select("id", { count: "exact", head: true }).eq("qualified", true).gte("updated_at", since),
      db.from("messages").select("id", { count: "exact", head: true }).eq("status", "draft"),
      db.from("meetings").select("id", { count: "exact", head: true }).eq("status", "scheduled").gte("starts_at", new Date().toISOString()),
    ]).then(([c, m, t]) => setAlerts([
      ...(c.count ? [[`${c.count} qualified chat(s) this week`, "/app/conversations"] as [string, string]] : []),
      ...(m.count ? [[`${m.count} draft(s) awaiting review`, "/app/messages"] as [string, string]] : []),
      ...(t.count ? [[`${t.count} upcoming meeting(s)`, "/app/meetings"] as [string, string]] : []),
    ]));
  }, [path]);

  const logout = async () => { await browser().auth.signOut(); location.assign("/"); };
  const current = nav.filter(([, h]) => path === h || (h !== "/app" && path.startsWith(h))).pop()?.[0] ?? "Overview";

  return (
    <div className="min-h-screen lg:flex">
      <aside className={`${open ? "fixed inset-0 z-40 overflow-y-auto" : "hidden"} w-full shrink-0 border-r border-line bg-white p-4 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:overflow-y-auto`}>
        <div className="flex items-center justify-between"><Link href="/app"><Logo dark/></Link><button className="text-xl lg:hidden" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="cross"/></button></div>
        <p className="mt-5 truncate text-xs text-muted">{org?.name}</p>
        <nav className="mt-3 space-y-0.5">{nav.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={current === t ? "page" : undefined} className={`block rounded-lg px-3 py-2 text-sm ${current === t ? "bg-lilac font-bold text-brand" : "hover:bg-cream"}`}>{t}</Link>)}</nav>
        <div className="mt-6 border-t border-line pt-4 text-xs text-muted"><p className="truncate">{email}</p><button onClick={logout} className="btn btn-line btn-sm mt-2">Log out</button></div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-line bg-white/70 px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3"><button className="text-xl lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu"/></button><h1 className="text-2xl">{current}</h1></div>
          <details className="relative" key={path}><summary className="btn btn-line btn-sm list-none">Notifications {alerts.length > 0 && <span className="rounded-full bg-brand px-1.5 text-white">{alerts.length}</span>}</summary>
            <div className="card absolute right-0 z-30 mt-2 w-64 p-2 shadow-xl">{alerts.length ? alerts.map(([t, h]) => <Link key={h} href={h} className="block rounded-lg p-2 text-sm hover:bg-lilac">{t}</Link>) : <p className="p-2 text-sm text-muted">Nothing needs attention.</p>}</div>
          </details>
        </header>
        <div className="p-4 lg:p-8">
          {error ? <p role="alert" className="card p-6 text-red-700">{error}</p> : org ? <Ctx.Provider value={{ org, email, reload }}>{children}</Ctx.Provider> : <p className="text-muted">Loading your workspace…</p>}
        </div>
      </div>
    </div>
  );
}
