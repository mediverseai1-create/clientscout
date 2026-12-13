import { NextResponse, type NextRequest } from "next/server";
import { server } from "@/lib/supabase/server";
import { siteBase } from "@/lib/site";
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code"), next = req.nextUrl.searchParams.get("next") ?? "/app";
  const safe = next === "/reset-password" || next.startsWith("/checkout?plan=") ? next : "/app";
  const db = await server();
  const ok = code && db && !(await db.auth.exchangeCodeForSession(code)).error;
  return NextResponse.redirect(new URL(ok ? safe : "/login", siteBase(req)));
}
