import { Simple } from "@/components/simple";
export const metadata = { title: "Trust" };
export default function Page() {
  return <Simple cta={false} title="Trust and security" sub="What is in place today, and what is not." sections={[{ h: "In place", items: [["Workspace isolation", "Database row-level security."], ["Server-side secrets", "AI and service keys never reach the browser."], ["Private files", "Documents are readable only by your workspace."], ["Human approval", "No automatic sending."], ["Export and delete", "Your records stay under your control."], ["HTTPS", "Provided by the hosting layer."]] }, { h: "Not available", items: [["SOC 2 or ISO 27001", "No certification is held."], ["SSO / SAML", "Not offered yet."], ["Penetration test report", "None has been commissioned."]] }]}/>;
}
