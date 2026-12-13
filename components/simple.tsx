import Link from "next/link";
import { ClosingCta } from "./sections";
export function Simple({ title, sub, sections, children, cta = true }: { title: string; sub: string; sections?: { h: string; items: [string, string, string?][] }[]; children?: React.ReactNode; cta?: boolean }) {
  return (
    <>
      <header className="purple rounded-b-2xl px-6 pb-16 pt-40 text-center"><h1 className="h1 mx-auto max-w-4xl">{title}</h1><p className="mx-auto mt-4 max-w-xl text-white/75">{sub}</p></header>
      <div className="wrap py-20">
        {sections?.map((s) => <section key={s.h} className="mb-16"><h2 className="mb-6 text-4xl">{s.h}</h2><div className="grid gap-4 md:grid-cols-3">{s.items.map(([t, d, href]) => { const body = <><h3 className="text-2xl">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></>; return href ? <Link key={t} href={href} className="card p-7 hover:border-brand2">{body}</Link> : <div key={t} className="card p-7">{body}</div>; })}</div></section>)}
        {children}
      </div>
      {cta && <ClosingCta/>}
    </>
  );
}
