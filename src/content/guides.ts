import type { Block, ContentPage } from "./types";

// Guides: one per keyword group in audits/05-keyword-map.md. Each answers its question in the first two sentences,
// shows an "Updated" date, and links to the matching service page.
//
// Market prices always name their source and are never presented as Launch First's prices.
// Checked on the pages themselves in a normal browser, 21 Dec 2026: GOODFIRMS_APP (updated 25 Sep 2026) gives the
// app range "$15,000 to $500,000+" and, in its "Goodfirms Insight" box, says cross-platform "can reduce initial costs
// by 20–40%". The MVP table (GOODFIRMS_MVP) was also checked on the page. Re-check both when GoodFirms updates them.

const updated = "2026-12-23";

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
  path: "/compare/prototype-vs-mvp",
  name: "Prototype vs MVP vs PoC",
  metaTitle: "Prototype vs MVP vs PoC: The Difference | Launch First",
  metaDescription:
    "A proof of concept tests if an idea can be built, a prototype shows how it will work, and an MVP is the first version real users can use.",
  pill: "Guide",
  h1: "Prototype vs MVP vs PoC: what's the difference?",
  lead: "A proof of concept (PoC) tests whether an idea can be built. A prototype shows what the product will look like and how it will work. An MVP is the first working version that real users can sign up to and use.",
  updated,
  layout: "guide",
  takeaways: [
    "A PoC answers a technical question: can it be built?",
    "A prototype answers a design question: will people understand it?",
    "An MVP answers a market question: will people use it, or pay for it?",
    "When you're ready to test with real users, see our [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "table",
      view: "compare",
      pill: "Side by side",
      label: "PoC, prototype and MVP, side by side.",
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
      pill: "Definition",
      label: "What is a proof of concept?",
      paras: [
        "A proof of concept is a quick technical experiment that checks whether the risky part of your idea is possible. It might test one integration, one algorithm or one AI model on your data. It's usually rough, has no design, and is thrown away once it has answered the question.",
        "You need one when nobody is sure the technology can do what you want, for example matching data from two systems that were never meant to talk to each other.",
      ],
    },
    {
      kind: "text",
      pill: "Definition",
      label: "What is a prototype?",
      paras: [
        "A prototype shows how the product will look and feel before it's fully built. It can be a set of designed screens, a clickable model, or a partly working version that people can try.",
        "It's the cheapest way to find out whether people understand the product and whether the main workflow makes sense. Most prototypes use sample data and aren't secure or reliable enough for real customers.",
      ],
    },
    {
      kind: "text",
      pill: "Definition",
      label: "What is an MVP?",
      paras: [
        "A minimum viable product (MVP) is the first version of your product that real people can sign up to and use. It does one important job well, with real data, real accounts and, if you need it, real payments.",
        "The goal is to learn what users actually do, not what they say they'd do. A good MVP is built so you can keep adding to it, rather than starting again. Read more in [what is an MVP](/blog/what-is-an-mvp), or [see what MVP development includes](/services/mvp-development).",
      ],
    },
    {
      kind: "text",
      pill: "Compared",
      label: "Proof of concept vs prototype",
      paras: [
        "A PoC answers a technical question: can it be done? A prototype answers a design question: will people understand it? A PoC can be ugly and work behind the scenes. A prototype can look finished and do very little behind the scenes.",
        "If you aren't sure the technology works, start with a PoC. If the technology is well known but you aren't sure about the experience, start with a prototype.",
      ],
    },
    {
      kind: "text",
      pill: "Compared",
      label: "MVP vs prototype",
      paras: [
        "A prototype is for showing. An MVP is for using. People can look at and click through a prototype, but they can't rely on it with their own data. An MVP is live software that works every time, even though it has only the most important features.",
        "Many teams build a prototype first, test it with a few users, then turn what they learned into the MVP.",
      ],
    },
    {
      kind: "text",
      pill: "Compared",
      label: "PoC vs MVP",
      paras: [
        "A PoC proves something is possible inside your team. An MVP proves people want it out in the market. A PoC is usually thrown away. An MVP becomes the base of your real product.",
      ],
    },
    {
      kind: "steps",
      pill: "Example",
      label: "One idea, all three stages.",
      items: [
        { title: "Proof of concept", body: "Example: a dog-walking app. The team checks that it can match available walkers to nearby owners in real time, using a map service and test locations. No design, no users." },
        { title: "Prototype", body: "Designed screens for booking a walk are put in front of five dog owners. They show that owners want to see the walker's profile before they book, so the flow is changed." },
        { title: "MVP", body: "A live app in one city: owners sign up, book and pay a walker, and walkers accept jobs. Everything else, like reviews and subscriptions, waits until the first users are happy." },
      ],
    },
    {
      kind: "table",
      pill: "More examples",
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
      pill: "Which first",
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
      kind: "showcase",
      id: "proof",
      label: "An MVP we built where the technology was the risk.",
      items: [{ slug: "food-prediction-app", body: "Photograph a plate and get its glycaemic load: built for a diabetic deciding what to do at the table, not for cataloguing food." }],
    },
  ],
  faqs: [
    { q: "Can a prototype become an MVP?", a: "Sometimes. A clickable prototype usually has to be rebuilt properly, but a working prototype built on a solid base can grow into the MVP." },
    { q: "Do I need a proof of concept before an MVP?", a: "Only if you're not sure the technology can do what you need. For most products built with well-known technology, you can skip it." },
    { q: "What's the difference between an MVP, an MLP and an MMP?",
      a: "An MVP (minimum viable product) tests whether people want the product at all. An MLP (minimum lovable product) goes further on design and polish so a small group of users loves it. An MMP (minimum marketable product) is the first version ready to sell to a wider market. Most founders build the MVP first and grow it into the others.",
    },
    {
      q: "Which do investors want to see?", a: "It depends on the stage. A prototype can support an early pitch, but a live MVP with real users is much stronger evidence." },
  ],
};

