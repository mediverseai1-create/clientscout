// Next.js 16 name for middleware: refreshes the Supabase session and guards /app.
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let res = NextResponse.next({ request: req });
  const toLogin = () => NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(req.nextUrl.pathname)}`, req.url));
  const guarded = req.nextUrl.pathname.startsWith("/app");
  if (!url || !key) return guarded ? toLogin() : res;
  const db = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach((c) => req.cookies.set(c.name, c.value));
        res = NextResponse.next({ request: req });
        list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  const { data: { user } } = await db.auth.getUser();
  return guarded && !user ? toLogin() : res;
}
export const config = { matcher: ["/app/:path*", "/login", "/signup", "/reset-password", "/checkout"] };
