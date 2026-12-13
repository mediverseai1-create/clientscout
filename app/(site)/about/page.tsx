import { Simple } from "@/components/simple";
import { Face } from "@/components/art";
export const metadata = { title: "About" };
export default function Page() {
  return <Simple title="AI-native infrastructure for B2B revenue" sub="ClientScout analyzes, predicts, decides and automates the work that stands between a business and its next contract." sections={[
    { h: "What we believe", items: [["Relevance over volume", "Fewer, better messages serve sender and recipient."], ["People decide", "AI drafts and suggests. You approve."], ["Honest output", "If the system does not know, it should say so."]] },
    { h: "How we work", items: [["Your data is yours", "Export it or delete it."], ["Plain language", "No inflated numbers or borrowed logos."], ["Ship and listen", "Frequent releases driven by operator feedback."]] },
  ]}><div className="flex justify-center gap-4 rounded-2xl bg-lilac pt-8"><Face who="nova" className="h-56"/><Face who="miles" className="h-56"/></div><p className="mt-3 text-center text-sm text-muted">Nova and Miles are illustrated AI assistants, not staff.</p></Simple>;
}
