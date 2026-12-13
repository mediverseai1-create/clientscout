import { Simple } from "@/components/simple";
import { posts } from "@/content/articles";
export const metadata = { title: "Blog" };
export default function Page() {
  return <Simple title="The ClientScout blog" sub="Operating notes on AI, outbound and inbound revenue." sections={[{ h: "Latest", items: Object.entries(posts).map(([s, p]) => [p.title, p.summary, `/blog/${s}`] as [string, string, string]) }]}/>;
}
