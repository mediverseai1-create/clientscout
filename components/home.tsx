"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Face, Panel } from "./art";
import { journey, stack, stories } from "@/content/home";

export function Playbooks() {
  const [i, set] = useState(0);
  const s = stories[i];
  return (
    <>
      <div role="tablist" className="grid grid-cols-2 gap-3 md:grid-cols-4">{stories.map((x, j) => <button role="tab" aria-selected={i === j} key={x.name} onClick={() => set(j)} className={`display rounded-lg py-3 text-xl ${i === j ? "bg-white/15" : "text-white/60 hover:bg-white/10"}`}>{x.name}</button>)}</div>
      <div className="mt-3 rounded-2xl bg-white/10 p-7 md:p-12">
        <p className="display text-6xl text-white/40">“</p>
        <p className="display max-w-3xl text-2xl md:text-[30px] md:leading-snug">{s.text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><div><p>{s.role}</p><p className="text-sm text-white/60">Example scenario, not a customer quote</p><Link href="/playbooks" className="btn btn-white btn-sm mt-3">Read the playbooks →</Link></div><span className="display text-4xl">{s.name}</span></div>
      </div>
    </>
  );
}

export function Journey() {
  const [i, set] = useState(0);
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && set(Number((e.target as HTMLElement).dataset.step))), { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll("[data-step]").forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, []);
  return (
    <>
      <div className="sticky top-[78px] z-10 mb-10 overflow-x-auto rounded-xl bg-white p-3">
        <div className="min-w-[760px]">
          <div className="h-3 rounded bg-lilac"><div className="h-3 rounded bg-brand2 transition-all" style={{ width: `${((i + 1) / journey.length) * 100}%` }}/></div>
          <div className="mt-2 grid grid-cols-7 text-xs">{journey.map((s, j) => <button key={s.tab} onClick={() => document.getElementById(`step-${j}`)?.scrollIntoView({ behavior: "smooth", block: "center" })} className={`text-left ${j === i ? "font-bold text-brand" : "text-muted"}`}>0{j + 1} · {s.tab}</button>)}</div>
        </div>
      </div>
      <div className="space-y-24">
        {journey.map((s, j) => (
          <div key={s.tab} id={`step-${j}`} data-step={j} className="grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
            <div>
              <div className="mb-6 flex gap-2"><span className="card px-3 py-2 text-brand">{j + 1}</span><span className="card px-3 py-2 text-xs"><b>Jordan Reyes</b><br/><span className="text-muted">VP Sales · Northwind (sample)</span></span></div>
              <h3 className="text-3xl leading-tight md:text-[34px]">{s.title}</h3>
              <p className="my-5 text-muted">{s.text}</p>
              <div className="flex flex-wrap gap-2">{s.tags.map((t) => <span key={t} className="card px-3 py-1.5 text-xs">✓ {t}</span>)}</div>
            </div>
            <Panel title={s.card} sub={s.cardSub} rows={s.rows} tone={j >= 3 ? "mint" : undefined} face={j >= 3 ? "miles" : "nova"}/>
          </div>
        ))}
      </div>
    </>
  );
}

export function StackTabs() {
  const [i, set] = useState(0);
  const s = stack[i];
  return (
    <>
      <div role="tablist" className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-6">{stack.map((x, j) => <button role="tab" aria-selected={i === j} key={x.tab} onClick={() => set(j)} className={`shrink-0 rounded-lg px-4 py-2.5 text-sm ${i === j ? "bg-brand2 text-white" : "bg-white text-muted"}`}>{x.tab}</button>)}</div>
      <div className="card grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2">
        <div><p className="mb-3 text-xs font-bold uppercase text-brand">{s.tab}</p><h3 className="text-4xl">{s.title}</h3><p className="my-4 text-muted">{s.text}</p><Link href={s.href} className="btn btn-brand">Explore {s.tab.toLowerCase()} →</Link></div>
        <Panel title={s.title} sub="Sample data" rows={s.rows}/>
      </div>
    </>
  );
}

export function Results() {
  const cards = [["Founders","Spend the morning on replies, not on building lists.","nova"],["Sales reps","Open every call knowing what was already said.","miles"],["Agencies","Keep knowledge and leads organised for each account.","nova"],["Local services","Answer the website question before they ring someone else.","miles"]] as const;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{cards.map(([t, d, w]) => <Link key={t} href="/playbooks" className="group overflow-hidden rounded-2xl bg-gradient-to-b from-lilac2 to-brand text-white"><div className="flex justify-center pt-6"><Face who={w} className="h-56 transition-transform group-hover:scale-105"/></div><div className="p-5"><p className="display text-2xl">{t}</p><p className="mt-1 text-sm text-white/80">{d}</p></div></Link>)}</div>;
}
