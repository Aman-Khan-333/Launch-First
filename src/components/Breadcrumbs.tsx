import Link from "next/link";
import { JsonLd, breadcrumbSchema } from "./JsonLd";

export type Crumb = { name: string; path: string };

/**
 * The visible trail ("Home › Guides › MVP examples") and its BreadcrumbList schema, from one list, so the two
 * always match. The last crumb is the current page and isn't a link.
 */
export function Breadcrumbs({ trail, className = "" }: { trail: Crumb[]; className?: string }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav aria-label="Breadcrumb" className={`crumbs ${className}`.trim()}>
        <ol>
          {trail.map((c, i) =>
            i < trail.length - 1 ? (
              <li key={c.path}>
                <Link href={c.path}>{c.name}</Link>
              </li>
            ) : (
              <li key={c.path} aria-current="page">
                {c.name}
              </li>
            ),
          )}
        </ol>
      </nav>
    </>
  );
}
