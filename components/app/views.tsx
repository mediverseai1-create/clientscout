"use client";
import { Icon } from "@/components/icons";
import Link from "next/link";
import { useEffect, useState } from "react";
import { browser } from "@/lib/supabase/client";
import { parseCsv } from "@/lib/csv";
import { plans, payLinks, offers, prices, type PlanKey } from "@/lib/plans";
import { useOrg } from "./shell";
import { ai, cell, CrudTable, FieldInput, toRecord, useRows, type Field, type Row } from "./table";

const STATUSES = ["new","contacted","replied","qualified","meeting","won","lost","do_not_contact"];
export const leadFields: Field[] = [
  { key: "name", label: "Name", required: true }, { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone", type: "tel" },
  { key: "title", label: "Job title" }, { key: "company", label: "Company" }, { key: "website", label: "Website" }, { key: "location", label: "Location" },
  { key: "source", label: "Source" }, { key: "status", label: "Status", type: "select", options: STATUSES }, { key: "notes", label: "Notes and signals", type: "textarea" },
];
const meetingFields: Field[] = [
  { key: "title", label: "Title", required: true }, { key: "attendee", label: "Attendee" }, { key: "starts_at", label: "Starts", type: "datetime-local", required: true },
  { key: "status", label: "Status", type: "select", options: ["scheduled","held","no_show","cancelled"] }, { key: "notes", label: "Notes", type: "textarea" },
];
const callFields: Field[] = [
  { key: "contact", label: "Contact", required: true }, { key: "phone", label: "Phone", type: "tel" },
  { key: "outcome", label: "Outcome", type: "select", options: ["queued","connected","voicemail","no_answer","not_interested","booked"] },
  { key: "duration_min", label: "Minutes", type: "number" }, { key: "notes", label: "Notes", type: "textarea" },
];

function ImportCsv({ load }: { load: () => Promise<void> }) {
  const { org } = useOrg();
  const [msg, setMsg] = useState("");
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 2_000_000) return setMsg("File must be under 2 MB.");
    const all = parseCsv(await file.text());
    const rows = all.filter((r) => r.name).slice(0, 1000).map((r) => ({
      org_id: org.id, name: r.name.slice(0, 160), email: r.email ?? "", phone: r.phone ?? "", title: r.title ?? "", company: r.company ?? "",
      website: r.website ?? "", location: r.location ?? "", source: r.source || "csv import", notes: r.notes ?? "",
    }));
    if (!rows.length) return setMsg("No rows with a “name” column were found.");
    const { error } = await browser().from("leads").insert(rows);
    setMsg(error ? error.message : `Imported ${rows.length}${all.length > rows.length ? `, skipped ${all.length - rows.length}` : ""}.`);
    load();
  }
  return <><span role="status" className="text-xs text-muted">{msg}</span><label className="btn btn-line btn-sm">Import CSV<input type="file" accept=".csv,text/csv" className="sr-only" onChange={pick}/></label></>;
}

export const Leads = () => <CrudTable table="leads" noun="lead" filterKey="status" fields={leadFields} columns={["name","company","title","status"]}
  extra={(load) => <ImportCsv load={load}/>}
  actions={(r) => <><span className="self-center text-xs text-brand">{r.score != null && `Fit ${r.score}`}</span><Link className="btn btn-brand btn-sm" href={`/app/leads/${r.id}`}>Open</Link></>}/>;
export const Meetings = () => <CrudTable table="meetings" order="starts_at" noun="meeting" filterKey="status" fields={meetingFields} columns={["title","attendee","starts_at","status"]}/>;
export const Calls = () => <CrudTable table="calls" noun="call" filterKey="outcome" fields={callFields} columns={["contact","phone","outcome","duration_min"]}
  actions={(r) => r.phone ? <a className="btn btn-brand btn-sm" href={`tel:${String(r.phone).replace(/[^\d+]/g, "")}`}>Dial</a> : null}/>;

