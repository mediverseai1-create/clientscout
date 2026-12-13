import { NextResponse, type NextRequest } from "next/server";
import { server } from "@/lib/supabase/server";
import { payLinks, type PlanKey } from "@/lib/plans";
import { siteBase } from "@/lib/site";

// Signed-in users go to Stripe with their workspace ID attached; others create an account first.
export async function GET(req: NextRequest) {
  const base = siteBase(req), plan = req.nextUrl.searchParams.get("plan") as PlanKey;
  const link = payLinks[plan];
  if (!link) return NextResponse.redirect(new URL("/pricing", base));
  const db = await server();
  const user = db && (await db.auth.getUser()).data.user;
  if (!db || !user) return NextResponse.redirect(new URL(`/signup?next=${encodeURIComponent(`/checkout?plan=${plan}`)}`, base));
  const { data: org } = await db.from("organizations").select("id").limit(1).single();
  const url = new URL(link);
  if (org) url.searchParams.set("client_reference_id", org.id);
  if (user.email) url.searchParams.set("prefilled_email", user.email);
  return NextResponse.redirect(url);
}
