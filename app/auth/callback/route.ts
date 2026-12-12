import { NextResponse, type NextRequest } from "next/server";
import { server } from "@/lib/supabase/server";
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code"), next = req.nextUrl.searchParams.get("next") ?? "/app";
  const safe = next === "/reset-password" ? next : "/app";
  // Behind a hosting proxy the request origin can be internal, so prefer the configured site URL.
  const base = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const db = await server();
  const ok = code && db && !(await db.auth.exchangeCodeForSession(code)).error;
  return NextResponse.redirect(new URL(ok ? safe : "/login", base));
}
