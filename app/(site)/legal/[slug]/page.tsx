import { notFound } from "next/navigation";
import { legal } from "@/content/articles";
import { ArticleView } from "@/components/article";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map((slug) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = legal[(await params).slug];
  if (!a) notFound();
  return <ArticleView a={a}/>;
}
