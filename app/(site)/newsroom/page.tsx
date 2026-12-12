import { Simple } from "@/components/simple";
export const metadata = { title: "Newsroom" };
export default function Page() {
  return <Simple cta={false} title="Newsroom" sub="Company facts for writers. There is no press coverage to list yet." sections={[{ h: "Company info", items: [["What it is", "A sales workspace with AI assistance for outreach and website chat."], ["Name", "ClientScout, one word, capital C and S."], ["Press enquiries", "Use the contact form.", "/contact-us"]] }]}/>;
}