const appCostGuide: ContentPage = {
  path: "/pricing/mvp-app-cost",
  name: "MVP app cost",
  metaTitle: "MVP App Cost: Real Numbers and What Drives Price | Launch First",
  metaDescription:
    "What it costs to build an app in 2026: market price ranges, what raises the price, costs after launch, and how to spend less on your first version.",
  pill: "Guide",
  h1: "MVP app cost: how much does it cost to build an app MVP?",
  lead: "Building an app with a development company typically costs from about $15,000 to $500,000 or more, according to GoodFirms' 2026 research, depending on features, platforms and who builds it. A focused first version costs much less: GoodFirms puts a simple MVP at $5,000 to $15,000.",
  updated,
  layout: "guide",
  pricing: true,
  takeaways: [
    "GoodFirms puts a full app at about $15,000 to $500,000 or more in 2026, and a simple MVP at $5,000 to $15,000.",
    "Platforms, user types, payments, AI and integrations move the price most.",
    "Budget for app store fees, hosting and updates after launch.",
    "Want yours built at a fixed price? See [MVP app development](/services/mvp-app-development).",
  ],
  blocks: [
    {
      kind: "text",
      pill: "Why prices vary",
      label: "Why the range is so wide",
      paras: [
        "\"An app\" can mean a simple booking tool or a banking platform. The price depends mostly on how much has to be built: how many types of user there are, how many screens and workflows, and what it connects to.",
        "Who builds it matters too. The same app can cost several times more from a large agency in one country than from a small team elsewhere, because hourly rates differ so much.",
      ],
    },
    {
      kind: "table",
      view: "scale",
      label: "What raises MVP app development cost",
      intro: "Each of these adds work. A customer app, a provider app and an admin area is three products, not one.",
      head: ["", "Less work", "More work"],
      rows: [
        ["Platforms", "One cross-platform codebase", "Separate apps for iPhone, Android and web"],
        ["User types", "One type of user", "Customer, provider and admin"],
        ["Payments", "None in the first version", "Payments and subscriptions"],
        ["AI features", "None", "Chat, recognition or recommendations, with running costs"],
        ["Other systems", "None", "Each CRM, calendar or bank data connection"],
        ["Design", "Clean, standard screens", "Custom design and animation"],
        ["Data rules", "Everyday data", "Health, finance or children's data"],
      ],
    },
    { ...rates, pill: "Rates" },
    {
      kind: "text",
      pill: "Platforms",
      label: "Native or cross-platform?",
      paras: [
        `Native apps are built separately for iPhone and Android. Cross-platform apps share one codebase, for example with React Native or Flutter. GoodFirms estimates that cross-platform development can cut the initial build cost by 20 to 40% compared with native apps ([source](${GOODFIRMS_APP})), although native can still be the better choice for performance-heavy apps. For most first versions, cross-platform is the better value. See [MVP app development](/services/mvp-app-development) for how we build mobile apps.`,
      ],
    },
    {
      kind: "list",
      pill: "After launch",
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
      pill: "Maintenance",
      label: "How much maintenance costs",
      paras: [
        `In a Clutch survey of 102 app development firms, 28% expected the first year of post-launch maintenance to cost less than $5,000, and another 28% expected $5,001 to $10,000 ([source](${CLUTCH_APP})). The survey dates from 2017, so treat it as a rough guide.`,
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "Spend less",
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
    { q: "Is it cheaper to build for iPhone or Android first?", a: "Building one cross-platform app for both is often cheaper than building two native apps. If you must choose one, pick the platform most of your users have." },
    { q: "Should I build a web app before a mobile app?", a: "Often, yes. If your users mostly work at a desk, or you want to test the idea cheaply, a mobile-friendly web app is enough to start. Build mobile apps when people need it on the go, or need the camera or notifications." },
    { q: "Who owns the app once it's built?", a: "You should. Check that the contract gives you the code, and that the app store accounts are in your company's name." },
  ],
};

const mvpCostGuide: ContentPage = {
  path: "/pricing/mvp-cost",
  name: "MVP cost",
  metaTitle: "MVP Cost in 2027: Real Price Ranges and What Drives It | Launch First",
  metaDescription:
    "How much an MVP costs in 2026: market prices from $5,000 to $250,000+, what raises the price, costs people forget, and how to spend less.",
  pill: "Guide",
  h1: "How much does an MVP cost in 2027?",
  lead: "MVP development usually costs between $5,000 and $150,000, and compliance-heavy products can reach $250,000 or more, according to GoodFirms' 2026 guide. Most startups can stay at the lower end by keeping the first version small.",
  updated,
  layout: "guide",
  pricing: true,
  takeaways: [
    "GoodFirms puts MVP development at $5,000 to $150,000 in 2026, and compliance-heavy products at $250,000 or more.",
    "The scope and the team's hourly rate decide most of the price.",
    "Budget for running costs and a buffer after launch, not just the build.",
    "Our [MVP development services](/services/mvp-development) are priced and fixed before any code is written.",
  ],
  blocks: [
    {
      kind: "table",
      pill: "Market prices",
      label: "What it costs to build an MVP, by type",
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
      view: "cards",
      pill: "Types",
      label: "What each type usually means",
      items: [
        "**Simple:** one type of user, one main workflow, one platform. For example, a booking tool or an internal dashboard.",
        "**Standard:** a few user types, web and mobile, payments or a dashboard for your team.",
        "**Complex:** several integrations, real-time features, AI, or a marketplace with two sides.",
        "**Enterprise or compliance-heavy:** health, finance or government rules, audits and strict security.",
      ],
    },
    {
      kind: "table",
      view: "scale",
      label: "What raises the price",
      head: ["", "Less work", "More work"],
      rows: [
        ["User types", "One type of user", "Customer, provider and admin"],
        ["Platforms", "One platform", "Web, iPhone and Android"],
        ["Features", "One main workflow", "Payments, AI and connections to other systems"],
        ["Existing work", "Starting fresh", "Moving existing data or code in"],
        ["Design and rules", "Standard design, everyday data", "Custom design, regulated data"],
        ["The team", "Lower hourly rates", "Higher hourly rates"],
      ],
    },
    { ...rates, pill: "Rates" },
    {
      kind: "table",
      pill: "Worked example",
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
      view: "compare",
      pill: "Who builds it",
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
      pill: "Running costs",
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
      view: "cards",
      pill: "Often missed",
      label: "Costs people forget in their MVP budget",
      items: [
        "**Discovery:** working out exactly what to build. GoodFirms advises never skipping it, because it saves time later.",
        "**Running costs:** hosting, app store accounts, email, maps and payment fees.",
        "**AI usage:** paid per use, so it grows with your users.",
        "**After launch:** GoodFirms suggests keeping 10 to 20% of your budget as a buffer once the MVP is live.",
      ],
    },
    {
      kind: "text",
      pill: "Pricing models",
      label: "Fixed price MVP development or hourly?",
      paras: [
        "With hourly billing, you pay for the time spent, so the total can grow if the work takes longer. With a fixed price, the scope and price are agreed first, and the team carries the risk of it taking longer.",
        "A fixed price only works when the scope is clear, so expect a fixed-price team to spend time on the feature list before quoting. Ask what happens if you add features later. See [what our MVP development services include](/services/mvp-development).",
      ],
    },
    {
      kind: "list",
      pill: "Spend less",
      label: "How to reduce MVP development costs",
      items: [
        "Build only what one type of user needs to finish one important job",
        "Start on one platform, or use one codebase for iPhone and Android",
        "Use existing services for sign-in, payments and email",
        "Write down the scope before you ask for quotes, so you can compare them fairly",
        "Leave nice-to-have features for the second version",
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
    { q: "Why do some agencies quote $50,000 or more?", a: "Usually because of a larger scope, more platforms, higher hourly rates, or more people on the project. Ask each agency for the feature list behind the price." },
    { q: "How do I compare quotes from different teams?", a: "Ask each team for the feature list behind its price, who will own the code and accounts, and what happens if the work runs late. Quotes are only comparable when they cover the same scope." },
  ],
};

const howToGuide: ContentPage = {
  path: "/blog/mvp-development-process",
  name: "MVP development process",
  metaTitle: "MVP Development Process: How to Build an MVP in 8 Steps | Launch First",
  metaDescription:
    "How to build an MVP in 8 steps, from the problem to launch, plus how long it takes, AI and no-code options, and the mistakes to avoid.",
  pill: "Guide",
  h1: "MVP development process: how to build an MVP in 8 steps.",
  lead: "To build an MVP, pick one type of user and one problem, write down the smallest set of features that solves it, then build, test and launch that to real users. A focused MVP usually takes weeks, not months.",
  updated,
  layout: "guide",
  testimonials: ["Todd Degner"],
  takeaways: [
    "Pick one type of user and one problem, then build only what solves it.",
    "Write the scope down, marking each feature 'first' or 'later'.",
    "Launch to real users, measure one number, and decide what's next from what they do.",
    "Want a team to build it with you? See [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "steps",
      pill: "Step by step",
      label: "How to develop an MVP: the 8 steps.",
      items: [
        { title: "Start with the problem", body: "Write down who has the problem, what it costs them today, and how they deal with it now. If you can't describe the problem in one sentence, it's too early to build." },
        { title: "Talk to the people who have it", body: "Speak to five to ten of them before you build anything. Ask about the last time the problem happened, not whether they'd like your idea." },
        { title: "Choose one main workflow", body: "Pick the one job your product must do well, such as booking a time or sending an invoice. Everything else comes later." },
        { title: "Write the scope", body: "List each feature as 'first' or 'later', and write down what isn't in this version. Our [free MVP scope template](/blog/mvp-template) walks you through it." },
        { title: "Decide who builds it", body: "Build it yourself with no-code or AI tools, hire a freelancer, or use a team such as our [MVP development services](/services/mvp-development). [Compare the options](/compare)." },
        { title: "Design and prototype", body: "Turn the workflow into screens and test them with a few users before the full build. See [MVP vs prototype vs PoC](/compare/prototype-vs-mvp)." },
        { title: "Build and test", body: "Build the 'first' features only. Test the main workflow on real devices, with real accounts, before anyone outside your team sees it." },
        { title: "Launch, measure and learn", body: "Put it in front of real users, measure the one number that matters to you, and decide what to build next from what they actually do." },
      ],
    },
    {
      kind: "table",
      pill: "Timeline",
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
      pill: "Realistic plans",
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
      view: "cards",
      pill: "Delays",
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
      pill: "AI and no-code",
      label: "Can you build an MVP with AI or no-code tools?",
      paras: [
        "Yes, for testing an idea. No-code tools and AI app builders let you put a first version together without writing code, which is often the cheapest way to see if anyone cares.",
        "Bring in developers when real users, payments or private data depend on it, or when the tool stops you building what customers ask for. See [no-code MVP or a development team](/compare/no-code).",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "Mistakes",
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
      kind: "list",
      label: "Sources",
      items: [`GoodFirms, [MVP Development Cost: Complete Pricing Guide (2026)](${GOODFIRMS_MVP}), updated September 2026`],
    },
  ],
  faqs: [
    { q: "Do I need a technical co-founder to build an MVP?", a: "Not to build the first version. You can use no-code tools, a freelancer or a team. A senior technical adviser helps once real users, payments or private data depend on the product." },
    { q: "How many features should an MVP have?", a: "As few as it takes for one type of user to finish one important job. If the product still works without a feature, it can wait." },
    { q: "What comes after the MVP?", a: "Measure what users do, talk to them, then build the next most important feature. Keep each version small enough to learn from quickly." },
  ],
};

const FORTUNE_ZAPPOS = "https://fortune.com/2012/09/05/nick-swinmurn-zappos-silent-founder/";
const TECHCRUNCH_DROPBOX = "https://techcrunch.com/2011/10/19/dropbox-minimal-viable-product/";
const FASTCO_AIRBNB = "https://www.fastcompany.com/1792024/starred-the-email-that-launched-airbnb";

const examplesGuide: ContentPage = {
  path: "/blog/mvp-examples",
  name: "MVP examples",
  metaTitle: "Minimum Viable Product Examples: 8 Real MVPs | Launch First",
  metaDescription:
    "Eight MVP examples: how Zappos, Dropbox and Airbnb tested their ideas, plus five MVPs we built and what each first version included.",
  pill: "Guide",
  h1: "Minimum viable product examples: 8 real MVPs.",
  lead: "The best MVP examples do one thing and test one big question. Zappos tested whether people would buy shoes online, Dropbox whether people wanted their files synced, and Airbnb whether people would pay to stay in a stranger's home.",
  updated,
  layout: "guide",
  takeaways: [
    "A good MVP does one thing and tests one big question.",
    "It doesn't have to be software: a video or a service run by hand can test demand first.",
    "Build working software once people need to rely on it.",
    "Want your first version built? See [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "features",
      pill: "Famous examples",
      label: "Three famous minimum viable product examples.",
      items: [
        {
          icon: "bulb",
          title: "Zappos: selling shoes it didn't own",
          body: `In 1999, founder Nick Swinmurn photographed shoes at a local shoe store and put the photos online. When someone ordered a pair, he bought it from the store at full price and sent it on ([Fortune](${FORTUNE_ZAPPOS})). **What it tested:** would people buy shoes online at all? **First version:** a website with photos of someone else's stock, and no warehouse.`,
        },
        {
          icon: "camera",
          title: "Dropbox: a video before the product",
          body: `Before Dropbox was ready for the public, Drew Houston made a short video showing how file syncing would work. According to Houston, the beta waiting list went from 5,000 to 75,000 people overnight ([TechCrunch](${TECHCRUNCH_DROPBOX})). **What it tested:** did enough people want this to justify the hard engineering? **First version:** a demo video and a sign-up list.`,
        },
        {
          icon: "building",
          title: "Airbnb: air mattresses on the floor",
          body: `In 2007, Brian Chesky and Joe Gebbia were struggling to pay their San Francisco rent while a design conference filled the city's hotels. They put air mattresses on their floor, made a simple website and offered attendees a place to stay, with breakfast ([Fast Company](${FASTCO_AIRBNB})). **What it tested:** would people pay to stay in a stranger's home? **First version:** one apartment, a basic website and the founders as hosts.`,
        },
      ],
    },
    {
      kind: "showcase",
      pill: "From our builds",
      label: "Startup MVP examples: five first versions we built.",
      intro: "Each one started as a focused first version. See [MVP development services](/services/mvp-development) for how we build them.",
      items: [
        { slug: "fade", body: "A mobile app for customers to find, save and book barbers nearby, a web dashboard for providers to manage services and schedules, and an admin area." },
        { slug: "herd", body: "iOS and Android apps from one codebase, a web planner, a shared wallet that splits each cost, and settle-up in a few transfers. It's live on the App Store." },
        { slug: "my-focus-5", body: "Five daily slots, carry-over, a weekly review, offline sync, and subscriptions on iOS, Android and web." },
        { slug: "food-prediction-app", body: "It recognised the food on the plate, asked one quick question only when look-alike foods would change the advice, and worked offline." },
        { slug: "prime-roster", body: "Live hiring stats, stage-by-stage candidate boards, interview scheduling and shortlists." },
      ],
    },
    {
      kind: "list",
      pill: "Common ground",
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
      view: "cards",
      pill: "Types",
      label: "Types of MVP",
      items: [
        "**Demo video or landing page:** shows the idea and collects sign-ups. Dropbox started here.",
        "**Concierge MVP:** you do the work by hand for the first customers, then automate what works.",
        "**Behind-the-scenes MVP:** it looks automatic to customers, but people do the work. Zappos buying each pair from a store is an example.",
        "**Single-feature product:** working software that does one job, like most of the products we build.",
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
    { q: "Does an MVP have to be software?", a: "No. A video, a landing page or a service you run by hand can test demand. You need working software once people have to rely on it." },
    { q: "How do I choose what goes in my MVP?", a: "Pick the one question you most need answered, then include only what one type of user needs to answer it." },
  ],
};

const templateGuide: ContentPage = {
  path: "/blog/mvp-template",
  name: "MVP template",
  metaTitle: "Minimum Viable Product Template (Free MVP Scope Template) | Launch First",
  metaDescription:
    "A free MVP scope template you can copy: the product in one sentence, users, main workflow, a features list, what to leave out, and who owns what.",
  pill: "Free template",
  h1: "Minimum viable product template: a free MVP scope template.",
  lead: "Copy this free MVP scope template into any document and fill in the 11 parts. It plans your first version on two to four pages: who it's for, the one main workflow, which features come first, and what waits until later.",
  updated,
  layout: "guide",
  takeaways: [
    "Fill in 11 parts, from the product in one sentence to who owns what.",
    "Mark every feature 'first' or 'later', with a 'done when' test.",
    "Write down what you're leaving out, so the scope can't grow mid-build.",
    "A filled-in template is all we need to scope your build: see [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "steps",
      id: "template",
      view: "cards",
      pill: "The template",
      label: "The minimum viable product template, in 11 parts.",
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
      pill: "Example",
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
      view: "cards",
      pill: "Choosing features",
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
      pill: "Checklist",
      label: "MVP development checklist: features most first versions need",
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
      pill: "Next step",
      label: "Use it with any developer",
      paras: [
        "A written scope makes quotes easier to compare, because every team prices the same thing. It also makes a fixed price possible. If you'd like us to quote yours, see [our MVP development services](/services/mvp-development) or [how to build an MVP](/blog/mvp-development-process).",
        "This template helps you plan. It is not a contract or legal advice.",
      ],
    },
  ],
  faqs: [
    { q: "How long should an MVP scope be?", a: "Two to four pages is enough for most first versions. If it's much longer, the first version is probably too big." },
    { q: "Is the template free to use?", a: "Yes. Copy it into any document, with no sign-up, and change it however you like." },
  ],
};

// "What is an MVP": the definition searches (what is an MVP / minimum viable product ~6,600 a month in the US,
// MVP meaning in business ~1,300, MVP in software ~390-880). Google's top 10 for the main phrase is big reference
// sites, so the business and software sections carry the easier phrases. Keep the definition in the first sentence.
const whatIsGuide: ContentPage = {
  path: "/blog/what-is-an-mvp",
  name: "What is an MVP",
  metaTitle: "What Is an MVP? Definition, Examples and When You Need One | Launch First",
  metaDescription:
    "An MVP (minimum viable product) is the simplest version of a product real people can use. What it means in business and software, types and examples.",
  pill: "Guide",
  h1: "What is an MVP (minimum viable product)?",
  lead: "An MVP, or minimum viable product, is the simplest version of a product that real people can use. It does one important job well, so you can learn whether people want it before you spend more time and money building the rest.",
  updated,
  layout: "guide",
  takeaways: [
    "MVP means minimum viable product: the simplest version real people can use.",
    "It does one important job well, so you learn whether people want it before building the rest.",
    "Minimum means fewer features, not lower quality.",
    "Need one built? See [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "list",
      view: "cards",
      pill: "Meaning",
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
      pill: "Background",
      label: "Minimum viable product definition: where the term comes from",
      paras: [
        "The term is usually credited to Frank Robinson, who used it in 2001. Steve Blank and Eric Ries made it popular with startups, and Ries's 2011 book The Lean Startup made it part of everyday startup language. He describes an MVP as the version of a product that lets you learn the most about your customers for the least effort.",
        "Outside startups, MVP has other meanings: \"most valuable player\" in sports and games, and Model-View-Presenter, a way of structuring app code. This guide is about the product meaning.",
      ],
    },
    {
      kind: "text",
      pill: "In business",
      label: "MVP meaning in business",
      paras: [
        "In business, an MVP is a way to test an idea with real customers before committing a big budget. Instead of spending months building every feature, you launch the smallest version that delivers the core value, then watch what people actually do: whether they sign up, come back, and pay.",
        "That evidence is what makes an MVP valuable. It tells you what to build next, what to drop, and whether the idea is worth more money. It's also much stronger proof for investors than a plan or a pitch deck, because they can see real usage.",
      ],
    },
    {
      kind: "text",
      pill: "In software",
      label: "What is an MVP in software development?",
      paras: [
        "In software, an MVP is working software that people can sign up to and use. It usually has accounts, one main workflow done properly, real data and, if you charge from day one, payments. It runs on real servers or in the app stores, not on a designer's laptop.",
        "A good software MVP is built on a base you can keep adding to. It leaves features out, not quality: the parts it has should be reliable and secure. In agile teams, the MVP is the first release that's worth putting in front of real users, and each sprint after it adds to it.",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "What it isn't",
      label: "What an MVP is not",
      items: [
        "**Not a prototype.** A prototype shows how a product will work, usually with sample data. An MVP is live and real people rely on it. See [MVP vs prototype vs PoC](/compare/prototype-vs-mvp).",
        "**Not a cut-down version of everything.** Ten half-finished features make a poor MVP. One finished workflow makes a good one.",
        "**Not low quality.** Minimum refers to the number of features, not to how well they work.",
        "**Not the final product.** It's the first version. What you learn from it decides version two.",
      ],
    },
    {
      kind: "table",
      pill: "Types",
      label: "Types of MVP",
      intro: "Not every MVP is software. Some test demand before anything is built:",
      head: ["Type", "How it works", "Example", "Best for"],
      rows: [
        ["**Landing page or video**", "Describe the product and ask people to sign up or pre-order", "[Dropbox's demo video](/blog/mvp-examples)", "Testing interest before building"],
        ["**Wizard of Oz**", "Customers see a product, but people do the work behind the scenes", "[Zappos buying shoes from local stores](/blog/mvp-examples)", "Testing whether people will buy"],
        ["**Concierge**", "You deliver the service by hand to a few customers, and they know it", "[Airbnb's founders hosting guests themselves](/blog/mvp-examples)", "Learning exactly what customers need"],
        ["**No-code MVP**", "Built with no-code or AI app builders", "A booking form and a spreadsheet", "Cheap tests you can build yourself. See [no-code MVP](/compare/no-code)"],
        ["**Single-feature software MVP**", "Working software that does one job well", "[Fade](/case-studies/fade): booking for barbers", "Launching to real users and investors"],
      ],
    },
    {
      kind: "features",
      pill: "Why build one",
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
      pill: "Checklist",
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
      pill: "Time and cost",
      label: "How long an MVP takes and what it costs",
      paras: [
        "A focused software MVP usually takes a few weeks to a few months, depending on how much it does and who builds it. See [how to build an MVP](/blog/mvp-development-process) for the steps and a realistic timeline, and [MVP development cost](/pricing/mvp-cost) for market prices, with sources.",
        "To plan your own first version, start with the [free MVP scope template](/blog/mvp-template). For real first versions and what each one included, see [MVP examples](/blog/mvp-examples). To have yours built, see [MVP development services](/services/mvp-development).",
      ],
    },
    {
      kind: "showcase",
      id: "proof",
      label: "A single-feature MVP we built.",
      items: [{ slug: "fade", body: "A booking platform for barbers and stylists, with a web dashboard for providers and a mobile app for their customers." }],
    },
  ],
  faqs: [
    { q: "How many features should an MVP have?", a: "As few as possible: only what one type of user needs to finish one important job. Most good MVPs have a handful of features, not dozens." },
    { q: "How do I know if my MVP worked?", a: "Decide one number and a target before launch, such as weekly active users or paying customers. If you reach it, build the next most important feature. If you don't, talk to users before changing anything." },
  ],
};

// Best MVP development companies (approved by the owner, 23 Dec 2026). Every fact was read on the company's own site
// or its Clutch profile on 23 Dec 2026 (audits/best-mvp-companies-research.md has each fact with its source).
// Re-check the Clutch ratings and the prices before each update.
const READ = "23 December 2026";
const SRC = {
  brocoders: "https://brocoders.com/services/mvp-development/",
  cabot: "https://www.cabotsolutions.com/mvp-development-services",
  designli: "https://designli.co/pricing",
  freshcode: "https://www.freshcodeit.com/services/mvp-development-for-startups",
  fuselab: "https://fuselabcreative.com/services/mvp-development/",
  spro: "https://s-pro.io/mvp-development-services",
  sciencesoft: "https://www.scnsoft.com/software-development/mvp",
  sdsol: "https://sdsol.com/mvp-development-services/",
  simpalm: "https://www.simpalm.com/services/mvp-development",
  upsilon: "https://www.upsilonit.com/pricing/dedicated-teams",
  vention: "https://ventionteams.com/services/startup/mvp",
};

const companiesGuide: ContentPage = {
  path: "/blog/best-mvp-development-companies",
  name: "Best MVP development companies",
  metaTitle: "12 Best MVP Development Companies (2027): Price, Speed and Guarantees | Launch First",
  metaDescription:
    "12 MVP development companies compared on published price, stated timeline, guarantees, code ownership and Clutch rating, with a source for every fact.",
  pill: "Guide",
  h1: "Best MVP development companies in 2027, compared.",
  lead: "We compared 12 MVP development companies on what they publish: price, how long they say an MVP takes, any guarantee, who owns the code, and their Clutch rating. Launch First is one of the 12, so every fact links to its source.",
  updated: "2026-12-23",
  layout: "guide",
  takeaways: [
    "Published MVP prices run from $4,000 to $300,000 or more. Most companies don't publish one.",
    "Stated timelines run from 14 days to 8 months.",
    "Only a few state a guarantee, and they guarantee different things: a refund, a free month or a fixed date.",
    "The right company depends on your budget, your deadline and how much of a team you need.",
    "Launch First is one of the 12: see [our MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "text",
      pill: "How we compared",
      label: "How we compared them, and why we're on the list.",
      paras: [
        `Launch First wrote this list and is one of the companies on it. We didn't score or rank anyone, ourselves included. Each company is compared only on what it publishes on its own website and its Clutch profile, read on ${READ}. They're listed in alphabetical order, and no company paid to be included.`,
        "The five things we compared: the price it publishes for an MVP, how long it says an MVP takes, any guarantee it states, whether it says you own the code, and its Clutch rating.",
      ],
    },
    {
      kind: "table",
      id: "list",
      pill: "At a glance",
      label: "The 12 companies at a glance.",
      intro: `As published by each company, read on ${READ}. "Not published" means we couldn't find it on their pages.`,
      head: ["Company", "Based in", "Stated MVP timeline", "Published MVP price", "Guarantee", "Clutch rating"],
      rows: [
        ["**Brocoders**", "Tallinn, Estonia", "8 to 16 weeks", "Not published", "None stated", "5.0 (40 reviews)"],
        ["**Cabot Solutions**", "Hamilton, Canada", "\"3-4 weeks\"; its own example took about 14 weeks", "Not published", "A delivery date after discovery", "4.7 (17)"],
        ["**Designli**", "Greenville, SC, US", "Working software by day 30", "$6,900 planning week; build quoted separately", "Refund of the first week; free second month if day 30 is missed", "5.0 (84)"],
        ["**Freshcode**", "Sofia, Bulgaria", "3 to 4 months", "Not published", "None stated", "5.0 (25)"],
        ["**Fuselab Creative**", "McLean, VA, US", "6 to 8 weeks for an MVP", "$14,999, $30,000, from $60,000", "Fixed price and fixed date", "5.0 (16)"],
        ["**Launch First**", "Works US business hours", "14-day plan", "$4,000 to $9,000", "Keeps building at no extra cost if late", "No Clutch profile yet"],
        ["**S-PRO**", "Zürich, Switzerland", "3 to 6 months", "Pilot from $20,000; medium MVP $50,000 to $100,000", "None stated", "4.9 (46)"],
        ["**ScienceSoft**", "McKinney, TX, US", "2 weeks to 8 months", "$40,000 to $300,000+ (estimates)", "None stated", "4.8 (48)"],
        ["**SDSol**", "Miami, FL, US", "Not published", "Not published", "None stated for delivery", "4.9 (22)"],
        ["**Simpalm**", "Rockville, MD, US", "8 to 18 weeks", "$15,000 to $100,000", "None stated", "4.9 (66)"],
        ["**Upsilon**", "US and Tallinn, Estonia", "Under 3 months", "From $20,000; most $20,000 to $65,000", "Money back in the first 2-week sprint", "Not yet reviewed"],
        ["**Vention**", "New York, NY, US", "About 3 months (startups page)", "Not published", "None stated", "4.9 (103)"],
      ],
    },
    {
      kind: "features",
      pill: "The companies",
      label: "Each company, what it publishes and who it suits.",
      items: [
        { icon: "building", title: "Brocoders: fast-start teams for SaaS and marketplaces", body: `Based in Tallinn, Estonia, founded 2014. Its headline says "Launch MVP in 2 weeks", but its FAQ says most MVPs are delivered in eight to sixteen weeks. No published price: it sends a proposal within 3 days. Named MVPs include TradeFlex and Pacholi ([source](${SRC.brocoders})).` },
        { icon: "shield", title: "Cabot Solutions: healthcare MVPs", body: `Founded 2010, with centres in the US and Canada. It works with HIPAA, HL7 and FHIR. It says a working MVP typically takes 3-4 weeks, while its own example took about 14 weeks after 6 to 8 weeks of discovery. It fixes the price after discovery and says you own the code and IP ([source](${SRC.cabot})).` },
        { icon: "users", title: "Designli: a monthly product team for non-technical founders", body: `Based in Greenville, South Carolina, founded 2013. It starts with SolutionLab, a $6,900 prototype and build plan, then bills the build monthly. Its promise: working software by day 30, or the second month is free, and a full refund of the first week if it isn't a five-star experience ([source](${SRC.designli})).` },
        { icon: "rocket", title: "Freshcode: adding engineers to a startup team", body: `Based in Sofia, Bulgaria, founded 2014. It says a full MVP takes 3 to 4 months, with a working version for early users in 6 to 12 weeks. It charges a fixed monthly rate per engineer, includes 2 months of support after launch, and says all code and IP belong to you ([source](${SRC.freshcode})).` },
        { icon: "pen", title: "Fuselab Creative: design-led and regulated products", body: `A US design agency in McLean, Virginia, founded 2017. It publishes three tiers: $14,999 for a clickable prototype in 2 weeks, $30,000 for a working product in 4 weeks, and from $60,000 for a pilot with real users. Every tier has a fixed price and date, and you own everything ([source](${SRC.fuselab})).` },
        { icon: "sparkles", title: "Launch First: a fixed-price MVP on a 14-day plan", body: "That's us. We build a working first version on a 14-day plan, at a fixed price of $4,000 to $9,000 agreed before any code is written. If we're late for reasons within our control, we keep building at no extra cost until the agreed scope is live. You own all the code. We don't have a Clutch profile yet. See [our MVP development services](/services/mvp-development) and [case studies](/case-studies)." },
        { icon: "wallet", title: "S-PRO: fintech and banking", body: `Based in Zürich, founded 2014, with 250+ engineers. Most named clients are Swiss banks, such as Sygnum and AMINA. It says MVPs take 3 to 6 months: most projects start with a design pilot from $20,000, and a medium MVP typically costs $50,000 to $100,000 ([source](${SRC.spro})).` },
        { icon: "chart", title: "ScienceSoft: enterprise budgets", body: `Headquartered in McKinney, Texas, founded 1989. It gives a delivery time of 2 weeks to 8 months, about 2 to 6 months for a code-based MVP, and estimates of $40,000 to $300,000+, which it says aren't its official pricing ([source](${SRC.sciencesoft})).` },
        { icon: "key", title: "SDSol: IT services with MVP work", body: `Based in Miami, founded 1999, with engineers in Miami and Lahore. It offers a fixed-price package for startups with clear requirements, but publishes no MVP timeline or price, and its site now leads with managed IT and cybersecurity ([source](${SRC.sdsol})).` },
        { icon: "phone", title: "Simpalm: mobile app MVPs in the US", body: `Based in Rockville, Maryland. It says smaller MVPs take 8 to 9 weeks and bigger ones up to 18, and that MVPs usually cost $15,000 to $100,000, with a basic one around $15,000 to $30,000. You get full ownership of the code ([source](${SRC.simpalm})).` },
        { icon: "trend", title: "Upsilon: early-stage startups on sprints", body: `It says it's headquartered in the US, with an address in Tallinn. It aims to launch MVPs within 3 months, with MVP teams from $20,000 and most MVPs between $20,000 and $65,000. If you're unhappy in the first 2-week sprint, you don't pay for the work ([source](${SRC.upsilon})).` },
        { icon: "users", title: "Vention: funded startups that need a big team", body: `Headquartered in New York, founded 2002, with a 3,000+ person team. Its MVP page publishes no timeline or price; its startups page says a product can be ready for market validation in three months. Its Clutch minimum project is $50,000 ([source](${SRC.vention})).` },
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "Which fits",
      label: "Which company fits your situation?",
      items: [
        "**You have a small budget and a deadline:** look for a published fixed price and a short, stated timeline, then check what happens if they're late.",
        "**You're in healthcare or another regulated field:** pick a team that names the rules it works to, such as HIPAA.",
        "**You want a long-term team, not one build:** monthly or per-engineer models suit you better than a fixed-price project.",
        "**You're raising money first:** a clickable prototype or a planning week may be enough to show investors.",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "AI and SaaS",
      label: "Building an AI or SaaS MVP?",
      intro: "What the companies on this list publish about these two kinds of product:",
      items: [
        `**SaaS MVPs:** Brocoders' named MVPs include Pacholi, a tax deadline SaaS for accountants that it says took 9 weeks ([source](${SRC.brocoders})). For what a first SaaS version needs, see our [SaaS MVP guide](/blog/saas-mvp).`,
        "**AI MVPs:** Clutch describes Brocoders as an AI-native company, and Launch First builds [AI MVPs](/services/ai-mvp-development) on the same 14-day plan. Ask any team how it checks AI output, and what the model will cost you to run.",
        "**For both:** ask who owns the code and accounts, and what the running costs will be once you have customers.",
      ],
    },
    {
      kind: "list",
      pill: "Before you sign",
      label: "Questions to ask any MVP development company.",
      items: [
        "Is the price fixed, and what exactly does it include?",
        "What's the delivery date, and what happens if you miss it?",
        "Who owns the code, the designs and the accounts at the end?",
        "Who will I talk to each week: a manager or the developers?",
        "Can I see a product you built that's live today?",
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [
        `Each company's MVP page, read ${READ}: [Brocoders](${SRC.brocoders}), [Cabot Solutions](${SRC.cabot}), [Designli](${SRC.designli}), [Freshcode](${SRC.freshcode}), [Fuselab Creative](${SRC.fuselab}), [S-PRO](${SRC.spro}), [ScienceSoft](${SRC.sciencesoft}), [SDSol](${SRC.sdsol}), [Simpalm](${SRC.simpalm}), [Upsilon](${SRC.upsilon}), [Vention](${SRC.vention})`,
        `Clutch ratings and review counts from each company's Clutch profile, read ${READ}. They change over time.`,
      ],
    },
  ],
  faqs: [
    { q: "Why do quotes for the same MVP differ so much?", a: "Mostly because of hourly rates and team size. A large team in the US or Switzerland costs far more per week than a small team elsewhere, and longer timelines mean more weeks to pay for." },
    { q: "Agency, freelancer or in-house hire for my MVP?", a: "A freelancer is usually cheapest but you manage the project and the risk. An agency costs more but brings design, development and testing together. Hiring in-house takes months and suits you once the product is proven." },
    { q: "Should I trust a list written by a company on it?", a: "Check the facts yourself. We link every price, timeline and guarantee to the company's own page, so you can confirm it before you decide." },
  ],
};

// ---- Supporting articles from the keyword dashboard (built 23 Dec 2026) ----
const PURRWEB_SAAS = "https://www.purrweb.com/blog/saas-development-cost/";

const testingGuide: ContentPage = {
  path: "/blog/mvp-testing",
  name: "MVP testing",
  metaTitle: "MVP Testing: How to Test and Validate a Minimum Viable Product | Launch First",
  metaDescription:
    "How to test and validate an MVP: the difference between idea validation and product testing, six steps, the main MVP testing methods and what to measure.",
  pill: "Guide",
  h1: "MVP testing: how to test and validate your MVP.",
  lead: "MVP testing means putting your first version in front of real users to learn whether it solves their problem. It covers two things: validation (do people want it?) and product testing (does it work for them?). Here's how to do both, and which methods suit each stage.",
  updated,
  layout: "guide",
  takeaways: [
    "Validate the idea before you build, then test the product once real users have it.",
    "Decide what success looks like before the test starts, as a number you can measure.",
    "Watch what people do, not only what they say they'd do.",
    "Need the MVP built first? See [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "text",
      pill: "Explained",
      label: "What MVP testing means.",
      paras: [
        "A minimum viable product exists to answer a question, usually \"will people use this, and pay for it?\" MVP testing is how you get the answer. You give the product to a small group of the people it's for, measure what they do, and decide what to change.",
        "In software teams, \"MVP\" isn't a type of test like unit or load testing. It's the product being tested. Your developers still test that the MVP works. MVP testing is about whether it's worth building further.",
      ],
    },
    {
      kind: "table",
      view: "compare",
      pill: "Two kinds",
      label: "Idea validation vs MVP product testing.",
      head: ["", "Idea validation", "MVP product testing"],
      rows: [
        ["**The question**", "Do people want this?", "Does our first version solve the problem?"],
        ["**When**", "Before or while you build", "Once real users have the product"],
        ["**Typical methods**", "Interviews, a landing page, pre-orders", "Usability sessions, a beta group, analytics"],
        ["**What you learn**", "Whether to build it", "What to fix, keep or drop"],
      ],
    },
    {
      kind: "steps",
      view: "cards",
      pill: "Step by step",
      label: "How to test an MVP, step by step.",
      items: [
        { title: "Write down your riskiest assumption", body: "The one belief that, if wrong, sinks the product. For example: \"gym owners will pay monthly to manage bookings\"." },
        { title: "Set a success measure", body: "A number you'll hit or miss, decided before the test. For example: 20 of 50 beta users book twice in their first month." },
        { title: "Pick the people", body: "Real people from your target group, not friends and family, who are too kind to give useful answers." },
        { title: "Choose a method", body: "Match it to the question: a landing page tests demand, a usability session tests whether people can use it." },
        { title: "Run it for a fixed period", body: "Two to four weeks is enough for most first tests. Change nothing in the middle, or you won't know what caused the result." },
        { title: "Decide what's next", body: "Keep going, change the product, or change direction. Write down why, so the next test builds on this one." },
      ],
    },
    {
      kind: "features",
      pill: "Methods",
      label: "MVP testing methods.",
      items: [
        { icon: "file", title: "Landing page test", body: "Describe the product on one page and measure how many visitors sign up or join a waitlist. It tests demand before you build." },
        { icon: "users", title: "Concierge test", body: "Deliver the service by hand to a few customers. You learn what they need before automating it." },
        { icon: "message", title: "Usability sessions", body: "Watch five or so people use the product while they think aloud. It shows where they get stuck." },
        { icon: "rocket", title: "Beta group", body: "Give a small group early access for a few weeks, with a simple way to send feedback." },
        { icon: "chart", title: "Product analytics", body: "Track sign-ups, the main action and repeat visits, so you see what people do, not just what they say." },
        { icon: "wallet", title: "Pre-orders or paid pilots", body: "Ask people to pay before the full product exists. It's the strongest sign of demand." },
      ],
    },
    {
      kind: "list",
      pill: "Measure",
      label: "What to measure in an MVP test.",
      items: [
        "**Activation:** how many sign-ups complete the main action at least once",
        "**Repeat use:** how many come back in the following week or month",
        "**Task success:** how many finish the main job without help",
        "**Willingness to pay:** pre-orders, upgrades or paid pilots",
        "**Feedback themes:** the problems and requests that come up again and again",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "Mistakes",
      label: "Common MVP testing mistakes.",
      items: [
        "**No success measure:** without a number set beforehand, every result looks like a win.",
        "**Testing with friends:** they want to be kind, so their feedback flatters the product.",
        "**Testing too much at once:** with ten changes, you can't tell which one made the difference.",
        "**Asking instead of watching:** people often say they'd use something, then don't.",
      ],
    },
  ],
  faqs: [
    { q: "How many users do I need to test an MVP?", a: "Fewer than you'd think. Five people in usability sessions show most of the big problems. For a beta, a few dozen real users is enough to see whether people come back." },
    { q: "How long should an MVP test run?", a: "Long enough for people to use it the way they would normally. For most products that's two to four weeks." },
    { q: "What if the test shows people don't want it?", a: "That's a useful result, and a cheap one compared with building the full product. Look at what people did want, change the product or the audience, and test again." },
  ],
};

const saasGuide: ContentPage = {
  path: "/blog/saas-mvp",
  name: "SaaS MVP",
  metaTitle: "SaaS MVP: What It Is, What to Include and the Tech Stack | Launch First",
  metaDescription:
    "What a SaaS MVP is, the features it needs, what to leave out, a typical SaaS MVP tech stack, and how to go from MVP to a full SaaS product.",
  pill: "Guide",
  h1: "SaaS MVP: what it is and what to build first.",
  lead: "A SaaS MVP is the first version of a subscription software product: the smallest product that solves one problem well enough that a business signs up, and ideally pays every month. Here's what it needs, what to leave out, a typical tech stack, and how to go from MVP to a full SaaS.",
  updated,
  layout: "guide",
  takeaways: [
    "A SaaS MVP proves that customers will use your product, and pay for it, month after month.",
    "Build sign-up, one core workflow and billing. Leave the rest for later.",
    "Use proven services for sign-in, payments and email instead of building them.",
    "We build these as [SaaS MVP development](/services/saas-mvp-development) at a fixed price.",
  ],
  blocks: [
    {
      kind: "text",
      pill: "Explained",
      label: "What is a SaaS MVP?",
      paras: [
        "MVP in SaaS means the same as anywhere else: a minimum viable product, the simplest version real people can use. What makes a SaaS MVP different is the business model. Customers pay a subscription, so the product has to be useful again and again, not just once.",
        "That adds a few parts most simple apps don't need: accounts for teams, recurring billing, and data kept separate for each customer. A SaaS MVP keeps those parts simple, and spends the effort on the one workflow customers are paying for.",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "What it needs",
      label: "What a SaaS MVP needs.",
      items: [
        "**Sign-up and accounts:** customers create an account and invite their team.",
        "**One core workflow:** the job your customers will pay for, done well.",
        "**Billing:** a subscription through a payment provider such as Stripe.",
        "**An admin view:** so you can see customers, plans and problems.",
        "**Basic analytics:** sign-ups, activity and cancellations.",
      ],
    },
    {
      kind: "list",
      pill: "Leave it out",
      label: "What to leave out of the first version.",
      items: [
        "Several pricing tiers: start with one or two plans",
        "Enterprise features such as single sign-on and audit logs, until a customer needs them",
        "More than one or two integrations with other tools",
        "A mobile app, if your customers work at a desk",
        "Custom reports and settings for every customer",
      ],
    },
    {
      kind: "table",
      pill: "Tech stack",
      label: "A typical SaaS MVP tech stack.",
      intro: "These are common, proven choices, and the ones we build with. The right mix depends on your product.",
      head: ["Part", "Common choices"],
      rows: [
        ["Front end", "React, Next.js or Vue"],
        ["Back end", "Node.js, Laravel or Python"],
        ["Database", "PostgreSQL or MySQL"],
        ["Sign-in", "Supabase, Firebase or your own"],
        ["Payments", "Stripe"],
        ["Hosting", "AWS, Google Cloud or Vercel"],
      ],
    },
    {
      kind: "steps",
      view: "cards",
      pill: "MVP to SaaS",
      label: "From MVP to a full SaaS product.",
      items: [
        { title: "Win the first paying customers", body: "A handful of customers paying every month is the clearest sign the MVP works." },
        { title: "Watch who stays", body: "Cancellations tell you more than sign-ups. Find out why people leave." },
        { title: "Add what customers ask for most", body: "Build the requests that come up again and again, not every idea." },
        { title: "Strengthen it for growth", body: "Security reviews, monitoring and performance work as the number of customers grows." },
        { title: "Add plans and pricing", body: "Once you know what customers value, more tiers and add-ons make sense." },
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "Mistakes",
      label: "Where SaaS MVPs go wrong.",
      items: [
        "**Building billing last:** if nobody pays, you haven't tested the business.",
        "**Too many features:** each one delays launch and makes the product harder to learn.",
        "**No onboarding:** new customers who can't get started in minutes rarely come back.",
        "**Custom work for one customer:** it can turn the product into a one-off project.",
      ],
    },
  ],
  faqs: [
    { q: "Should my SaaS MVP charge from day one?", a: "Usually, yes, even if it's a small amount or a paid pilot. Free users tell you whether it's useful. Paying customers tell you whether it's a business." },
    { q: "Do I need to keep each customer's data separate from the start?", a: "Yes. Each customer must only ever see their own data, and that's much easier to build in from the start than to add later." },
    { q: "How much does a SaaS MVP cost?", a: "It depends mostly on the number of user types, billing and integrations. Our [SaaS MVP cost guide](/pricing/saas-mvp-cost) has market prices with sources." },
  ],
};

const launchGuide: ContentPage = {
  path: "/blog/mvp-launch",
  name: "MVP launch",
  metaTitle: "MVP Launch: How to Launch an MVP (Strategy and Checklist) | Launch First",
  metaDescription:
    "How to launch an MVP: soft launch vs public launch, a pre-launch checklist, launch week step by step, where to find first users, and the first two weeks after.",
  pill: "Guide",
  h1: "How to launch an MVP: strategy and checklist.",
  lead: "An MVP launch is the moment real users start using your first version. A good one is small and planned: you choose who gets it first, how you'll hear from them, and what you'll measure. Here's a launch strategy and a checklist for the weeks before and after.",
  updated,
  layout: "guide",
  takeaways: [
    "Launch to a small group first, not to everyone at once.",
    "Have your success measure and a feedback channel ready before day one.",
    "Plan the two weeks after launch as carefully as the launch itself.",
    "We plan launch day into every build: see [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "text",
      pill: "Explained",
      label: "What an MVP launch is.",
      paras: [
        "Launching an MVP isn't a big public announcement. It's the start of learning from real users. The goal is to get the product into the hands of the right people, see how they use it, and improve it quickly.",
        "That's why most MVPs launch in stages: first to a small group you can talk to, then more widely once the main problems are fixed.",
      ],
    },
    {
      kind: "table",
      view: "compare",
      pill: "Launch strategy",
      label: "Soft launch or public launch?",
      head: ["", "Soft launch", "Public launch"],
      rows: [
        ["**Who gets it**", "A small group you invite", "Anyone who finds it"],
        ["**The goal**", "Find problems and learn", "Grow sign-ups"],
        ["**If something breaks**", "A few people notice, and you can talk to them", "First impressions suffer"],
        ["**Best when**", "It's your first version", "Early users keep coming back"],
      ],
    },
    {
      kind: "list",
      pill: "Checklist",
      label: "Before launch: the checklist.",
      items: [
        "Analytics installed, tracking sign-ups and the main action",
        "Error monitoring set up, so you hear about crashes before users report them",
        "Sign-up and the main workflow tested on real phones and browsers",
        "Payments tested end to end, including refunds",
        "A privacy policy and terms in place",
        "App store listings submitted early, if it's a mobile app, because review takes time",
        "One clear way for users to reach you",
        "Your success measure written down",
      ],
    },
    {
      kind: "steps",
      view: "cards",
      pill: "Launch week",
      label: "Launch week, step by step.",
      items: [
        { title: "Invite the first group", body: "Your waitlist, early supporters or a few target customers. Tell them it's an early version." },
        { title: "Onboard them personally", body: "A short call or message helps people start, and shows you where they get stuck." },
        { title: "Watch the numbers daily", body: "Sign-ups, the main action and errors. Small groups make problems easy to spot." },
        { title: "Fix the blockers first", body: "Anything that stops people finishing the main job comes before new features." },
        { title: "Open it wider", body: "Once people use it without help, invite the next group." },
      ],
    },
    {
      kind: "features",
      pill: "First users",
      label: "Where to find your first users.",
      items: [
        { icon: "users", title: "Your own network", body: "Your waitlist, past customers and people who helped you shape the idea." },
        { icon: "message", title: "Communities", body: "Forums, groups and newsletters where your users already talk about the problem." },
        { icon: "compass", title: "Direct outreach", body: "Personal messages to people who fit your customer profile. Slow, but it works." },
        { icon: "rocket", title: "Launch sites", body: "Sites that feature new products can bring a burst of visitors. Go there once the product is ready for strangers." },
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "After launch",
      label: "The first two weeks after launch.",
      items: [
        "**Talk to users:** a few short conversations teach you more than a survey.",
        "**Fix, then add:** solve what blocks people before building new features.",
        "**Compare with your measure:** are you on track for the number you set?",
        "**Decide the next version:** keep, change or drop, based on what people did.",
      ],
    },
  ],
  faqs: [
    { q: "When is an MVP ready to launch?", a: "When people can finish the main job without your help, and you can see what they do. It won't feel finished, and that's normal." },
    { q: "Should I launch on Product Hunt?", a: "It can bring a lot of visitors at once, but they're often other makers, not your customers. Most MVPs learn more from a small launch to the right people first." },
    { q: "What if nobody signs up?", a: "Look at where people drop off: they may not understand the offer, or it may not be for them. Talk to the people who visited, change one thing, and try again." },
  ],
};

const benefitsGuide: ContentPage = {
  path: "/blog/benefits-of-mvp",
  name: "Benefits of an MVP",
  metaTitle: "Benefits of a Minimum Viable Product: 8 Advantages and the Limits | Launch First",
  metaDescription:
    "The benefits of a minimum viable product: 8 advantages of MVP development, why it matters, when an MVP isn't the right choice, and how to get the most from one.",
  pill: "Guide",
  h1: "The benefits of a minimum viable product.",
  lead: "The main benefit of an MVP is that you learn whether people want your product before you spend your whole budget on it. Here are eight advantages of building one, why it matters, when it isn't the right choice, and how to get the most from yours.",
  updated,
  layout: "guide",
  takeaways: [
    "An MVP lowers risk: you learn early and spend less before you know it works.",
    "It gives you real users and real data, which investors and partners take seriously.",
    "It isn't the right choice for every product, such as heavily regulated software.",
    "Ready to build one? See [MVP development services](/services/mvp-development).",
  ],
  blocks: [
    {
      kind: "features",
      pill: "Advantages",
      label: "8 advantages of a minimum viable product.",
      items: [
        { icon: "bulb", title: "You learn before you spend", body: "Real users show you what works while most of your budget is still in the bank." },
        { icon: "wallet", title: "A lower first cost", body: "A focused first version costs a fraction of a full product." },
        { icon: "rocket", title: "Faster to market", body: "Weeks instead of months, so you reach users before your idea, or your money, goes stale." },
        { icon: "message", title: "Real feedback", body: "You hear from people using the product, not guessing about it." },
        { icon: "chart", title: "Evidence for investors", body: "Sign-ups, usage and early revenue are stronger than a slide deck." },
        { icon: "compass", title: "Focus", body: "Choosing one core job forces clear decisions about what matters." },
        { icon: "trend", title: "Room to change direction", body: "If users want something different, changing a small product is quick and cheap." },
        { icon: "building", title: "A base to build on", body: "A well-built MVP grows into the full product, instead of being thrown away." },
      ],
    },
    {
      kind: "text",
      pill: "Why it matters",
      label: "Why MVP development matters.",
      paras: [
        "Most new products fail because they solve a problem people don't care enough about, not because the code is bad. An MVP tests that risk first, with the smallest possible investment.",
        "It also changes the conversation with investors. Instead of asking them to believe in an idea, you can show them people using it. See [what an MVP is](/blog/what-is-an-mvp) for the definition and its types.",
      ],
    },
    {
      kind: "list",
      view: "cards",
      pill: "The limits",
      label: "When an MVP isn't the right choice.",
      items: [
        "**Too minimal to judge:** if the first version can't do the main job, the test tells you nothing.",
        "**Heavily regulated products:** some health, finance and safety software must meet the rules from day one.",
        "**Crowded markets:** if users already have polished tools, a rough version may not get a fair try.",
        "**It's a start, not the product:** plan and budget for the versions after it.",
      ],
    },
    {
      kind: "list",
      pill: "Make it count",
      label: "How to get the most from your MVP.",
      items: [
        "Pick one type of user and one problem",
        "Decide what success looks like before you launch",
        "Build it well enough to keep: clean code you own",
        "Launch to a small group and talk to them",
        "Use what you learn to plan the next version",
      ],
    },
  ],
  faqs: [
    { q: "Is an MVP just a cheap version of my product?", a: "No. It's a smaller version, built properly, that does one job well. Cutting features is the point. Cutting quality isn't." },
    { q: "Do investors expect an MVP?", a: "Many early-stage investors want to see something working, with real users. An MVP with early results makes the pitch much easier." },
  ],
};

const saasCostGuide: ContentPage = {
  path: "/pricing/saas-mvp-cost",
  name: "SaaS MVP cost",
  metaTitle: "SaaS MVP Development Cost: Real Numbers and What Drives Price | Launch First",
  metaDescription:
    "What it costs to build a SaaS MVP in 2026: market prices with sources, what raises the cost, AI SaaS costs, running costs and how to keep the price down.",
  pill: "Guide",
  h1: "How much does it cost to build a SaaS MVP?",
  lead: "Building a SaaS MVP typically costs $30,000 to $80,000 and takes 2 to 4 months, according to Purrweb's 2026 guide. A narrower first version can cost much less. Here's what drives the price, the running costs, and how to keep it down.",
  updated,
  layout: "guide",
  pricing: true,
  takeaways: [
    "Purrweb puts a SaaS MVP at $30,000 to $80,000 over 2 to 4 months in 2026.",
    "User types, billing, integrations and AI move the price most.",
    "A subscription product has running costs from day one: payment fees, hosting and email.",
    "Our [SaaS MVP development](/services/saas-mvp-development) is one fixed price, agreed before any code.",
  ],
  blocks: [
    {
      kind: "table",
      pill: "Market prices",
      label: "SaaS development cost, by stage.",
      intro: `Purrweb's 2026 estimates ([source](${PURRWEB_SAAS})). These are market ranges, not our prices.`,
      head: ["Stage", "Estimated cost", "Estimated timeline"],
      rows: [
        ["SaaS MVP with core features", "$30,000 to $80,000", "2 to 4 months"],
        ["Mid-size SaaS product", "$80,000 to $150,000", "4 to 8 months"],
        ["Full-scale SaaS platform", "$150,000 to $300,000+", "8 to 12+ months after scope definition"],
      ],
    },
    {
      kind: "table",
      view: "scale",
      label: "What raises the cost of a SaaS MVP.",
      head: ["", "Less work", "More work"],
      rows: [
        ["User types", "One type of user", "Admins, team members and customers"],
        ["Billing", "One monthly plan", "Several plans, trials and usage-based pricing"],
        ["Integrations", "None, or one", "Several tools, synced both ways"],
        ["AI", "No AI", "AI features at the core of the product"],
        ["Data and rules", "Everyday business data", "Regulated or sensitive data"],
        ["The team", "Lower hourly rates", "Higher hourly rates"],
      ],
    },
    { ...rates, pill: "Rates" },
    {
      kind: "text",
      pill: "AI SaaS",
      label: "What changes for an AI SaaS MVP.",
      paras: [
        "AI adds two kinds of cost. The build takes longer, because AI output has to be tested and checked, not just written. And every time a customer uses an AI feature, the model provider charges for it, so your running costs grow with usage.",
        "Using an existing model, rather than training your own, keeps an AI SaaS MVP's cost close to a regular one. Work out what each customer will cost you in AI fees before you set your prices.",
      ],
    },
    {
      kind: "table",
      pill: "Running costs",
      label: "Running costs to budget for.",
      intro: "These come on top of the build and grow with your customers:",
      head: ["Cost", "Price", "When you pay it"],
      rows: [
        ["**Card payments through Stripe**", `2.9% + $0.30 for each US card payment ([Stripe](${STRIPE_PRICING}))`, "On every subscription payment"],
        ["**Hosting and database**", "Varies with usage", "Monthly"],
        ["**Email and notifications**", "Varies with volume", "Monthly"],
        ["**AI models**", "Charged per use", "Monthly, growing with usage"],
      ],
    },
    {
      kind: "list",
      pill: "Spend less",
      label: "How to keep a SaaS MVP's cost down.",
      items: [
        "Start with one type of customer and one core workflow",
        "Launch with one or two plans, billed through Stripe",
        "Use existing services for sign-in, email and hosting",
        "Leave integrations until customers ask for them",
        "Write down the scope before you ask for quotes, so you can compare them fairly",
      ],
    },
    {
      kind: "list",
      label: "Sources",
      items: [
        `Purrweb, [How Much Does It Cost to Build a SaaS Product in 2026?](${PURRWEB_SAAS}), published August 2026`,
        `GoodFirms, [MVP Development Cost: Complete Pricing Guide (2026)](${GOODFIRMS_MVP}), updated September 2026`,
        `Stripe, [Pricing](${STRIPE_PRICING}), checked December 2026`,
      ],
    },
  ],
  faqs: [
    { q: "Is there a SaaS MVP cost calculator I can trust?", a: "Calculators give a rough range at best. A written feature list and a fixed quote are more reliable, because they're based on what you actually need." },
    { q: "Why does a SaaS MVP cost more than a simple app?", a: "Accounts for teams, recurring billing and keeping each customer's data separate all add work that a one-off app doesn't need." },
  ],
};

const card = (g: ContentPage) => ({ title: g.h1, href: g.path, body: g.metaDescription });

// The blog page's cards (GuideHub in GuidePage.tsx): each guide's topic, its cover (a short phrase from its title, or
// the PoC > Prototype > MVP steps) and its icon. The featured guide comes first and has no cover of its own.
export type BlogCover = { word?: string; sub?: string; flow?: string[]; tag?: string; icon: string };
type BlogTopic = { id: string; name: string; label: string; items: { guide: ContentPage; cover: BlogCover }[] };

const featuredGuide = whatIsGuide;

const blogTopicList: BlogTopic[] = [
  {
    id: "basics",
    name: "Basics",
    label: "Understand what to build.",
    items: [
      { guide: vsGuide, cover: { flow: ["PoC", "Prototype", "MVP"], icon: "layers" } },
      { guide: examplesGuide, cover: { word: "8 MVPs", sub: "famous ones and ours", icon: "star" } },
      { guide: benefitsGuide, cover: { word: "8 benefits", sub: "and when an MVP isn't right", icon: "bulb" } },
      { guide: saasGuide, cover: { word: "SaaS", sub: "what to build first", icon: "screen" } },
    ],
  },
  {
    id: "cost",
    name: "Cost",
    label: "Know what it costs.",
    items: [
      { guide: mvpCostGuide, cover: { word: "MVP cost", sub: "market prices, with sources", icon: "dollar" } },
      { guide: appCostGuide, cover: { word: "App cost", sub: "iPhone, Android and web", icon: "phone" } },
      { guide: saasCostGuide, cover: { word: "SaaS cost", sub: "build and running costs", icon: "chart" } },
    ],
  },
  {
    id: "plan",
    name: "Plan and launch",
    label: "Plan your first version.",
    items: [
      { guide: howToGuide, cover: { word: "8 steps", sub: "from problem to launch", icon: "arrow" } },
      { guide: templateGuide, cover: { word: "11 parts", sub: "copy it, no sign-up", tag: "Free template", icon: "doc" } },
      { guide: testingGuide, cover: { word: "Test it", sub: "validate before you scale", icon: "check" } },
      { guide: launchGuide, cover: { word: "Launch", sub: "strategy and checklist", icon: "rocket" } },
    ],
  },
  {
    id: "choose",
    name: "Choose a team",
    label: "Choose who builds it.",
    items: [{ guide: companiesGuide, cover: { word: "12 teams", sub: "compared, with sources", icon: "people" } }],
  },
];

const hub: ContentPage = {
  path: "/blog",
  name: "Blog",
  metaTitle: "MVP Blog: Guides for Founders | Launch First",
  metaDescription: "Plain guides to building an MVP: what it costs, the difference between an MVP, prototype and PoC, and how to plan your first version.",
  pill: "Blog",
  h1: "Guides for founders building an MVP.",
  lead: "Straight answers to the questions founders ask before they build: what it costs, what to build first, and how to launch it.",
  layout: "guide",
  // The featured guide, then one group per topic. Each guide appears once. The page itself draws these as the
  // topic filter and one grid (blogIndex); the blocks keep the plain-text version (lib/ai-text.ts) in step.
  blocks: [
    { kind: "links", id: "featured", label: "New to MVPs? Start here.", items: [card(featuredGuide)] },
    ...blogTopicList.map((t): Block => ({
      kind: "links",
      pill: t.name,
      label: t.label,
      items: t.items.map(({ guide, cover }) => (cover.tag ? { ...card(guide), note: cover.tag } : card(guide))),
    })),
  ],
};

// One line per guide for "Related guides" blocks on other pages
const blurbs: Record<string, string> = {
  "/blog/what-is-an-mvp": "What MVP means in business and software, its types, and a checklist.",
  "/compare/prototype-vs-mvp": "What each one is, what it costs and which to build first.",
  "/pricing/mvp-app-cost": "Market prices for iPhone, Android and web apps, with sources.",
  "/pricing/mvp-cost": "What an MVP costs at each level of complexity, and why.",
  "/blog/mvp-development-process": "The 8 steps from the problem to launch, and how long it takes.",
  "/blog/mvp-examples": "Zappos, Dropbox, Airbnb and five MVPs we built.",
  "/blog/mvp-template": "A free template to plan your first version's features.",
  "/blog/best-mvp-development-companies": "12 MVP companies compared on price, timeline and guarantees.",
  "/blog/mvp-testing": "How to test and validate an MVP, with methods and what to measure.",
  "/blog/saas-mvp": "What a SaaS MVP needs, what to leave out and the tech stack.",
  "/blog/mvp-launch": "A launch strategy and checklist for your first version.",
  "/blog/benefits-of-mvp": "8 advantages of an MVP, and when it isn't the right choice.",
  "/pricing/saas-mvp-cost": "What a SaaS MVP costs, with sources, and what drives the price.",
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

export const guides: ContentPage[] = [hub, whatIsGuide, vsGuide, appCostGuide, mvpCostGuide, howToGuide, examplesGuide, templateGuide, companiesGuide, testingGuide, saasGuide, launchGuide, benefitsGuide, saasCostGuide];

/** The blog page's data: the featured guide, the topics with their counts, and every other guide as a card. */
export const blogIndex = () => ({
  featured: { guide: featuredGuide, topic: blogTopicList[0], body: blurbs[featuredGuide.path] },
  topics: blogTopicList.map((t) => ({ id: t.id, name: t.name, count: t.items.length + (t.id === "basics" ? 1 : 0) })),
  cards: blogTopicList.flatMap((t) => t.items.map(({ guide, cover }) => ({ guide, cover, topic: t, body: blurbs[guide.path] }))),
});

/** A guide's cover for the top of its own page: the same cover as its card on /blog. */
export const blogCoverFor = (path: string) => {
  if (path === featuredGuide.path) return { featured: true as const, topic: blogTopicList[0].id };
  for (const t of blogTopicList) {
    const item = t.items.find((i) => i.guide.path === path);
    if (item) return { featured: false as const, topic: t.id, cover: item.cover };
  }
  return undefined;
};
