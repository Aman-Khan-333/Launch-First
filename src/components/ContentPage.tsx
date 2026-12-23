import { HeroGlow } from "@/components/HeroGlow";
import Link from "next/link";
import type { Block, ContentPage as Page } from "@/content/types";
import { getCase } from "@/data/cases";
import { factStrip } from "@/lib/site-facts";
import { CaseCard } from "./CaseStudies";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { CaseScene } from "./CaseScene";
import { CalendarCheckIcon, Check, ChevronRight, ClockIcon, FEATURE_ICONS, ShieldKeyIcon, TagIcon } from "./icons";
import { getContentPage } from "@/content/pages";
import { JsonLd, articleSchema, faqSchema, servicePageSchema } from "./JsonLd";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Nav } from "./Nav";
import { RichText } from "./RichText";
import { CompanyPage } from "./CompanyPage";
import { GuidePage } from "./GuidePage";
import { IndustryPage } from "./IndustryPage";
import { ServicePage } from "./ServicePage";
import { MeetCallButton, Pill, SectionHeader } from "./ui";

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

function Intro({ text }: { text?: string }) {
  return text ? (
    <p className="pg-text">
      <RichText text={text} />
    </p>
  ) : null;
}

/** A block's content without its heading. The service template shows the intro under its own heading (hideIntro). */
export function BlockBody({ block: b, hideIntro = false }: { block: Block; hideIntro?: boolean }) {
  const intro = hideIntro ? undefined : "intro" in b ? b.intro : undefined;
  switch (b.kind) {
    case "features":
      return (
        <>
          <Intro text={intro} />
          <ul className="pg-features">
            {b.items.map((f) => {
              const Icon = FEATURE_ICONS[f.icon];
              const inner = (
                <>
                  <span className="pg-features__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{f.title}</h3>
                  {f.body && <p>{f.href ? f.body : <RichText text={f.body} />}</p>}
                  {f.href && <ChevronRight className="pg-features__go" />}
                </>
              );
              return (
                <li key={f.title}>
                  {f.href ? (
                    <Link href={f.href} className="pg-features__link">
                      {inner}
                    </Link>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </>
      );
    case "showcase":
      return (
        <>
          <Intro text={intro} />
          <ul className="pg-show">
            {b.items.map((s) => {
              const c = getCase(s.slug);
              if (!c) return null;
              return (
                <li key={s.slug}>
                  <Link href={`/case-studies/${c.slug}`} className="pg-show__link">
                    <div className="pg-show__media">
                      <CaseScene c={c} variant="tile" />
                    </div>
                    <span className="pg-show__head">
                      <strong>{c.name}</strong>
                      <span>{c.tag}</span>
                    </span>
                    <span className="pg-show__body">{s.body}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      );
    case "text":
      return b.paras.map((p) => (
        <p key={p} className="pg-text">
          <RichText text={p} />
        </p>
      ));
    case "list":
      return (
        <>
          <Intro text={intro} />
          <ul className="pg-list">
            {b.items.map((item) => (
              <li key={item}>
                <Check className="pg-list__icon" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </>
      );
    case "steps":
      return (
        <>
        <Intro text={intro} />
        <ol className="pg-steps">
          {b.items.map((s, i) => (
            <li key={s.title}>
              <span className="pg-steps__num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p className="pg-text">
                  <RichText text={s.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
        </>
      );
    case "table":
      return (
        <>
          <Intro text={intro} />
          <div
            className="pg-table"
            tabIndex={0}
            role="region"
            aria-label={b.label}
          >
            <table>
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} data-label={b.head[i] || undefined}>
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    case "quote":
      return (
        <figure className="pg-quote">
          <blockquote>&ldquo;{b.quote}&rdquo;</blockquote>
          <figcaption>{b.by}</figcaption>
        </figure>
      );
    case "links":
      return (
        <ul className="pg-links">
          {b.items.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>
                <span>
                  <strong>{l.title}</strong>
                  {l.body}
                </span>
                <ChevronRight />
              </Link>
            </li>
          ))}
        </ul>
      );
  }
}

/** Page header with the site's corner glow. Also used by the case study list and the 404 page. */
export function PageHeader({
  pill,
  title,
  lead,
  trail,
  children,
}: {
  pill: string;
  title: React.ReactNode;
  lead?: string;
  trail?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <div className="cs-top">
      <HeroGlow />
      <header className="pg-head container">
        {trail && <Breadcrumbs trail={trail} className="pg-head__crumbs" />}
        <Pill>{pill}</Pill>
        <h1 className="h2 pg-head__title">{title}</h1>
        {lead && <p className="pg-head__lead">{lead}</p>}
        {children}
      </header>
    </div>
  );
}

const ctaIcons = [TagIcon, CalendarCheckIcon, ShieldKeyIcon, ClockIcon];

/**
 * Dark closing section: related case studies (if any), then the scope call with the four promises from the fact
 * strip. With no case studies above, the divider is dropped (pages.css), since there is nothing to separate.
 */
export function PageCta({ slugs = [] }: { slugs?: string[] }) {
  const related = slugs.map(getCase).filter((c) => !!c);
  return (
    <section
      className={
        related.length ? "cases-section pg-cta" : "cases-section cs2-cta pg-cta"
      }
      data-nav-dark
    >
      {related.length > 0 && (
        <div className="cases">
          <div className="container">
            <SectionHeader
              dark
              pill="Case studies"
              title="See what we've built."
              titleClass="process__title"
            />
          </div>
          <ul className="cases__grid container">
            {related.map((c) => (
              <CaseCard key={c.slug} c={c} />
            ))}
          </ul>
        </div>
      )}
      <div className="vids__cta container">
        <div>
          <h2 className="vids__cta-title">Tell us what you want to build</h2>
          <p className="vids__cta-text">
            Book a free scope call. We&apos;ll tell you what your first version
            needs, and give you one fixed price before any code is written.
          </p>
        </div>
        <MeetCallButton />
      </div>
      <ul className="pg-cta__facts container">
        {factStrip.map((f, i) => {
          const Icon = ctaIcons[i];
          return (
            <li key={f.label}>
              <span className="pg-cta__icon" aria-hidden="true">
                {Icon && <Icon />}
              </span>
              <span>
                <strong>{f.value}</strong>
                <span>{f.note}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Home, then each parent section that is a page, then this page: /services/ai-mvp-development → Home › Services › AI MVP. */
export function trailFor(page: Page) {
  const parts = page.path.split("/").filter(Boolean);
  const parents = parts.slice(0, -1).map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  return [
    { name: "Home", path: "/" },
    ...parents.flatMap((path) => {
      const p = getContentPage(path);
      return p ? [{ name: p.name, path }] : [];
    }),
    { name: page.name, path: page.path },
  ];
}

export function ContentPage({ page }: { page: Page }) {
  if (page.layout === "service") return <ServicePage page={page} />;
  if (page.layout === "guide") return <GuidePage page={page} />;
  if (page.layout === "industry") return <IndustryPage page={page} />;
  if (page.layout === "company") return <CompanyPage page={page} />;
  return (
    <>
      {page.faqs && <JsonLd data={faqSchema(page.faqs)} />}
      {page.updated && <JsonLd data={articleSchema(page)} />}
      {page.path.startsWith("/services/") && <JsonLd data={servicePageSchema(page)} />}
      <Nav />
      <main className="pg">
        <PageHeader pill={page.pill} title={page.h1} lead={page.lead} trail={trailFor(page)}>
          {page.updated && (
            <p className="pg-head__updated">
              Updated{" "}
              <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </p>
          )}
          <MeetCallButton wrapClassName="pg-head__cta" />
        </PageHeader>
        {page.facts && (
          <dl className="pg-facts container">
            {factStrip.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  <span>{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {page.blocks.length > 0 && (
          <div className="pg-body container">
            {page.blocks.map((b) => (
              <section key={b.label} id={b.id} className="pg-row">
                <h2 className="pg-row__title">{b.label}</h2>
                <div className="pg-row__body">
                  <BlockBody block={b} />
                </div>
              </section>
            ))}
          </div>
        )}
        {page.faqs && <Faq items={page.faqs} />}
        <PageCta slugs={page.cases} />
      </main>
      <Footer />
    </>
  );
}
