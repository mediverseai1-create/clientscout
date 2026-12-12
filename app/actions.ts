"use server";
import { z } from "zod";
import { admin } from "@/lib/supabase/server";
const schema = z.object({ kind: z.enum(["contact", "demo"]), name: z.string().trim().min(1).max(120), email: z.email(), company: z.string().max(120), message: z.string().max(2000) });
export async function submitInquiry(_: unknown, form: FormData): Promise<{ ok?: boolean; error?: string }> {
  if (form.get("hp")) return { ok: true };
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "Please check your details and try again." };
  const db = admin();
  if (!db) return { error: "This form is not connected yet, so your message was not saved." };
  const { error } = await db.from("inquiries").insert(parsed.data);
  return error ? { error: "Something went wrong. Please try again." } : { ok: true };
}
