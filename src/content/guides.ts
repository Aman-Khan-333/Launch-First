import type { Block, ContentPage } from "./types";

// Guides: one per keyword group in audits/05-keyword-map.md. Each answers its question in the first two sentences,
// shows an "Updated" date, and links to the matching service page.
//
// Market prices always name their source and are never presented as Launch First's prices.
// Checked on the pages themselves in a normal browser, 21 Dec 2026: GOODFIRMS_APP (updated 25 Sep 2026) gives the
// app range "$15,000 to $500,000+" and, in its "Goodfirms Insight" box, says cross-platform "can reduce initial costs
// by 20–40%". The MVP table (GOODFIRMS_MVP) was also checked on the page. Re-check both when GoodFirms updates them.

const PRICE = "$4,000 to $9,000";
const updated = "2026-12-21";

const GOODFIRMS_MVP = "https://www.goodfirms.co/blog/mvp-development-cost-guide";
const GOODFIRMS_APP = "https://www.goodfirms.co/resources/cost-to-develop-an-app";
const CLUTCH_APP = "https://clutch.co/app-developers/resources/cost-to-build-maintain-app";
// Checked on each company's own page, 21 Dec 2026
const APPLE_DEV = "https://developer.apple.com/programs/";
const GOOGLE_PLAY_FEE = "https://support.google.com/googleplay/android-developer/answer/6112435";
const STRIPE_PRICING = "https://stripe.com/pricing";

const rates = {
  kind: "table" as const,
  label: "Developer rates by region",
  intro: `Hourly rates are one of the biggest reasons quotes differ. These are GoodFirms' 2026 estimates ([source](${GOODFIRMS_MVP})):`,
  head: ["Region", "Approximate hourly rate"],
  rows: [
    ["US and Canada", "$80 to $150+"],
    ["Western Europe", "$60 to $120"],
    ["Eastern Europe", "$40 to $80"],
    ["Latin America", "$30 to $75"],
    ["India and Southeast Asia", "$25 to $55"],
  ],
};

const vsGuide: ContentPage = {
  path: "/guides/mvp-vs-prototype-vs-poc",
  name: "MVP vs prototype vs PoC",
  metaTitle: "MVP vs Prototype vs PoC: The Difference | Launch First",
  metaDescription:
    "A proof of concept tests if an idea can be built, a prototype shows how it will work, and an MVP is the first version real users can use.",
  pill: "Guide",
  h1: "MVP vs prototype vs PoC: what's the difference?",
  lead: "A proof of concept (PoC) tests whether an idea can be built. A prototype shows what the product will look like and how it will work. An MVP is the first working version that real users can sign up to and use.",
  updated,
  blocks: [
    {
      kind: "table",
      label: "Side by side",
      head: ["", "Proof of concept (PoC)", "Prototype", "MVP"],
      rows: [
        ["**Question it answers**", "Can this be built?", "Will people understand and like it?", "Will people use it, or pay for it?"],
        ["**What it is**", "A small technical test", "Screens or a clickable model", "Working software with one job done well"],
        ["**Who sees it**", "Your team", "Test users, investors", "Real users and customers"],
        ["**Real data and users**", "No", "No, or sample data only", "Yes"],
        ["**Typical cost**", "Lowest", "Low", "Highest of the three"],
        ["**Can it go live?**", "No", "No", "Yes"],
      ],
    },
    {
      kind: "text",
      label: "What is a proof of concept?",
      paras: [
        "A proof of concept is a quick technical experiment that checks whether the risky part of your idea is possible. It might test one integration, one algorithm or one AI model on your data. It's usually rough, has no design, and is thrown away once it has answered the question.",
        "You need one when nobody is sure the technology can do what you want, for example matching data from two systems that were never meant to talk to each other.",
      ],
    },
    {
      kind: "text",
      label: "What is a prototype?",
      paras: [
        "A prototype shows how the product will look and feel before it's fully built. It can be a set of designed screens, a clickable model, or a partly working version that people can try.",
        "It's the cheapest way to find out whether people understand the product and whether the main workflow makes sense. Most prototypes use sample data and aren't secure or reliable enough for real customers.",
      ],
    },
    {
      kind: "text",
      label: "What is an MVP?",
      paras: [
        "A minimum viable product (MVP) is the first version of your product that real people can sign up to and use. It does one important job well, with real data, real accounts and, if you need it, real payments.",
        "The goal is to learn what users actually do, not what they say they'd do. A good MVP is built so you can keep adding to it, rather than starting again. Read more in [what is an MVP](/guides/what-is-an-mvp), or [see what MVP development includes](/services/mvp-development).",
      ],
    },
    {
      kind: "text",
      label: "PoC vs prototype",
      paras: [
        "A PoC answers a technical question: can it be done? A prototype answers a design question: will people understand it? A PoC can be ugly and work behind the scenes. A prototype can look finished and do very little behind the scenes.",
        "If you aren't sure the technology works, start with a PoC. If the technology is well known but you aren't sure about the experience, start with a prototype.",
      ],
    },
    {
      kind: "text",
      label: "MVP vs prototype",
      paras: [
        "A prototype is for showing. An MVP is for using. People can look at and click through a prototype, but they can't rely on it with their own data. An MVP is live software that works every time, even though it has only the most important features.",
        "Many teams build a prototype first, test it with a few users, then turn what they learned into the MVP.",
      ],
    },
    {
      kind: "text",
      label: "MVP vs PoC",
      paras: [
        "A PoC proves something is possible inside your team. An MVP proves people want it out in the market. A PoC is usually thrown away. An MVP becomes the base of your real product.",
      ],
    },
    {
      kind: "steps",
      label: "One idea, all three stages",
      items: [
        { title: "Proof of concept", body: "Example: a dog-walking app. The team checks that it can match available walkers to nearby owners in real time, using a map service and test locations. No design, no users." },
        { title: "Prototype", body: "Designed screens for booking a walk are put in front of five dog owners. They show that owners want to see the walker's profile before they book, so the flow is changed." },
        { title: "MVP", body: "A live app in one city: owners sign up, book and pay a walker, and walkers accept jobs. Everything else, like reviews and subscriptions, waits until the first users are happy." },
      ],
    },
    {
      kind: "table",
      label: "More examples: what each stage tests",
      intro: "The same three stages, applied to four kinds of product. These are illustrations, not client projects:",
      head: ["Product idea", "The PoC tests", "The prototype tests", "The MVP includes"],
      rows: [
        ["**An AI assistant for company policies**", "Can the AI answer correctly from your real documents?", "Do staff understand how to ask questions and trust the answers?", "Sign-in, the assistant, sources shown with each answer, and an admin area"],
        ["**A meal-photo nutrition app**", "Can a model recognise the food on a plate accurately enough?", "Is the photo-to-answer flow quick enough to use at the table?", "The camera flow, results, a meal history and app store release"],
        ["**A group-trip app with shared costs**", "Usually not needed: the technology is well known", "Do organisers understand how costs are split between people?", "Trips, invites, a shared wallet and settle-up"],
        ["**A dashboard for a B2B service**", "Only if the data comes from a system that's hard to connect to", "Can customers find the numbers they need in a few seconds?", "Sign-in, roles, the dashboard, exports and billing"],
      ],
    },
    {
      kind: "table",
      label: "Which one do you need first?",
      head: ["Your situation", "Start with", "Why"],
      rows: [
        ["**A new use of AI you're not sure works**", "Proof of concept", "Find out if the AI can do the job before paying for screens around it"],
        ["**An unusual integration, or data you're not sure you can get**", "Proof of concept", "The riskiest part is technical, so test it first"],
        ["**Standard technology, but you're unsure people will understand it**", "Prototype", "The cheapest way to test the experience"],
        ["**A pitch coming up and nothing to show**", "Prototype", "Investors can click through it, even before it works with real data"],
        ["**You've talked to users and the technology is well known**", "MVP", "You need real usage, and only a live product gives you that"],
        ["**You need revenue or proof of demand**", "MVP", "People can only pay for, and keep using, a working product"],
      ],
    },
    {
      kind: "text",
      label: "How we handle it",
      paras: [
        `We show you a working prototype in the first week of a build, then turn it into an MVP that real users can sign in to, on a 14-day plan at a fixed price of ${PRICE}. [See our MVP development services](/services/mvp-development) or [how the 14 days work](/how-it-works).`,
      ],
    },
  ],
  faqs: [
    { q: "Is an MVP a prototype?", a: "No. A prototype shows how a product will work, usually with sample data. An MVP is a live product that real users can sign up to and rely on." },
    { q: "Can a prototype become an MVP?", a: "Sometimes. A clickable prototype usually has to be rebuilt properly, but a working prototype built on a solid base can grow into the MVP." },
    { q: "Do I need a proof of concept before an MVP?", a: "Only if you're not sure the technology can do what you need. For most products built with well-known technology, you can skip it." },
    { q: "Which do investors want to see?", a: "It depends on the stage. A prototype can support an early pitch, but a live MVP with real users is much stronger evidence." },
  ],
};

