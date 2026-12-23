import { processSteps } from "@/data/process";
import { guides, relatedGuides } from "./guides";
import type { Block, ContentPage } from "./types";
import { testimonials } from "@/data/testimonials";

/** Every service page shows all the home page video testimonials, in the same order. */
const ALL_FOUNDERS = testimonials.map((t) => t.name);

// All pages except the home page, case studies and legal pages.
// One page per search: before adding a page, check that no page here already answers the same question. If one does,
// add it there (a section or an FAQ) and link to it. Short single-question pages were merged into their pages in
// December 2026; their old addresses redirect (next.config.ts).
//
// Still needed from the owner (left out of the pages on purpose, never shown as blanks):
//   CONFIRM price:    $4,000 to $9,000 follows the Terms page. What does each end of the range include?
//   CONFIRM payment:  the payment schedule (pages say it is in the Project Agreement)
//   CONFIRM support:  any free bug-fix period after launch (pages say it is in the Project Agreement)
//   CONFIRM team:     names, photos, roles and company details for /about
//
// Client quotes are word for word from the recorded interviews (public/captions). Don't add delivery times to
// them: the interviews don't support the "Delivered in X days" labels on the home page.

const PRICE = "$4,000 to $9,000";
const LATE =
  "If we miss the agreed date for reasons within our control, we keep building at no extra cost until the agreed scope is live.";

