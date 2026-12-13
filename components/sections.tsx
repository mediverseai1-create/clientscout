import { Icon } from "@/components/icons";
import Link from "next/link";
import { AppMock, Logo } from "./art";
import { footer } from "@/content/nav";

export function Heading({ title, sub, kicker, light }: { title: React.ReactNode; sub?: string; kicker?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {kicker && <p className={`mb-4 text-sm font-bold uppercase ${light ? "text-white/60" : "text-muted"}`}>{kicker}</p>}
      <h2 className="h2">{title}</h2>
      {sub && <p className={`mx-auto mt-4 max-w-xl text-[17px] ${light ? "text-white/75" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return <div className="fade-x py-2"><div className={`marquee ${reverse ? "rev" : ""}`}>{[...items, ...items, ...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length} className="card flex items-center gap-3 whitespace-nowrap px-4 py-3 text-sm"><span className="grid h-8 w-8 place-items-center rounded-lg bg-lilac text-brand"><Icon name="check"/></span>{t}</span>)}</div></div>;
}

export function Security() {
  return (
    <section className="soft-bg py-24">
      <div className="wrap"><Heading title="Built for enterprise scrutiny" sub="Your data stays isolated, controlled and exportable, with people in command of every outbound message."/></div>
      <Marquee items={["Row-level separation between workspaces","Your AI keys stay on the server","Private document storage","Export your leads as CSV","Do-not-contact status","You approve every draft"]}/>
      <Marquee reverse items={["Passwords handled by Supabase Auth","Encrypted connections (HTTPS)","Delete records at any time","Listed data processors","AI grounded in your data","Transparent usage limits"]}/>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section className="soft-bg overflow-hidden pt-24">
      <div className="wrap text-center">
        <h2 className="h2">Turn AI into your<br/><span className="rainbow">revenue advantage</span></h2>
        <p className="mt-4 text-muted">Nova drives outbound, Miles converts inbound, and your team closes with full context.</p>
        <Link href="/signup" className="btn btn-brand mt-7">Sign up</Link>
        <div className="-mb-24 mt-12 [mask-image:linear-gradient(#000_40%,transparent)]"><AppMock people/></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative rounded-t-3xl bg-[linear-gradient(#4c12a1_65%,#8a62c4)] pb-8 pt-14 text-white">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {footer.map((c) => <div key={c.title}><p className="mb-4 text-white/60">{c.title}</p><ul className="space-y-3 text-sm">{c.links.map(([t, h]) => <li key={t}><Link href={h} className="hover:underline">{t}</Link></li>)}</ul></div>)}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/20 pt-8 md:flex-row">
          <Logo/><p className="text-sm text-white/60">© {new Date().getFullYear()} ClientScout. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
