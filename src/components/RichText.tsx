import Link from "next/link";

/** Inline text with **bold** and [links](/path), as used in content/pages.ts. */
export function RichText({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*(?!\*)|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}><RichText text={part.slice(2, -2)} /></strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return link[2].startsWith("/") ? <Link key={i} href={link[2]}>{link[1]}</Link> : <a key={i} href={link[2]}>{link[1]}</a>;
  });
}
