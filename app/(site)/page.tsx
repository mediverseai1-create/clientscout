import { Icon } from "@/components/icons";
import Link from "next/link";
import { AppMock, Face, Panel } from "@/components/art";
import { Heading, Security, ClosingCta, Marquee } from "@/components/sections";
import { Playbooks, Journey, StackTabs, Results } from "@/components/home";

const meet = [
  { w: "nova" as const, tag: "Nova, the outbound scout", title: "Nova turns a raw account list into prioritized pipeline", text: "Nova analyzes each account against your ideal customer, predicts fit with a written rationale, plans the sequence and drafts every message for approval.", points: ["Account analysis","Predictive fit scoring","Automated sequences","Reply intent and next action"], href: "/outbound-scout", panel: "Conversation", rows: [["Draft to Priya","Your team is growing in Europe","REVIEW"],["Priya replied","Happy to look next week","REPLY"],["Meeting logged","Thursday 10:00","BOOKED"]] as [string,string,string][] },
  { w: "miles" as const, tag: "Miles, the inbound scout", title: "Miles converts website demand the moment it appears", text: "Miles answers from your company knowledge, decides whether each buyer qualifies, routes them to your booking link and records the full transcript.", points: ["Buyer activity tracking","Instant AI answers","Automated qualification","Meeting routing","Sales handoff"], href: "/inbound-scout", panel: "Website chat", rows: [["Visitor asks","Can it handle two regions?","NEW"],["Miles answers","From your setup guide","SENT"],["Fit confirmed","Booking link shared","QUALIFIED"]] as [string,string,string][] },
];

export default function Home() {
  return (
    <>
      <section className="hero-bg overflow-hidden rounded-b-2xl pt-40">
        <div className="wrap relative text-center">
          <h1 className="h1">The AI engine that builds<br className="hidden sm:block"/> your B2B revenue pipeline</h1>
          <p className="mx-auto mt-5 max-w-md text-[17px] text-white/75">ClientScout analyzes every account, predicts fit, decides the next action and automates drafting and qualification, so revenue teams move faster at lower cost.</p>
          <Link href="/signup" className="btn btn-white mt-7">Sign up</Link>
          <div className="mb-10 mt-8 flex flex-wrap justify-center gap-2">{["Fit scoring","Next-step decisions","Automated drafting","Buyer qualification","Isolated data","Human approval"].map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <AppMock people/>
        </div>
      </section>

      <section className="rounded-b-2xl bg-white py-28">
        <div className="wrap">
          <Heading title="Meet Nova and Miles" sub="Two AI agents on one intelligence layer, built to raise revenue capacity without raising headcount."/>
          {meet.map((m) => (
            <div key={m.w} className="mb-5 grid gap-3 lg:grid-cols-2">
              <div className="rounded-2xl bg-cream p-8 md:p-12">
                <span className={`inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm ${m.w === "nova" ? "bg-lilac" : "bg-mint"}`}><Face who={m.w} className="h-8 w-7"/>{m.tag}</span>
                <h3 className="mt-5 max-w-sm text-[28px] leading-tight">{m.title}</h3><p className="mt-3 max-w-sm text-muted">{m.text}</p>
                <ul className="my-6 space-y-2">{m.points.map((p) => <li key={p} className="card w-fit px-3 py-2 text-sm"><Icon name="check" className="mr-2 text-brand"/>{p}</li>)}</ul>
              </div>
              <div className="flex min-w-0 flex-col justify-center"><Panel title={m.panel} sub="Sample data" tone={m.w === "miles" ? "mint" : undefined} face={m.w} rows={m.rows}/></div>
            </div>
          ))}
        </div>
      </section>

      <section className="purple rounded-b-2xl py-24"><div className="wrap"><Heading light title="Where AI creates leverage" sub="Illustrative scenarios showing how B2B teams deploy the engine."/><Playbooks/></div></section>

      <section className="py-28"><div className="wrap"><Heading title={<>From buying signal<br/><span className="rainbow">to booked revenue conversation</span></>} sub="One sample account, analyzed, decided and advanced by AI, then closed by your rep."/><Journey/></div></section>

      <section className="py-20"><div className="wrap"><Heading title={<>Built for the teams<br/>that own revenue</>}/><Results/></div></section>

      <section className="soft-bg py-24"><div className="wrap"><Heading title={<>One AI platform for<br/>the entire revenue motion</>} sub="Analysis, prediction, decisions and automation working from a single data layer."/><StackTabs/></div></section>

      <section className="purple overflow-hidden rounded-2xl pt-24">
        <div className="wrap"><Heading light kicker="Company knowledge + lead context" title={<>Your company knowledge,<br/>operating at scale</>} sub="Load product facts, account history and qualification rules once. Every AI decision, draft and answer runs on them."/>
          <div className="mb-14 flex flex-wrap justify-center gap-3">{["Knowledge sources","Lead history","Qualification rules","Human ownership"].map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <div className="-mb-16"><AppMock/></div></div>
      </section>

      <Security/>

      <section className="py-20"><div className="wrap"><Heading title="Deploys into your stack" sub="ClientScout operates alongside the systems your business already runs."/></div>
        <Marquee items={["CSV from any CRM","Company email","Booking calendars","Business phone systems","Ad platforms","Any website, one script tag"]}/>
      </section>

      <ClosingCta/>
    </>
  );
}
