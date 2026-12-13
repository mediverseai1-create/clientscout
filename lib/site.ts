import type { NextRequest } from "next/server";
/** Public origin for redirects. Never returns localhost when the request came in on a real domain. */
export function siteBase(req: NextRequest) {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || req.nextUrl.host;
  const local = /^(localhost|127\.0\.0\.1)(:|$)/;
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured && !local.test(new URL(configured).host)) return configured;
  return `${local.test(host) ? "http" : "https"}://${host}`;
}