/** Runs an AI action with loading and error state. */
function useAi(after?: () => void) {
  const [busy, setBusy] = useState(""), [error, setError] = useState("");
  async function run<T>(label: string, body: object): Promise<T | null> {
    setBusy(label); setError("");
    try { const r = await ai(body); after?.(); return r as T; }
    catch (e) { setError((e as Error).message); return null; }
    finally { setBusy(""); }
  }
  return { busy, error, run };
}

function MessageList({ messages, load }: { messages: Row[]; load: () => void }) {
  async function update(id: string, patch: object) {
    const { error } = await browser().from("messages").update(patch).eq("id", id);
    if (error) alert(error.message); else load();
  }
  async function markSent(m: Row) {
    await update(m.id, { status: "sent" });
    await browser().from("leads").update({ status: "contacted" }).eq("id", m.lead_id).eq("status", "new");
  }
  if (!messages.length) return <p className="card p-6 text-muted">No messages yet.</p>;
  return (
    <div className="space-y-3">{messages.map((m) => (
      <article key={m.id} className="card p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full bg-lilac px-2 py-0.5 text-brand">{m.channel}</span><span className="rounded-full bg-cream px-2 py-0.5">{m.status}</span><Link className="underline" href={`/app/leads/${m.lead_id}`}>View lead</Link><span className="text-muted">{new Date(m.created_at).toLocaleString()}</span></div>
        {m.subject && <p className="font-bold">{m.subject}</p>}
        {m.status === "draft" || m.status === "approved"
          ? <textarea className="input mt-1" rows={6} defaultValue={m.body} aria-label="Message body" onBlur={(e) => e.target.value !== m.body && update(m.id, { body: e.target.value, status: "draft" })}/>
          : <p className="whitespace-pre-wrap text-sm">{m.body}</p>}
        <div className="mt-2 flex flex-wrap gap-2">
          {m.status === "draft" && <button className="btn btn-brand btn-sm" onClick={() => update(m.id, { status: "approved" })}>Approve</button>}
          {m.status === "approved" && <button className="btn btn-brand btn-sm" onClick={() => markSent(m)}>Mark as sent</button>}
          <button className="btn btn-line btn-sm" onClick={() => navigator.clipboard.writeText(m.body)}>Copy</button>
          {m.status !== "received" && m.channel === "email" && <a className="btn btn-line btn-sm" href={`mailto:?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`}>Open in email</a>}
        </div>
      </article>))}
    </div>
  );
}

export function Messages() {
  const { rows, error, load } = useRows("messages");
  const [f, setF] = useState("");
  if (error) return <p className="text-red-700">{error}</p>;
  if (!rows) return <p className="text-muted">Loading…</p>;
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-sm text-muted">ClientScout does not send messages. Approve a draft, send it from your own account, then mark it as sent.</p>
      <select className="input mb-4 !w-48" aria-label="Status" value={f} onChange={(e) => setF(e.target.value)}><option value="">All statuses</option>{["draft","approved","sent","received"].map((s) => <option key={s}>{s}</option>)}</select>
      <MessageList messages={rows.filter((m) => !f || m.status === f)} load={load}/>
    </div>
  );
}

