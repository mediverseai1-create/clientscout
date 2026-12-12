"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import { browser } from "@/lib/supabase/client";
import { download, toCsv } from "@/lib/csv";
import { useOrg } from "./shell";

export type Field = { key: string; label: string; type?: "text" | "email" | "tel" | "url" | "number" | "datetime-local" | "textarea" | "select"; options?: string[]; required?: boolean };
export type Row = Record<string, any>;

export function useRows(table: string, order = "created_at") {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    const { data, error } = await browser().from(table).select("*").order(order, { ascending: false }).limit(1000);
    if (error) setError(error.message); else { setError(""); setRows(data); }
  }, [table, order]);
  useEffect(() => { load(); }, [load]);
  return { rows, error, setError, load };
}

export function toRecord(form: HTMLFormElement, fields: Field[]) {
  const data = new FormData(form);
  return Object.fromEntries(fields.map((f) => {
    const v = String(data.get(f.key) ?? "").trim();
    if (f.type === "number") return [f.key, v ? Number(v) : 0];
    if (f.type === "datetime-local") return [f.key, v ? new Date(v).toISOString() : null];
    return [f.key, v];
  }));
}

export function FieldInput({ f, value }: { f: Field; value?: any }) {
  const props = { name: f.key, required: f.required, defaultValue: value ?? undefined, className: "input" };
  return (
    <label className={`block ${f.type === "textarea" ? "sm:col-span-2" : ""}`}><span className="label">{f.label}</span>
      {f.type === "textarea" ? <textarea rows={3} {...props}/> : f.type === "select" ? <select {...props}>{f.options!.map((o) => <option key={o} value={o}>{o.replaceAll("_", " ")}</option>)}</select> : <input type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} {...props}/>}
    </label>
  );
}

export const cell = (v: any, f: Field) => f.type === "datetime-local" && v ? new Date(v).toLocaleString() : String(v ?? "").replaceAll(f.type === "select" ? "_" : "\u0000", " ");

/** List + create + edit + delete + search + filter + CSV export for one table. */
export function CrudTable({ table, fields, columns, noun, filterKey, extra, actions, order }: {
  table: string; fields: Field[]; columns: string[]; noun: string; filterKey?: string; order?: string;
  extra?: (load: () => Promise<void>) => React.ReactNode; actions?: (row: Row, load: () => Promise<void>) => React.ReactNode;
}) {
  const { org } = useOrg();
  const { rows, error, setError, load } = useRows(table, order);
  const [q, setQ] = useState(""), [filter, setFilter] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [busy, setBusy] = useState(false);
  const filterField = fields.find((f) => f.key === filterKey);
  const shown = (rows ?? []).filter((r) => (!filter || r[filterKey!] === filter) && (!q || fields.some((f) => String(r[f.key] ?? "").toLowerCase().includes(q.toLowerCase()))));

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const record = toRecord(e.currentTarget, fields);
    const db = browser().from(table);
    const { error } = editing!.id ? await db.update(record).eq("id", editing!.id) : await db.insert({ ...record, org_id: org.id });
    setBusy(false);
    if (error) return setError(error.message);
    setEditing(null); load();
  }
  async function remove(id: string) {
    if (!confirm(`Delete this ${noun}? This cannot be undone.`)) return;
    const { error } = await browser().from(table).delete().eq("id", id);
    if (error) setError(error.message); else load();
  }
  const local = (r: Row) => Object.fromEntries(fields.map((f) => {
    if (f.type !== "datetime-local" || !r[f.key]) return [f.key, r[f.key]];
    const d = new Date(r[f.key]);
    return [f.key, new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)];
  }));

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input className="input !w-56" placeholder={`Search ${noun}s`} aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)}/>
        {filterField && <select className="input !w-44" aria-label={filterField.label} value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All {filterField.label.toLowerCase()}</option>{filterField.options!.map((o) => <option key={o} value={o}>{o.replaceAll("_", " ")}</option>)}</select>}
        <span className="flex-1"/>
        {extra?.(load)}
        <button className="btn btn-line btn-sm" disabled={!shown.length} onClick={() => download(`${table}.csv`, toCsv(shown, fields.map((f) => f.key)))}>Export CSV</button>
        <button className="btn btn-brand btn-sm" onClick={() => setEditing({})}>Add {noun}</button>
      </div>
      {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
      {editing && (
        <form key={editing.id ?? "new"} onSubmit={save} className="card mb-4 grid gap-3 p-5 sm:grid-cols-2">
          {fields.map((f) => <FieldInput key={f.key} f={f} value={editing.id ? local(editing)[f.key] : undefined}/>)}
          <div className="flex gap-2 sm:col-span-2"><button className="btn btn-brand btn-sm" disabled={busy}>{busy ? "Saving…" : "Save"}</button><button type="button" className="btn btn-line btn-sm" onClick={() => setEditing(null)}>Cancel</button></div>
        </form>
      )}
      {!rows ? <p className="text-muted">Loading…</p> : !shown.length ? <p className="card p-8 text-center text-muted">{rows.length ? "No matches." : `No ${noun}s yet. Add your first one.`}</p> : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead><tr className="border-b border-line text-muted">{columns.map((c) => <th key={c} className="p-3 font-medium">{fields.find((f) => f.key === c)?.label ?? c}</th>)}<th className="p-3"/></tr></thead>
            <tbody>{shown.map((r) => <tr key={r.id} className="border-b border-line last:border-0">
              {columns.map((c) => <td key={c} className="max-w-64 truncate p-3">{cell(r[c], fields.find((f) => f.key === c) ?? { key: c, label: c })}</td>)}
              <td className="p-3"><div className="flex justify-end gap-2">{actions?.(r, load)}<button className="btn btn-line btn-sm" onClick={() => setEditing(r)}>Edit</button><button className="btn btn-line btn-sm" onClick={() => remove(r.id)}>Delete</button></div></td>
            </tr>)}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export async function ai(body: object): Promise<any> {
  const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}
