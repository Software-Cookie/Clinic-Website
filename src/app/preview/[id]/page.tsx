import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Experience } from "@/components/Experience";
import { verticals, type VerticalId } from "@/config/verticals";

export const dynamicParams = false;
export const metadata: Metadata = { title: "Identity preview", robots: { index: false, follow: false } };
export const generateStaticParams = () => Object.keys(verticals).map((id) => ({ id }));

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vertical = verticals[id as VerticalId];
  if (!vertical) notFound();
  return <Experience vertical={vertical} preview />;
}
