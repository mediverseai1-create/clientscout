// End-to-end check against the real Supabase project and Gemini, through a running app.
// Creates two throwaway accounts and deletes them (and their data) afterwards.
// Usage: start the app, then  node --env-file=.env.local scripts/test-live.mjs http://localhost:3000
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { randomUUID } from "node:crypto";
import { parseCsv } from "../lib/csv.ts";

const BASE = process.argv[2] || "http://localhost:3000";
const { NEXT_PUBLIC_SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_ANON_KEY: anon, SUPABASE_SERVICE_ROLE_KEY: service } = process.env;
const root = createClient(url, service, { auth: { persistSession: false } });
let failed = 0;
const check = (name, pass, detail = "") => { console.log(pass ? "PASS" : "FAIL", name, pass ? "" : String(detail).slice(0, 300)); if (!pass) failed++; };

const users = [];
async function account(company) {
  const email = `cs-test-${randomUUID().slice(0, 8)}@example.com`, password = randomUUID();
  const { data, error } = await root.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { company } });
  if (error) throw error;
  users.push(data.user.id);
  const jar = new Map();
  const db = createServerClient(url, anon, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (l) => l.forEach((c) => jar.set(c.name, c.value)) } });
  const signed = await db.auth.signInWithPassword({ email, password });
  if (signed.error) throw signed.error;
  await new Promise((r) => setTimeout(r, 300));
  const cookie = () => [...jar].map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("; ");
  const ai = async (body) => { const r = await fetch(`${BASE}/api/ai`, { method: "POST", headers: { "Content-Type": "application/json", Cookie: cookie() }, body: JSON.stringify(body) }); return { status: r.status, ...(await r.json().catch(() => ({}))) }; };
  return { db, ai, cookie };
}
const widget = async (body) => { const r = await fetch(`${BASE}/api/widget`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); return { status: r.status, ...(await r.json()) }; };

let filePath;
try {
  const a = await account("Test Alpha"), b = await account("Test Beta");
  const org = (await a.db.from("organizations").select("*").single()).data;
  check("sign-up creates a workspace", org?.name === "Test Alpha");
  const sub = (await a.db.from("subscriptions").select("plan").single()).data;
  check("new workspace is on the free plan", sub?.plan === "free");

  const dash = await fetch(`${BASE}/app`, { headers: { Cookie: a.cookie() }, redirect: "manual" });
  check("signed-in user reaches /app", dash.status === 200, dash.status);

  const set = await a.db.from("organizations").update({ product_description: "Scheduling software for dental clinics.", ideal_customer: "Practice managers at clinics with 3+ chairs.", qualification_rules: "Clinic with at least 3 chairs wanting to start within 6 months.", booking_link: "https://example.com/book" }).eq("id", org.id);
  check("save settings", !set.error, set.error?.message);

  const csv = parseCsv("name,email,title,company,notes\nDana Test,dana@example.com,Practice Manager,Smile Clinic,Has 5 chairs and is hiring");
  const ins = await a.db.from("leads").insert(csv.map((r) => ({ ...r, org_id: org.id }))).select("id").single();
  check("import a lead from CSV", !ins.error, ins.error?.message);
  const leadId = ins.data.id;

  filePath = `${org.id}/test.txt`;
  const up = await a.db.storage.from("documents").upload(filePath, new Blob(["We offer free onboarding. There is no mobile app."], { type: "text/plain" }));
  check("upload a file", !up.error, up.error?.message);
  const stolen = await b.db.storage.from("documents").download(filePath);
  check("other account cannot download it", !!stolen.error);
  const kn = await a.db.from("knowledge").insert({ org_id: org.id, title: "Facts", content: "We offer free onboarding. There is no mobile app.", file_path: filePath });
  check("add knowledge", !kn.error, kn.error?.message);

  const camp = await a.db.from("campaigns").insert({ org_id: org.id, name: "Test campaign", goal: "Book demos" }).select("id").single();
  check("create a campaign", !camp.error, camp.error?.message);
  const campaignId = camp.data.id;

  for (const [name, body, ok] of [
    ["AI score", { task: "score", leadId }, (r) => Number.isInteger(r.score)],
    ["AI research", { task: "research", leadId }, (r) => r.priorities?.length],
    ["AI sequence", { task: "sequence", campaignId }, (r) => r.steps?.length],
    ["AI draft", { task: "draft", leadId, campaignId }, (r) => r.body],
    ["AI reply suggestion", { task: "reply", leadId, reply: "Sounds interesting, how long is setup?" }, (r) => r.body],
    ["AI talking points", { task: "talking", leadId }, (r) => r.points?.length],
    ["AI ad copy", { task: "ads", audience: "Dental practice managers" }, (r) => r.ads?.length],
  ]) {
    const r = await a.ai(body);
    check(name, r.status === 200 && ok(r), `${r.status} ${r.error ?? JSON.stringify(r)}`);
  }
  const msgs = (await a.db.from("messages").select("status")).data;
  check("drafts and reply were saved", msgs?.length >= 3, msgs?.length);
  const used = (await a.db.from("usage").select("ai_credits").single()).data;
  check("7 AI credits counted", used?.ai_credits === 7, used?.ai_credits);
  const cross = await b.ai({ task: "score", leadId });
  check("other account cannot run AI on this lead", cross.status === 404 || cross.status === 400, cross.status);
  check("other account sees no leads", (await b.db.from("leads").select("id")).data?.length === 0);
  const hack = await a.db.from("subscriptions").update({ plan: "bundle" }).eq("org_id", org.id);
  check("user cannot upgrade own plan", !!hack.error);

  const meet = await a.db.from("meetings").insert({ org_id: org.id, title: "Demo", starts_at: new Date(Date.now() + 864e5).toISOString() });
  check("log a meeting", !meet.error, meet.error?.message);
  const call = await a.db.from("calls").insert({ org_id: org.id, contact: "Dana Test", outcome: "connected", duration_min: 4 });
  check("log a call", !call.error, call.error?.message);

  const visit = await widget({ type: "visit", key: org.widget_key, visitor: randomUUID(), url: "/pricing", referrer: "" });
  check("website script records a visit", visit.ok === true, JSON.stringify(visit));
  const c1 = await widget({ type: "chat", key: org.widget_key, message: "Do you have a mobile app?" });
  check("website chat answers", c1.status === 200 && !!c1.reply && !!c1.conversation, JSON.stringify(c1));
  console.log("     chat reply:", c1.reply);
  const c2 = await widget({ type: "chat", key: org.widget_key, conversation: c1.conversation, message: "We are a 6 chair clinic and want to start next month. I'm Robin, robin@example.com." });
  check("website chat continues", c2.status === 200 && c2.conversation === c1.conversation, JSON.stringify(c2));
  console.log("     chat reply:", c2.reply);
  const chatLead = (await a.db.from("leads").select("status,source").eq("email", "robin@example.com")).data;
  check("chat visitor saved as a lead", chatLead?.length === 1, JSON.stringify(chatLead));

  const del = await a.db.from("campaigns").delete().eq("id", campaignId);
  check("delete a campaign that has drafts", !del.error, del.error?.message);
} catch (e) {
  check("test run completed", false, e.message);
} finally {
  if (filePath) await root.storage.from("documents").remove([filePath]);
  for (const id of users) { const { error } = await root.auth.admin.deleteUser(id); check("delete test account and its data", !error, error?.message); }
}
console.log(failed ? `${failed} check(s) failed` : "All live checks passed");
process.exitCode = failed ? 1 : 0;
