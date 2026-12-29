import { NextResponse, type NextRequest } from "next/server";

// Same link, two versions: when a person asks ChatGPT, Claude or Perplexity something and the tool opens one of our
// pages, it gets the plain-text version (/ai/...). Everyone else gets the normal page: people, Google, and the
// crawlers that build search indexes. Both versions come from the same content. Set AI_VERSION=off to turn it off.

// Opened because a person asked an AI tool a question.
const AI_USER = /ChatGPT-User|Claude-User|Perplexity-User/i;
// Building a search index or training data.
const AI_CRAWLER = /OAI-SearchBot|GPTBot|Claude-SearchBot|ClaudeBot|PerplexityBot/i;
// No text version: AI tools read the normal page or file.
const NORMAL_ONLY = /^\/(terms|privacy|ai|mvp|thank-you|booked)(\/|$)|\.[a-z0-9]+$/i;

export function middleware(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const bot = ua.match(AI_USER)?.[0] ?? ua.match(AI_CRAWLER)?.[0];
  if (!bot) return NextResponse.next();

  const path = request.nextUrl.pathname;
  const text = AI_USER.test(ua) && process.env.AI_VERSION !== "off" && !NORMAL_ONLY.test(path);
  // Shows up in Vercel logs. User agents can be faked, so treat this as an estimate.
  console.log(JSON.stringify({ event: "ai_visit", bot, path, version: text ? "text" : "normal" }));
  if (!text) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = path === "/" ? "/ai" : `/ai${path}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "User-Agent");
  return res;
}

export const config = {
  matcher: ["/((?!_next/|api/|images/|fonts/|videos/|captions/|favicon.ico).*)"],
};