export function LeadDetail({ id }: { id: string }) {
  const [lead, setLead] = useState<Row | null>(null);
  const [messages, setMessages] = useState<Row[]>([]);
  const [campaigns, setCampaigns] = useState<Row[]>([]);
  const [campaignId, setCampaignId] = useState("");
  const [talk, setTalk] = useState<{ opener: string; points: string[]; objections: string[] } | null>(null);
  const [missing, setMissing] = useState(false), [version, setVersion] = useState(0);
  const load = async () => {
    const db = browser();
    const [l, m, c] = await Promise.all([
      db.from("leads").select("*").eq("id", id).maybeSingle(),
      db.from("messages").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
      db.from("campaigns").select("id,name").order("created_at", { ascending: false }),
    ]);
    setLead(l.data); setMissing(!l.data); setMessages(m.data ?? []); setCampaigns(c.data ?? []); setVersion((v) => v + 1);
  };
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const { busy, error, run } = useAi(load);
  if (missing) return <p className="card p-6">Lead not found.</p>;
  if (!lead) return <p className="text-muted">Loading…</p>;

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { error } = await browser().from("leads").update(toRecord(e.currentTarget, leadFields)).eq("id", id);
    if (error) alert(error.message); else load();
  }
  const base = { leadId: id };
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <form key={version} onSubmit={save} className="card grid content-start gap-3 p-5 sm:grid-cols-2">
        {leadFields.map((f) => <FieldInput key={f.key} f={f} value={lead[f.key]}/>)}
        <button className="btn btn-brand btn-sm w-fit">Save changes</button>
      </form>
      <div className="space-y-4">
        <div className="card p-5">
          <h2 className="text-xl">Nova</h2>
          {lead.score != null && <p className="my-2 text-sm"><b>Fit {lead.score}/100.</b> {lead.score_reason}</p>}
          <label className="my-2 block"><span className="label">Campaign for drafts</span><select className="input" value={campaignId} onChange={(e) => setCampaignId(e.target.value)}><option value="">None</option>{campaigns.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          <div className="flex flex-wrap gap-2">
            {([["Score fit", { task: "score" }], ["Research brief", { task: "research" }], ["Draft email", { task: "draft", campaignId: campaignId || undefined }], ["Draft LinkedIn", { task: "draft", channel: "linkedin", campaignId: campaignId || undefined }]] as const).map(([t, b]) => <button key={t} className="btn btn-line btn-sm" disabled={!!busy} onClick={() => run(t, { ...base, ...b })}>{busy === t ? "Working…" : t}</button>)}
            <button className="btn btn-line btn-sm" disabled={!!busy} onClick={async () => setTalk(await run("talk", { ...base, task: "talking" }))}>{busy === "talk" ? "Working…" : "Call talking points"}</button>
          </div>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
          {talk && <div className="mt-3 rounded-lg bg-lilac p-3 text-sm"><p><b>Opener:</b> {talk.opener}</p><ul className="mt-2 list-disc pl-5">{talk.points.map((p) => <li key={p}>{p}</li>)}</ul><p className="mt-2 font-bold">Objections</p><ul className="list-disc pl-5">{talk.objections.map((p) => <li key={p}>{p}</li>)}</ul></div>}
          <p className="mt-3 text-xs text-muted">AI output is a suggestion. Check it before using it.</p>
        </div>
        <form className="card p-5" onSubmit={async (e) => { e.preventDefault(); const form = e.currentTarget; const reply = String(new FormData(form).get("reply")); if (await run("reply", { ...base, task: "reply", reply })) form.reset(); }}>
          <label className="label" htmlFor="reply">Paste their reply to get a suggested response</label>
          <textarea id="reply" name="reply" className="input" rows={3} required maxLength={5000}/>
          <button className="btn btn-line btn-sm mt-2" disabled={!!busy}>{busy === "reply" ? "Working…" : "Suggest response"}</button>
        </form>
        <MessageList key={version} messages={messages} load={load}/>
      </div>
    </div>
  );
}

const PLAYS = ["Cold outbound","Local business outbound","Signal-led outreach","Pre-event outreach","Event follow-up","Form-fill follow-up","CRM reactivation","Closed-lost follow-up","Upsell and cross-sell","Customer onboarding"];
const campaignFields: Field[] = [
  { key: "name", label: "Name", required: true }, { key: "play", label: "Play", type: "select", options: PLAYS },
  { key: "status", label: "Status", type: "select", options: ["draft","active","paused","done"] }, { key: "goal", label: "Goal", type: "textarea" },
];
export const Campaigns = () => <CrudTable table="campaigns" noun="campaign" filterKey="status" fields={campaignFields} columns={["name","play","status"]}
  actions={(r) => <Link className="btn btn-brand btn-sm" href={`/app/campaigns/${r.id}`}>Open</Link>}/>;

