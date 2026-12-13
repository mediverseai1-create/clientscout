// Credit limits must match consume_ai_credit() in supabase/schema.sql.
export const plans = {
  free: { name: "Free", credits: 50 }, outbound: { name: "Outbound Scout", credits: 2000 },
  inbound: { name: "Inbound Scout", credits: 2000 }, bundle: { name: "Outbound + Inbound", credits: 5000 },
} as const;
export type PlanKey = keyof typeof plans;
export const payLinks: Partial<Record<PlanKey, string | undefined>> = {
  outbound: process.env.NEXT_PUBLIC_PAY_LINK_OUTBOUND,
  bundle: process.env.NEXT_PUBLIC_PAY_LINK_BUNDLE,
  inbound: process.env.NEXT_PUBLIC_PAY_LINK_INBOUND,
};
// Monthly prices in USD. They must match the amounts set on the Stripe payment links.
export const prices = { inbound: 47, outbound: 57, bundle: 97 } as const;
export const offers = [
  { key: "outbound" as const, who: ["nova"] as const, title: "Outbound Scout", text: "AI analysis, scoring and drafting for every outbound motion.", head: "What Nova does:", points: ["Scores leads with reasons", "Plans multi-step campaigns", "Drafts email and LinkedIn messages", "Suggests replies", "Writes call talking points"] },
  { key: "bundle" as const, who: ["nova", "miles"] as const, title: "Outbound + Inbound", text: "The full engine: outbound and inbound on one intelligence layer.", head: "Together:", points: ["Miles answers website visitors", "Chats become lead records", "Nova drafts the follow-up", "Shared knowledge base", "Highest AI credit limit"] },
  { key: "inbound" as const, who: ["miles"] as const, title: "Inbound Scout", text: "AI that converts website demand into qualified pipeline.", head: "What Miles does:", points: ["Answers from your knowledge", "Qualifies against your rules", "Captures contact details", "Shares your booking link", "Works around the clock"] },
];
