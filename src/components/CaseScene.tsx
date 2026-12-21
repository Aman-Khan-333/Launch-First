import Image from "next/image";
import { cardImage, phoneScreens, type CaseStudy } from "@/data/cases";

type Screen = { src: string; alt: string; width: number; height: number };

/** A phone drawn in CSS around a real app screen: bezel, island and side buttons. Sized by --w on the parent. */
export function Phone({ screen, sizes, priority = false, className = "" }: {
  screen: Screen;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__screen">
        <Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

/** Browser window with the product screenshot, floating on the scene's backdrop. */
export function Window({ c, sizes, priority }: { c: CaseStudy; sizes: string; priority: boolean }) {
  const img = cardImage(c);
  return (
    <div className="scene__window">
      <div className="scene__bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Image src={img.src} alt={`${c.name} product screenshot`} width={img.width} height={img.height} sizes={sizes} priority={priority} />
    </div>
  );
}

/**
 * The project's presentation scene: its own colour backdrop with the product placed on it.
 * - a finished mockup (web + phone composites) fills the scene
 * - three phone screens stand side by side in device frames
 * - a web product with an app: the browser window with the phone in front of it
 * - a web product: the browser window, running off the bottom edge
 * "tile" is the card on /case-studies; "hero" is the banner at the top of a case study.
 */
/** `asWeb`: show a web + mobile product by its web screenshot (used when the list is filtered to web platforms). */
export function sceneLayout(c: CaseStudy, asWeb = false) {
  if (asWeb && c.image && c.kind.includes("web")) return "web";
  const phones = phoneScreens(c);
  return c.mockup ? "mockup" : phones.length >= 3 ? "phones" : phones.length ? "combo" : "web";
}

/**
 * Web products: the card screenshot already carries its own backdrop and window edge, and runs off its right and
 * bottom edges by design. So it isn't framed again: it fills a tile, and in the banner it stands at the right,
 * meeting the banner's right and bottom edges, with the project's name and summary (children) on the left.
 */
export function CaseScene({ c, variant, priority = false, asWeb = false, children }: {
  c: CaseStudy;
  variant: "tile" | "hero";
  priority?: boolean;
  asWeb?: boolean;
  children?: React.ReactNode;
}) {
  const phones = phoneScreens(c);
  const hero = variant === "hero";
  const winSizes = hero ? "(max-width: 900px) 100vw, 1000px" : "(max-width: 760px) 100vw, 640px";
  const phoneSizes = hero ? "(max-width: 900px) 30vw, 260px" : "(max-width: 760px) 30vw, 180px";
  // Apps with designed screens stand as three phones; a web product shows its screenshot card.
  const layout = sceneLayout(c, asWeb);
  const style = { "--t1": c.tint[0], "--t2": c.tint[1] } as React.CSSProperties;

  if (layout === "web") {
    const img = asWeb && c.image ? { src: `/images/hero/${c.image}.png`, width: 850, height: 844 } : cardImage(c);
    return (
      <div className={`scene scene--${variant} scene--web`} style={style}>
        {hero && children && <div className="scene__intro">{children}</div>}
        <Image
          className="scene__shot"
          src={img.src}
          alt={`${c.name} product screenshot`}
          width={img.width}
          height={img.height}
          sizes={hero ? "(max-width: 760px) 100vw, 700px" : "(max-width: 760px) 100vw, 640px"}
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div className={`scene scene--${variant} scene--${layout}`} style={style}>
      <div className="scene__inner">
        {layout === "mockup" && (
          <Image
            className="scene__mockup"
            src={cardImage(c).src}
            alt={`${c.name} on web and mobile`}
            width={1490}
            height={730}
            sizes={hero ? "(max-width: 1400px) 100vw, 1360px" : "(max-width: 760px) 100vw, 680px"}
            priority={priority}
          />
        )}
        {layout === "phones" && (
          <div className="scene__phones">
            {phones.slice(0, 3).map((s, i) => (
              <Phone key={s.src} screen={s} sizes={phoneSizes} priority={priority} className={`phone--${["left", "mid", "right"][i]}`} />
            ))}
          </div>
        )}
        {layout === "combo" && <Window c={c} sizes={winSizes} priority={priority} />}
        {layout === "combo" && <Phone screen={phones[0]} sizes={phoneSizes} priority={priority} className="phone--float" />}
      </div>
    </div>
  );
}
