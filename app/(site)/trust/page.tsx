import { Simple } from "@/components/simple";
export const metadata = { title: "Trust" };
export default function Page() {
  return <Simple cta={false} title="Trust and security" sub="The controls that protect your business data." sections={[{ h: "Controls", items: [["Workspace isolation", "Database row-level security."], ["Server-side secrets", "AI and service keys never reach the browser."], ["Private files", "Documents are readable only by your workspace."], ["Human approval", "No automatic sending."], ["Export and delete", "Your records stay under your control."], ["HTTPS", "Provided by the hosting layer."]] }]}/>;
}
