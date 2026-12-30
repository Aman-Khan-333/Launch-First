import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/meta";
import { preload } from "react-dom";
import { BookingModal } from "@/components/BookingModal";
import { Loader } from "@/components/Loader";
import { MetaPixel } from "@/components/MetaPixel";
import { PageTransition } from "@/components/PageTransition";
import { ProgressiveBlur } from "@/components/ProgressiveBlur";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollReveal } from "@/components/ScrollReveal";
import { LeadFit } from "@/components/LeadFit";
import { HeadingWords } from "@/components/HeadingWords";
import { facts } from "@/lib/site-facts";
import "./globals.css";
import "./pages.css";
import "./stack.css";
import "./funnel.css";

export const metadata: Metadata = {
  metadataBase: new URL(facts.url),
  title: "Launch First — A working product live in 14 days",
  description:
    "A production-ready product you can put in front of users and investors. Fixed scope, fixed price of $4,000 to $9,000.",
  // Served from public/: the app/icon.png convention breaks on the apostrophe in the local folder path.
  // "lf." monogram on the brand green, built from the logo's own letters
  // (versioned file names so browsers drop any cached older icon).
  openGraph: { siteName: "Launch First", type: "website", locale: "en_US", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
  icons: {
    icon: { url: "/lf-icon-v3.png", type: "image/png" },
    apple: "/lf-apple-icon-v3.png",
  },
  // Bing Webmaster Tools ownership check (account info@launchfirst.com). Keep it: removing it unverifies the site.
  verification: { other: { "msvalidate.01": "A201CC6DA1258A3CBADBF82BDBC5E892" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Inter with the optical-size axis (opsz 14 = "Inter", opsz 32 = "Inter Display"), self-hosted: see the
  // @font-face at the top of globals.css. Preloaded so the headline renders in it as early as possible.
  preload("/fonts/inter-latin-opsz.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

  return (
    // "is-loading" is removed by <Loader /> when its exit animation starts.
    <html lang="en" className="is-loading" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager (GTM-P5MKJ333), first thing in the head as Google asks. The gtm.start event is what
            fires the container's page-view triggers; gtag() is kept for any tags that call it.
            Loads on launchfirst.com only, so previews and local testing don't count as visits.
            Before it: /mvp/?test=1 makes the rest of the visit (this tab) a test, with no Google or Meta at all, and
            ?test=0 ends it. window.lfTest is read by isTest() in lib/pixel.ts and by the Meta pixel. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(q,s){try{if(/^\\/mvp\\/?$/.test(location.pathname)){if(/[?&]test=1(&|$)/.test(q))s().setItem('lf_test','1');if(/[?&]test=0(&|$)/.test(q))s().removeItem('lf_test')}window.lfTest=s().getItem('lf_test')==='1'}catch(e){window.lfTest=/[?&]test=1(&|$)/.test(q)}})(location.search,function(){return sessionStorage});
if(!window.lfTest&&!/\\.[\\w-]+$/.test(location.pathname)&&/(^|\\.)launchfirst\\.com$/.test(location.hostname))(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P5MKJ333');
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P5MKJ333"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SmoothScroll />
        <div className="site">{children}</div>
        <ProgressiveBlur />
        <ScrollReveal />
        <LeadFit />
        <HeadingWords />
        <BookingModal />
        <Loader />
        <PageTransition />
        <MetaPixel />
        <noscript>
          <style>{".loader{display:none}"}</style>
        </noscript>
      </body>
    </html>
  );
}
