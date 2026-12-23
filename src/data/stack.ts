// The tech stack section (components/TechStack.tsx): every kind of stack we build with, grouped.
// Owner, 23 Dec 2026: "all types of stacks". Our case studies (data/cases.ts) show React Native, React, TypeScript,
// Vue, Laravel, Node.js, Python, MySQL, Stripe, TensorFlow, Claude and Gemini in use.
export const stackGroups: { title: string; icon: "building" | "phone" | "key" | "grid" | "sparkles" | "wallet"; items: string[] }[] = [
  { title: "Web apps", icon: "building", items: ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"] },
  { title: "Mobile apps", icon: "phone", items: ["React Native", "Flutter", "Swift (iOS)", "Kotlin (Android)", "Expo"] },
  { title: "Backend and APIs", icon: "key", items: ["Node.js", "Laravel (PHP)", "Python", "Django", "REST and GraphQL"] },
  { title: "Databases", icon: "grid", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"] },
  { title: "AI", icon: "sparkles", items: ["OpenAI", "Claude", "Gemini", "TensorFlow", "LangChain"] },
  { title: "Payments and cloud", icon: "wallet", items: ["Stripe", "AWS", "Google Cloud", "Vercel", "Docker"] },
];
