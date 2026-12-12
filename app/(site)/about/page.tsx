import { Simple } from "@/components/simple";
import { Face } from "@/components/art";
export const metadata = { title: "About" };
export default function Page() {
  return <Simple title="Selling should leave room for people" sub="We build tools that take the preparation off your plate so the conversation gets your full attention." sections={[
    { h: "What we believe", items: [["Relevance over volume", "Fewer, better messages serve sender and recipient."], ["People decide", "AI drafts and suggests. You approve."], ["Honest output", "If the system does not know, it should say so."]] },
    { h: "How we work", items: [["Your data is yours", "Export it or delete it."], ["Plain language", "No inflated numbers or borrowed logos."], ["Ship and listen", "Small releases, shaped by feedback."]] },
  ]}><div className="flex justify-center gap-4 rounded-2xl bg-lilac pt-8"><Face who="nova" className="h-56"/><Face who="miles" className="h-56"/></div><p className="mt-3 text-center text-sm text-muted">Nova and Miles are illustrated AI assistants, not staff.</p></Simple>;
}
