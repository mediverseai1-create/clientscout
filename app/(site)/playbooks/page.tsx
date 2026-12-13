import { Simple } from "@/components/simple";
import { stories } from "@/content/home";
export const metadata = { title: "Playbooks" };
export default function Page() {
  return <Simple title="Playbooks" sub="How B2B teams deploy ClientScout. Each scenario is illustrative." sections={[{ h: "Scenarios", items: stories.map((s) => [s.role, s.text] as [string, string]) }, { h: "Motions", items: [["Founder outbound", "Twenty leads, one campaign, one week.", "/cold-outbound"], ["Quiet deals", "Reopen last quarter's pipeline.", "/crm-reactivation"], ["Website chat", "Answer visitors after hours.", "/inbound-scout"]] }]}/>;
}
