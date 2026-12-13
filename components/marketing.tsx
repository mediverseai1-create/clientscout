import { Icon } from "@/components/icons";
import Link from "next/link";
import { AppMock, Face, Panel } from "./art";
import { ClosingCta, Heading, Marquee, Security } from "./sections";
import type { Page } from "@/content/pages";

export function ProductPage({ p }: { p: Page }) {
  return (
    <>
      <section className="soft-bg pb-20 pt-36">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0">
            <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">{p.kicker}</span>
            <h1 className="mt-5 text-4xl leading-[1.1] md:text-[56px]">{p.title}</h1>
            <p className="mt-5 max-w-md text-[17px] text-muted">{p.lead}</p>
            <div className="mt-7"><Link href="/signup" className="btn btn-brand">Sign up</Link></div>
          </div>
          <Panel title={p.meta} sub="Sample data" rows={p.panel} face={p.who} tone={p.who === "miles" ? "mint" : undefined}/>
        </div>
      </section>
      <section className="py-14"><p className="mb-5 text-center text-xs font-bold uppercase text-muted">Deploys into your existing revenue stack</p><Marquee items={["CSV import","Company email","Business phone","Booking calendars","Company website","Ad platforms"]}/></section>
      <section className="py-20"><div className="wrap"><Heading title={p.trio.title} sub={p.trio.sub}/><div className="grid gap-4 md:grid-cols-3">{p.trio.items.map(([t, d]) => <div key={t} className="card p-7"><span className="mb-10 grid h-10 w-10 place-items-center rounded-lg bg-brand2 text-white"><Icon name="spark"/></span><h3 className="text-2xl">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></div>)}</div></div></section>
      {p.compare && <section className="py-20"><div className="wrap"><Heading title={p.compare.title}/><div className="grid gap-4 md:grid-cols-2"><div className="card p-8"><h3 className="mb-4 text-2xl text-muted">The scattered way</h3>{p.compare.them.map((t) => <p key={t} className="border-t border-line py-3 text-muted"><Icon name="cross" className="mr-2"/>{t}</p>)}</div><div className="rounded-2xl bg-lilac p-8"><h3 className="mb-4 text-2xl">With ClientScout</h3>{p.compare.us.map((t) => <p key={t} className="border-t border-lilac2 py-3"><Icon name="check" className="mr-2 text-brand"/>{t}</p>)}</div></div></div></section>}
      <section className="purple rounded-2xl py-24"><div className="wrap"><Heading light title={p.steps.title} sub={p.steps.sub}/><ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{p.steps.items.map(([t, d], i) => <li key={t} className="rounded-2xl bg-white/10 p-6"><span className="display text-5xl text-white/40">0{i + 1}</span><h3 className="mt-6 text-2xl">{t}</h3><p className="mt-2 text-sm text-white/75">{d}</p></li>)}</ol></div></section>
      <section className="py-24"><div className="wrap space-y-6">{p.rows.map((r, i) => <div key={r.title} id={r.id} className="card grid scroll-mt-24 items-center gap-8 p-6 md:p-10 lg:grid-cols-2"><div className={i % 2 ? "lg:order-2" : ""}><h3 className="text-4xl leading-tight">{r.title}</h3><p className="my-4 text-muted">{r.text}</p><ul className="space-y-2">{r.points.map((x) => <li key={x}><Icon name="check" className="mr-2 text-brand"/>{x}</li>)}</ul></div>{i % 2 === 0 && p.who ? <div className="flex justify-center rounded-2xl bg-gradient-to-b from-lilac to-lilac2 pt-8"><Face who={p.who} className="h-72"/></div> : <Panel title={p.meta} sub="Sample view" rows={r.points.map((x, j) => [x, p.kicker, j ? "READY" : "ON"] as [string, string, string])}/>}</div>)}</div></section>
      <section className="soft-bg py-20"><div className="wrap"><Heading title="The workspace behind it" sub="Illustration with sample data."/><AppMock/></div></section>
      <Security/>
      <section className="py-20"><div className="wrap !max-w-3xl"><Heading title="Questions"/>{p.faq.map(([q, a]) => <details key={q} className="card mb-3 p-5"><summary className="display cursor-pointer text-xl">{q}</summary><p className="mt-3 text-muted">{a}</p></details>)}</div></section>
      <section className="px-6 py-10 text-center"><h2 className="h2">{p.cta}</h2><Link href="/signup" className="btn btn-brand mt-6">Sign up</Link></section>
      <ClosingCta/>
    </>
  );
}
