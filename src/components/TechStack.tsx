import { stackGroups } from "@/data/stack";
import { FEATURE_ICONS } from "./icons";
import { SectionHeader } from "./ui";

/** Every kind of stack we build with, as six cards on the tint panel. Home page and the MVP service pages. */
export function TechStack({ title = "The tech stack we build with." }: { title?: string }) {
  return (
    <section className="stack container" id="tech-stack">
      <SectionHeader
        pill="Tech stack"
        title={title}
        lead="Web, mobile, backend, AI and cloud. We pick the stack that fits your product, and the code is yours."
        titleClass="svc-sec__title"
      />
      <ul className="stack__grid">
        {stackGroups.map((g) => {
          const Icon = FEATURE_ICONS[g.icon];
          return (
          <li key={g.title} className="stack__card">
            <span className="stack__icon" aria-hidden="true">
              <Icon />
            </span>
            <h3 className="stack__title">{g.title}</h3>
            <ul className="stack__items">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
