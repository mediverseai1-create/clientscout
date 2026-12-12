import { Simple } from "@/components/simple";
import { stories } from "@/content/home";
export const metadata = { title: "Example playbooks" };
export default function Page() {
  return <Simple title="Example playbooks" sub="Illustrations of how different teams could use ClientScout. They are not customer case studies." sections={[{ h: "Scenarios", items: stories.map((s) => [s.role, s.text] as [string, string]) }, { h: "Try one", items: [["Founder outbound", "Twenty leads, one campaign, one week.", "/cold-outbound"], ["Quiet deals", "Reopen last quarter's pipeline.", "/crm-reactivation"], ["Website chat", "Answer visitors after hours.", "/inbound-scout"]] }]}/>;
}