const services: ContentPage[] = [
  {
    path: "/services",
    layout: "service",
    name: "Services",
    metaTitle: "Software and App Development for Startups | Launch First",
    metaDescription: "Software and app development for startups: MVPs, mobile apps, web and SaaS products, AI tools and half-built app rescue, at one fixed price.",
    pill: "Services",
    h1: "Software and app development for startups.",
    lead: "We build software and apps for startups and growing businesses. Every service works the same way: we agree the scope, give you one fixed price, then build a working product you own.",
    facts: true,
    blocks: [
      {
        kind: "links",
        id: "services",
        label: "Which service fits where you are.",
        items: [
          { title: "MVP development services", href: "/services/mvp-development", note: "An idea, and no product yet", body: "The first working version of your product, ready for real users." },
          { title: "MVP app development", href: "/services/mvp-app-development", note: "Your users need it on their phone", body: "iPhone and Android apps, with a web dashboard for your team if you need one." },
          { title: "SaaS MVP development", href: "/services/saas-mvp-development", note: "Businesses will pay a subscription", body: "A web platform with accounts, roles, dashboards and billing." },
          { title: "AI MVP development", href: "/services/ai-mvp-development", note: "The product depends on AI", body: "An AI product people sign in to, with its running costs worked out." },
          { title: "Finish my app", href: "/services/finish-my-app", note: "A half-built or stalled app", body: "A code review, then a fixed price to get it live." },
        ],
      },
      {
        kind: "features",
        id: "who",
        label: "Software development for startups and growing businesses.",
        items: [
          { icon: "users", title: "Founders without a technical team", body: "You need a product built and explained in plain language." },
          { icon: "rocket", title: "Funded founders", body: "You need something live for users or investors soon." },
          { icon: "building", title: "Growing businesses", body: "You're replacing spreadsheets or manual work with your own software." },
          { icon: "compass", title: "Anyone with a half-built app", body: "Your developer has gone quiet, and you need it finished." },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "How every project works.",
        items: [
          { title: "A free scope call", body: "We talk through the idea, who it's for and what the first version must do. If it's too big for a first version, we say so." },
          { title: "A written scope and one fixed price", body: "You get the feature list, the price and the start date in writing, with an NDA, before any code is written." },
          { title: "Design, build and weekly progress", body: "You see a working prototype in the first week, then the real product as it's built. You talk directly to the developers." },
          { title: "Launch and handover", body: "The product goes live in accounts you own. You get the source code, design assets, and cloud and admin access." },
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "Before your call",
        items: [
          { title: "Full pricing", href: "/pricing", body: "What every build includes, and what changes the price." },
          { title: "Compare your options", href: "/compare", body: "An agency, a freelancer or a technical co-founder." },
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "Do I need a technical co-founder first?", a: "No. Many founders start by getting a first version built, then hire or find a technical co-founder once they know what the product needs. You own the code either way, so anyone can carry on from it." },
      { q: "Can one project include web, mobile and AI?", a: "Yes, if it fits the agreed scope. Several of our case studies combine a mobile app with a web dashboard." },
      { q: "What technology do you use?", a: "Well-known, widely supported technology, so any developer can carry on from the code later: React Native for iPhone and Android, React and TypeScript for the web, Laravel and Node.js with MySQL for the back end, Stripe and App Store and Google Play billing for payments, and models such as GPT, Claude and Gemini for AI." },
      { q: "How do I choose who builds my product?", a: "Ask what you'll receive and when, whether the price is fixed, what happens if they're late, whether you'll own the code in your own accounts, and whether you can see live products they've built." },
      { q: "Is 14 days enough for my product?", a: "For a focused first version, usually. Bigger products take longer, so we'll help you choose what goes in the first version on the scope call." },
    ],
  },
  {
    // Service page template (layout: "service", components/ServicePage.tsx). The plan and the keyword each heading
    // carries are in audits/service-page-research/service-page-plan.md. Each fact has one place on the page.
    path: "/services/mvp-development",
    name: "MVP development",
    layout: "service",
    metaTitle: "MVP Development Services: Scope, Build and Launch in 14 Days | Launch First",
    metaDescription: `MVP development services for startups: a working web, mobile or AI product on a 14-day plan, at a fixed price of ${PRICE}. You own the code.`,
    pill: "MVP development",
    h1: "MVP development services for startups.",
    lead: "Custom and bespoke MVP development services for founders. We build the first real version of your product, ready for real users, and you own all of it.",
    facts: true,
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "MVP software we've built.",
        intro: "Minimum viable product development for web, mobile and AI: six first versions we've built for founders. Each card opens the full case study.",
        items: [
          { slug: "herd", body: "A group-trip planner with a shared wallet, live on the App Store." },
          { slug: "terravive", body: "An AI platform for landscape architects, with 3D site analysis." },
          { slug: "invenci-ai-gateway", body: "One secure workspace for GPT, Claude and Gemini." },
          { slug: "fade", body: "A barber booking app with a web dashboard for providers." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load." },
          { slug: "prime-roster", body: "A recruitment dashboard for candidates, pipelines and interviews." },
        ],
      },
      {
        kind: "features",
        id: "who",
        label: "MVP development for startups and founders.",
        intro: "Our MVP services suit founders in one of these three places. Not sure what yours needs? Read [how to build an MVP](/blog/mvp-development-process).",
        items: [
          { icon: "users", title: "You don't have a tech team", body: "You know the problem and the customer. We design, build and launch the first version for you." },
          { icon: "rocket", title: "You need it live, not on slides", body: "You want something real users can sign up to and investors can try, not a clickable mockup." },
          { icon: "compass", title: "Your app is stuck halfway", body: "A freelancer or an AI tool got you part of the way. [Finish my app](/services/finish-my-app) is built for that." },
        ],
      },
      {
        // Shown as a row of links under the products (they already show each kind of product)
        kind: "links",
        id: "build",
        label: "We build",
        items: [
          { title: "Web apps and SaaS", href: "/services/saas-mvp-development", body: "Platforms with accounts, dashboards, reports and subscriptions." },
          { title: "Mobile apps", href: "/services/mvp-app-development", body: "iPhone and Android apps, with a web dashboard if your team needs one." },
          { title: "AI products", href: "/services/ai-mvp-development", body: "AI assistants, coaches and tools that use models such as GPT, Claude and Gemini." },
          { title: "Booking apps and marketplaces", href: "/industries/booking-apps", body: "Bookings, payments and a dashboard for the people providing the service." },
          { title: "Fitness and health apps", href: "/industries/health-and-fitness-apps", body: "Tracking, coaching and subscriptions." },
          { title: "Fintech MVPs", href: "/industries/fintech-mvp", body: "Personal finance, trading and insurance products." },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "Our MVP development process: live in 14 days.",
        intro: "Developing an MVP with us takes 14 days from the start date in your Project Agreement. New features change the price, not the deadline.",
        items: processSteps,
      },
      {
        kind: "table",
        id: "price",
        label: "What moves the price",
        intro: "Your exact number inside the range depends on how much your first version has to do:",
        head: ["", "Less work", "More work"],
        rows: [
          ["**User types**", "One, such as customers only", "Several, such as customers, providers and admins"],
          ["**Platforms**", "A web app, or one app for iPhone and Android", "Web, iPhone and Android, plus a dashboard for your team"],
          ["**Payments**", "None, or a simple checkout", "Subscriptions, or payouts to providers in a marketplace"],
          ["**AI**", "None, or one feature using an existing model", "Several AI features, or answers from your own data"],
          ["**Other systems**", "None", "Several integrations, or moving existing data in"],
        ],
      },
      {
        kind: "table",
        id: "compare",
        label: "MVP development company, agency, freelancer or no-code?",
        intro: "For a simple MVP, GoodFirms puts market prices at $5,000 to $15,000 in 2026 ([source](https://www.goodfirms.co/blog/mvp-development-cost-guide)). How each option charges matters as much as the figure.",
        head: ["Option", "How it's priced", "Timeline", "Who manages the work"],
        rows: [
          ["**Launch First**", `One fixed price, ${PRICE} for a standard build`, "14-day plan", "We do, and you talk to the developers"],
          ["**[Larger agency](/compare#agency)**", "Often hourly or by phase. Ask if it's fixed or capped", "Often several months", "Usually an account or project manager"],
          ["**[Freelancer](/compare#freelancer)**", "Hourly or per project", "Depends on one person's time", "Usually you"],
          ["**[No-code tools](/compare/no-code)**", "Monthly tool subscriptions, plus your own time", "As fast as you can build it", "You"],
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "Before your call",
        items: [
          { title: "MVP development cost", href: "/pricing/mvp-cost", body: "What a first version costs, and what drives the price." },
          { title: "MVP scope template", href: "/blog/mvp-template", body: "Write down what your first version needs before the call." },
          { title: "Full pricing", href: "/pricing", body: "What every build includes, and what changes the price." },
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "Is the scope call free, and do I have to commit?", a: "It's free, and you don't commit to anything on it. You get a fixed-price, fixed-scope proposal the same day, and you decide after." },
      { q: "Is 14 days enough for my product?", a: "Not always. 14 days suits a focused first version. Large systems with many integrations, or products that need regulatory approval, should start with a smaller first version. If you only want to test interest, a landing page is cheaper, and if you want to build it yourself, no-code tools may suit you better. We'll tell you on the scope call if your idea needs to be smaller or needs more time." },
      { q: "What should go in my first version?", a: "Only what one type of user needs to finish one important job. That's what a minimum viable product is: everything else can come later, once real users show you what they want." },
      { q: "Can I show it to investors?", a: "Yes. It's a live product they can sign in to and use, not a slide deck." },
      { q: "What if I want to add more later?", a: "You own all of the code, so we or any other developer can carry on building your MVP software from where it is." },
    ],
  },
  {
    path: "/services/ai-mvp-development",
    layout: "service",
    name: "AI product MVP",
    metaTitle: "AI MVP Development Services, Fixed Price | Launch First",
    metaDescription: `AI MVP development for startups: a working AI product people can sign in to, at a fixed price of ${PRICE}. We've built AI coaches and an AI gateway.`,
    pill: "AI products",
    h1: "AI MVP development services, from idea to working product.",
    lead: "Our AI MVP development services build products people can sign in to and use, not just demos. You get a fixed price, a 14-day plan and full ownership of the code.",
    facts: true,
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "AI products we've built.",
        intro: "Most of the work isn't the model. It's everything around it: accounts, a clear interface, the data the AI can use, and what happens when it's wrong.",
        items: [
          { slug: "invenci-ai-gateway", body: "One secure workspace for GPT, Claude and Gemini, with cost tracking." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load, even offline." },
          { slug: "safetynexus", body: "An AI practice coach for child protection and social care teams." },
          { slug: "terravive", body: "An AI platform for landscape architects, with 3D site analysis." },
        ],
      },
      {
        kind: "features",
        id: "points",
        pill: "Costs and risks",
        label: "Running costs and risks, planned before the build.",
        items: [
          { icon: "wallet", title: "Estimate the monthly cost early", body: "AI models charge for every request, so we work out the cost per user before the build, not after the first bill." },
          { icon: "sparkles", title: "Choose the model for the job", body: "A smaller, cheaper model is often good enough. We compare quality, speed and cost with you." },
          { icon: "shield", title: "Keep your data where it should be", body: "We check each provider's terms with you, and limit what the AI can see to what it needs." },
          { icon: "message", title: "Plan for wrong answers", body: "The product should say when it isn't sure, and people should be able to report a bad answer." },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "How we build an AI MVP.",
        intro: "Our AI development services for startups follow a 14-day plan from the agreed start date, for a focused first version that uses an existing model.",
        items: [
          { title: "Define the job and the limits", body: "We agree the one job the AI does, the data it can use, what it must never do, and how you'll judge whether its answers are good enough." },
          { title: "Test the AI on real examples", body: "Before building the full product, we try the chosen model on real examples from your field. If the AI can't do the job well, you find out in the first days, not after launch." },
          { title: "Build the product around it", body: "Sign-in, the interface, the data connections, an admin area and cost tracking. The AI is one part of a working product." },
          { title: "Add safeguards", body: "Clear messages when the AI isn't sure, limits on what it will answer, and logs your team can review." },
          { title: "Launch and watch", body: "Real users start using it, and you can see usage, running costs and where the AI goes wrong, so you know what to improve next." },
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "Before your call",
        items: [
          { title: "MVP vs prototype vs PoC", href: "/compare/prototype-vs-mvp", body: "When to start with a small technical test instead." },
          { title: "MVP development cost", href: "/pricing/mvp-cost", body: "What a first version costs, and what drives the price." },
          { title: "Full pricing", href: "/pricing", body: "What every build includes, and what changes the price." },
        ],
      },
      {
        kind: "table",
        id: "deep",
        pill: "Which kind of AI",
        label: "Which kind of AI your MVP needs.",
        intro: "Most AI MVPs don't need a new model. They use an existing one in one of these ways.",
        head: ["Approach", "What it means", "Good for", "Example"],
        rows: [
          ["**Use a leading model as it is**", "Send the task to a model such as GPT, Claude or Gemini and build the product around its answers", "Coaching, writing, summaries and suggestions", "[SafetyNexus](/case-studies/safetynexus)"],
          ["**Answer from your own data**", "The AI looks up your documents or records first, then answers from them", "Assistants for policies, manuals and company knowledge", "[Invenci AI Gateway](/case-studies/invenci-ai-gateway)"],
          ["**A model on the phone**", "A smaller model trained for one task runs on the device", "Apps that recognise images and must work offline", "[Food Prediction App](/case-studies/food-prediction-app)"],
          ["**Train a new model**", "Collect and label data, then train a model from the beginning", "Problems no existing model can handle", "Not a 14-day build; start with a smaller test"],
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "Is it a real product, or just a demo?", a: "A real product. A demo shows the idea once. An AI MVP is something people sign in to, where the AI does one job reliably and you can see what it costs and where it goes wrong." },
      { q: "Which AI models can you use?", a: "We've worked with GPT, Claude and Gemini, and with on-device models built with TensorFlow for apps that must work offline." },
      { q: "Do I need my own data?", a: "Not always. Many AI products use a leading model as it is. If the AI must answer from your documents or records, we'll need examples of them before the scope call." },
      { q: "Is 14 days enough for an AI product?", a: "For a first version that uses an existing model, yes. If the product depends on training a new model, or makes medical or legal decisions, it needs more than 14 days. If you're not sure the AI can do the job at all, start with a small technical test." },
    ],
  },
  {
    path: "/services/mvp-app-development",
    layout: "service",
    name: "Mobile app MVP",
    metaTitle: "MVP App Development Company for iOS and Android | Launch First",
    metaDescription: `MVP app development for iPhone and Android: a working app at a fixed price of ${PRICE}, with a web dashboard if you need one. You own the code.`,
    pill: "Mobile apps",
    h1: "MVP app development company for iPhone and Android.",
    lead: "MVP app development services for iOS and Android at a fixed price, with a web dashboard when your team needs one. You own the code and the store accounts.",
    facts: true,
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "Apps we've built.",
        intro: "Custom MVP app development: six iPhone and Android apps we've built for founders. Fade and Fresh Pass are both [booking apps](/industries/booking-apps), each with a web dashboard for the business.",
        items: [
          { slug: "herd", body: "A group-trip planner with a shared wallet, live on the App Store." },
          { slug: "my-focus-5", body: "A daily task app that works offline on iOS, Android and web." },
          { slug: "fade", body: "A barber booking app with a web dashboard for providers." },
          { slug: "fresh-pass", body: "A marketplace app for barbershops, salons and spas, with subscriptions." },
          { slug: "oyf", body: "A personal finance app with loan tracking, saving cards and money challenges." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load, even offline." },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "How we build an app MVP.",
        intro: "Our plan is 14 days from the agreed start date, for one main workflow done properly.",
        items: [
          { title: "Scope and a fixed price", body: "We agree the screens, the main workflow and what waits for later. You get one fixed price before any code is written." },
          { title: "Design and a working prototype", body: "You see the app's screens and a working prototype in the first week, so you can change direction early." },
          { title: "Build the app and its back end", body: "The iPhone and Android app, the server and database behind it, and the web dashboard if your team needs one." },
          { title: "Test on real phones", body: "You and your test users install early builds through TestFlight and Google Play testing before anything goes public." },
          { title: "Submit to the stores", body: "We prepare the store listings and submit the app from your developer accounts. Apple and Google then review it." },
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "Before your call",
        items: [
          { title: "What is an MVP?", href: "/blog/what-is-an-mvp", body: "Choosing what goes in your first version." },
          { title: "MVP development cost", href: "/pricing/mvp-cost", body: "What a first version costs, and what drives the price." },
          { title: "Full pricing", href: "/pricing", body: "What every build includes, and what changes the price." },
        ],
      },
      {
        kind: "table",
        id: "deep",
        pill: "Your options",
        label: "Cross-platform, native or web app?",
        head: ["Option", "What it means", "Good for", "Example"],
        rows: [
          ["**Cross-platform app**", "One codebase, usually React Native, for iPhone and Android", "Most first versions: one team, one build, both stores", "[Herd](/case-studies/herd) and [My Focus 5](/case-studies/my-focus-5)"],
          ["**Native apps**", "A separate app for each platform, in Swift for iPhone and Kotlin for Android", "Apps that push the phone hard, such as heavy graphics or unusual hardware", "Usually more than a first version needs"],
          ["**Mobile-friendly web app**", "A website that works well in a phone's browser, with no app store", "Testing an idea fast, or users who mostly work at a desk", "See [SaaS and web app MVP development](/services/saas-mvp-development)"],
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "Should my MVP be a mobile app or a web app?", a: "Start with a mobile app if people need it on the go or it uses the camera, location or notifications. If you're testing an idea, or your users mostly work at a desk, a mobile-friendly web app is often faster and cheaper." },
      { q: "How long until it's in the App Store?", a: "Apple and Google review every app before it goes live, and they decide how long that takes. Open your developer accounts early so review doesn't hold up your launch." },
      { q: "Who owns the App Store and Google Play accounts?", a: "You should. We recommend publishing from accounts in your company's name." },
      { q: "Can the app work offline?", a: "Yes, if it's part of the agreed scope. My Focus 5 works offline and syncs later." },
      { q: "Can my app take payments or subscriptions?", a: "Yes, if it's part of the agreed scope. My Focus 5 uses App Store and Google Play billing for subscriptions, and Herd uses Stripe for a shared trip wallet." },
    ],
  },
  {
    path: "/services/saas-mvp-development",
    layout: "service",
    name: "Web app and SaaS MVP",
    metaTitle: "SaaS MVP Development Company, Fixed Price | Launch First",
    metaDescription: `SaaS MVP development: accounts, dashboards, subscriptions and admin tools, built as a working web product at a fixed price of ${PRICE}.`,
    pill: "Web apps and SaaS",
    h1: "SaaS MVP development company, ready for your first customers.",
    lead: "Our SaaS and MVP web development services build web platforms with accounts, dashboards and admin tools at a fixed price, ready to show to your first customers.",
    facts: true,
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "SaaS products we've built.",
        intro: "Six web platforms we've built, from recruitment dashboards to trading tools. Each card opens the full case study.",
        items: [
          { slug: "prime-roster", body: "A recruitment dashboard for candidates, pipelines and interviews." },
          { slug: "data-capture", body: "A review and reporting platform for property studies." },
          { slug: "beneficiary-platform", body: "Secure records and document tracking for insurance." },
          { slug: "flightpath", body: "A cybersecurity web app with dashboards and shareable reports." },
          { slug: "kynos", body: "A mental wellness web app with daily check-ins, progress tracking and a Pro upgrade." },
          { slug: "govbeacon", body: "A trading platform with real-time charts, order book depth and portfolio analytics." },
        ],
      },
      {
        kind: "table",
        id: "scale",
        pill: "First version",
        label: "What to build first, and what to leave for later.",
        intro: "The aim is to get paying or committed customers using it as early as possible. Their behaviour tells you what to add next.",
        head: ["Area", "In the first version", "Later, once customers ask"],
        rows: [
          ["**Sign-in**", "Email and password, or Google sign-in", "Single sign-on for large companies"],
          ["**Accounts**", "Each customer's data kept separate, with owner and member roles", "Custom permissions for each role"],
          ["**Billing**", "One or two plans through Stripe", "Usage-based pricing, coupons and annual deals"],
          ["**Reports**", "One clear dashboard and a CSV export", "A custom report builder"],
          ["**Integrations**", "The one connection customers can't work without", "A wider set of integrations"],
          ["**Admin**", "A simple area for your team to manage customers", "Detailed audit logs and support tools"],
        ],
      },
      {
        kind: "features",
        id: "points",
        pill: "Measure",
        label: "What to measure from day one.",
        items: [
          { icon: "users", title: "Sign-ups that become active users", body: "How many people finish setting up and do the main job once." },
          { icon: "trend", title: "Weekly use", body: "Whether customers come back without being reminded." },
          { icon: "wallet", title: "Paid conversions", body: "How many trials or free users start paying." },
          { icon: "chart", title: "Cancellations", body: "Who leaves, and what they did before they left." },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "How we build a SaaS MVP.",
        intro: "Our plan is 14 days from the agreed start date, for a focused first version.",
        items: [
          { title: "Find the workflow customers pay for", body: "We agree the one job your product does for customers, who uses it, and what each role can see and do." },
          { title: "Fix the scope and the price", body: "You get a written feature list and one fixed price before any code is written." },
          { title: "Design and a working prototype", body: "You can click through the real product in the first week, while there's still time to change direction." },
          { title: "Build accounts, billing and admin", body: "The product your customers use, the billing behind it and the admin area your team needs, built on a base you can keep adding to." },
          { title: "Launch to your first customers", body: "It goes live in accounts you own, so you can sign up customers and start learning from real use." },
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "Before your call",
        items: [
          { title: "Compare your options", href: "/compare", body: "An agency, a freelancer or a technical co-founder." },
          { title: "MVP development cost", href: "/pricing/mvp-cost", body: "What a first version costs, and what drives the price." },
          { title: "Full pricing", href: "/pricing", body: "What every build includes, and what changes the price." },
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "I'm not technical. Can I still outsource my SaaS development to you?",
        a: "Yes. You don't need to be technical. We write the scope in plain language, you see a working version as it's built, and you talk directly to the developers. The code and accounts are yours at the end.",
      },
      {
        q: "Will it work on phones?", a: "Yes. Web apps can be built to work in a phone's browser as well as on a computer." },
      { q: "What does MVP mean in web development?", a: "A minimum viable product: the first working version of a web app, with just the features your first users need. It runs in the browser, so there's no app store to wait for." },
      { q: "Can you move our spreadsheets into it?", a: "Often, yes. Send us a sample before the scope call so we can include the work in your fixed price." },
      { q: "Should I build it with no-code tools instead?", a: "No-code can be a cheap way to test demand. If you need custom roles, billing or data your customers rely on, a coded product is easier to grow and you own all of it." },
      { q: "Will it cope as I get more customers?", a: "Yes. Each customer's data is kept separate from the start, and you own the code, so we or any other developer can keep adding to it." },
      { q: "Is 14 days enough for a SaaS product?", a: "For a focused first version, yes. If you're replacing a large system that many teams depend on, start with one workflow: replacing everything at once isn't a 14-day project." },
    ],
  },
  {
    path: "/services/finish-my-app",
    layout: "service",
    name: "Finish my app",
    metaTitle: "We Finish Half-Built Apps | Launch First",
    metaDescription: "Developer gone or app stuck? We review your code, agree a fixed price to finish it, and hand you full ownership.",
    pill: "Finish my app",
    h1: "App stuck halfway? We'll finish it.",
    lead: "If your developer has gone quiet or the project has stalled, we can take over. We review what you have, then agree what's left and what it will cost.",
    blocks: [
      {
        kind: "features",
        id: "points",
        pill: "Before the review",
        label: "What to send us.",
        items: [
          { icon: "key", title: "Access to the source code, if you have it" },
          { icon: "building", title: "Hosting, domain and app store accounts" },
          { icon: "file", title: "A list of what works and what doesn't" },
        ],
      },
      {
        kind: "steps",
        id: "process",
        label: "How it works.",
        intro: "We review what you have first, then agree what's left, the price and the date in writing.",
        items: [
          { title: "Review", body: "We check the code, hosting and unfinished features." },
          { title: "Honest advice", body: "We tell you what can be kept, what needs fixing, and whether any part should be rebuilt." },
          { title: "Fixed plan", body: "You get a written scope, price and date." },
          { title: "Finish and launch", body: "We complete, test and launch it in accounts you own." },
        ],
      },
      {
        kind: "quote",
        id: "quote",
        label: "We've done this before",
        quote: "From the 60% I was at to the 100%, they've been incredibly helpful, and it's been a smooth process.",
        by: "Godswill Peter, CEO of Nexus Innovations, a field service app for HVAC, plumbing and electrical businesses",
      },
    ],
    testimonials: ALL_FOUNDERS,
    // Questions in a founder's words, and only ones whose answers aren't already a section of the page.
    faqs: [
      { q: "What if I don't have the source code?", a: "Tell us what you do have, and we'll help you work out what can be recovered. If nobody can get access to the code, starting again may be cheaper, and we'll tell you before you spend money on a build." },
      { q: "How much does it cost to finish an app?", a: "It depends on what's left and the condition of the code. We review it first, then give you one fixed price before any work starts." },
      { q: "Will I own everything?", a: "Yes. You own 100% of the code and IP created for your project, in repositories you control." },
    ],
  },
];

const industries: ContentPage[] = [
  {
    // One page for every industry except booking apps and health and fitness, which have searches of their own.
    // The old industry pages (/industries/fintech and the rest) redirect to their section here (next.config.ts).
    // Section names follow the searches (Semrush, 22 Dec 2026): fintech app development ~880/mo in the US,
    // real estate app development company ~480, home services app development ~110.
    path: "/industries",
    name: "Industries",
    metaTitle: "Fintech and Real Estate App Development | Launch First",
    metaDescription: "Fintech, real estate, home services and recruitment app development, plus health, fitness and booking apps. Real projects behind each one. Fixed price.",
    pill: "Industries",
    h1: "We've built for businesses like yours.",
    lead: "We only list an industry here when there's a real project behind it. Each section shows what we've built, what a first version can include, and what to check before you build.",
    facts: true,
    layout: "industry",
    blocks: [
      {
        kind: "links",
        id: "booking-apps",
        pill: "Industries",
        label: "Pick your industry.",
        items: [
          { title: "Fintech MVPs", href: "/industries/fintech-mvp", body: "Personal finance apps, trading platforms and insurance records." },
          { title: "Home services", href: "#home-services", body: "Booking and payment apps for cleaning, repairs and plumbing." },
          { title: "Real estate", href: "#proptech", body: "Portals, inspection tools and reporting for property businesses." },
          { title: "Recruitment", href: "#recruitment", body: "Recruiter dashboards, candidate pipelines and talent platforms." },
          { title: "Booking apps", href: "/industries/booking-apps", body: "Fade and Fresh Pass: booking for barbers, salons, spas and local services." },
          { title: "Health and fitness apps", href: "/industries/health-and-fitness-apps", body: "Kynos, Championship Life AI, Food Prediction App and Eye-Detect." },
        ],
      },
      {
        kind: "showcase",
        id: "fintech",
        pill: "Fintech",
        label: "Fintech app development",
        intro: "We build fintech apps: personal finance apps, dashboards and trading tools, at a fixed price, as a [mobile app](/services/mvp-app-development) or a [web platform](/services/saas-mvp-development). See [fintech MVP development](/industries/fintech-mvp) for what a first version can include and what to check first.",
        items: [
          { slug: "oyf", body: "A personal finance app with loan tracking, savings cards, bills and goals." },
          { slug: "govbeacon", body: "A trading platform with real-time charts, order book depth and portfolio analytics." },
        ],
      },
      {
        kind: "table",
        view: "ready",
        label: "What's realistic in a fintech MVP",
        head: ["Can be in a first version", "Usually takes longer"],
        rows: [
          ["Accounts, dashboards and reports", "Banking licences and regulatory approval"],
          ["Connecting to a provider's test environment", "Approval from banks and payment providers"],
          ["A working product for a small group of users", "Independent security audits"],
        ],
      },
      {
        kind: "list",
        id: "home-services",
        view: "chips",
        pill: "Home services",
        label: "Home services app development",
        intro: "We build booking and payment apps for cleaning, repairs, plumbing and other home services businesses, as a [mobile app](/services/mvp-app-development). Customers book and pay, and your team sees every job in one place. Already have a half-built one? We can [finish it](/services/finish-my-app).",
        items: ["Online booking and quote requests", "Card payments and deposits", "Job list and staff assignments", "Customer messages and reminders", "An admin dashboard"],
      },
      {
        kind: "showcase",
        id: "proptech",
        pill: "Real estate",
        label: "Real estate app development",
        intro: "We build real estate and property apps: portals, inspection tools and reporting platforms for property and mortgage businesses, as a [web platform](/services/saas-mvp-development), at a fixed price. We've also built a mortgage lending portal for members and their customers.",
        items: [
          { slug: "data-capture", body: "A platform for property studies. Teams record each component, review its condition and remaining life, and report on cost across sites." },
        ],
      },
      {
        kind: "list",
        view: "chips",
        label: "A first version can include",
        items: ["Property records", "Inspections with photos and condition ratings", "A portal for owners, tenants or borrowers", "Document tracking", "Reports"],
      },
      {
        kind: "showcase",
        id: "recruitment",
        pill: "Recruitment",
        label: "Recruitment",
        intro: "We build recruiter dashboards, candidate pipelines and talent platforms as a [web platform](/services/saas-mvp-development), at a fixed price.",
        items: [
          { slug: "prime-roster", body: "Every candidate, pipeline and interview in one view, with stage-by-stage boards, interview scheduling, messages and shortlists." },
        ],
      },
      {
        kind: "list",
        view: "chips",
        label: "A first version can include",
        items: ["Jobs and candidate profiles", "Pipeline boards with your own stages", "Interview scheduling", "Messages", "A client or candidate portal"],
      },
      {
        kind: "text",
        view: "note",
        label: "When an existing tool is cheaper",
        paras: ["If you only need to track applicants for your own company, an existing tool is probably cheaper. Build your own when the software is your product, or your process is what sets you apart."],
      },
      {
        kind: "text",
        pill: "More industries",
        label: "Don't see yours?",
        paras: ["We've also built for cybersecurity, insurance, social care, group travel, landscape design and gaming. See all [case studies](/case-studies), or ask us on a free scope call."],
      },
    ],
    testimonials: ALL_FOUNDERS,
    faqs: [
      { q: "Can a fintech app connect to bank accounts?", a: "It can be built to use a bank data provider. Live access depends on that provider's approval." },
      { q: "Do you handle fintech compliance?", a: "We build the software. You'll need a qualified adviser for legal and regulatory requirements." },
      { q: "Do we need a CTO before building a fintech product?", a: "Not always. If you handle real customer money, it's wise to have a senior technical adviser on your side." },
      { q: "Can property inspectors use it on site?", a: "Yes. It can be built to work on a phone or tablet. Tell us if inspectors need it without a connection, because that affects the scope." },
      { q: "Can recruitment software read CVs automatically?", a: "Yes, AI can pull details out of CVs. A person should still make the hiring decision, and some places have rules about using AI in hiring." },
    ],
  },
  {
    path: "/industries/booking-apps",
    name: "Booking apps",
    metaTitle: "Barber and Salon Booking App Development | Launch First",
    metaDescription: "We built Fade and Fresh Pass, two booking products for barbers, salons and spas. See how we can build yours.",
    pill: "Booking apps",
    h1: "Booking apps for barbers, salons and local services.",
    lead: "We've built two. Customers get a simple app for finding and booking, and businesses get a web dashboard for running their day.",
    facts: true,
    layout: "industry",
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "Booking products we've built.",
        items: [
          { slug: "fade", body: "Customers search for barbers nearby, filter by availability and book. Providers manage services and schedules on the web." },
          { slug: "fresh-pass", body: "A marketplace for barbershops, salons and spas, with subscriptions as well as single services." },
        ],
      },
      {
        kind: "features",
        id: "who",
        label: "Who a custom booking app is for.",
        items: [
          { icon: "grid", title: "A marketplace", body: "Many shops or providers in one app, with search, profiles and booking across all of them." },
          { icon: "building", title: "Your own brand", body: "A business or chain that wants its own app, not a listing on someone else's." },
          { icon: "compass", title: "One shop", body: "If you only need online booking for one shop, an existing booking tool is probably cheaper. We'll say so on the call." },
        ],
      },
      {
        kind: "features",
        id: "includes",
        label: "What a first version can include.",
        intro: "Reviews, notifications and payments can be added, depending on the scope.",
        items: [
          { icon: "phone", title: "Customer app", body: "Search, profiles, booking and favourites." },
          { icon: "calendar", title: "Business dashboard", body: "Services, calendar and customers, on the web." },
          { icon: "key", title: "Admin area", body: "For your own team to run the platform." },
        ],
      },
      {
        kind: "table",
        id: "price",
        label: "What moves the price",
        head: ["", "Less work", "More work"],
        rows: [
          ["Who books", "Customers of one business", "A marketplace of many providers"],
          ["Payments", "Pay in the shop", "Payments and subscriptions in the app"],
          ["Calendars", "One calendar", "Many staff, rooms or locations"],
          ["Extras", "Booking only", "Reviews, notifications and loyalty"],
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "We build it as",
        items: [
          { title: "MVP app development", href: "/services/mvp-app-development", body: "A mobile app for customers, with a web dashboard for the business." },
          { title: "Other industries", href: "/industries", body: "Real estate, home services, recruitment and more." },
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    faqs: [
      { q: "Can customers pay a deposit when they book?", a: "Yes, if payments are part of the agreed scope. Tell us on the call whether you want a deposit or the full price up front." },
      { q: "Can I bring my existing customers with me?", a: "Usually, from a spreadsheet or an export from your current tool. Send us a sample so we can include it in the price." },
      { q: "Can I start with one shop and add more later?", a: "Yes. Tell us on the scope call, so the first version is built to add more shops or staff later." },
    ],
  },
  {
    // Its own page because the searches are real (Semrush, US, 22 Dec 2026): healthcare app development ~4,400/mo
    // (KD 30), fitness app development company ~1,000 (KD 14), fitness app development ~880 (KD 9), mental health
    // app development ~320 (KD 20). Fitness leads: it is the easiest to rank for. /industries/wellness redirects here.
    // We haven't shipped a workout tracker, so the fitness section says so and points to the parts we have built.
    path: "/industries/health-and-fitness-apps",
    name: "Health and fitness apps",
    metaTitle: "Fitness and Health App Development Company | Launch First",
    metaDescription: "Fitness, mental health and healthcare app development at a fixed price. We've built four health and wellness apps, from daily check-ins to AI meal scans.",
    pill: "Health and fitness apps",
    h1: "Fitness and health app development, at a fixed price.",
    lead: "Fitness, mental health and healthcare MVP development for founders. We've built four health and wellness products, from daily check-ins to AI that reads a photo. Here's what a first version can include, and what to check before you build.",
    facts: true,
    layout: "industry",
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "Health and wellness products we've built.",
        items: [
          { slug: "kynos", body: "A mental wellness app with daily check-ins, guided journeys, streaks and a Pro upgrade." },
          { slug: "championship-life", body: "Personal growth with an AI companion, XP levels, streaks, badges and live coaching." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load in about four seconds, even offline." },
          { slug: "eye-detect", body: "A screening aid that reads one photo of an eye and says whether to get tested." },
        ],
      },
      {
        kind: "text",
        id: "types",
        label: "Fitness, mental health and healthcare apps.",
        paras: [],
      },
      {
        kind: "list",
        id: "fitness",
        view: "group",
        label: "Fitness app development",
        intro: "Workout, coaching and habit apps. We haven't built a workout tracker yet, but the products above share most of its parts. A first version can include:",
        items: [
          "Workout plans or programs, and logging each session",
          "Progress charts, streaks, badges and reminders",
          "Live or recorded coaching sessions and a content library",
          "Subscriptions and a paid upgrade",
          "Data from Apple Health or Google Fit, if it's in the agreed scope",
          "Built as a [mobile app](/services/mvp-app-development), with a web dashboard for coaches or gym staff if you need one",
        ],
      },
      {
        kind: "list",
        id: "mental-health",
        view: "group",
        label: "Mental health app development",
        intro: "Wellness and self-care apps people open every day. A first version can include:",
        items: [
          "A daily check-in that suggests practices based on how the person feels",
          "Guided practices and multi-day journeys, with progress tracking",
          "A private journal and saved items",
          "An AI companion with clear limits on what it says",
          "Clear wording on what the app isn't, such as therapy or crisis care, with links to crisis help",
        ],
      },
      {
        kind: "list",
        id: "healthcare",
        view: "group",
        label: "Healthcare app development",
        intro: "Healthcare MVP development for health tools and screening aids, including AI that runs on the phone. A first version can include:",
        items: [
          "AI that reads a photo and runs on the phone, so it works without a connection",
          "Results that show their evidence and say what they don't mean",
          "History, and sharing results with a doctor",
          "An admin area for reference data and reports",
          "Built as a [mobile app](/services/mvp-app-development) with an [AI feature](/services/ai-mvp-development)",
        ],
      },
      {
        kind: "table",
        view: "ready",
        label: "What's realistic in a first version.",
        head: ["Can be in a first version", "Usually takes longer"],
        rows: [
          ["Tracking, programs, reminders and subscriptions", "Medical device approval, such as FDA clearance or a UKCA or CE mark"],
          ["AI features with clear limits", "HIPAA compliance across your whole business"],
          ["A working app for a small group of users", "Connecting to hospital or clinic record systems"],
        ],
      },
      {
        kind: "text",
        view: "note",
        label: "Before you build",
        paras: [
          "**Medical rules.** If your app diagnoses, treats or stores medical records, get legal and clinical advice before you build. Those rules affect what can launch, and when.",
          "**When a tool is cheaper.** If you only need class booking or a content library for one gym or clinic, an existing tool is probably cheaper. A custom app makes sense when the app is your product. See [other industries we build for](/industries).",
        ],
      },
      {
        kind: "table",
        id: "price",
        label: "What moves the price",
        head: ["", "Less work", "More work"],
        rows: [
          ["AI", "No AI features", "AI that runs on the phone"],
          ["Device data", "Data people enter themselves", "Apple Health, Google Fit or a wearable"],
          ["Connection", "Online only", "Works without a connection"],
          ["Coaching", "Recorded content", "Live coaching sessions"],
          ["Health data", "Wellness data", "Patient or medical records"],
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "We build it as",
        items: [
          { title: "MVP app development", href: "/services/mvp-app-development", body: "iPhone and Android apps, with a web dashboard if you need one." },
          { title: "AI MVP development", href: "/services/ai-mvp-development", body: "AI features with their running costs worked out." },
          { title: "Other industries", href: "/industries", body: "Real estate, home services, recruitment and more." },
        ],
      },
    ],
    testimonials: ALL_FOUNDERS,
    faqs: [
      { q: "Can the app use data from Apple Health, Google Fit or a wearable?", a: "Usually, yes. Tell us which devices and data you need, because it affects the scope and the price." },
      { q: "Do you build healthcare MVPs?", a: "Yes, as a focused first version. Two of the four products above are health tools. We don't hold HIPAA or any other healthcare certification, and we won't claim one." },
      { q: "Do you build HIPAA-compliant apps?", a: "Tell us before the scope call if you'll handle patient data. Compliance covers your whole business as well as the software, so it needs a qualified adviser and a separate plan." },
      { q: "Can a wellness app include an AI coach?", a: "Yes, we've built AI companions before. We agree with you what it must never say or do." },
    ],
  },
  {
    // Keyword dashboard (pages.csv, LaunchFirst rows): /industries/fintech-mvp for "best fintech mvp developers for
    // startups", "mvp development services for fintech companies", "top mvp development agencies for fintech" and
    // "cost to build a fintech mvp app". Only our real finance work (cases.ts): OYF, GovBeacon, Beneficiary Platform.
    // No certification, licence or compliance claims: we build the software, the client's adviser covers the rules.
    path: "/industries/fintech-mvp",
    name: "Fintech MVPs",
    metaTitle: "Fintech MVP Development Services | Launch First",
    metaDescription: "MVP development for fintech companies at a fixed price. Finance, trading and insurance products we've built, what to check first, and what a fintech MVP costs.",
    pill: "Fintech MVPs",
    h1: "Fintech MVP development, at a fixed price.",
    lead: "MVP development services for fintech companies and founders. We've built personal finance, trading and insurance products. Here's what a first version can include, and what to check before you build.",
    facts: true,
    layout: "industry",
    blocks: [
      {
        kind: "showcase",
        id: "work",
        label: "Fintech products we've built.",
        items: [
          { slug: "oyf", body: "A personal finance app with loan tracking, saving cards with round-ups, scheduled bills and money challenges." },
          { slug: "govbeacon", body: "A trading platform with real-time charts, order book depth, AI trade signals and portfolio analytics." },
          { slug: "beneficiary-platform", body: "A platform for managing insurance beneficiaries, with guided forms, document upload and status tracking." },
        ],
      },
      {
        kind: "features",
        id: "who",
        label: "Who a fintech MVP is for.",
        items: [
          { icon: "rocket", title: "A founder with a new idea", body: "You want a working product in front of real users before you raise money or hire a team." },
          { icon: "building", title: "A finance business", body: "A lender, broker or insurer that wants a portal or a dashboard for its customers or staff." },
          { icon: "trend", title: "A product for traders or savers", body: "An app people open every day to track their money, prices or progress." },
        ],
      },
      {
        kind: "features",
        id: "includes",
        label: "What a first fintech version can include.",
        intro: "Bank connections and payments can be added too, depending on your provider and the scope.",
        items: [
          { icon: "phone", title: "An app for your users", body: "Accounts, balances, goals and alerts, on iPhone, Android or the web." },
          { icon: "chart", title: "Dashboards and reports", body: "Charts, portfolio views and exports, for users or for your team." },
          { icon: "file", title: "Records and documents", body: "Customer records and files, with a history of every change." },
          { icon: "key", title: "Admin area", body: "For your operations team to manage users, records and settings." },
        ],
      },
      {
        kind: "table",
        view: "ready",
        pill: "Security and compliance",
        label: "What to check before you build.",
        head: ["Can be in a first version", "Usually takes longer"],
        rows: [
          ["Secure sign-in and role-based access", "Banking licences and regulatory approval"],
          ["Connecting to a provider's test environment", "Approval from banks and payment providers"],
          ["A working product for a small group of users", "Independent security audits and certifications"],
        ],
      },
      {
        kind: "text",
        view: "note",
        label: "Before you build",
        paras: [
          "**Compliance.** We build the software. We don't hold financial licences or security certifications, and software alone can't make a business compliant. Ask a qualified adviser which rules apply before you build, because they affect what can launch, and when.",
          "**Payments.** Card payments run through a payment provider. Holding or moving customer money needs a licensed partner, and their approval can take longer than the build.",
        ],
      },
      {
        kind: "table",
        id: "price",
        label: "What moves the price of a fintech MVP",
        head: ["", "Less work", "More work"],
        rows: [
          ["Money", "Tracking money only", "Moving money through a payment provider"],
          ["Bank data", "Data people enter or upload", "Live bank connections through a provider"],
          ["Market data", "Figures you enter or import", "Live prices or AI signals"],
          ["Products", "One product, such as savings or loans", "Several products in one app"],
        ],
      },
      {
        kind: "links",
        id: "related",
        label: "We build it as",
        items: [
          { title: "SaaS MVP development", href: "/services/saas-mvp-development", body: "Web platforms with accounts, dashboards and reports." },
          { title: "MVP app development", href: "/services/mvp-app-development", body: "iPhone and Android apps, with a web dashboard if you need one." },
          { title: "Other industries", href: "/industries", body: "Real estate, home services, recruitment and more." },
        ],
      },
    ],
    // The two mortgage clients (Blake Wilson, Darin Chase) are already first in data/testimonials.ts.
    testimonials: ALL_FOUNDERS,
    faqs: [
      { q: "Can the app work with our bank or payment provider?", a: "Usually, if they offer an API and give you access. Send us their documentation before the scope call, so it's part of the price." },
      { q: "Can you work with our compliance adviser?", a: "Yes. Bring them to the scope call or send us their requirements, and we'll include them in the scope. They decide what the rules need. We build it." },
      { q: "Do we need a CTO before building a fintech product?", a: "Not always. If you'll handle real customer money, it's wise to have a senior technical adviser on your side as well." },
      { q: "Will you sign an NDA?", a: "Yes. We're happy to sign a mutual NDA before you share the details of your product." },
    ],
  },
];

const compare: ContentPage[] = [
  {
    // The agency, freelancer and CTO comparisons are sections of this page; their old pages redirect here.
    path: "/compare",
    name: "Compare your options",
    metaTitle: "Agency, Freelancer, CTO or No-Code? | Launch First",
    metaDescription: "An honest comparison of the ways to build your MVP: agency, freelancer, CTO or no-code, and when Launch First isn't the right choice.",
    pill: "Compare",
    h1: "What's the best way to build your MVP?",
    lead: "It depends on your budget, how soon you need it, and how complex the product is.",
    blocks: [
      {
        kind: "table",
        label: "Your options",
        head: ["Option", "Best when", "Watch out for"],
        rows: [
          ["[No-code or AI tools](/compare/no-code)", "You're testing an idea and can build it yourself", "Limits as the product grows, and security"],
          ["[Freelancer](/compare#freelancer)", "The work is small and clearly defined", "You depend on one person"],
          ["**Launch First**", "You want a working product on a 14-day plan at a fixed price", "The first version needs a focused scope"],
          ["[Larger agency](/compare#agency)", "The product is complex, with many teams or integrations", "Higher cost and a longer timeline"],
          ["[CTO or technical co-founder](/compare#cto)", "Technology is the heart of the business", "Finding the right person takes time"],
        ],
      },
      {
        kind: "table",
        id: "agency",
        label: "Launch First or a larger agency?",
        intro: "Choose a larger agency for a big, complex system. Choose Launch First when you want a focused first version live soon, at a price you know before you start.",
        head: ["", "Launch First", "Larger agency"],
        rows: [
          ["**Price**", `${PRICE} for a standard build, fixed first`, "Varies. Ask if it's fixed, capped or hourly"],
          ["**Timeline**", "14-day plan", "Often several months"],
          ["**Who you talk to**", "The developers", "Often an account or project manager"],
          ["**Scope**", "One focused first version", "Can cover many teams and systems"],
          ["**Ownership**", "You own 100% of the code and IP", "Check the contract"],
        ],
      },
      {
        kind: "list",
        label: "Choose an agency if",
        items: ["You need brand, marketing and software from one company", "Many teams must approve the work", "You're replacing a large existing system"],
      },
      {
        kind: "table",
        id: "freelancer",
        label: "Launch First or a freelancer?",
        intro: "A good freelancer is ideal for small, clearly defined work. For a whole product, you usually need design, development and testing together.",
        head: ["", "Launch First", "Freelancer"],
        rows: [
          ["**Price**", `${PRICE} for a standard build, fixed first`, "Often hourly, sometimes fixed"],
          ["**Skills**", "Design, development and testing", "Usually one main skill"],
          ["**If someone is unavailable**", "A team is working on it", "Work may stop"],
          ["**Who manages the work**", "We do, with you", "Usually you"],
          ["**Ownership**", "You own 100% of the code and IP", "Get it in writing"],
        ],
      },
      {
        kind: "list",
        label: "Choose a freelancer if",
        items: ["You need a small change or one feature", "You can review the work yourself", "You already have a design and a clear plan"],
      },
      {
        kind: "list",
        label: "Protect yourself with any developer",
        items: ["Keep the code, domain and hosting in your own accounts", "Agree in writing what will be delivered", "Ask to see working software every week"],
      },
      {
        kind: "list",
        id: "cto",
        label: "Do you need a CTO before you build?",
        intro: "Not always. Many founders launch a first version, learn from users, then hire. Hire a CTO first if:",
        items: ["Your advantage is new technology, not just a useful product", "You handle high-risk data or money at scale", "Investors expect a technical founder on the team"],
      },
      {
        kind: "list",
        label: "Build first if",
        items: ["You need proof that people want the product", "The product uses well-known technology", "You want something to show when you recruit a CTO"],
      },
      {
        kind: "text",
        label: "A middle option: a fractional CTO",
        paras: ["A fractional CTO works with you part-time, reviews technical decisions and checks the work of an outside team. We already work this way."],
      },
      {
        kind: "quote",
        label: "From a fractional CTO we work with",
        quote: "I can take on more projects now because Launch First is there to back me up.",
        by: "Fractional CTO",
      },
      {
        kind: "list",
        label: "Choose Launch First if",
        items: [
          "You know who the product is for and what it must do",
          "You want one fixed price, agreed before any code is written",
          "You need something live for users or investors soon",
          "You want to speak directly to the people building it",
          "You don't have technical experience, and want the choices explained in plain language",
        ],
        intro: "See [MVP development services](/services/mvp-development) and [pricing](/pricing).",
      },
      {
        kind: "list",
        label: "Choose something else if",
        items: ["You only want to test interest. Start with a landing page.", "You need certified or regulated software from day one.", "You want to learn to build it yourself."],
      },
      {
        kind: "list",
        label: "Questions to ask any developer",
        intro: "Our own answers are on the [process](/process) page. To compare agencies side by side, see [the best MVP development companies](/blog/best-mvp-development-companies).",
        items: ["What exactly will I receive, and when?", "What happens if you're late?", "Do I own the code, and is it in my accounts?", "What happens if I find a bug after launch?", "Can I see a live product you've built?"],
      },
    ],
    faqs: [
      { q: "Is a lower price a sign of lower quality?", a: "It shouldn't be. Our price is lower because the scope is smaller and focused. Ask any developer to show you live products and explain who checks the code." },
      { q: "Can we move to an agency later?", a: "Yes. You own the code in your own repositories, so another team can continue from it." },
      { q: "My freelancer disappeared. Can you help?", a: "Yes. We review what you have, tell you honestly what can be kept, and give you a fixed price to finish it." },
      { q: "Who makes technical decisions if I don't have a CTO?", a: "Our senior engineers are responsible for architecture, security and quality, and we explain the choices in plain language." },
      { q: "Can a future CTO take over the product?", a: "Yes. The source code, design assets and cloud access are yours." },
    ],
  },
  {
    path: "/compare/no-code",
    name: "No-code or AI tools vs a team",
    metaTitle: "No-Code MVP or Developers: Which Is Better? | Launch First",
    metaDescription: "Should you build a no-code MVP or hire developers? When no-code and AI app builders are enough, and when to bring in a development team.",
    pill: "Compare",
    h1: "No-code MVP or a development team?",
    lead: "A no-code MVP, built with no-code or AI tools, is a great way to test an idea cheaply. Bring in developers when real users, payments or private data depend on it.",
    blocks: [
      {
        kind: "table",
        label: "Side by side",
        head: ["", "No-code or AI tools", "Launch First"],
        rows: [
          ["**Best for**", "Testing an idea", "Launching to real users"],
          ["**Cost**", "Low to start, usually monthly", `${PRICE} for a standard build, fixed first`],
          ["**Who does the work**", "You", "Our team, with you"],
          ["**Security checks**", "Your responsibility", "Reviewed by senior engineers"],
          ["**Moving the code**", "Depends on the tool", "The code is yours"],
        ],
      },
      {
        kind: "list",
        label: "Signs you've outgrown the tool",
        items: ["Fixing one thing keeps breaking another", "You can't add a feature customers ask for", "You're not sure who can see your users' data", "Monthly costs grow faster than your users"],
      },
      {
        kind: "text",
        label: "Already built something?",
        paras: ["Keep it. A working prototype shows us exactly what you want, which makes the scope clearer. See [Finish my app](/services/finish-my-app)."],
      },
    ],
    faqs: [
      { q: "What is a no-code MVP?", a: "A first version of your product built with visual tools or AI app builders instead of code. It's quick and cheap to start, but you depend on the tool's limits, pricing and security." },
      { q: "When should I move from no-code to a development team?", a: "When real users, payments or private data depend on the product, or when the tool stops you building what customers ask for." },
      { q: "Can you work with an app I made using an AI tool?", a: "Yes, if you can export or share the code. We review it first and tell you what can be kept." },
    ],
  },
];

const company: ContentPage[] = [
  {
    path: "/pricing",
    name: "Pricing",
    metaTitle: `MVP Pricing: ${PRICE}, Fixed | Launch First`,
    metaDescription: `Launch First builds working MVPs for ${PRICE}. You get a fixed price before any code is written, and you own 100% of the code.`,
    pill: "Pricing",
    h1: "Know the price before we write any code.",
    lead: `Our standard 14-day build costs ${PRICE}. We agree the scope with you first, then give you one fixed price. There is no hourly billing.`,
    layout: "company",
    pricing: true,
    testimonials: ALL_FOUNDERS,
    blocks: [
      {
        kind: "list",
        view: "cards",
        pill: "What moves the price",
        label: "What changes the price.",
        intro: "A focused product with one main workflow costs less. These add to it:",
        items: [
          "**More user types:** a customer, a provider and an admin each need their own screens.",
          "**More platforms:** web, iOS and Android instead of one.",
          "**Payments and AI:** taking payments, or adding AI features.",
          "**Other systems:** connecting to tools you already use, or moving existing data or code.",
        ],
      },
      {
        kind: "list",
        pill: "Always included",
        label: "Also in every build.",
        intro: "As a fixed-price [MVP development company](/), we include these as well as everything on the price card:",
        items: ["Product design and a working prototype", "Development, testing and launch", "Design assets, plus cloud and admin access"],
      },
      {
        kind: "features",
        pill: "The terms",
        label: "Changes and payment, in writing.",
        items: [
          { icon: "file", title: "If you add features", body: "Work outside the agreed scope is quoted separately, and nothing is added without your written approval." },
          { icon: "wallet", title: "How you pay", body: "The payment terms are written in your Project Agreement, next to the scope, price and timeline. Nothing starts until we have both signed it." },
        ],
      },
    ],
    faqs: [
      { q: "Can a project cost more than $9,000?", a: "Our standard build is priced up to $9,000. Features you add after the scope is agreed are quoted separately, and only go ahead with your written approval." },
      { q: "What if I'm not sure what I need?", a: "Book a free scope call. We'll help you decide what belongs in the first version." },
      { q: "Is the scope call really free?", a: "Yes. It takes 30 minutes and there is no commitment." },
      { q: "What support is included after launch?", a: "Ask us on the scope call. Any warranty or support is written into your Project Agreement, so you know what's covered before you sign." },
    ],
  },
  {
    path: "/process",
    name: "Our 14-day process",
    metaTitle: "Our 14-Day MVP Process | Launch First",
    metaDescription: "See what happens each day, what you receive on day 14, and exactly what we do if we're late.",
    pill: "How it works",
    h1: "From idea to live product in 14 days.",
    lead: "We agree the scope and price first, show you a working prototype in the first week, and plan your launch for day 14.",
    layout: "company",
    testimonials: ALL_FOUNDERS,
    blocks: [
      { kind: "steps", pill: "Day by day", label: "What happens when.", items: processSteps.map(({ title, body }) => ({ title, body })) },
      {
        kind: "list",
        view: "cards",
        pill: "Day 14",
        label: "What you receive.",
        items: ["**A live product:** every feature in the agreed scope.", "**The source code:** in your own repositories.", "**Everything else:** design assets, plus cloud and admin access."],
      },
      {
        kind: "list",
        view: "cards",
        id: "guarantee",
        pill: "Our guarantee",
        label: "If we're late.",
        intro: `**${LATE}**`,
        items: [
          "**When the clock starts:** on the start date in your Project Agreement.",
          "**What can move the date:** waiting for feedback, approvals, content or access we need from you.",
          "**If you add features:** they add to the price, not the deadline.",
        ],
      },
      {
        kind: "list",
        view: "cards",
        pill: "From you",
        label: "What we need from you.",
        items: ["**Quick answers:** to our questions, so the build doesn't wait.", "**Access:** to any accounts we need.", "**One decision-maker:** a person who can approve the work."],
      },
      {
        kind: "links",
        pill: "Next steps",
        label: "Where to go next.",
        items: [
          { title: "Pricing", href: "/pricing", body: `What a ${PRICE} build includes, and what changes the price.` },
          { title: "MVP development services", href: "/services/mvp-development", body: "What we build, how we work and who it's for." },
          { title: "Case studies", href: "/case-studies", body: "18 products we've built and launched." },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it a prototype or a real product?",
        a: "A real product. You see a working prototype in the first week, then we build and launch a version real users can sign in to. It's a focused first version, and you own the code, so you can keep building on it.",
      },
      { q: "Is 14 days right for every idea?", a: "No. We'll tell you on the scope call if your first version needs to be smaller or needs more time." },
      { q: "What happens if you're late?", a: LATE },
      { q: "Will you sign an NDA?", a: "Yes. We're happy to sign a mutual NDA before we discuss your idea in detail." },
    ],
  },
  {
    path: "/about",
    name: "About",
    metaTitle: "The Team Behind Your MVP | Launch First",
    metaDescription: "Who builds your product at Launch First, how we work, and what we've built.",
    pill: "About",
    h1: "You talk to the people building your product.",
    lead: "Launch First builds working products for founders and growing businesses. There are no account managers passing messages along.",
    layout: "company",
    stack: true,
    testimonials: ALL_FOUNDERS,
    blocks: [
      // CONFIRM team: add a "people" section here once names, photos, roles and LinkedIn links are approved.
      {
        kind: "features",
        pill: "How we work",
        label: "How we work.",
        items: [
          { icon: "shield", title: "Senior engineers", body: "They're responsible for architecture, security and quality." },
          { icon: "sparkles", title: "AI tools, reviewed by people", body: "AI tools speed up the work. People review it." },
          { icon: "calendar", title: "US business hours", body: "You get answers during your working day." },
        ],
      },
      {
        kind: "text",
        pill: "What we've built",
        label: "18 products, built and launched.",
        paras: ["We're an [MVP development company](/) with 18 published projects, including web platforms, mobile apps and AI products. [See the case studies](/case-studies)."],
      },
    ],
    cases: ["terravive", "herd", "invenci-ai-gateway"],
    faqs: [
      {
        q: "Is Launch First the same as LaunchFirst Group?",
        a: "No. Launch First (launchfirst.com) builds MVPs for founders. LaunchFirst Group is a separate company. You can contact Launch First at info@launchfirst.com.",
      },
    ],
  },
  {
    path: "/faq",
    name: "FAQ",
    metaTitle: "Questions Founders Ask Us | Launch First",
    metaDescription: "Price, timeline, ownership, support and what happens if we're late.",
    pill: "FAQ",
    h1: "Straight answers before you book a call.",
    lead: "The questions founders ask most about price, timing, ownership and working together.",
    blocks: [
      {
        kind: "links",
        label: "More detail",
        items: [
          { title: "Pricing", href: "/pricing", body: "What's included, what changes the price, and how you pay." },
          { title: "How it works", href: "/process", body: "Each step of the 14-day plan, and our guarantee if we're late." },
          { title: "Services", href: "/services", body: "MVPs, mobile apps, web and SaaS products, AI tools and app rescue." },
          { title: "Compare your options", href: "/compare", body: "Agency, freelancer, CTO or no-code: when each one makes sense." },
        ],
      },
    ],
    faqs: [
      { q: "How much does an MVP cost?", a: `Our standard build costs ${PRICE}. The exact price is fixed before we write any code.` },
      { q: "How do I pay?", a: "The payment terms are written in your Project Agreement, next to the scope, price and timeline. You see them before you sign." },
      { q: "What costs extra?", a: "Features added after we agree the scope. We quote them first, and you approve them in writing." },
      { q: "When do the 14 days start?", a: "On the start date in your Project Agreement." },
      { q: "What happens if you're late?", a: LATE },
      { q: "Can I add features during the build?", a: "Yes. They add to the price, not the deadline." },
      { q: "Do I own the code?", a: "Yes. You own 100% of the code and IP created for your project. That includes the source code, the design assets, and cloud and admin access. Open-source and third-party parts keep their own licences, as with any software project." },
      { q: "Can another developer take over later?", a: "Yes. The code is in your own repositories." },
      { q: "Will you sign an NDA?", a: "Yes. We're happy to sign a mutual NDA before we discuss your idea in detail." },
      { q: "Who checks the code?", a: "Senior engineers are responsible for architecture, security and testing." },
      { q: "What if I find a bug after launch?", a: "Any warranty or support is written into your Project Agreement. Ask us about it on the scope call, so you know what's covered before you sign." },
      { q: "Who will I talk to?", a: "The developers building your product, during US business hours." },
      { q: "I'm not technical. Is that a problem?", a: "No. We turn your idea into a clear feature list with you, and explain the choices in plain language." },
      { q: "Are you the same as LaunchFirst Group?", a: "No. Launch First (launchfirst.com) builds MVPs for founders. LaunchFirst Group is a separate company." },
    ],
  },
];

// "Related guides" at the end of each page: the 2-3 closest guides, with the guide's keyword as the link text
const guideLinks: Record<string, string[]> = {
  "/process": ["/blog/mvp-development-process", "/blog/mvp-template"],
  "/faq": ["/blog/what-is-an-mvp", "/pricing/mvp-cost", "/blog/mvp-development-process"],
  "/compare": ["/compare/prototype-vs-mvp", "/pricing/mvp-cost"],
  "/industries": ["/blog/mvp-examples", "/pricing/mvp-app-cost"],
  "/industries/booking-apps": ["/pricing/mvp-app-cost", "/blog/mvp-examples"],
  "/industries/health-and-fitness-apps": ["/pricing/mvp-app-cost", "/blog/mvp-examples"],
  "/industries/fintech-mvp": ["/pricing/mvp-cost", "/blog/mvp-examples"],
  "/services": ["/blog/what-is-an-mvp", "/pricing/mvp-cost", "/blog/mvp-development-process"],
  "/services/mvp-development": ["/blog/what-is-an-mvp", "/pricing/mvp-cost", "/blog/mvp-development-process"],
  "/services/mvp-app-development": ["/pricing/mvp-app-cost", "/blog/mvp-examples", "/blog/mvp-template"],
  "/services/ai-mvp-development": ["/compare/prototype-vs-mvp", "/blog/mvp-development-process", "/pricing/mvp-cost"],
  "/services/saas-mvp-development": ["/pricing/saas-mvp-cost", "/blog/saas-mvp", "/blog/mvp-template"],
  "/services/finish-my-app": ["/blog/mvp-template", "/pricing/mvp-app-cost"],
  "/compare/no-code": ["/blog/what-is-an-mvp", "/blog/mvp-development-process", "/compare/prototype-vs-mvp"],
  "/pricing": ["/pricing/mvp-cost", "/pricing/mvp-app-cost", "/blog/mvp-template"],
  "/blog/what-is-an-mvp": ["/compare/prototype-vs-mvp", "/blog/mvp-development-process", "/blog/benefits-of-mvp"],
  "/compare/prototype-vs-mvp": ["/blog/what-is-an-mvp", "/blog/mvp-development-process", "/blog/mvp-examples"],
  "/pricing/mvp-app-cost": ["/pricing/mvp-cost", "/blog/mvp-template"],
  "/pricing/mvp-cost": ["/pricing/mvp-app-cost", "/pricing/saas-mvp-cost", "/blog/mvp-template"],
  "/blog/mvp-development-process": ["/blog/mvp-template", "/blog/mvp-testing", "/blog/mvp-launch"],
  "/blog/mvp-examples": ["/blog/what-is-an-mvp", "/blog/mvp-development-process", "/blog/mvp-template"],
  "/blog/mvp-template": ["/blog/mvp-development-process", "/pricing/mvp-cost"],
  "/blog/mvp-testing": ["/blog/mvp-launch", "/blog/mvp-development-process", "/blog/what-is-an-mvp"],
  "/blog/saas-mvp": ["/pricing/saas-mvp-cost", "/blog/mvp-template", "/blog/mvp-launch"],
  "/blog/mvp-launch": ["/blog/mvp-testing", "/blog/mvp-development-process", "/blog/mvp-template"],
  "/blog/benefits-of-mvp": ["/blog/what-is-an-mvp", "/blog/mvp-examples", "/blog/mvp-testing"],
  "/pricing/saas-mvp-cost": ["/pricing/mvp-cost", "/blog/saas-mvp", "/pricing/mvp-app-cost"],
  "/blog/best-mvp-development-companies": ["/pricing/mvp-cost", "/blog/saas-mvp", "/blog/mvp-testing"],
};

// "Other services" on each service page except MVP development (its "What we build" already lists them):
// the sibling services plus the services hub, so every service page links back to /services.
const serviceItems = (services[0].blocks[0] as Extract<Block, { kind: "links" }>).items;
const otherServices = (path: string): Block => ({
  kind: "links",
  label: "Other services",
  items: [
    ...serviceItems.filter((i) => i.href !== path),
    { title: "All services", href: "/services", body: "Every service, and help choosing the right one." },
  ],
});
const withOtherServices = services.map((p) =>
  p.path.startsWith("/services/") && p.path !== "/services/mvp-development" ? { ...p, blocks: [...p.blocks, otherServices(p.path)] } : p,
);

export const contentPages: ContentPage[] = [...company, ...withOtherServices, ...industries, ...compare, ...guides].map((p) =>
  guideLinks[p.path] ? { ...p, blocks: [...p.blocks, relatedGuides(guideLinks[p.path])] } : p,
);

export const getContentPage = (path: string) => contentPages.find((p) => p.path === path);
