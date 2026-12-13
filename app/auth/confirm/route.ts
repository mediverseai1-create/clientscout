// Target of the branded email templates. Works even if the link is opened on another device.
import { NextResponse, type NextRequest } from "next/server";
import { server } from "@/lib/supabase/server";
import { siteBase } from "@/lib/site";
export async function GET(req: NextRequest) {
  const token_hash = req.nextUrl.searchParams.get("token_hash"), type = req.nextUrl.searchParams.get("type");
  const db = await server();
  const ok = db && token_hash && (type === "signup" || type === "recovery" || type === "email")
    && !(await db.auth.verifyOtp({ type, token_hash })).error;
  return NextResponse.redirect(new URL(ok ? (type === "recovery" ? "/reset-password" : "/app") : "/login", siteBase(req)));
}
