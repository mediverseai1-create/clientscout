import Link from "next/link";
import { AppMock, Face, Panel } from "@/components/art";
import { Heading, Security, ClosingCta, Marquee } from "@/components/sections";
import { Playbooks, Journey, StackTabs, Results } from "@/components/home";

const meet = [
  { w: "nova" as const, tag: "Nova, the outbound scout", title: "Nova carries your outbound from list to follow-up", text: "Cold introductions, deals that went quiet and existing customers ready for more: Nova researches the angle and drafts the message for your approval.", points: ["Prospect research","Personal drafts","Multi-step sequences","Reply suggestions"], href: "/outbound-scout", cta: "See how Nova works", panel: "Conversation", rows: [["Draft to Priya","Your team is growing in Europe","REVIEW"],["Priya replied","Happy to look next week","REPLY"],["Meeting logged","Thursday 10:00","BOOKED"]] as [string,string,string][] },
  { w: "miles" as const, tag: "Miles, the inbound scout", title: "Miles turns website questions into qualified conversations", text: "He answers from your own notes, checks fit against your criteria, shares your booking link and saves the full transcript for your team.", points: ["Page view tracking","Website chat","Lead qualification","Booking link","Human handoff"], href: "/inbound-scout", cta: "See how Miles works", panel: "Website chat", rows: [["Visitor asks","Can it handle two regions?","NEW"],["Miles answers","From your setup guide","SENT"],["Fit confirmed","Booking link shared","QUALIFIED"]] as [string,string,string][] },
];

export default function Home() {
  return (
    <>
      <section className="hero-bg overflow-hidden rounded-b-2xl pt-40">
        <div className="wrap relative text-center">
          <h1 className="h1">Your whole pipeline,<br/>scouted by AI teammates</h1>
          <p className="mx-auto mt-5 max-w-md text-[17px] text-white/75">One workspace. Nova handles outbound preparation and Miles covers your website. Your people close.</p>
          <Link href="/signup" className="btn btn-white mt-7">Get started →</Link>
          <div className="mb-10 mt-8 flex flex-wrap justify-center gap-2">{["CSV import","CSV export","Website chat","Booking links","Private storage","Human approval"].map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <AppMock people/>
        </div>
      </section>

      <section className="rounded-b-2xl bg-white py-28">
        <div className="wrap">
          <Heading title="Meet Nova and Miles" sub="Two AI scouts working from the same knowledge, alongside the people on your team."/>
          {meet.map((m) => (
            <div key={m.w} className="mb-5 grid gap-3 lg:grid-cols-2">
              <div className="rounded-2xl bg-cream p-8 md:p-12">
                <span className={`inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm ${m.w === "nova" ? "bg-lilac" : "bg-mint"}`}><Face who={m.w} className="h-8 w-7"/>{m.tag}</span>
                <h3 className="mt-5 max-w-sm text-[28px] leading-tight">{m.title}</h3><p className="mt-3 max-w-sm text-muted">{m.text}</p>
                <ul className="my-6 space-y-2">{m.points.map((p) => <li key={p} className="card w-fit px-3 py-2 text-sm">✓ {p}</li>)}</ul>
                <Link href={m.href} className="btn btn-brand">{m.cta} →</Link>
              </div>
              <div className="flex min-w-0 flex-col justify-center"><Panel title={m.panel} sub="Sample data" tone={m.w === "miles" ? "mint" : undefined} face={m.w} rows={m.rows}/></div>
            </div>
          ))}
        </div>
      </section>

      <section className="purple rounded-b-2xl py-24"><div className="wrap"><Heading light title="How teams could run it" sub="Start with one motion and add the next when you are ready. These are illustrations of typical use."/><Playbooks/></div></section>

      <section className="py-28"><div className="wrap"><Heading title={<>From first signal<br/><span className="rainbow">to a meeting that matters</span></>} sub="Follow how Nova, Miles and your rep work one sample account together."/><Journey/></div></section>

      <section className="py-20"><div className="wrap"><Heading title={<>Built for the way<br/>you sell</>}/><Results/><div className="mt-8 text-center"><Link href="/playbooks" className="btn btn-line">All example playbooks</Link></div></div></section>

      <section className="soft-bg py-24"><div className="wrap"><Heading title={<>Your sales toolkit<br/>under one roof</>} sub="Look at the work behind each result."/><StackTabs/></div></section>

      <section className="purple overflow-hidden rounded-2xl pt-24">
        <div className="wrap"><Heading light kicker="Company knowledge + lead context" title={<>Give your scouts<br/>something true to say</>} sub="Add your product notes, customer history and messaging guidance once. Nova writes from it and Miles answers from it."/>
          <div className="mb-14 flex flex-wrap justify-center gap-3">{["Knowledge sources","Lead history","Qualification rules","Human ownership"].map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="-mb-16"><AppMock/></div></div>
      </section>

      <Security/>

      <section className="py-20"><div className="wrap"><Heading title="Where it fits" sub="ClientScout works beside the tools you already use."/></div>
        <Marquee items={["CSV from any CRM","Your own email client","Your calendar booking link","Your phone or softphone","Your ad manager","Any website, one script tag"]}/>
      </section>

      <ClosingCta/>
    </>
  );
}
