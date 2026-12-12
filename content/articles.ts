export type Article = { title: string; summary: string; body: string };
// Body: blocks split by blank lines; "## " starts a heading; lines of "- " form a list.
export const posts: Record<string, Article> = {
  "what-is-an-ai-sales-scout": { title: "What is an AI sales scout?", summary: "Where software helps in prospecting, and where a person still has to decide.", body: `A sales scout does the preparation: who to contact, why now, and what to say first. It is useful because preparation is the part that gets skipped when the week fills up.

## What it can do well
- Summarise what you already know about an account
- Rank a list against a written customer profile
- Produce a first draft you can edit

## What it should not do
It should not invent facts about a prospect, promise things your product cannot do, or decide on its own who gets contacted. Those are judgement calls with legal and reputational weight.

The practical test: would you be comfortable if the recipient saw how the message was produced?` },
  "cold-email-first-line": { title: "A first-line checklist for cold email", summary: "Five checks before anything leaves your outbox.", body: `The first line decides whether the second is read.

## Five checks
- Is it about them rather than you?
- Is it something you actually know, not something you guessed?
- Could it be sent to fifty other people unchanged? If so, rewrite it.
- Is it under twenty words?
- Does it lead naturally to your one question?

## End with a small ask
Asking whether a problem is on their list is easier to answer than asking for thirty minutes.` },
  "qualifying-website-visitors": { title: "Qualifying visitors without interrogating them", summary: "Turn a form's worth of questions into a short conversation.", body: `People arrive with a question. Answer it first.

## Ask only what changes the next step
If team size decides who takes the call, ask it. If it changes nothing, leave it out.

## Offer value before contact details
A visitor who has had a straight answer is far more willing to say who they are. Say plainly what you will do with their email.` },
  "reviving-quiet-deals": { title: "How to reopen a deal that went quiet", summary: "Lead with what changed, not with 'just checking in'.", body: `"Just checking in" gives the reader nothing to respond to.

## Find the change
- You shipped the missing feature
- Their team grew
- A deadline they mentioned is close

## Acknowledge the history
Name the reason it stalled, say what is different, and make it easy to say no. A clear no frees you to spend time elsewhere.` },
};

export const legal: Record<string, Article> = {
  terms: { title: "Terms of use", summary: "Template pending legal review.", body: `By creating a workspace you agree to use ClientScout lawfully.

## Your responsibilities
- You have the right to process the contact data you upload
- You follow marketing, privacy and telephone rules that apply to you and your recipients
- You review AI output before relying on it

## The service
The service is provided as available. AI output can be inaccurate. Paid plans are activated after payment is confirmed. We may suspend accounts used for abuse or unlawful messaging.` },
  privacy: { title: "Privacy policy", summary: "Template pending legal review.", body: `## What we collect
Account details, the business data you add, usage counts, website chat and page view data for sites where you install our script, and messages sent through contact or demo forms.

## Who processes it
- Supabase: database, authentication and file storage
- Google (Gemini API): text submitted to AI features
- Hostinger: application hosting

## Your choices
You can export leads, delete records and ask us to delete your account.` },
  dpa: { title: "Data processing", summary: "Summary only; a signed agreement is not yet available.", body: `For contact data you upload, you are the controller and ClientScout processes it on your instructions.

If your organisation needs a signed data processing agreement or transfer clauses, contact us before uploading personal data.` },
  cookies: { title: "Cookies", summary: "What the site stores.", body: `We use strictly necessary cookies to keep you signed in. We do not set advertising cookies.

The optional visitor script you install on your own site stores a random ID in local storage. Mention it in your own privacy notice.` },
};
