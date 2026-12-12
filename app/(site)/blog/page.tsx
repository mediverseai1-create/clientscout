import { Simple } from "@/components/simple";
import { posts } from "@/content/articles";
export const metadata = { title: "Blog" };
export default function Page() {
  return <Simple title="The ClientScout blog" sub="Practical notes on outbound, inbound and using AI sensibly." sections={[{ h: "Latest", items: Object.entries(posts).map(([s, p]) => [p.title, p.summary, `/blog/${s}`] as [string, string, string]) }]}/>;
}
