// Crawls a running site: broken links, banned characters and phrases, button labels, phone/tablet/desktop overflow is checked in the browser.
const BASE = process.argv[2] || "http://localhost:3000";
const banned = [
  ["emoji or symbol", /\p{Extended_Pictographic}|[☀-➿⬀-⯿]/u],
  ["long dash", /[–—]/],
  ["placeholder or developer text", /lorem|coming soon|\bTODO\b|not (yet )?(connected|configured|available)|pending legal/i],
  ["casual or consumer phrase", /\bfor you\b|your life|\bpersonal\b|helps you|simple tool|easy way|revolutioni|game.chang|cutting.edge/i],
  ["forbidden CTA", /get started|get a demo|request (a )?demo|contact sales|talk to sales|learn more|submit request/i],
];
import { readFileSync } from "node:fs";
// Header menus render on click, so read their links from the source.
const menuLinks = [...readFileSync(new URL("../content/nav.ts", import.meta.url), "utf8").matchAll(/"(\/[a-z][^"#]*)(?:#[^"]*)?"/g)].map((m) => m[1]);
const seen = new Set(), queue = ["/", "/login", "/signup", "/forgot-password", "/reset-password", ...menuLinks], problems = [], buttons = new Map();
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(BASE + path);
  if (!res.ok) { problems.push(`${path}: HTTP ${res.status}`); continue; }
  if (!res.headers.get("content-type")?.includes("html")) continue;
  const html = await res.text();
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"]*)"/g)) {
    const clean = href.replace(/&amp;/g, "&").split("#")[0];
    if (!clean.startsWith("/checkout")) queue.push(clean.split("?")[0]);
  }
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const text = body.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ");
  for (const [name, re] of banned) { const m = text.replace(/\u00a9/g, "(c)").match(re); if (m) problems.push(`${path}: ${name}: "${text.slice(Math.max(0, m.index - 40), m.index + 60)}"`); }
  for (const [, inner] of body.matchAll(/<(?:a|button)\b[^>]*class="btn [^"]*"[^>]*>([\s\S]*?)<\/(?:a|button)>/g)) {
    const label = inner.replace(/<[^>]+>/g, "").trim();
    buttons.set(label, (buttons.get(label) || 0) + 1);
  }
}
console.log(`${seen.size} pages crawled`);
console.log("button labels:", [...buttons].map(([l, n]) => `${l} (${n})`).join(", "));
console.log(problems.length ? problems.join("\n") : "no problems found");
console.log("paths:", [...seen].join(" "));
