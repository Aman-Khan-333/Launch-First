import { textFor, textPaths } from "@/lib/ai-text";
import { facts } from "@/lib/site-facts";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => textPaths.map((p) => ({ path: p.split("/").filter(Boolean) }));

/** /ai, /ai/pricing, ...: the plain-text version of each page. */
export async function GET(_: Request, { params }: Props) {
  const path = "/" + ((await params).path ?? []).join("/");
  const text = textFor(path);
  if (!text) return new Response("Not found", { status: 404 });
  return new Response(text, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Google should index the normal page, not this copy.
      "X-Robots-Tag": "googlebot: noindex",
      Link: `<${facts.url}${path}>; rel="canonical"`,
    },
  });
}
