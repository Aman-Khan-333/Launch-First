import { processSteps } from "@/data/process";
import { guides, relatedGuides } from "./guides";
import type { Block, ContentPage } from "./types";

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
        label: "Choose a service",
        items: [
          { title: "MVP development services", href: "/services/mvp-development", body: "The first real version of your product, ready for users." },
          { title: "AI MVP development", href: "/services/ai-mvp", body: "AI assistants, coaches and tools people can sign in to and use." },
          { title: "MVP app development", href: "/services/mobile-app-mvp", body: "iPhone and Android apps, with a web dashboard if you need one." },
          { title: "SaaS MVP development", href: "/services/web-app-mvp", body: "Web platforms with accounts, dashboards, reports and subscriptions." },
          { title: "Finish my app", href: "/services/finish-my-app", body: "We take over a stalled or half-built app and get it live." },
        ],
      },
      {
        kind: "list",
        label: "Who we build for",
        items: [
          "**Founders without a technical team** who need a product built and explained in plain language",
          "**Funded founders** who need something live for users or investors soon",
          "**Growing businesses** replacing spreadsheets or manual work with their own software",
          "**Anyone with a half-built app** whose developer has gone quiet",
        ],
      },
      {
        kind: "table",
        label: "Which service fits where you are",
        head: ["Where you are", "Start with", "What you get"],
        rows: [
          ["**An idea, and no product yet**", "[MVP development](/services/mvp-development)", "The first working version of your product, ready for real users"],
          ["**Your users need it on their phone**", "[MVP app development](/services/mobile-app-mvp)", "iPhone and Android apps, with a web dashboard for your team if you need one"],
          ["**Businesses will pay a subscription**", "[SaaS MVP development](/services/web-app-mvp)", "A web platform with accounts, roles, dashboards and billing"],
          ["**The product depends on AI**", "[AI MVP development](/services/ai-mvp)", "An AI product people sign in to, with its running costs worked out"],
          ["**A half-built or stalled app**", "[Finish my app](/services/finish-my-app)", "A code review, then a fixed price to get it live"],
        ],
      },
      {
        kind: "steps",
        label: "How every project works",
        items: [
          { title: "A free scope call", body: "We talk through the idea, who it's for and what the first version must do. If it's too big for a first version, we say so." },
          { title: "A written scope and one fixed price", body: "You get the feature list, the price and the start date in writing, with an NDA, before any code is written." },
          { title: "Design, build and weekly progress", body: "You see a working prototype in the first week, then the real product as it's built. You talk directly to the developers." },
          { title: "Launch and handover", body: "The product goes live in accounts you own. You get the source code, design assets, and cloud and admin access." },
        ],
      },
      {
        kind: "text",
        label: "Why startups choose a fixed price",
        paras: [
          "Most development teams charge by the hour, so the final cost depends on how long the work takes. For a startup with a set budget, that's the biggest risk in the project. A fixed price moves that risk to the team building it: the scope is agreed first, and the price doesn't change unless you add to it.",
          `Our standard build costs ${PRICE}. See [pricing](/pricing) for what affects the price, or [compare us with an agency, a freelancer or a technical co-founder](/compare).`,
        ],
      },
      {
        kind: "list",
        label: "Technology we use",
        intro: "We use well-known, widely supported technology, so any developer can carry on from the code later:",
        items: [
          "**Mobile:** React Native for iPhone and Android from one codebase",
          "**Web:** React and TypeScript",
          "**Back end:** Laravel and Node.js, with MySQL databases",
          "**Payments:** Stripe, and App Store and Google Play billing for app subscriptions",
          "**AI:** models such as GPT, Claude and Gemini, and on-device models built with TensorFlow when the app must work offline",
        ],
      },
      {
        kind: "features",
        label: "Included in every build",
        items: [
          { icon: "pen", title: "Design and a working prototype", body: "You see and use the product in the first week, while there's time to change it." },
          { icon: "rocket", title: "Development, testing and launch", body: "Built, checked and put live in accounts you own." },
          { icon: "users", title: "Direct access to the developers", body: "You talk to the people building it, not a go-between." },
          { icon: "key", title: "Everything handed over", body: "Source code, design assets, and cloud and admin access." },
        ],
      },
    ],
    faqs: [
      { q: "Which service is right for me?", a: "If you're starting from an idea, choose MVP development. If you already have code that isn't finished, choose Finish my app. If you're not sure, book a free scope call and we'll help you decide." },
      { q: "How much does software development for a startup cost?", a: `Our standard build costs ${PRICE}, fixed before any code is written. The price depends on how many user types there are, which platforms you need, and whether it includes payments, AI or connections to other systems.` },
      { q: "How do I choose a development partner for my startup?", a: "Ask what you'll receive and when, whether the price is fixed, what happens if they're late, whether you'll own the code in your own accounts, and whether you can see live products they've built." },
      { q: "Can one project include web, mobile and AI?", a: "Yes, if it fits the agreed scope. Several of our case studies combine a mobile app with a web dashboard." },
      { q: "Do I need a technical co-founder to build my startup's software?", a: "No. Many founders start by getting a first version built, then hire or find a technical co-founder once they know what the product needs. You own the code either way, so anyone can carry on from it." },
      { q: "How long does it take to build software for a startup?", a: "Our plan is 14 days from the agreed start date for a focused first version. Bigger products take longer, so we'll help you choose what goes in the first version on the scope call." },
      { q: "Will I own the software?", a: "Yes. You own 100% of the code and IP created for your project, in accounts and repositories you control." },
    ],
    cases: ["herd", "invenci-ai-gateway", "prime-roster"],
  },
  {
    path: "/services/mvp-development",
    name: "MVP development",
    metaTitle: "MVP Development Services for Startups | Launch First",
    metaDescription: `MVP development services for startups: a working web, mobile or AI product on a 14-day plan, at a fixed price of ${PRICE}. You own the code.`,
    pill: "MVP development",
    h1: "MVP development services for startups.",
    lead: `We build the first real version of your product on a 14-day plan, at one fixed price of ${PRICE}. It's ready for real users, and you own all of it.`,
    facts: true,
    blocks: [
      {
        kind: "text",
        label: "What MVP development is",
        paras: [
          "MVP development means building the smallest version of your product that real people can sign up to and use. A minimum viable product does one important job well, so you can learn what users want before you spend more.",
          "It isn't a clickable mockup or a slide deck. It's working software, built so you can keep adding to it once you know what to build next.",
        ],
      },
      {
        kind: "steps",
        label: "Our MVP development process",
        items: [
          { title: "Scope and a fixed price", body: "In a live requirements session we turn your idea into a written feature list. You get one fixed price for that scope, and an NDA, before any code is written." },
          { title: "Design and a working prototype", body: "We design the product and build a working prototype in the first week, so you can use the real thing and change direction early." },
          { title: "Build and quality checks", body: "Developers build the agreed features with AI-assisted tools for speed. Senior engineers review the architecture, security and code." },
          { title: "Launch and handover", body: "Your product goes live in accounts you own, with the source code, design assets, and cloud and admin access handed over." },
        ],
      },
      {
        kind: "text",
        label: "How long it takes",
        paras: [
          "Our plan is 14 days from the start date in your Project Agreement, for a focused first version. Waiting for feedback, content or access can move the date, and new features change the price, not the deadline. [See each day of the plan](/how-it-works).",
        ],
      },
      {
        kind: "table",
        label: "The 14-day plan at a glance",
        head: ["Days", "What happens", "What you have at the end"],
        rows: [
          ["**Days 1 to 3**", "A live requirements session turns your idea into a written feature list", "A fixed-price, fixed-scope proposal and an NDA"],
          ["**Days 4 to 6**", "We design the product and build a working prototype", "Designed screens and a prototype you can use"],
          ["**Days 7 to 13**", "Developers build the agreed features; senior engineers review the code", "A tested product, ready to launch"],
          ["**Day 14**", "Launch and handover", "A live product, with the source code, design assets, and cloud and admin access"],
        ],
      },
      {
        kind: "table",
        label: "What affects the price",
        intro: `Our standard build costs ${PRICE}, fixed before any code is written. These are the things that make a first version more or less work, so you can see what drives your quote:`,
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
        kind: "features",
        label: "What's included",
        items: [
          { icon: "pen", title: "Design and a working prototype", body: "You see and use the product in the first week, while there's time to change it." },
          { icon: "rocket", title: "Development, testing and launch", body: "Built, checked by senior engineers and put live." },
          { icon: "users", title: "Direct access to the developers", body: "You talk to the people building it, not a go-between." },
          { icon: "key", title: "Everything handed over", body: "Source code, design assets, and cloud and admin access." },
          { icon: "shield", title: "100% yours", body: "You own all of the code and IP created for your project." },
        ],
      },
      {
        kind: "links",
        label: "What we build",
        items: [
          { title: "Web apps and SaaS", href: "/services/web-app-mvp", body: "Platforms with accounts, dashboards, reports and subscriptions." },
          { title: "Mobile apps", href: "/services/mobile-app-mvp", body: "iPhone and Android apps, with a web dashboard if your team needs one." },
          { title: "AI products", href: "/services/ai-mvp", body: "AI assistants, coaches and tools that use models such as GPT, Claude and Gemini." },
          { title: "Half-built apps", href: "/services/finish-my-app", body: "We review the code you have and finish it at a fixed price." },
          { title: "All services", href: "/services", body: "Every service, and help choosing the right one." },
        ],
      },
      {
        kind: "showcase",
        label: "MVPs we've built",
        items: [
          { slug: "herd", body: "A group-trip planner with a shared wallet, live on the App Store." },
          { slug: "terravive", body: "An AI platform for landscape architects, with 3D site analysis." },
          { slug: "fade", body: "A barber booking app with a web dashboard for providers." },
          { slug: "invenci-ai-gateway", body: "One secure workspace for GPT, Claude and Gemini." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load." },
          { slug: "prime-roster", body: "A recruitment dashboard for candidates, pipelines and interviews." },
        ],
      },
      {
        kind: "list",
        label: "Good first versions",
        items: [
          "A web platform with user accounts and a dashboard",
          "A [booking app](/industries/booking-apps) or a simple marketplace",
          "A [fitness or health app](/industries/health-and-fitness-apps) with tracking and subscriptions",
          "A mobile app for iOS and Android",
          "An AI tool that uses models such as GPT or Claude",
        ],
      },
      {
        kind: "quote",
        label: "What a client said",
        quote: "We've been able to get to MVP more quickly and cost-effectively than I could have dreamed of.",
        by: "Todd Degner, founder of Terravive",
      },
      {
        kind: "table",
        label: "Ways to get an MVP built",
        intro: "For a simple MVP, GoodFirms puts market prices at $5,000 to $15,000 in 2026 ([source](https://www.goodfirms.co/blog/mvp-development-cost-guide)). How each option charges matters as much as the figure:",
        head: ["Option", "How it's priced", "Timeline", "Who manages the work"],
        rows: [
          ["**Launch First**", `One fixed price, ${PRICE} for a standard build`, "14-day plan", "We do, and you talk to the developers"],
          ["**[Larger agency](/compare#agency)**", "Often hourly or by phase. Ask if it's fixed or capped", "Often several months", "Usually an account or project manager"],
          ["**[Freelancer](/compare#freelancer)**", "Hourly or per project", "Depends on one person's time", "Usually you"],
          ["**[No-code tools](/compare/no-code)**", "Monthly tool subscriptions, plus your own time", "As fast as you can build it", "You"],
        ],
      },
      {
        kind: "list",
        label: "How to choose an MVP development company",
        intro: "Ask every company you talk to these five questions, including us:",
        items: [
          "**What exactly will I receive, and when?** A live product, a prototype or designs only?",
          "**Is the price fixed before work starts?** And what would make it change?",
          "**What happens if you're late?** Make sure the answer is in the contract.",
          "**Do I own the code, and is it in my own accounts?**",
          "**Can I see live products you've built, and talk to the developers?**",
        ],
      },
      {
        kind: "text",
        label: "Our answers",
        paras: [
          `You receive a live product with the agreed features. The price is fixed at ${PRICE} for a standard build before any code is written. ${LATE} You own the code, in repositories you control, and you speak directly to the developers. See [pricing](/pricing), [how the 14 days work](/how-it-works) and [our case studies](/case-studies).`,
        ],
      },
      {
        kind: "text",
        label: "When it's not a good fit",
        paras: [
          "14 days isn't enough for everything. Large systems with many integrations, or products that need regulatory approval, should start with a smaller first version.",
          "If you only want to test interest, a landing page is cheaper. If you want to build it yourself, see [no-code or a development team](/compare/no-code).",
          "We'll tell you on the scope call if your idea needs to be smaller or needs more time.",
        ],
      },
    ],
    faqs: [
      { q: "What's included in your MVP development services?", a: "Product design, a working prototype, development, testing and launch. You also get the source code, design assets, and cloud and admin access, and you own 100% of the code and IP." },
      { q: "How long does MVP development take?", a: "Our plan is 14 days from the agreed start date for a focused first version. If your idea needs more, we'll help you choose a smaller first version or agree a longer timeline before you pay." },
      { q: "How much does MVP development cost?", a: `Our standard build costs ${PRICE}, fixed before any code is written. The price depends on how many user types there are, which platforms you need, and whether it includes payments, AI or connections to other systems.` },
      { q: "Can fast MVP development still be good quality?", a: "Yes, when the scope is focused. We keep the first version small, use AI-assisted tools for speed, and senior engineers review the architecture, security and code before launch." },
      { q: "What should go in my first version?", a: "Only what one type of user needs to finish one important job. Everything else can come later." },
      { q: "Can I show it to investors?", a: "Yes. It's a live product they can use, not a slide deck." },
      { q: "Can it grow later?", a: "Yes. You own the code, so we or any other developer can continue from it." },
    ],
  },
  {
    path: "/services/ai-mvp",
    name: "AI product MVP",
    metaTitle: "AI MVP Development Services, Fixed Price | Launch First",
    metaDescription: `AI MVP development for startups: a working AI product people can sign in to, at a fixed price of ${PRICE}. We've built AI coaches and an AI gateway.`,
    pill: "AI products",
    h1: "AI MVP development, from idea to working product.",
    lead: "We build AI MVPs people can sign in to and use, not just demos. You get a fixed price, a 14-day plan and full ownership of the code.",
    facts: true,
    blocks: [
      {
        kind: "text",
        label: "What AI MVP development means",
        paras: [
          "An AI MVP is the first working version of a product where AI does the main job: answering questions, coaching, recognising images or making suggestions. Real people sign in and use it, so you can see whether the AI is good enough, whether people come back, and what it costs to run.",
          "Most of the work isn't the model. It's everything around it: accounts, a clear interface, the data the AI can use, what happens when it's wrong, and tracking cost per user. That's what turns a good demo into a product.",
        ],
      },
      {
        kind: "features",
        label: "AI products we can build",
        items: [
          { icon: "file", title: "Assistants that answer from your documents", body: "Policies, manuals or a knowledge base." },
          { icon: "message", title: "AI coaches and role-play tools", body: "Help people practise and think things through." },
          { icon: "camera", title: "Image recognition apps", body: "Turn a photo into an answer, on the phone or in the cloud." },
          { icon: "sparkles", title: "AI features inside a product", body: "Suggestions, summaries or smart search." },
          { icon: "building", title: "A private AI workspace", body: "For a company's teams, with cost and safety controls." },
        ],
      },
      {
        kind: "showcase",
        label: "What we've built",
        items: [
          { slug: "invenci-ai-gateway", body: "One secure workspace for GPT, Claude and Gemini, with cost tracking." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load, even offline." },
          { slug: "safetynexus", body: "An AI practice coach for child protection and social care teams." },
          { slug: "terravive", body: "An AI platform for landscape architects, with 3D site analysis." },
        ],
      },
      {
        kind: "list",
        label: "What we plan with you first",
        items: [
          "What the AI should do, and what it must never do",
          "Which data it can use",
          "What happens when it's wrong",
          "What it will cost to run each month",
        ],
      },
      {
        kind: "steps",
        label: "How we build an AI MVP",
        items: [
          { title: "Define the job and the limits", body: "We agree the one job the AI does, the data it can use, what it must never do, and how you'll judge whether its answers are good enough." },
          { title: "Test the AI on real examples", body: "Before building the full product, we try the chosen model on real examples from your field. If the AI can't do the job well, you find out in the first days, not after launch." },
          { title: "Build the product around it", body: "Sign-in, the interface, the data connections, an admin area and cost tracking. The AI is one part of a working product." },
          { title: "Add safeguards", body: "Clear messages when the AI isn't sure, limits on what it will answer, and logs your team can review." },
          { title: "Launch and watch", body: "Real users start using it, and you can see usage, running costs and where the AI goes wrong, so you know what to improve next." },
        ],
      },
      {
        kind: "table",
        label: "Which kind of AI your MVP needs",
        intro: "Most AI MVPs don't need a new model. They use an existing one in one of these ways:",
        head: ["Approach", "What it means", "Good for", "Example"],
        rows: [
          ["**Use a leading model as it is**", "Send the task to a model such as GPT, Claude or Gemini and build the product around its answers", "Coaching, writing, summaries and suggestions", "[SafetyNexus](/case-studies/safetynexus)"],
          ["**Answer from your own data**", "The AI looks up your documents or records first, then answers from them", "Assistants for policies, manuals and company knowledge", "[Invenci AI Gateway](/case-studies/invenci-ai-gateway)"],
          ["**A model on the phone**", "A smaller model trained for one task runs on the device", "Apps that recognise images and must work offline", "[Food Prediction App](/case-studies/food-prediction-app)"],
          ["**Train a new model**", "Collect and label data, then train a model from the beginning", "Problems no existing model can handle", "Not a 14-day build; start with a smaller test"],
        ],
      },
      {
        kind: "list",
        label: "Keeping running costs and risks under control",
        items: [
          "**Estimate the monthly cost early.** AI models charge for every request, so we work out the cost per user before the build, not after the first bill.",
          "**Choose the model for the job.** A smaller, cheaper model is often good enough. We compare quality, speed and cost with you.",
          "**Keep your data where it should be.** We check each provider's terms with you, and limit what the AI can see to what it needs.",
          "**Plan for wrong answers.** The product should say when it isn't sure, and people should be able to report a bad answer.",
        ],
      },
      {
        kind: "text",
        label: "When it's not a good fit",
        paras: [
          "If the product depends on training a new AI model from the beginning, or makes medical or legal decisions, it needs more than a 14-day build.",
          "If you're not yet sure the AI can do the job at all, start with a small technical test. See [MVP vs prototype vs PoC](/guides/mvp-vs-prototype-vs-poc).",
        ],
      },
    ],
    faqs: [
      { q: "How much does AI MVP development cost?", a: `Our standard build costs ${PRICE}, fixed before any code is written. AI models also have running costs that grow with usage, so we estimate the monthly cost with you while we plan the scope.` },
      { q: "What's the difference between an AI MVP and an AI demo?", a: "A demo shows the idea once. An AI MVP is a working product: people sign in, the AI does one job reliably, and you can see what it costs and where it goes wrong." },
      { q: "Which AI models can you use?", a: "We've worked with GPT, Claude and Gemini. We choose the model with you, based on quality, speed and running cost." },
      {
        q: "Can you build a private AI workspace for my company?",
        a: "Yes. We built Invenci AI Gateway, one secure place for an organisation to use models such as GPT, Claude and Gemini. It includes chat over company documents, Microsoft 365 integration, content safeguards and cost tracking for each organisation.",
      },
      { q: "Can it answer from our own documents?", a: "Yes. Invenci AI Gateway, one of our case studies, includes chat over company documents." },
      { q: "Can the AI run on the phone itself?", a: "Sometimes. The Food Prediction App recognises meals on the device, so it works without a connection." },
      { q: "How long does it take to build an AI MVP?", a: "Our plan is 14 days from the agreed start date for a focused first version that uses an existing model. Training a new model, or a product that makes medical or legal decisions, takes longer." },
      { q: "Do I need my own data to build an AI MVP?", a: "Not always. Many AI products use a leading model as it is. If the AI must answer from your documents or records, we'll need examples of them before the scope call." },
      { q: "Will our data be used to train the AI models?", a: "That depends on the provider and the plan you use. We check the provider's terms with you before the build and limit what the AI can see to what it needs." },
    ],
  },
  {
    path: "/services/mobile-app-mvp",
    name: "Mobile app MVP",
    metaTitle: "MVP App Development for iOS and Android | Launch First",
    metaDescription: `MVP app development for iPhone and Android: a working app at a fixed price of ${PRICE}, with a web dashboard if you need one. You own the code.`,
    pill: "Mobile apps",
    h1: "MVP app development for iPhone and Android.",
    lead: "We build iOS and Android apps at a fixed price, with a web dashboard when your team needs one. You own the code and the store accounts.",
    facts: true,
    blocks: [
      {
        kind: "text",
        label: "What MVP app development means",
        paras: [
          "MVP app development means building the first version of your app with only the features one type of user needs, then putting it in the App Store and Google Play so real people can download it. It's a working app, not a clickable design.",
          "A first version usually has sign-up, one main workflow done properly, notifications and, if you need it, payments. Everything else waits until you can see how people use it. See [what is an MVP](/guides/what-is-an-mvp) for more on choosing what goes in.",
        ],
      },
      {
        kind: "showcase",
        label: "What we've built",
        intro: "Fade and Fresh Pass are both [booking apps](/industries/booking-apps), each with a web dashboard for the business.",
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
        kind: "table",
        label: "Cross-platform, native or web app?",
        head: ["Option", "What it means", "Good for", "Example"],
        rows: [
          ["**Cross-platform app**", "One codebase, usually React Native, for iPhone and Android", "Most first versions: one team, one build, both stores", "[Herd](/case-studies/herd) and [My Focus 5](/case-studies/my-focus-5)"],
          ["**Native apps**", "A separate app for each platform, in Swift for iPhone and Kotlin for Android", "Apps that push the phone hard, such as heavy graphics or unusual hardware", "Usually more than a first version needs"],
          ["**Mobile-friendly web app**", "A website that works well in a phone's browser, with no app store", "Testing an idea fast, or users who mostly work at a desk", "See [SaaS and web app MVP development](/services/web-app-mvp)"],
        ],
      },
      {
        kind: "list",
        label: "What a first version can include",
        items: ["Sign-up and user profiles", "One main workflow, such as booking, tracking or paying", "Push notifications", "Payments or subscriptions", "A web dashboard for your team"],
      },
      {
        kind: "steps",
        label: "How we build an app MVP",
        items: [
          { title: "Scope and a fixed price", body: "We agree the screens, the main workflow and what waits for later. You get one fixed price before any code is written." },
          { title: "Design and a working prototype", body: "You see the app's screens and a working prototype in the first week, so you can change direction early." },
          { title: "Build the app and its back end", body: "The iPhone and Android app, the server and database behind it, and the web dashboard if your team needs one." },
          { title: "Test on real phones", body: "You and your test users install early builds through TestFlight and Google Play testing before anything goes public." },
          { title: "Submit to the stores", body: "We prepare the store listings and submit the app from your developer accounts. Apple and Google then review it." },
        ],
      },
      {
        kind: "text",
        label: "Plan for app store review",
        paras: [
          "Apple and Google review every app before it goes live, and they decide how long that takes. Open your developer accounts early so this doesn't hold up your launch.",
          "If you only need to test an idea, a mobile-friendly web app can be a faster first step.",
        ],
      },
    ],
    faqs: [
      { q: "How much does MVP app development cost?", a: `Our standard build costs ${PRICE}, fixed before any code is written. Building for iPhone, Android and web, adding payments, or adding a dashboard for your team all add to the price.` },
      { q: "Should my MVP be a mobile app or a web app?", a: "Start with a mobile app if people need it on the go or it uses the camera, location or notifications. If you're testing an idea, or your users mostly work at a desk, a mobile-friendly web app is often faster and cheaper." },
      { q: "Do I need two separate apps for iPhone and Android?", a: "Not usually. Herd and My Focus 5 each run on both from one React Native codebase." },
      { q: "Can one team build my iOS, Android and web app?", a: "Yes. Herd and My Focus 5 each run on iOS, Android and web, built by one team." },
      { q: "Who owns the App Store and Google Play accounts?", a: "You should. We recommend publishing from accounts in your company's name." },
      { q: "Can the app work offline?", a: "Yes, if it's part of the agreed scope. My Focus 5 works offline and syncs later." },
      { q: "How long does it take to build an MVP app?", a: "Our plan is 14 days from the agreed start date for a focused first version. App store review comes after that, and Apple and Google decide how long it takes." },
      { q: "Can you put the app in the App Store and Google Play for me?", a: "Yes. We prepare the store listings and submit the app from your developer accounts. Apple and Google then review it before it goes live." },
      { q: "Can my app take payments or subscriptions?", a: "Yes, if it's part of the agreed scope. My Focus 5 uses App Store and Google Play billing for subscriptions, and Herd uses Stripe for a shared trip wallet." },
    ],
  },
  {
    path: "/services/web-app-mvp",
    name: "Web app and SaaS MVP",
    metaTitle: "SaaS MVP Development Company, Fixed Price | Launch First",
    metaDescription: `SaaS MVP development: accounts, dashboards, subscriptions and admin tools, built as a working web product at a fixed price of ${PRICE}.`,
    pill: "Web apps and SaaS",
    h1: "SaaS MVP development, ready for your first customers.",
    lead: "We build SaaS MVPs and web platforms with accounts, dashboards and admin tools at a fixed price, ready to show to your first customers.",
    facts: true,
    blocks: [
      {
        kind: "text",
        label: "What SaaS MVP development means",
        paras: [
          "A SaaS MVP is the first version of a software product that customers use in their browser and pay for, usually by subscription. It does the one job customers will pay for, with sign-in, a dashboard, an admin area for your team and billing.",
          "The aim is to get paying or committed customers using it as early as possible. Their behaviour tells you which features to add next, and gives investors real numbers instead of a plan.",
        ],
      },
      {
        kind: "showcase",
        label: "What we've built",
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
        kind: "list",
        label: "What a first version can include",
        items: ["Secure sign-in and user roles", "A dashboard for your customers", "An admin area for your team", "Reports and exports", "Subscriptions or one-off payments"],
      },
      {
        kind: "table",
        label: "What to build first, and what to leave for later",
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
        kind: "steps",
        label: "How we build a SaaS MVP",
        items: [
          { title: "Find the workflow customers pay for", body: "We agree the one job your product does for customers, who uses it, and what each role can see and do." },
          { title: "Fix the scope and the price", body: "You get a written feature list and one fixed price before any code is written." },
          { title: "Design and a working prototype", body: "You can click through the real product in the first week, while there's still time to change direction." },
          { title: "Build accounts, billing and admin", body: "The product your customers use, the billing behind it and the admin area your team needs, built on a base you can keep adding to." },
          { title: "Launch to your first customers", body: "It goes live in accounts you own, so you can sign up customers and start learning from real use." },
        ],
      },
      {
        kind: "list",
        label: "What to measure from day one",
        items: [
          "**Sign-ups that become active users:** how many people finish setting up and do the main job once",
          "**Weekly use:** whether customers come back without being reminded",
          "**Paid conversions:** how many trials or free users start paying",
          "**Cancellations:** who leaves, and what they did before they left",
        ],
      },
      {
        kind: "text",
        label: "Choosing a SaaS development company",
        paras: [
          "Ask to see live SaaS products the company has built, whether the price is fixed, who owns the code, and whether you can talk to the developers directly. Our answers are on [the MVP development page](/services/mvp-development), and you can [compare an agency, a freelancer and a technical co-founder](/compare).",
        ],
      },
      {
        kind: "text",
        label: "When it's not a good fit",
        paras: ["If you're replacing a large system that many teams depend on, start with one workflow. Replacing everything at once isn't a 14-day project."],
      },
    ],
    faqs: [
      { q: "How much does SaaS MVP development cost?", a: `Our standard build costs ${PRICE}, fixed before any code is written. More user roles, subscriptions and connections to other systems add to the price.` },
      { q: "What should a SaaS MVP include?", a: "Sign-in, the one workflow your customers will pay for, a simple dashboard, an admin area for your team and, if you charge from day one, subscriptions. Leave extra integrations and advanced reports for later." },
      { q: "Will it work on phones?", a: "Yes. Web apps can be built to work in a phone's browser as well as on a computer." },
      { q: "Can I charge customers a subscription?", a: "Yes, if payments are part of the agreed scope." },
      { q: "Can you move our spreadsheets into it?", a: "Often, yes. Send us a sample before the scope call so we can include the work in your fixed price." },
      { q: "How long does it take to build a SaaS MVP?", a: "Our plan is 14 days from the agreed start date for a focused first version. More user roles and integrations need either a smaller first version or a longer timeline, agreed before you pay." },
      { q: "Should I build my SaaS MVP with no-code tools?", a: "No-code can be a cheap way to test demand. If you need custom roles, billing or data your customers rely on, a coded product is easier to grow and you own all of it." },
      { q: "Will my SaaS be able to grow with more customers?", a: "Yes. Each customer's data is kept separate from the start, and you own the code, so we or any other developer can keep adding to it." },
    ],
  },
  {
    path: "/services/finish-my-app",
    name: "Finish my app",
    metaTitle: "We Finish Half-Built Apps | Launch First",
    metaDescription: "Developer gone or app stuck? We review your code, agree a fixed price to finish it, and hand you full ownership.",
    pill: "Finish my app",
    h1: "App stuck halfway? We'll finish it.",
    lead: "If your developer has gone quiet or the project has stalled, we can take over. We review what you have, then agree what's left and what it will cost.",
    blocks: [
      {
        kind: "steps",
        label: "How it works",
        items: [
          { title: "Review", body: "We check the code, hosting and unfinished features." },
          { title: "Honest advice", body: "We tell you what can be kept, what needs fixing, and whether any part should be rebuilt." },
          { title: "Fixed plan", body: "You get a written scope, price and date." },
          { title: "Finish and launch", body: "We complete, test and launch it in accounts you own." },
        ],
      },
      {
        kind: "quote",
        label: "We've done this before",
        quote: "From the 60% I was at to the 100%, they've been incredibly helpful, and it's been a smooth process.",
        by: "Founder of a field service app for HVAC, plumbing and electrical businesses",
      },
      {
        kind: "list",
        label: "What to send us",
        items: ["Access to the source code, if you have it", "Hosting, domain and app store accounts", "A list of what works and what doesn't"],
      },
      {
        kind: "text",
        label: "When it's not a good fit",
        paras: ["If nobody can get access to the code, starting again may be cheaper. We'll tell you before you spend money on a build."],
      },
    ],
    faqs: [
      { q: "What if I don't have the source code?", a: "Tell us what you do have. We'll help you work out what can be recovered." },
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
    blocks: [
      {
        kind: "links",
        id: "booking-apps",
        label: "Booking, health and fitness apps",
        items: [
          { title: "Booking app development", href: "/industries/booking-apps", body: "Fade and Fresh Pass: booking for barbers, salons, spas and local services." },
          { title: "Fitness and health app development", href: "/industries/health-and-fitness-apps", body: "Kynos, Championship Life AI, Food Prediction App and Eye-Detect: wellness, coaching and health apps." },
        ],
      },
      {
        kind: "list",
        id: "fintech",
        label: "Fintech app development",
        intro: "We build fintech apps: personal finance apps, dashboards and trading tools, at a fixed price. We're also clear about what can be ready quickly and what can't.",
        items: [
          "**[OYF](/case-studies/oyf):** a personal finance app with loan tracking, savings cards, bills and goals",
          "**[GovBeacon](/case-studies/govbeacon):** a trading platform with real-time charts, order book depth and portfolio analytics",
          "Built as a [mobile app](/services/mobile-app-mvp) or a [web platform](/services/web-app-mvp)",
        ],
      },
      {
        kind: "table",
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
        label: "Home services app development",
        intro: "We build booking and payment apps for cleaning, repairs, plumbing and other home services businesses. Customers book and pay, and your team sees every job in one place. A first version can include:",
        items: [
          "Online booking and quote requests",
          "Card payments and deposits",
          "Job list and staff assignments",
          "Customer messages and reminders",
          "An admin dashboard",
          "Built as a [mobile app](/services/mobile-app-mvp). Already have a half-built one? We can [finish it](/services/finish-my-app).",
        ],
      },
      {
        kind: "quote",
        label: "What a home services client said",
        quote: "We have paid jobs already processed. We have five more jobs being done right now as we speak.",
        by: "Founder of an app that connects homeowners with service providers",
      },
      {
        kind: "list",
        id: "proptech",
        label: "Real estate app development",
        intro: "We build real estate and property apps: portals, inspection tools and reporting platforms for property and mortgage businesses, at a fixed price.",
        items: [
          "**[Data Capture](/case-studies/data-capture):** a platform for property studies. Teams record each component, review its condition and remaining life, and report on cost across sites.",
          "**A mortgage lending portal** for members and their customers",
          "A first version can include property records, inspections with photos and condition ratings, a portal for owners, tenants or borrowers, document tracking and reports",
          "Built as a [web platform](/services/web-app-mvp)",
        ],
      },
      {
        kind: "quote",
        label: "What a mortgage lender said",
        quote: "What your team does is they listen to the customer's needs, and then they build it out to the customer's needs.",
        by: "Mortgage lender, member and customer portal",
      },
      {
        kind: "list",
        id: "recruitment",
        label: "Recruitment",
        intro: "We build recruiter dashboards, candidate pipelines and talent platforms at a fixed price.",
        items: [
          "**[Prime Roster](/case-studies/prime-roster)** keeps every candidate, pipeline and interview in one view, with stage-by-stage boards, interview scheduling, messages and shortlists",
          "A first version can include jobs and candidate profiles, pipeline boards with your own stages, interview scheduling, messages and a client or candidate portal",
          "If you only need to track applicants for your own company, an existing tool is probably cheaper. Build your own when the software is your product, or your process is what sets you apart.",
          "Built as a [web platform](/services/web-app-mvp)",
        ],
      },
      {
        kind: "text",
        label: "Don't see yours?",
        paras: ["We've also built for cybersecurity, insurance, social care, group travel, landscape design and gaming. See all [case studies](/case-studies), or ask us on a free scope call."],
      },
    ],
    cases: ["oyf", "govbeacon", "data-capture", "prime-roster"],
    faqs: [
      { q: "Can a fintech app connect to bank accounts?", a: "It can be built to use a bank data provider. Live access depends on that provider's approval." },
      {
        q: "Can you build a personal finance app?",
        a: "Yes. We built OYF, a mobile app with loan tracking, saving cards, bills, goals and money challenges. A first version can connect to a bank data provider's test environment. Live bank connections depend on that provider's approval, and you'll need a qualified adviser for legal and regulatory requirements.",
      },
      { q: "Do you handle fintech compliance?", a: "We build the software. You'll need a qualified adviser for legal and regulatory requirements." },
      { q: "Do we need a CTO before building a fintech product?", a: "Not always. If you handle real customer money, it's wise to have a senior technical adviser on your side." },
      { q: "Have you built home services apps before?", a: "Yes. One connects homeowners with service providers and has processed paid jobs. Another helps HVAC, plumbing and electrical businesses manage their work." },
      { q: "Can I get a home services app for under $10,000?", a: `Yes. Our standard build costs ${PRICE}, depending on the features.` },
      { q: "Can property inspectors use it on site?", a: "Yes. It can be built to work on a phone or tablet. Tell us if inspectors need it without a connection, because that affects the scope." },
      { q: "Can it connect to our existing property software?", a: "Often, if that software offers a way to connect. We check this before fixing the price." },
      { q: "How much does real estate app development cost?", a: `Our standard build costs ${PRICE}. The price depends on the features, such as owner portals, inspections and reports, and is fixed before any code is written.` },
      { q: "Can recruitment software read CVs automatically?", a: "Yes, AI can pull details out of CVs. A person should still make the hiring decision, and some places have rules about using AI in hiring." },
      { q: "Can we import our current candidates?", a: "Usually, from a spreadsheet or export. Send us a sample so we can include it in the price." },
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
    blocks: [
      {
        kind: "showcase",
        label: "What we've built",
        items: [
          { slug: "fade", body: "Customers search for barbers nearby, filter by availability and book. Providers manage services and schedules on the web." },
          { slug: "fresh-pass", body: "A marketplace for barbershops, salons and spas, with subscriptions as well as single services." },
        ],
      },
      {
        kind: "list",
        label: "What a first version can include",
        items: ["Customer app: search, profiles, booking and favourites", "Business dashboard: services, calendar and customers", "Admin area for your own team", "Reviews, notifications and payments, depending on the scope"],
      },
      {
        kind: "text",
        label: "Before you build",
        paras: [
          "If you only need online booking for one shop, an existing booking tool is probably cheaper. A custom app makes sense when you're building a marketplace or your own brand.",
          "We build booking products as a [mobile app](/services/mobile-app-mvp) for customers with a web dashboard for the business. See [other industries we build for](/industries).",
        ],
      },
    ],
    faqs: [
      {
        q: "Who can build a barber booking app?",
        a: "Launch First has built one. Fade is a booking platform for barbers and stylists, with a mobile app for customers and a web dashboard for providers. Fresh Pass, a marketplace for barbershops, salons and spas, is a second example.",
      },
      { q: "Can it work on iPhone, Android and web?", a: "Yes. Fade and Fresh Pass both have a mobile app and a web side." },
      { q: "Can customers pay in the app?", a: "Yes, if payments are part of the agreed scope." },
      { q: "How much does a booking app cost?", a: `Our standard build costs ${PRICE}. Your exact price depends on the features and is fixed before any code is written.` },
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
    lead: "We've built four health and wellness products: a mental wellness app, an AI coaching platform, a meal scanner for people with diabetes and an eye screening aid. Here's what we've built, what a first version can include, and what to check before you build.",
    facts: true,
    blocks: [
      {
        kind: "showcase",
        label: "What we've built",
        items: [
          { slug: "kynos", body: "A mental wellness app with daily check-ins, guided journeys, streaks and a Pro upgrade." },
          { slug: "championship-life", body: "Personal growth with an AI companion, XP levels, streaks, badges and live coaching." },
          { slug: "food-prediction-app", body: "Photograph a meal and get its glycaemic load in about four seconds, even offline." },
          { slug: "eye-detect", body: "A screening aid that reads one photo of an eye and says whether to get tested." },
        ],
      },
      {
        kind: "list",
        id: "fitness",
        label: "Fitness app development",
        intro: "Workout, coaching and habit apps are built from the same parts as the products above: programs, streaks, progress and subscriptions. We haven't built a workout tracker yet, so we'll show you which parts we have built before. A first version can include:",
        items: [
          "Workout plans or programs, and logging each session",
          "Progress charts, streaks, badges and reminders, as in [Championship Life AI](/case-studies/championship-life)",
          "Live or recorded coaching sessions and a content library",
          "Subscriptions and a paid upgrade, as in [Kynos](/case-studies/kynos)",
          "Data from Apple Health or Google Fit, if it's in the agreed scope",
          "Built as a [mobile app](/services/mobile-app-mvp), with a web dashboard for coaches or gym staff if you need one",
        ],
      },
      {
        kind: "list",
        id: "mental-health",
        label: "Mental health app development",
        intro: "[Kynos](/case-studies/kynos) is a mental wellness app people come back to every day. A first version can include:",
        items: [
          "A daily check-in that suggests practices based on how the person feels",
          "Guided practices and multi-day journeys, with progress tracking",
          "A private journal and saved items",
          "An AI companion with clear limits, like Charlie in [Championship Life AI](/case-studies/championship-life)",
          "Clear wording on what the app isn't, such as therapy or crisis care, with links to crisis help",
        ],
      },
      {
        kind: "list",
        id: "healthcare",
        label: "Healthcare app development",
        intro: "[Food Prediction App](/case-studies/food-prediction-app) and [Eye-Detect](/case-studies/eye-detect) are health tools that run AI on the phone. A first version can include:",
        items: [
          "AI that reads a photo and runs on the phone, so it works without a connection",
          "Results that show their evidence and say what they don't mean",
          "History, and sharing results with a doctor",
          "An admin area for reference data and reports",
          "Built as a [mobile app](/services/mobile-app-mvp) with an [AI feature](/services/ai-mvp)",
        ],
      },
      {
        kind: "table",
        label: "What's realistic in a first version",
        head: ["Can be in a first version", "Usually takes longer"],
        rows: [
          ["Tracking, programs, reminders and subscriptions", "Medical device approval, such as FDA clearance or a UKCA or CE mark"],
          ["AI features with clear limits", "HIPAA compliance across your whole business"],
          ["A working app for a small group of users", "Connecting to hospital or clinic record systems"],
        ],
      },
      {
        kind: "text",
        label: "Before you build",
        paras: [
          "If your app diagnoses, treats or stores medical records, get legal and clinical advice before you build. Those rules affect what can launch, and when.",
          "If you only need class booking or a content library for one gym or clinic, an existing tool is probably cheaper. A custom app makes sense when the app is your product. See [other industries we build for](/industries).",
        ],
      },
    ],
    faqs: [
      { q: "How much does it cost to build a fitness app?", a: `Our standard build costs ${PRICE}. Your exact price depends on the features and is fixed before any code is written.` },
      {
        q: "Have you built a fitness app before?",
        a: "Not a workout tracker yet. We've built the parts one needs: programs, streaks, XP levels and live coaching in Championship Life AI, and daily check-ins, journeys and a paid upgrade in Kynos.",
      },
      { q: "Can you build a mental health app?", a: "Yes. We built Kynos, a mental wellness app with daily check-ins, guided practices, multi-day journeys and progress tracking." },
      { q: "Can the app use data from Apple Health, Google Fit or a wearable?", a: "Usually, yes. Tell us which devices and data you need, because it affects the scope and the price." },
      { q: "Do you build HIPAA-compliant apps?", a: "Tell us before the scope call if you'll handle patient data. Compliance covers your whole business as well as the software, so it needs a qualified adviser and a separate plan." },
      { q: "Can a wellness app include an AI coach?", a: "Yes. Championship Life AI and SafetyNexus both include one. We agree with you what it must never say or do." },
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
        intro: "Our own answers are on the [How it works](/how-it-works) page.",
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
    facts: true,
    blocks: [
      {
        kind: "list",
        label: "What changes the price",
        intro: "A focused product with one main workflow costs less. These add to it:",
        items: ["The number of user types, such as customer, provider and admin", "Building for web, iOS and Android instead of one platform", "Payments, AI features and connections to other systems", "Moving existing data or code"],
      },
      {
        kind: "list",
        label: "Always included",
        intro: "As a fixed-price [MVP development company](/), we include these in every build:",
        items: ["Product design and a working prototype", "Development, testing and launch", "Direct access to the developers building it", "Source code, design assets, and cloud and admin access"],
      },
      {
        kind: "text",
        label: "If you add features",
        paras: ["Work outside the agreed scope is quoted separately, and nothing is added without your written approval. New features change the price, not the delivery date."],
      },
      {
        kind: "text",
        label: "How you pay",
        paras: ["The payment terms are written in your Project Agreement, next to the scope, price and timeline. Nothing starts until we have both signed it."],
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
    path: "/how-it-works",
    name: "How it works and the 14-day guarantee",
    metaTitle: "How We Build Your MVP in 14 Days | Launch First",
    metaDescription: "See what happens each day, what you receive on day 14, and exactly what we do if we're late.",
    pill: "How it works",
    h1: "From idea to live product in 14 days.",
    lead: "We agree the scope and price first, show you a working prototype in the first week, and plan your launch for day 14.",
    blocks: [
      { kind: "steps", label: "What happens when", items: processSteps.map(({ title, body }) => ({ title, body })) },
      {
        kind: "list",
        label: "What you receive",
        items: ["A live product with every feature in the agreed scope", "The full source code in your own repositories", "Design assets, plus cloud and admin access"],
      },
      {
        kind: "list",
        id: "guarantee",
        label: "Our guarantee",
        intro: `**${LATE}**`,
        items: [
          "**When the clock starts:** on the start date in your Project Agreement.",
          "**What can move the date:** waiting for feedback, approvals, content or access we need from you.",
          "**If you add features:** they add to the price, not the deadline.",
        ],
      },
      {
        kind: "list",
        label: "What we need from you",
        items: ["Quick answers to questions", "Access to any accounts we need", "One person who can make decisions"],
      },
      {
        kind: "links",
        label: "Next steps",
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
    blocks: [
      // CONFIRM team: add a "people" section here once names, photos, roles and LinkedIn links are approved.
      {
        kind: "list",
        label: "How we work",
        items: [
          "**Senior engineers** are responsible for architecture, security and quality.",
          "**AI tools** speed up the work. People review it.",
          "**US business hours**, so you get answers during your working day.",
        ],
      },
      {
        kind: "quote",
        label: "What a client said",
        quote: "Your team listens to not just me as a customer, but to the members, the actual consumers.",
        by: "Mortgage lender, member and customer portal",
      },
      {
        kind: "text",
        label: "What we've built",
        paras: ["We're an [MVP development company](/) with 18 published projects, including web platforms, mobile apps and AI products. [See the case studies](/case-studies)"],
      },
      {
        kind: "text",
        label: "Contact",
        paras: ["Email [info@launchfirst.com](mailto:info@launchfirst.com) or book a free scope call.", "Launch First (launchfirst.com) is not affiliated with LaunchFirst Group."],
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
          { title: "How it works", href: "/how-it-works", body: "Each step of the 14-day plan, and our guarantee if we're late." },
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
  "/how-it-works": ["/guides/how-to-build-an-mvp", "/guides/mvp-scope-template"],
  "/faq": ["/guides/what-is-an-mvp", "/guides/mvp-development-cost", "/guides/how-to-build-an-mvp"],
  "/compare": ["/guides/mvp-vs-prototype-vs-poc", "/guides/mvp-development-cost"],
  "/industries": ["/guides/mvp-examples", "/guides/app-development-cost"],
  "/industries/booking-apps": ["/guides/app-development-cost", "/guides/mvp-examples"],
  "/industries/health-and-fitness-apps": ["/guides/app-development-cost", "/guides/mvp-examples"],
  "/services": ["/guides/what-is-an-mvp", "/guides/mvp-development-cost", "/guides/how-to-build-an-mvp"],
  "/services/mvp-development": ["/guides/what-is-an-mvp", "/guides/mvp-development-cost", "/guides/how-to-build-an-mvp"],
  "/services/mobile-app-mvp": ["/guides/app-development-cost", "/guides/mvp-examples", "/guides/mvp-scope-template"],
  "/services/ai-mvp": ["/guides/mvp-vs-prototype-vs-poc", "/guides/how-to-build-an-mvp", "/guides/mvp-development-cost"],
  "/services/web-app-mvp": ["/guides/mvp-development-cost", "/guides/mvp-scope-template", "/guides/how-to-build-an-mvp"],
  "/services/finish-my-app": ["/guides/mvp-scope-template", "/guides/app-development-cost"],
  "/compare/no-code": ["/guides/what-is-an-mvp", "/guides/how-to-build-an-mvp", "/guides/mvp-vs-prototype-vs-poc"],
  "/pricing": ["/guides/mvp-development-cost", "/guides/app-development-cost", "/guides/mvp-scope-template"],
  "/guides/what-is-an-mvp": ["/guides/mvp-vs-prototype-vs-poc", "/guides/how-to-build-an-mvp"],
  "/guides/mvp-vs-prototype-vs-poc": ["/guides/what-is-an-mvp", "/guides/how-to-build-an-mvp", "/guides/mvp-examples"],
  "/guides/app-development-cost": ["/guides/mvp-development-cost", "/guides/mvp-scope-template"],
  "/guides/mvp-development-cost": ["/guides/app-development-cost", "/guides/mvp-scope-template"],
  "/guides/how-to-build-an-mvp": ["/guides/what-is-an-mvp", "/guides/mvp-scope-template", "/guides/mvp-examples"],
  "/guides/mvp-examples": ["/guides/what-is-an-mvp", "/guides/how-to-build-an-mvp", "/guides/mvp-scope-template"],
  "/guides/mvp-scope-template": ["/guides/how-to-build-an-mvp", "/guides/mvp-development-cost"],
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
