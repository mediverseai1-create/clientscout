import { Simple } from "@/components/simple";
export const metadata = { title: "Changelog" };
export default function Page() {
  return <Simple title="Product releases" sub="Releases of ClientScout." sections={[{ h: "Version 1.0", items: [["Lead workspace", "Import, search, score and export."], ["Campaigns", "Sequences and per-lead drafts."], ["Website chat", "Knowledge-grounded answers and qualification."], ["Call desk", "Talking points and outcome log."], ["Ad copy studio", "Saved variations."], ["Analytics", "Counts from your own records."]] }]}/>;
}