export function CampaignDetail({ id }: { id: string }) {
  const [c, setC] = useState<Row | null>(null);
  const [messages, setMessages] = useState<Row[]>([]);
  const [leads, setLeads] = useState<Row[]>([]);
  const [missing, setMissing] = useState(false), [version, setVersion] = useState(0), [progress, setProgress] = useState("");
  const load = async () => {
    const db = browser();
    const [a, m, l] = await Promise.all([
      db.from("campaigns").select("*").eq("id", id).maybeSingle(),
      db.from("messages").select("*").eq("campaign_id", id).order("created_at", { ascending: false }),
      db.from("leads").select("id,name,company,status").neq("status", "do_not_contact").order("created_at", { ascending: false }).limit(200),
    ]);
    setC(a.data); setMissing(!a.data); setMessages(m.data ?? []); setLeads(l.data ?? []); setVersion((v) => v + 1);
  };
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const { busy, error, run } = useAi(load);
  if (missing) return <p className="card p-6">Campaign not found.</p>;
  if (!c) return <p className="text-muted">Loading…</p>;

  async function draftAll(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ids = new FormData(e.currentTarget).getAll("lead").map(String);
    if (!ids.length) return setProgress("Select at least one lead.");
    if (ids.length > 25) return setProgress("Select up to 25 leads at a time.");
    for (const [i, leadId] of ids.entries()) {
      setProgress(`Drafting ${i + 1} of ${ids.length}…`);
      if (!(await run("draft", { task: "draft", leadId, campaignId: id }))) return setProgress(`Stopped after ${i} draft(s).`);
    }
    setProgress(`Created ${ids.length} draft(s).`);
  }
  const count = (s: string) => messages.filter((m) => m.status === s).length;
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="space-y-4">
        <div className="card p-5"><h2 className="text-2xl">{c.name}</h2><p className="text-sm text-muted">{c.play} · {c.status} · {c.goal || "No goal written"}</p>
          <div className="mt-3 grid grid-cols-4 gap-2 text-center">{["draft","approved","sent","received"].map((s) => <div key={s} className="rounded-lg bg-cream p-2"><p className="display text-2xl">{count(s)}</p><p className="text-xs text-muted">{s}</p></div>)}</div></div>
        <div className="card p-5"><h3 className="text-xl">Sequence</h3>
          <ol className="my-3 space-y-2">{(c.steps as { day: number; channel: string; instruction: string }[]).map((s, i) => <li key={i} className="rounded-lg bg-lilac p-3 text-sm"><b>Day {s.day} · {s.channel}</b><br/>{s.instruction}</li>)}</ol>
          <button className="btn btn-brand btn-sm" disabled={!!busy} onClick={() => run("sequence", { task: "sequence", campaignId: id })}>{busy === "sequence" ? "Planning…" : c.steps.length ? "Regenerate sequence" : "Generate sequence"}</button>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        </div>
        <form className="card p-5" onSubmit={draftAll}><h3 className="text-xl">Draft for leads</h3>
          <div className="my-3 max-h-64 space-y-1 overflow-y-auto">{leads.length ? leads.map((l) => <label key={l.id} className="flex gap-2 text-sm"><input type="checkbox" name="lead" value={l.id}/>{l.name} <span className="text-muted">{l.company}</span></label>) : <p className="text-sm text-muted">Add leads first.</p>}</div>
          <button className="btn btn-brand btn-sm" disabled={!!busy || !leads.length}>Draft selected (1 credit each)</button>
          <p role="status" className="mt-2 text-sm text-muted">{progress}</p>
        </form>
      </div>
      <MessageList key={version} messages={messages} load={load}/>
    </div>
  );
}