const appCostGuide: ContentPage = {
  path: "/guides/app-development-cost",
  name: "App development cost",
  metaTitle: "How Much Does It Cost to Build an App? | Launch First",
  metaDescription:
    "What it costs to build an app in 2026: market price ranges, what raises the price, costs after launch, and how to spend less on your first version.",
  pill: "Guide",
  h1: "How much does it cost to build an app?",
  lead: "Building an app with a development company typically costs from about $15,000 to $500,000 or more, according to GoodFirms' 2026 research, depending on features, platforms and who builds it. A focused first version costs much less: GoodFirms puts a simple MVP at $5,000 to $15,000.",
  updated,
  blocks: [
    {
      kind: "text",
      label: "Why the range is so wide",
      paras: [
        "\"An app\" can mean a simple booking tool or a banking platform. The price depends mostly on how much has to be built: how many types of user there are, how many screens and workflows, and what it connects to.",
        "Who builds it matters too. The same app can cost several times more from a large agency in one country than from a small team elsewhere, because hourly rates differ so much.",
      ],
    },
    {
      kind: "list",
      label: "What raises the cost",
      items: [
        "**Platforms:** iPhone, Android and web each add work. One cross-platform codebase usually costs less than separate native apps.",
        "**User types:** a customer app plus a provider app plus an admin area is three products, not one.",
        "**Payments and subscriptions:** taking money adds screens, rules and testing.",
        "**AI features:** chat, recognition or recommendations need extra work and have running costs.",
        "**Connections to other systems:** each integration, such as a CRM, calendar or bank data, adds time.",
        "**Custom design and animation:** the more unique it looks, the more it costs.",
        "**Security and compliance:** health, finance and children's data need extra care and checks.",
      ],
    },
    rates,
    {
      kind: "text",
      label: "Native or cross-platform?",
      paras: [
        `Native apps are built separately for iPhone and Android. Cross-platform apps share one codebase, for example with React Native or Flutter. GoodFirms estimates that cross-platform development can cut the initial build cost by 20 to 40% compared with native apps ([source](${GOODFIRMS_APP})), although native can still be the better choice for performance-heavy apps. For most first versions, cross-platform is the better value.`,
      ],
    },
    {
      kind: "list",
      label: "Costs after launch",
      intro: "The build is only part of the cost. Budget for these as well:",
      items: [
        "**App store accounts:** Apple's developer programme is $99 a year, and a Google Play developer account is a one-off $25.",
        "**Hosting and services:** servers, databases, email, maps, and payment fees grow with your users.",
        "**AI usage:** paid per use, so it grows as people use the feature.",
        "**Fixes and updates:** phones and app stores change every year, so apps need regular updates.",
      ],
    },
    {
      kind: "text",
      label: "How much maintenance costs",
      paras: [
        `In a Clutch survey of 102 app development firms, 28% expected the first year of post-launch maintenance to cost less than $5,000, and another 28% expected $5,001 to $10,000 ([source](${CLUTCH_APP})). The survey dates from 2017, so treat it as a rough guide.`,
      ],
    },
    {
      kind: "list",
      label: "How to spend less",
      items: [
        "**Start with an MVP.** Build what one type of user needs to do one important job, then add more once people use it.",
        "**Use one codebase** for iPhone and Android, or start with a mobile-friendly web app.",
        "**Use proven services** for sign-in, payments and email instead of building them.",
        "**Agree a fixed scope and price** before work starts, so the budget can't drift.",
        "**Keep a buffer.** GoodFirms suggests keeping 10 to 20% of the budget for after launch.",
      ],
    },
    {
      kind: "text",
      label: "What a first version costs with us",
      paras: [
        `Our standard build costs ${PRICE}, fixed before any code is written, on a 14-day plan. That covers a focused first version, not a large platform. See [MVP app development](/services/mobile-app-mvp) for mobile apps, or [our pricing](/pricing) for what changes the price.`,
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [
        `GoodFirms, [How Much Does It Cost to Develop an App in 2026?](${GOODFIRMS_APP}), updated September 2026`,
        `GoodFirms, [MVP Development Cost: Complete Pricing Guide (2026)](${GOODFIRMS_MVP}), updated September 2026`,
        `Clutch, [How Much Does It Cost to Develop an App](${CLUTCH_APP}), survey of 102 firms (2017 data)`,
      ],
    },
  ],
  faqs: [
    { q: "How much does a simple app cost?", a: "GoodFirms puts a simple MVP at $5,000 to $15,000 in 2026. A full app with many features costs much more." },
    { q: "Can I build an app for under $10,000?", a: `Yes, if the first version is focused. Our standard build costs ${PRICE}, fixed before any code is written.` },
    { q: "Is it cheaper to build for iPhone or Android first?", a: "Building one cross-platform app for both is often cheaper than building two native apps. If you must choose one, pick the platform most of your users have." },
    { q: "How much does it cost to keep an app running?", a: "It depends on users and services. Plan for app store fees, hosting, third-party services, and regular updates every year." },
  ],
};

const mvpCostGuide: ContentPage = {
  path: "/guides/mvp-development-cost",
  name: "MVP development cost",
  metaTitle: "MVP Development Cost: Real Prices and Tips | Launch First",
  metaDescription:
    "How much an MVP costs in 2026: market prices from $5,000 to $250,000+, what raises the price, costs people forget, and how to spend less.",
  pill: "Guide",
  h1: "How much does MVP development cost?",
  lead: "MVP development usually costs between $5,000 and $150,000, and compliance-heavy products can reach $250,000 or more, according to GoodFirms' 2026 guide. Most startups can stay at the lower end by keeping the first version small.",
  updated,
  blocks: [
    {
      kind: "table",
      label: "Market prices by type of MVP",
      intro: `GoodFirms' 2026 estimates ([source](${GOODFIRMS_MVP})). These are market ranges, not our prices.`,
      head: ["Type of MVP", "Estimated cost", "Estimated timeline"],
      rows: [
        ["Simple", "$5,000 to $15,000", "2 to 4 weeks"],
        ["Standard", "$15,000 to $50,000", "3 to 6 weeks"],
        ["Complex", "$50,000 to $150,000", "6 to 12 weeks"],
        ["Enterprise or compliance-heavy", "$80,000 to $250,000+", "12 to 20 weeks"],
      ],
    },
    {
      kind: "list",
      label: "What each type usually means",
      items: [
        "**Simple:** one type of user, one main workflow, one platform. For example, a booking tool or an internal dashboard.",
        "**Standard:** a few user types, web and mobile, payments or a dashboard for your team.",
        "**Complex:** several integrations, real-time features, AI, or a marketplace with two sides.",
        "**Enterprise or compliance-heavy:** health, finance or government rules, audits and strict security.",
      ],
    },
    {
      kind: "list",
      label: "What raises the price",
      items: [
        "The number of user types, such as customer, provider and admin",
        "Building for web, iPhone and Android instead of one platform",
        "Payments, AI features and connections to other systems",
        "Moving existing data or code into the new product",
        "Custom design, and rules for regulated data",
        "Where the team is based, and how it charges",
      ],
    },
    rates,
    {
      kind: "table",
      label: "How hours and rates add up",
      intro: "Most quotes are hours multiplied by a rate. This shows how the same work can cost very different amounts, using GoodFirms' rates above. It's an illustration, not a quote: your hours depend on your scope.",
      head: ["Team based in", "A 300-hour build", "An 800-hour build"],
      rows: [
        ["US and Canada", "$24,000 to $45,000+", "$64,000 to $120,000+"],
        ["Western Europe", "$18,000 to $36,000", "$48,000 to $96,000"],
        ["Eastern Europe", "$12,000 to $24,000", "$32,000 to $64,000"],
        ["Latin America", "$9,000 to $22,500", "$24,000 to $60,000"],
        ["India and Southeast Asia", "$7,500 to $16,500", "$20,000 to $44,000"],
      ],
    },
    {
      kind: "table",
      label: "Cost by who builds it",
      head: ["Option", "How it's priced", "What makes the total grow"],
      rows: [
        ["**Freelancer**", "Hourly or per project", "More hours than expected, or replacing them if they leave"],
        ["**Agency, billed hourly**", "Hours × rate, often billed monthly", "Scope that grows, and more people on the project"],
        ["**Fixed-price team**", "One price for an agreed scope", "Features you add after the scope is agreed"],
        ["**No-code, built yourself**", "Monthly tool subscriptions", "More users, more tools, and your own time"],
      ],
    },
    {
      kind: "table",
      label: "Running costs to budget for",
      intro: "These come on top of the build. Fees as published by each company in December 2026:",
      head: ["Cost", "Price", "When you pay it"],
      rows: [
        ["**Apple Developer Program**", `$99 a year ([Apple](${APPLE_DEV}))`, "Before your app can go in the App Store"],
        ["**Google Play developer account**", `$25, once ([Google](${GOOGLE_PLAY_FEE}))`, "Before your app can go in Google Play"],
        ["**Card payments through Stripe**", `2.9% + $0.30 for each US card payment ([Stripe](${STRIPE_PRICING}))`, "On every payment your customers make"],
        ["**Hosting, email and maps**", "Varies with usage", "Monthly, growing with your users"],
        ["**AI models**", "Charged per use", "Monthly, growing with how much the AI is used"],
      ],
    },
    {
      kind: "list",
      label: "Costs people forget",
      items: [
        "**Discovery:** working out exactly what to build. GoodFirms advises never skipping it, because it saves time later.",
        "**Running costs:** hosting, app store accounts, email, maps and payment fees.",
        "**AI usage:** paid per use, so it grows with your users.",
        "**After launch:** GoodFirms suggests keeping 10 to 20% of your budget as a buffer once the MVP is live.",
      ],
    },
    {
      kind: "text",
      label: "Fixed price or hourly?",
      paras: [
        "With hourly billing, you pay for the time spent, so the total can grow if the work takes longer. With a fixed price, the scope and price are agreed first, and the team carries the risk of it taking longer.",
        "A fixed price only works when the scope is clear, so expect a fixed-price team to spend time on the feature list before quoting. Ask what happens if you add features later.",
      ],
    },
    {
      kind: "list",
      label: "How to spend less",
      items: [
        "Build only what one type of user needs to finish one important job",
        "Start on one platform, or use one codebase for iPhone and Android",
        "Use existing services for sign-in, payments and email",
        "Write down the scope before you ask for quotes, so you can compare them fairly",
        "Leave nice-to-have features for the second version",
      ],
    },
    {
      kind: "text",
      label: "What an MVP costs with Launch First",
      paras: [
        `Our standard build costs ${PRICE}, fixed before any code is written, on a 14-day plan. Features you add after the scope is agreed are quoted separately. [See our pricing](/pricing) or [our MVP development services](/services/mvp-development).`,
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [
        `GoodFirms, [MVP Development Cost: Complete Pricing Guide (2026)](${GOODFIRMS_MVP}), updated September 2026`,
        `Apple, [Apple Developer Program](${APPLE_DEV}), checked December 2026`,
        `Google, [Play Console registration](${GOOGLE_PLAY_FEE}), checked December 2026`,
        `Stripe, [Pricing](${STRIPE_PRICING}), checked December 2026`,
      ],
    },
  ],
  faqs: [
    { q: "What are the running costs of an MVP?", a: "Apple charges $99 a year to publish in the App Store and Google charges $25 once for Google Play. Stripe charges 2.9% plus $0.30 for each US card payment. Hosting, email and AI usage grow with your users." },
    { q: "How much should an MVP cost?", a: "GoodFirms puts a simple MVP at $5,000 to $15,000 and a standard one at $15,000 to $50,000 in 2026. The right figure depends on what your first version really needs." },
    { q: "Why do some agencies quote $50,000 or more?", a: "Usually because of a larger scope, more platforms, higher hourly rates, or more people on the project. Ask each agency for the feature list behind the price." },
    { q: "Is a fixed price better than hourly?", a: "A fixed price makes the cost predictable, as long as the scope is clear. Hourly billing is more flexible, but the total can grow." },
    { q: "What isn't usually included in an MVP price?", a: "Running costs such as hosting, app store fees and paid services, plus features added after the scope is agreed. Check what support is included after launch." },
  ],
};

const howToGuide: ContentPage = {
  path: "/guides/how-to-build-an-mvp",
  name: "How to build an MVP",
  metaTitle: "How to Build an MVP: 8 Steps and Timeline | Launch First",
  metaDescription:
    "How to build an MVP in 8 steps, from the problem to launch, plus how long it takes, AI and no-code options, and the mistakes to avoid.",
  pill: "Guide",
  h1: "How to build an MVP: 8 steps.",
  lead: "To build an MVP, pick one type of user and one problem, write down the smallest set of features that solves it, then build, test and launch that to real users. A focused MVP usually takes weeks, not months.",
  updated,
  blocks: [
    {
      kind: "steps",
      label: "The 8 steps",
      items: [
        { title: "Start with the problem", body: "Write down who has the problem, what it costs them today, and how they deal with it now. If you can't describe the problem in one sentence, it's too early to build." },
        { title: "Talk to the people who have it", body: "Speak to five to ten of them before you build anything. Ask about the last time the problem happened, not whether they'd like your idea." },
        { title: "Choose one main workflow", body: "Pick the one job your product must do well, such as booking a time or sending an invoice. Everything else comes later." },
        { title: "Write the scope", body: "List each feature as 'first' or 'later', and write down what isn't in this version. Our [free MVP scope template](/guides/mvp-scope-template) walks you through it." },
        { title: "Decide who builds it", body: "Build it yourself with no-code or AI tools, hire a freelancer, or use a team. [Compare the options](/compare)." },
        { title: "Design and prototype", body: "Turn the workflow into screens and test them with a few users before the full build. See [MVP vs prototype vs PoC](/guides/mvp-vs-prototype-vs-poc)." },
        { title: "Build and test", body: "Build the 'first' features only. Test the main workflow on real devices, with real accounts, before anyone outside your team sees it." },
        { title: "Launch, measure and learn", body: "Put it in front of real users, measure the one number that matters to you, and decide what to build next from what they actually do." },
      ],
    },
    {
      kind: "table",
      label: "How long it takes to build an MVP",
      intro: `GoodFirms' 2026 estimates ([source](${GOODFIRMS_MVP})):`,
      head: ["Type of MVP", "Estimated timeline"],
      rows: [
        ["Simple", "2 to 4 weeks"],
        ["Standard", "3 to 6 weeks"],
        ["Complex", "6 to 12 weeks"],
        ["Enterprise or compliance-heavy", "12 to 20 weeks"],
      ],
    },
    {
      kind: "list",
      label: "When 14 days is realistic",
      items: [
        "There's one type of user and one main workflow",
        "It uses well-known technology, not a new AI model or an unusual integration",
        "Someone on your side can answer questions and approve designs quickly",
        "Content, logos and account access are ready before the build starts",
      ],
    },
    {
      kind: "list",
      label: "What causes delays",
      items: [
        "**Slow feedback:** every day waiting for an answer is a day lost.",
        "**Changing the scope mid-build:** new features push other work back.",
        "**Waiting for accounts:** app store, payment and hosting accounts can take days to approve.",
        "**Third-party systems:** banks, health records and older software often have slow approval processes.",
        "**App store review:** Apple and Google review every app, and they decide how long it takes.",
      ],
    },
    {
      kind: "text",
      label: "Can you build an MVP with AI or no-code tools?",
      paras: [
        "Yes, for testing an idea. No-code tools and AI app builders let you put a first version together without writing code, which is often the cheapest way to see if anyone cares.",
        "Bring in developers when real users, payments or private data depend on it, or when the tool stops you building what customers ask for. See [no-code MVP or a development team](/compare/no-code).",
      ],
    },
    {
      kind: "list",
      label: "Common mistakes",
      items: [
        "Building for everyone instead of one type of user",
        "Adding features before the main workflow works well",
        "Skipping conversations with users, then guessing what they want",
        "Not deciding up front what success looks like",
        "Choosing the cheapest quote without a written scope",
        "Leaving the code, domain or app store accounts in someone else's name",
      ],
    },
    {
      kind: "text",
      label: "How we build MVPs",
      paras: [
        `We follow the same steps on a 14-day plan, at a fixed price of ${PRICE}: scope and price first, a working prototype in the first week, then build, test and launch. [See our MVP development services](/services/mvp-development) or [each day of the plan](/how-it-works).`,
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [`GoodFirms, [MVP Development Cost: Complete Pricing Guide (2026)](${GOODFIRMS_MVP}), updated September 2026`],
    },
  ],
  faqs: [
    { q: "How long does it take to build an MVP?", a: "GoodFirms puts a simple MVP at 2 to 4 weeks and a standard one at 3 to 6 weeks in 2026. Complex and regulated products take longer." },
    { q: "Can I build an MVP without coding?", a: "Yes. No-code tools and AI app builders are a good way to test an idea. Most teams move to custom code once real users, payments or private data depend on it." },
    { q: "How many features should an MVP have?", a: "As few as it takes for one type of user to finish one important job. If the product still works without a feature, it can wait." },
    { q: "What comes after the MVP?", a: "Measure what users do, talk to them, then build the next most important feature. Keep each version small enough to learn from quickly." },
  ],
};

const FORTUNE_ZAPPOS = "https://fortune.com/2012/09/05/nick-swinmurn-zappos-silent-founder/";
const TECHCRUNCH_DROPBOX = "https://techcrunch.com/2011/10/19/dropbox-minimal-viable-product/";
const FASTCO_AIRBNB = "https://www.fastcompany.com/1792024/starred-the-email-that-launched-airbnb";

const examplesGuide: ContentPage = {
  path: "/guides/mvp-examples",
  name: "MVP examples",
  metaTitle: "MVP Examples: 8 Real Minimum Viable Products | Launch First",
  metaDescription:
    "Eight MVP examples: how Zappos, Dropbox and Airbnb tested their ideas, plus five MVPs we built and what each first version included.",
  pill: "Guide",
  h1: "MVP examples: 8 real minimum viable products.",
  lead: "The best MVP examples do one thing and test one big question. Zappos tested whether people would buy shoes online, Dropbox whether people wanted their files synced, and Airbnb whether people would pay to stay in a stranger's home.",
  updated,
  blocks: [
    {
      kind: "text",
      label: "1. Zappos: selling shoes it didn't own",
      paras: [
        `In 1999, founder Nick Swinmurn photographed shoes at a local shoe store and put the photos online. When someone ordered a pair, he bought it from the store at full price and sent it on ([Fortune](${FORTUNE_ZAPPOS})).`,
        "**What it tested:** would people buy shoes online at all? **First version:** a website with photos of someone else's stock, and no warehouse.",
      ],
    },
    {
      kind: "text",
      label: "2. Dropbox: a video before the product",
      paras: [
        `Before Dropbox was ready for the public, Drew Houston made a short video showing how file syncing would work. According to Houston, the beta waiting list went from 5,000 to 75,000 people overnight ([TechCrunch](${TECHCRUNCH_DROPBOX})).`,
        "**What it tested:** did enough people want this to justify the hard engineering? **First version:** a demo video and a sign-up list.",
      ],
    },
    {
      kind: "text",
      label: "3. Airbnb: air mattresses on the floor",
      paras: [
        `In 2007, Brian Chesky and Joe Gebbia were struggling to pay their San Francisco rent while a design conference filled the city's hotels. They put air mattresses on their floor, made a simple website and offered attendees a place to stay, with breakfast ([Fast Company](${FASTCO_AIRBNB})).`,
        "**What it tested:** would people pay to stay in a stranger's home? **First version:** one apartment, a basic website and the founders as hosts.",
      ],
    },
    {
      kind: "text",
      label: "4. Fade: booking for barbers",
      paras: [
        "A booking platform for barbers and stylists. The first version included a mobile app for customers to find, save and book barbers nearby, a web dashboard for providers to manage services and schedules, and an admin area. [See the Fade case study](/case-studies/fade).",
      ],
    },
    {
      kind: "text",
      label: "5. Herd: group trips and shared money",
      paras: [
        "A group-trip planner where every event carries its price and who's going. The first version included iOS and Android apps from one codebase, a web planner, a shared wallet that splits each cost, and settle-up in a few transfers. It's live on the App Store. [See the Herd case study](/case-studies/herd).",
      ],
    },
    {
      kind: "text",
      label: "6. My Focus 5: five tasks a day",
      paras: [
        "A task app built around one rule: five things today, and nothing else. The first version included five daily slots, carry-over, a weekly review, offline sync, and subscriptions on iOS, Android and web. [See the My Focus 5 case study](/case-studies/my-focus-5).",
      ],
    },
    {
      kind: "text",
      label: "7. Food Prediction App: a photo of your meal",
      paras: [
        "A phone app for people managing diabetes: photograph a plate and get its glycaemic load. The first version recognised the food on the plate, asked one quick question only when look-alike foods would change the advice, and worked offline. [See the Food Prediction App case study](/case-studies/food-prediction-app).",
      ],
    },
    {
      kind: "text",
      label: "8. Prime Roster: hiring in one view",
      paras: [
        "A recruitment dashboard for candidates, pipelines and interviews. The first version included live hiring stats, stage-by-stage candidate boards, interview scheduling and shortlists. [See the Prime Roster case study](/case-studies/prime-roster).",
      ],
    },
    {
      kind: "list",
      label: "What good MVPs have in common",
      items: [
        "They answer one question, such as 'will people pay for this?'",
        "They serve one type of user before adding others",
        "They do the main job properly, even if everything else is missing",
        "They're real enough for people to use, not just look at",
      ],
    },
    {
      kind: "list",
      label: "Types of MVP",
      items: [
        "**Demo video or landing page:** shows the idea and collects sign-ups. Dropbox started here.",
        "**Concierge MVP:** you do the work by hand for the first customers, then automate what works.",
        "**Behind-the-scenes MVP:** it looks automatic to customers, but people do the work. Zappos buying each pair from a store is an example.",
        "**Single-feature product:** working software that does one job, like most of the products we build.",
      ],
    },
    {
      kind: "text",
      label: "Build your own",
      paras: [
        `We build single-feature products like these on a 14-day plan, at a fixed price of ${PRICE}. Start with [how to build an MVP](/guides/how-to-build-an-mvp), or see [all our case studies](/case-studies) and [MVP development services](/services/mvp-development).`,
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [
        `Fortune, [Nick Swinmurn, Zappos' silent founder](${FORTUNE_ZAPPOS}), 2012`,
        `TechCrunch, [How Dropbox started as a minimal viable product](${TECHCRUNCH_DROPBOX}), 2011`,
        `Fast Company, [The email that launched Airbnb](${FASTCO_AIRBNB})`,
      ],
    },
  ],
  faqs: [
    { q: "What is a good example of an MVP?", a: "Zappos is a classic: before buying any stock, its founder posted photos of a local store's shoes online and bought each pair when someone ordered it. It proved people would buy shoes online." },
    { q: "Does an MVP have to be software?", a: "No. A video, a landing page or a service you run by hand can test demand. You need working software once people have to rely on it." },
    { q: "What is a concierge MVP?", a: "One where you deliver the service by hand to the first customers, instead of building the product first. It shows what customers really need before you automate it." },
    { q: "How do I choose what goes in my MVP?", a: "Pick the one question you most need answered, then include only what one type of user needs to answer it." },
  ],
};

const templateGuide: ContentPage = {
  path: "/guides/mvp-scope-template",
  name: "MVP scope template",
  metaTitle: "Free MVP Scope Template and Features List | Launch First",
  metaDescription:
    "A free MVP scope template you can copy: the product in one sentence, users, main workflow, a features list, what to leave out, and who owns what.",
  pill: "Free template",
  h1: "Free MVP scope template and features list.",
  lead: "Copy this free MVP scope template into any document and fill in the 11 parts. It plans your first version on two to four pages: who it's for, the one main workflow, which features come first, and what waits until later.",
  updated,
  blocks: [
    {
      kind: "steps",
      label: "The template",
      items: [
        { title: "The product in one sentence", body: "It helps [who] to [do what] without [the problem]. Example: it helps independent barbers get booked without answering the phone." },
        { title: "Goal for the first version", body: "What must be true after 30 days for you to keep going? Use a number. Example: 20 of the first 100 customers book a second time." },
        { title: "User types", body: "List each type of user and what they need to do. Example: Customer: find a barber nearby and book a time." },
        { title: "The main workflow", body: "List each step, from sign-up to the finished job. Five to eight steps is typical." },
        { title: "Features", body: "For each feature: who uses it, 'first' or 'later', and a 'done when' test. 'First' means the product can't work without it. See the example below." },
        { title: "Not in this version", body: "List what you're leaving out. Writing it down now avoids disagreements later." },
        { title: "Platforms and connections", body: "Web, iPhone, Android or a mix? Payments, and which provider? Other systems to connect to? AI features, and what they must never do? Existing code, designs or data?" },
        { title: "Data and rules", body: "What personal data will you store, who can see it, and which countries will users be in? Health, money and children's data have extra legal rules, so ask a qualified adviser early." },
        { title: "Date, budget and payment", body: "Start date, launch date, budget or fixed price, payment schedule, what happens if it's late, and bug fixes and support after launch." },
        { title: "Ownership and accounts", body: "Who owns the source code, domain and hosting, app store accounts, design files and paid services? Keep every account in your company's name." },
        { title: "Changes and approval", body: "New features are added only after both sides agree the price and date in writing. Add names, roles and the date both sides approve the scope." },
      ],
    },
    {
      kind: "table",
      label: "Example: a filled-in features list",
      intro: "A booking app for independent barbers:",
      head: ["Feature", "Who uses it", "First or later", "Done when"],
      rows: [
        ["Find a barber nearby", "Customer", "First", "Barbers with open times show on a map and a list"],
        ["Book a time", "Customer", "First", "Both sides see the booking and get a message"],
        ["Manage services and hours", "Barber", "First", "Changes show in the app straight away"],
        ["Pay in the app", "Customer", "Later", "Pay in the shop for the first version"],
        ["Reviews", "Customer", "Later", "Add once there are regular customers"],
        ["Loyalty rewards", "Customer", "Later", "Add if repeat bookings are low"],
      ],
    },
    {
      kind: "list",
      label: "How to choose MVP features",
      items: [
        "**Ask: would the product still work without it?** If yes, it's 'later'.",
        "**One type of user first.** In a two-sided product, give the other side the minimum it needs.",
        "**Give each feature a 'done when' test,** so everyone agrees when it's finished.",
        "**Write down what you're leaving out.** It stops the scope growing during the build.",
      ],
    },
    {
      kind: "list",
      label: "Features most first versions need",
      items: [
        "Sign-up and sign-in",
        "A simple profile",
        "The main workflow, done properly",
        "Email or push notifications for the key moments",
        "An admin area for your team",
        "Payments, only if you charge from day one",
      ],
    },
    {
      kind: "text",
      label: "Use it with any developer",
      paras: [
        "A written scope makes quotes easier to compare, because every team prices the same thing. It also makes a fixed price possible. If you'd like us to quote yours, see [our MVP development services](/services/mvp-development) or [how to build an MVP](/guides/how-to-build-an-mvp).",
        "This template helps you plan. It is not a contract or legal advice.",
      ],
    },
  ],
  faqs: [
    { q: "What should an MVP scope document include?", a: "The problem in one sentence, the goal for the first version, the user types, the main workflow, a features list marked 'first' or 'later', what's left out, and the date, budget and ownership." },
    { q: "How long should an MVP scope be?", a: "Two to four pages is enough for most first versions. If it's much longer, the first version is probably too big." },
    { q: "Is the template free to use?", a: "Yes. Copy it into any document, with no sign-up, and change it however you like." },
    { q: "Is the scope document a contract?", a: "No. It helps you plan and compare quotes. It is not a contract or legal advice." },
  ],
};

// "What is an MVP": the definition searches (what is an MVP / minimum viable product ~6,600 a month in the US,
// MVP meaning in business ~1,300, MVP in software ~390-880). Google's top 10 for the main phrase is big reference
// sites, so the business and software sections carry the easier phrases. Keep the definition in the first sentence.
const whatIsGuide: ContentPage = {
  path: "/guides/what-is-an-mvp",
  name: "What is an MVP",
  metaTitle: "What Is an MVP (Minimum Viable Product)? | Launch First",
  metaDescription:
    "An MVP (minimum viable product) is the simplest version of a product real people can use. What it means in business and software, types and examples.",
  pill: "Guide",
  h1: "What is an MVP (minimum viable product)?",
  lead: "An MVP, or minimum viable product, is the simplest version of a product that real people can use. It does one important job well, so you can learn whether people want it before you spend more time and money building the rest.",
  updated,
  blocks: [
    {
      kind: "list",
      label: "What does MVP stand for?",
      intro: "MVP stands for **minimum viable product**. Each word matters:",
      items: [
        "**Minimum:** the fewest features that still solve the problem. Everything else waits.",
        "**Viable:** it actually works, well enough that people use it, come back or pay for it.",
        "**Product:** something real people can use, not a slide deck or a design file.",
      ],
    },
    {
      kind: "text",
      label: "Where the term comes from",
      paras: [
        "The term is usually credited to Frank Robinson, who used it in 2001. Steve Blank and Eric Ries made it popular with startups, and Ries's 2011 book The Lean Startup made it part of everyday startup language. He describes an MVP as the version of a product that lets you learn the most about your customers for the least effort.",
        "Outside startups, MVP has other meanings: \"most valuable player\" in sports and games, and Model-View-Presenter, a way of structuring app code. This guide is about the product meaning.",
      ],
    },
    {
      kind: "text",
      label: "MVP meaning in business",
      paras: [
        "In business, an MVP is a way to test an idea with real customers before committing a big budget. Instead of spending months building every feature, you launch the smallest version that delivers the core value, then watch what people actually do: whether they sign up, come back, and pay.",
        "That evidence is what makes an MVP valuable. It tells you what to build next, what to drop, and whether the idea is worth more money. It's also much stronger proof for investors than a plan or a pitch deck, because they can see real usage.",
      ],
    },
    {
      kind: "text",
      label: "What is an MVP in software development?",
      paras: [
        "In software, an MVP is working software that people can sign up to and use. It usually has accounts, one main workflow done properly, real data and, if you charge from day one, payments. It runs on real servers or in the app stores, not on a designer's laptop.",
        "A good software MVP is built on a base you can keep adding to. It leaves features out, not quality: the parts it has should be reliable and secure. In agile teams, the MVP is the first release that's worth putting in front of real users, and each sprint after it adds to it.",
      ],
    },
    {
      kind: "list",
      label: "What an MVP is not",
      items: [
        "**Not a prototype.** A prototype shows how a product will work, usually with sample data. An MVP is live and real people rely on it. See [MVP vs prototype vs PoC](/guides/mvp-vs-prototype-vs-poc).",
        "**Not a cut-down version of everything.** Ten half-finished features make a poor MVP. One finished workflow makes a good one.",
        "**Not low quality.** Minimum refers to the number of features, not to how well they work.",
        "**Not the final product.** It's the first version. What you learn from it decides version two.",
      ],
    },
    {
      kind: "table",
      label: "Types of MVP",
      intro: "Not every MVP is software. Some test demand before anything is built:",
      head: ["Type", "How it works", "Example", "Best for"],
      rows: [
        ["**Landing page or video**", "Describe the product and ask people to sign up or pre-order", "[Dropbox's demo video](/guides/mvp-examples)", "Testing interest before building"],
        ["**Wizard of Oz**", "Customers see a product, but people do the work behind the scenes", "[Zappos buying shoes from local stores](/guides/mvp-examples)", "Testing whether people will buy"],
        ["**Concierge**", "You deliver the service by hand to a few customers, and they know it", "[Airbnb's founders hosting guests themselves](/guides/mvp-examples)", "Learning exactly what customers need"],
        ["**No-code MVP**", "Built with no-code or AI app builders", "A booking form and a spreadsheet", "Cheap tests you can build yourself. See [no-code MVP](/compare/no-code)"],
        ["**Single-feature software MVP**", "Working software that does one job well", "[Fade](/case-studies/fade): booking for barbers", "Launching to real users and investors"],
      ],
    },
    {
      kind: "features",
      label: "Why build an MVP?",
      items: [
        { icon: "bulb", title: "Learn faster", body: "Real usage answers questions that surveys and interviews can't." },
        { icon: "wallet", title: "Spend less", body: "You only pay for the features that matter, and avoid building ones nobody uses." },
        { icon: "chart", title: "Show investors real proof", body: "Users, retention and revenue beat a pitch deck." },
        { icon: "trend", title: "Start earning sooner", body: "An MVP that charges from day one can start paying for the next version." },
        { icon: "compass", title: "Know what to build next", body: "User behaviour tells you which feature to add, not guesswork." },
      ],
    },
    {
      kind: "list",
      label: "What makes a good MVP: a quick checklist",
      items: [
        "It's built for **one type of user** with one clear problem",
        "It does **one main job** from start to finish",
        "People can **sign up and use it without you** helping them",
        "You've decided **what you'll measure**, such as sign-ups, weekly use or payments",
        "Everything else is on a **\"later\" list**, not in the first version",
        "It's built so you can **keep adding to it**, and you own the code",
      ],
    },
    {
      kind: "text",
      label: "How long an MVP takes and what it costs",
      paras: [
        "A focused software MVP usually takes a few weeks to a few months, depending on how much it does and who builds it. See [how to build an MVP](/guides/how-to-build-an-mvp) for the steps and a realistic timeline, and [MVP development cost](/guides/mvp-development-cost) for market prices, with sources.",
        "To plan your own first version, start with the [free MVP scope template](/guides/mvp-scope-template). For real first versions and what each one included, see [MVP examples](/guides/mvp-examples).",
      ],
    },
    {
      kind: "text",
      label: "How we build MVPs",
      paras: [
        `As an [MVP development company](/), we build software MVPs on a 14-day plan at a fixed price of ${PRICE}: a working product real users can sign in to, and you own all of the code. [See our MVP development services](/services/mvp-development), or [the products we've built](/case-studies).`,
      ],
    },
  ],
  faqs: [
    { q: "What does MVP stand for?", a: "Minimum viable product: the simplest version of a product that real people can use, built to learn whether it solves their problem." },
    { q: "What is an MVP in simple terms?", a: "It's the first, smallest version of your product that does one useful job for real people, so you can see whether they want it before you build more." },
    { q: "What is the difference between an MVP and a prototype?", a: "A prototype shows how a product will look and work, usually with sample data. An MVP is a live product that real users can sign up to and rely on." },
    { q: "How many features should an MVP have?", a: "As few as possible: only what one type of user needs to finish one important job. Most good MVPs have a handful of features, not dozens." },
    { q: "Is an MVP a finished product?", a: "No. It's the first version of the product. It should work reliably, but what you learn from users decides what comes next." },
    { q: "What does MVP mean in agile?", a: "The first release that's worth putting in front of real users. Each sprint after it improves or adds to it, based on what users do." },
    { q: "Does an MVP have to be software?", a: "No. A landing page, a demo video or a service delivered by hand can all test an idea. A software MVP is the step where real users use a working product." },
  ],
};

const hub: ContentPage = {
  path: "/guides",
  name: "Guides",
  metaTitle: "MVP Guides for Founders | Launch First",
  metaDescription: "Plain guides to building an MVP: what it costs, the difference between an MVP, prototype and PoC, and how to plan your first version.",
  pill: "Guides",
  h1: "Guides for founders building an MVP.",
  lead: "Straight answers to the questions founders ask before they build: what it costs, what to build first, and how to plan it.",
  blocks: [
    {
      kind: "links",
      label: "All guides",
      items: [whatIsGuide, vsGuide, appCostGuide, mvpCostGuide, howToGuide, examplesGuide, templateGuide].map((g) => ({ title: g.h1, href: g.path, body: g.metaDescription })),
    },
  ],
};

// One line per guide for "Related guides" blocks on other pages
const blurbs: Record<string, string> = {
  "/guides/what-is-an-mvp": "What MVP means in business and software, its types, and a checklist.",
  "/guides/mvp-vs-prototype-vs-poc": "What each one is, what it costs and which to build first.",
  "/guides/app-development-cost": "Market prices for iPhone, Android and web apps, with sources.",
  "/guides/mvp-development-cost": "What an MVP costs at each level of complexity, and why.",
  "/guides/how-to-build-an-mvp": "The 8 steps from the problem to launch, and how long it takes.",
  "/guides/mvp-examples": "Zappos, Dropbox, Airbnb and five MVPs we built.",
  "/guides/mvp-scope-template": "A free template to plan your first version's features.",
};

export const relatedGuides = (paths: string[]): Block => ({
  kind: "links",
  label: "Related guides",
  items: paths.map((path) => {
    const g = guides.find((x) => x.path === path);
    if (!g) throw new Error(`No guide at ${path}`);
    return { title: g.name, href: g.path, body: blurbs[path] };
  }),
});

export const guides: ContentPage[] = [hub, whatIsGuide, vsGuide, appCostGuide, mvpCostGuide, howToGuide, examplesGuide, templateGuide];
