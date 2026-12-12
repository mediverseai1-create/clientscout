"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo, Face } from "./art";
import { menus } from "@/content/nav";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const f = () => setScrolled(scrollY > 20); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  const menu = menus.find((m) => m.label === open);
  const solid = scrolled || path !== "/";
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white" onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
      <div className={`transition-colors ${solid || drawer ? "bg-brand/85 backdrop-blur-md" : ""}`}>
        <div className="mx-auto flex h-[78px] max-w-[1366px] items-center justify-between gap-3 px-4 lg:px-10">
          <Link href="/" aria-label="ClientScout home"><Logo/></Link>
          <nav className="hidden items-center gap-7 text-[15px] font-medium xl:flex" aria-label="Main">
            {menus.map((m) => <button key={m.label} aria-expanded={open === m.label} onMouseEnter={() => setOpen(m.label)} onClick={() => setOpen(m.label)} className="hover:text-lilac2">{m.label} <span className="text-xs">⌄</span></button>)}
            <Link href="/pricing" onMouseEnter={() => setOpen(null)} className="hover:text-lilac2">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4 text-[15px] font-medium">
            <Link href="/request-demo" className="hidden md:block">Get a demo</Link>
            <span className="hidden text-white/30 md:block">|</span>
            <Link href="/login" className="hidden sm:block">Login</Link>
            <span className="hidden sm:block"><Link href="/signup" className="btn btn-ghost">Get started →</Link></span>
            <button className="text-2xl xl:hidden" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)}>{drawer ? "✕" : "☰"}</button>
          </div>
        </div>
      </div>
      {menu && (
        <div className="absolute inset-x-0 hidden px-3 xl:block">
          <div className="mx-auto flex max-w-[1232px] overflow-hidden rounded-3xl border-8 border-white/20 bg-cream bg-clip-padding text-ink shadow-2xl">
            {menu.feature?.side === "left" && <Feature f={menu.feature}/>}
            <div className="grid flex-1 grid-cols-2 gap-8 p-7">
              {menu.columns.map((c) => <div key={c.title}><p className="mb-3 text-muted">{c.title}</p>{c.items.map(([t, d, href]) => (
                <Link key={t} href={href} onClick={() => setOpen(null)} className="flex gap-4 rounded-xl p-3 hover:bg-lilac"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line bg-white text-brand">◎</span><span><b className="block text-[15px]">{t}</b><span className="text-sm text-muted">{d}</span></span></Link>
              ))}</div>)}
            </div>
            {menu.feature?.side === "right" && <Feature f={menu.feature}/>}
          </div>
        </div>
      )}
      {drawer && (
        <nav className="h-[calc(100dvh-78px)] overflow-y-auto bg-cream p-6 text-ink xl:hidden" aria-label="Mobile">
          {menus.map((m) => <details key={m.label} className="border-b border-line py-3"><summary className="display cursor-pointer text-2xl">{m.label}</summary>{m.columns.flatMap((c) => c.items).map(([t, , href]) => <Link key={t} href={href} onClick={() => setDrawer(false)} className="block py-2 pl-3">{t}</Link>)}</details>)}
          <Link href="/pricing" className="display block border-b border-line py-3 text-2xl">Pricing</Link>
          <Link href="/login" className="display block border-b border-line py-3 text-2xl">Login</Link>
          <Link href="/request-demo" className="btn btn-line mt-5 w-full">Get a demo</Link>
          <Link href="/signup" className="btn btn-brand mt-3 w-full">Get started →</Link>
        </nav>
      )}
    </header>
  );
}

function Feature({ f }: { f: NonNullable<(typeof menus)[number]["feature"]> }) {
  return (
    <div className="w-[30%] shrink-0 bg-lilac p-7">
      <p className="mb-3 text-muted">{f.kicker}</p>
      <div className="flex h-48 items-end justify-center overflow-hidden rounded-xl bg-gradient-to-b from-lilac2 to-brand2">{f.who ? <Face who={f.who} className="h-44"/> : <span className="display self-center px-6 text-center text-2xl text-white">{f.art}</span>}</div>
      <h3 className="mt-4 text-2xl">{f.title}</h3><p className="my-3 text-sm text-muted">{f.text}</p>
      <Link href={f.href} className="btn btn-brand btn-sm">{f.cta} →</Link>
    </div>
  );
}