export function Conversations() {
  const { rows, error, load } = useRows("conversations", "updated_at");
  if (error) return <p className="text-red-700">{error}</p>;
  if (!rows) return <p className="text-muted">Loading…</p>;
  if (!rows.length) return <p className="card p-8 text-muted">No chats yet. Install the website script from <Link className="underline" href="/app/settings">Settings</Link>.</p>;
  return (
    <div className="max-w-3xl space-y-3">{rows.map((c) => (
      <details key={c.id} className="card p-4">
        <summary className="cursor-pointer"><b>{c.visitor_name || c.visitor_email || "Anonymous visitor"}</b> {c.qualified && <span className="rounded-full bg-mint px-2 py-0.5 text-xs text-leaf">qualified</span>}<span className="block text-sm text-muted">{c.summary} · {new Date(c.updated_at).toLocaleString()}</span></summary>
        <div className="my-3 space-y-2">{(c.transcript as { role: string; text: string }[]).map((m, i) => <p key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-xl p-3 text-sm ${m.role === "visitor" ? "ml-auto bg-lilac" : "bg-mint/60"}`}>{m.text}</p>)}</div>
        <button className="btn btn-line btn-sm" onClick={async () => { if (confirm("Delete this conversation?")) { await browser().from("conversations").delete().eq("id", c.id); load(); } }}>Delete</button>
      </details>))}
    </div>
  );
}

export function Visitors() {
  return <CrudReadOnly table="visits" cols={["created_at","visitor_id","url","referrer"]} labels={["Time","Visitor","Page","Referrer"]}/>;
}
function CrudReadOnly({ table, cols, labels }: { table: string; cols: string[]; labels: string[] }) {
  const { rows, error } = useRows(table);
  if (error) return <p className="text-red-700">{error}</p>;
  if (!rows) return <p className="text-muted">Loading…</p>;
  if (!rows.length) return <p className="card p-8 text-muted">No visits yet. Install the website script from <Link className="underline" href="/app/settings">Settings</Link>.</p>;
  return (
    <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">
      <thead><tr className="border-b border-line text-muted">{labels.map((l) => <th key={l} className="p-3 font-medium">{l}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className="border-b border-line">{cols.map((c) => <td key={c} className="max-w-72 truncate p-3">{c === "created_at" ? new Date(r[c]).toLocaleString() : c === "visitor_id" ? r[c].slice(0, 8) : cell(r[c], { key: c, label: c })}</td>)}</tr>)}</tbody>
    </table></div>
  );
}

export function Ads() {
  const { rows, load } = useRows("ads");
  const { busy, error, run } = useAi(load);
  return (
    <div className="max-w-4xl">
      <form className="card mb-4 p-5" onSubmit={(e) => { e.preventDefault(); run("ads", { task: "ads", audience: String(new FormData(e.currentTarget).get("audience")) }); }}>
        <label className="label" htmlFor="aud">Who should see these ads?</label><input id="aud" name="audience" className="input" required minLength={3} maxLength={500}/>
        <button className="btn btn-brand btn-sm mt-3" disabled={!!busy}>{busy ? "Writing…" : "Generate variations"}</button>
        {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
      </form>
      <div className="grid gap-3 md:grid-cols-3">{rows?.map((a) => <div key={a.id} className="card p-4"><p className="text-xs text-muted">{a.audience}</p><h2 className="my-2 text-xl">{a.headline}</h2><p className="text-sm">{a.body}</p><p className="my-2 text-sm font-bold text-brand">{a.cta}</p>
        <div className="flex gap-2"><button className="btn btn-line btn-sm" onClick={() => navigator.clipboard.writeText(`${a.headline}\n${a.body}\n${a.cta}`)}>Copy</button><button className="btn btn-line btn-sm" onClick={async () => { await browser().from("ads").delete().eq("id", a.id); load(); }}>Delete</button></div></div>)}</div>
      {rows?.length === 0 && <p className="text-muted">No ad copy yet.</p>}
    </div>
  );
}

export function Knowledge() {
  const { org } = useOrg();
  const { rows, error, setError, load } = useRows("knowledge");
  const [busy, setBusy] = useState(false);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, f = new FormData(form);
    const file = f.get("file") as File;
    let content = String(f.get("content") || ""), file_path: string | null = null;
    setBusy(true); setError("");
    try {
      if (file?.size) {
        if (!/\.(txt|md|csv)$/i.test(file.name)) throw new Error("Upload a .txt, .md or .csv file. For PDFs or Word files, paste the text.");
        if (file.size > 200_000) throw new Error("File must be under 200 KB.");
        content = `${content}\n${await file.text()}`.trim();
        file_path = `${org.id}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
        const up = await browser().storage.from("documents").upload(file_path, file);
        if (up.error) throw up.error;
      }
      if (!content) throw new Error("Add some text or choose a file.");
      const { error } = await browser().from("knowledge").insert({ org_id: org.id, title: f.get("title"), content: content.slice(0, 60000), file_path });
      if (error) throw error;
      form.reset(); load();
    } catch (err) { setError((err as Error).message); }
    setBusy(false);
  }
  async function remove(d: Row) {
    if (!confirm(`Delete “${d.title}”?`)) return;
    if (d.file_path) await browser().storage.from("documents").remove([d.file_path]);
    await browser().from("knowledge").delete().eq("id", d.id); load();
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={add} className="card h-fit space-y-3 p-5">
        <label className="block"><span className="label">Title</span><input name="title" className="input" required maxLength={160}/></label>
        <label className="block"><span className="label">Text</span><textarea name="content" className="input" rows={8} maxLength={60000}/></label>
        <label className="block"><span className="label">Or upload a text file</span><input type="file" name="file" accept=".txt,.md,.csv" className="input"/></label>
        <button className="btn btn-brand btn-sm" disabled={busy}>{busy ? "Saving…" : "Add document"}</button>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <p className="text-xs text-muted">Nova and Miles use the most recent 12 documents. Miles may quote them to website visitors, so do not add anything confidential.</p>
      </form>
      <div className="space-y-3">{rows?.map((d) => <details key={d.id} className="card p-4"><summary className="cursor-pointer font-bold">{d.title}</summary><p className="my-2 max-h-60 overflow-y-auto whitespace-pre-wrap text-sm text-muted">{d.content}</p><button className="btn btn-line btn-sm" onClick={() => remove(d)}>Delete</button></details>)}{rows?.length === 0 && <p className="text-muted">No documents yet.</p>}</div>
    </div>
  );
}

type Stats = { leads: Row[]; messages: Row[]; meetings: Row[]; conversations: Row[]; campaigns: Row[] };
function useStats() {
  const [s, set] = useState<Stats | null>(null);
  useEffect(() => {
    const db = browser();
    const get = async (t: string, cols: string) => (await db.from(t).select(cols).limit(5000)).data as unknown as Row[] ?? [];
    Promise.all([get("leads", "status,created_at"), get("messages", "status,campaign_id,created_at"), get("meetings", "status,starts_at"), get("conversations", "qualified"), get("campaigns", "id,name")])
      .then(([leads, messages, meetings, conversations, campaigns]) => set({ leads, messages, meetings, conversations, campaigns }));
  }, []);
  return s;
}
const Stat = ({ label, value }: { label: string; value: React.ReactNode }) => <div className="card p-5"><p className="text-sm text-muted">{label}</p><p className="display text-4xl">{value}</p></div>;
function Bars({ title, data }: { title: string; data: [string, number][] }) {
  const max = Math.max(1, ...data.map((d) => d[1]));
  return <div className="card p-5"><h2 className="mb-3 text-xl">{title}</h2>{data.map(([k, v]) => <div key={k} className="mb-2 flex items-center gap-3 text-sm"><span className="w-28 shrink-0 truncate text-muted">{k.replaceAll("_", " ")}</span><div className="h-3 flex-1 rounded bg-cream"><div className="h-3 rounded bg-brand2" style={{ width: `${(v / max) * 100}%` }}/></div><span className="w-8 text-right">{v}</span></div>)}</div>;
}

export function Overview() {
  const { org } = useOrg();
  const s = useStats();
  const { rows: docs } = useRows("knowledge");
  if (!s) return <p className="text-muted">Loading…</p>;
  const todo: [string, boolean, string][] = [
    ["Describe your product and ideal customer", !!(org.product_description && org.ideal_customer), "/app/settings"],
    ["Add a knowledge document", !!docs?.length, "/app/knowledge"], ["Add your first leads", s.leads.length > 0, "/app/leads"],
    ["Create a campaign", s.campaigns.length > 0, "/app/campaigns"], ["Install website chat", s.conversations.length > 0, "/app/settings"],
  ];
  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Leads" value={s.leads.length}/><Stat label="Messages sent" value={s.messages.filter((m) => m.status === "sent").length}/>
        <Stat label="Upcoming meetings" value={s.meetings.filter((m) => m.status === "scheduled" && new Date(m.starts_at) > new Date()).length}/><Stat label="Qualified chats" value={s.conversations.filter((c) => c.qualified).length}/>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Pipeline" data={STATUSES.map((k) => [k, s.leads.filter((l) => l.status === k).length])}/>
        <div className="card p-5"><h2 className="mb-3 text-xl">Getting started</h2>{todo.map(([t, done, href]) => <Link key={t} href={href} className="flex gap-3 rounded-lg p-2 text-sm hover:bg-lilac"><span className={done ? "text-leaf" : "text-muted"}><Icon name={done ? "check" : "circle"}/></span>{t}</Link>)}</div>
      </div>
    </div>
  );
}

export function Analytics() {
  const s = useStats();
  if (!s) return <p className="text-muted">Loading…</p>;
  const sent = s.messages.filter((m) => m.status === "sent").length, got = s.messages.filter((m) => m.status === "received").length;
  const weeks: [string, number][] = [5,4,3,2,1,0].map((w) => {
    const end = Date.now() - w * 7 * 864e5, start = end - 7 * 864e5;
    return [w ? `${w} wk ago` : "This week", s.leads.filter((l) => { const t = Date.parse(l.created_at); return t > start && t <= end; }).length];
  });
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3"><Stat label="Sent" value={sent}/><Stat label="Replies logged" value={got}/><Stat label="Replies per sent message" value={sent ? `${Math.round((got / sent) * 100)}%` : "0%"}/></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title="Leads added" data={weeks}/>
        <Bars title="Meetings by status" data={["scheduled","held","no_show","cancelled"].map((k) => [k, s.meetings.filter((m) => m.status === k).length])}/>
        <Bars title="Messages sent by campaign" data={s.campaigns.map((c) => [c.name, s.messages.filter((m) => m.campaign_id === c.id && m.status === "sent").length])}/>
        <Bars title="Website chats" data={[["qualified", s.conversations.filter((c) => c.qualified).length], ["other", s.conversations.filter((c) => !c.qualified).length]]}/>
      </div>
    </div>
  );
}

export function Billing() {
  const { org, email } = useOrg();
  const [sub, setSub] = useState<Row | null>(null), [used, setUsed] = useState(0);
  useEffect(() => {
    const db = browser();
    db.from("subscriptions").select("*").maybeSingle().then(({ data }) => setSub(data));
    db.from("usage").select("ai_credits").eq("period", new Date().toISOString().slice(0, 7)).maybeSingle().then(({ data }) => setUsed(data?.ai_credits ?? 0));
  }, []);
  if (!sub) return <p className="text-muted">Loading…</p>;
  const active = sub.status === "active" && (!sub.current_period_end || new Date(sub.current_period_end) > new Date());
  const plan = plans[(active ? sub.plan : "free") as PlanKey];
  return (
    <div className="max-w-4xl space-y-5">
      <div className="card p-5"><p className="text-sm text-muted">Current plan</p><h2 className="text-3xl">{plan.name}</h2>
        <p className="mt-3 text-sm">{used} of {plan.credits} AI credits used this month</p>
        <div className="mt-1 h-3 rounded bg-cream"><div className="h-3 rounded bg-brand2" style={{ width: `${Math.min(100, (used / plan.credits) * 100)}%` }}/></div>
        {sub.current_period_end && <p className="mt-2 text-xs text-muted">Paid period ends {new Date(sub.current_period_end).toLocaleDateString()}</p>}
      </div>
      <div className="grid gap-3 md:grid-cols-3">{offers.map((o) => {
        const base = payLinks[o.key];
        // Stripe records these on the payment, so it can be matched to this workspace.
        const link = base && `${base}?client_reference_id=${org.id}&prefilled_email=${encodeURIComponent(email)}`;
        return <div key={o.key} className="card p-5"><h3 className="text-xl">{o.title}</h3><p className="my-2 text-sm text-muted">${prices[o.key]} per month · {plans[o.key].credits} AI credits</p>
          {sub.plan === o.key && active ? <p className="text-sm font-bold text-leaf">Your plan</p> : link
            ? <a className="btn btn-brand btn-sm" target="_blank" rel="noreferrer" href={link}>Pay to upgrade</a>
            : <p className="text-sm text-muted">Online checkout is temporarily unavailable.</p>}</div>;
      })}</div>
      <p className="text-sm text-muted">Plans are activated after we confirm your payment; returning from the payment page does not upgrade the account by itself. Quote this reference with your payment: <code className="rounded bg-lilac px-1">{org.id}</code> ({email}).</p>
    </div>
  );
}

const settingsFields: Field[] = [
  { key: "name", label: "Company name", required: true }, { key: "website", label: "Website" },
  { key: "product_description", label: "What you sell", type: "textarea" }, { key: "ideal_customer", label: "Ideal customer", type: "textarea" },
  { key: "tone", label: "Tone of voice" }, { key: "booking_link", label: "Booking link", type: "url" },
  { key: "qualification_rules", label: "What makes a website visitor qualified", type: "textarea" }, { key: "widget_greeting", label: "Chat greeting" },
];
export function Settings() {
  const { org, email, reload } = useOrg();
  const [msg, setMsg] = useState(""), [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(location.origin), []);
  const snippet = `<script src="${origin}/widget.js" data-key="${org.widget_key}" async></script>`;
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { error } = await browser().from("organizations").update(toRecord(e.currentTarget, settingsFields)).eq("id", org.id);
    setMsg(error ? error.message : "Saved."); reload();
  }
  return (
    <div className="max-w-3xl space-y-5">
      <form onSubmit={save} className="card grid gap-3 p-5 sm:grid-cols-2">
        <h2 className="text-xl sm:col-span-2">Workspace</h2>
        {settingsFields.map((f) => <FieldInput key={f.key} f={f} value={(org as unknown as Row)[f.key]}/>)}
        <div className="flex items-center gap-3 sm:col-span-2"><button className="btn btn-brand btn-sm">Save</button><span role="status" className="text-sm text-muted">{msg}</span></div>
      </form>
      <div className="card p-5"><h2 className="text-xl">Website script</h2><p className="my-2 text-sm text-muted">Paste before &lt;/body&gt;. It logs page views and shows the chat. Tell your visitors in your privacy notice.</p>
        <code className="block break-all rounded-lg bg-cream p-3 text-xs">{snippet}</code><button className="btn btn-line btn-sm mt-2" onClick={() => navigator.clipboard.writeText(snippet)}>Copy</button></div>
      <div className="card p-5"><h2 className="text-xl">Profile</h2><p className="my-2 text-sm">{email}</p><Link className="btn btn-line btn-sm" href="/reset-password">Change password</Link></div>
    </div>
  );
}
