import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { contentPages, getContentPage } from "@/content/pages";

// Every page in content/pages.ts: /pricing, /services/..., /industries/..., /compare/... Anything else is a 404.
type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = () => contentPages.map((p) => ({ path: p.path.split("/").filter(Boolean) }));

const find = async (params: Props["params"]) => getContentPage("/" + (await params).path.join("/"));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  if (!page) return {};
  return pageMeta({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    type: page.updated ? "article" : "website",
    updated: page.updated,
  });
}

export default async function Page({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
