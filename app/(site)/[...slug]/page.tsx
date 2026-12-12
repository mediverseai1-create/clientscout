import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ProductPage } from "@/components/marketing";

type P = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((k) => ({ slug: k.split("/") }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = pages[(await params).slug.join("/")];
  return p ? { title: p.meta, description: p.lead } : {};
}
export default async function Page({ params }: P) {
  const p = pages[(await params).slug.join("/")];
  if (!p) notFound();
  return <ProductPage p={p}/>;
}
