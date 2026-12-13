import { Icon } from "@/components/icons";
import Link from "next/link";
import { Face } from "@/components/art";
import { ClosingCta, Heading } from "@/components/sections";
import { offers, plans, prices } from "@/lib/plans";
export const metadata = { title: "Pricing" };
const included: [string, string[]][] = [
  ["Platform", ["Lead import and export", "Campaigns and drafts", "Website chat and tracking", "Do-not-contact status", "Analytics"]],
  ["Getting started", ["Guided deployment checklist", "Help center", "Knowledge uploads", "Booking link support"]],
  ["Data and control", ["Workspace isolation", "Private file storage", "Approval before sending", "Delete at any time"]],
];
export default function Pricing() {
  return (
    <>
      <section className="pb-20 pt-36"><div className="wrap">
        <Heading title="AI capacity priced for return" sub="Every account includes 50 AI credits a month. Scale with Nova, Miles or the full engine."/>
        <div className="grid gap-4 lg:grid-cols-3">{offers.map((o) => (
          <div key={o.key} className={`relative rounded-2xl p-4 ${o.key === "bundle" ? "bg-lilac" : "card"}`}>
            {o.key === "bundle" && <span className="absolute -top-3 right-6 rounded-full bg-brand px-3 py-1 text-xs text-white">Recommended</span>}
            <div className={`flex h-44 items-end justify-center overflow-hidden rounded-xl ${o.key === "inbound" ? "bg-mint" : "bg-lilac2"}`}>{o.who.map((w) => <Face key={w} who={w} className="h-40"/>)}</div>
            <h3 className="mt-4 text-3xl">{o.title}</h3><p className="mt-1 min-h-12 text-sm text-muted">{o.text}</p>
            <p className="mt-3"><span className="display text-5xl">${prices[o.key]}</span> <span className="text-sm text-muted">per month</span></p>
            <p className="my-3 text-sm"><b>{plans[o.key].credits.toLocaleString("en-US")}</b> AI credits per month</p>
            <Link href={`/checkout?plan=${o.key}`} className={`btn w-full ${o.key === "bundle" ? "btn-brand" : "btn-line"}`}>Sign up</Link>
            <p className="mt-5 text-sm font-bold">{o.head}</p><ul className="mt-2 text-sm text-muted">{o.points.map((p) => <li key={p} className="border-t border-line py-2"><Icon name="check" className="mr-2 text-brand"/>{p}</li>)}</ul>
          </div>))}
        </div>
      </div></section>
      <section className="py-20"><div className="wrap"><Heading title="What every plan includes" sub="Including the entry tier."/><div className="grid gap-4 md:grid-cols-3">{included.map(([t, l]) => <div key={t} className="card p-7"><h3 className="mb-4 text-2xl">{t}</h3>{l.map((x) => <p key={x} className="py-1.5 text-sm text-muted"><Icon name="check" className="mr-2 text-brand"/>{x}</p>)}</div>)}</div></div></section>
      <section className="py-10"><div className="wrap"><Heading title="Compare plans"/><div className="overflow-x-auto"><table className="card w-full min-w-[560px] text-sm"><thead><tr className="text-left">{["", "Free", "Outbound", "Both", "Inbound"].map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead><tbody><tr className="border-t border-line"><td className="p-4">Price per month</td>{[0, prices.outbound, prices.bundle, prices.inbound].map((p, i) => <td key={i} className="p-4">${p}</td>)}</tr><tr className="border-t border-line"><td className="p-4">AI credits / month</td>{[plans.free, plans.outbound, plans.bundle, plans.inbound].map((p, i) => <td key={i} className="p-4">{p.credits}</td>)}</tr>{["All workspace features", "CSV export", "Website chat"].map((f) => <tr key={f} className="border-t border-line"><td className="p-4">{f}</td>{[0, 1, 2, 3].map((i) => <td key={i} className="p-4"><Icon name="check" className="text-brand"/></td>)}</tr>)}</tbody></table></div></div></section>
      <ClosingCta/>
    </>
  );
}
