type Pair = [string, string];
export type Page = {
  kicker: string; title: string; lead: string; who?: "nova" | "miles"; meta: string;
  panel: [string, string, string][];
  trio: { title: string; sub: string; items: Pair[] };
  steps: { title: string; sub: string; items: Pair[] };
  compare?: { title: string; them: string[]; us: string[] };
  rows: { id?: string; title: string; text: string; points: string[] }[];
  faq: Pair[];
  cta: string;
};

const approve: Pair = ["Does anything send without approval?", "No. The AI prepares drafts, your team approves and sends from company accounts, and the platform records the result."];
const verify: Pair = ["Can I trust the AI research?", "Treat it as a starting point. The model works from what you give it and may be wrong, so suggestions are yours to check."];

export const pages: Record<string, Page> = {
  "outbound-scout": {
    kicker: "Outbound Scout", who: "nova", meta: "Meet Nova",
    title: "Nova: the AI engine for outbound revenue",
    lead: "Nova analyzes accounts against your ideal customer, predicts fit, plans the sequence and drafts each message. Your team holds approval.",
    panel: [["Fit score", "Against your ideal customer", "86"], ["Sequence", "Email, LinkedIn, call", "3 STEPS"], ["Draft", "Waiting for your approval", "REVIEW"]],
    trio: { title: "How Nova runs a campaign", sub: "Three stages, each visible and editable.", items: [["Build on a clear profile", "Describe who you help and why they buy. Scores and drafts refer back to that description."], ["Write like a person", "Short messages that use the lead's notes, role and company instead of a mail-merge template."], ["Keep the thread going", "Log replies, get a suggested response and move the lead to its next stage."]] },
    steps: { title: "From a list to a conversation", sub: "What a working week looks like.", items: [["Add leads", "Import a CSV or enter them one at a time."], ["Score them", "Nova explains why each one does or does not fit."], ["Launch a play", "Generate a sequence and draft messages per lead."], ["Handle replies", "Paste in the reply and get a next-step suggestion."]] },
    compare: { title: "Same few templates, flat pipeline?", them: ["One message for every contact", "Follow-ups kept in someone's head", "Research in ten browser tabs", "No record of why a lead was chosen"], us: ["A draft per lead, based on its notes", "Sequence steps stored with the campaign", "Context on the lead record", "A score with a written reason"] },
    rows: [{ title: "Automated where it helps", text: "Scoring, research notes, sequence outlines and first drafts take seconds rather than an afternoon.", points: ["Lead scoring with reasons", "Sequence generation", "Reply suggestions"] }, { title: "Adjustable where it matters", text: "Set the tone, edit any draft and mark contacts as do-not-contact so they are not drafted again.", points: ["Tone of voice setting", "Editable drafts", "Do-not-contact status"] }],
    faq: [approve, verify, ["Where do the leads come from?", "They come from your business: CRM exports, event lists or direct entry."]],
    cta: "Turn the account list into pipeline",
  },
  "inbound-scout": {
    kicker: "Inbound Scout", who: "miles", meta: "Meet Miles",
    title: "Convert website demand into qualified pipeline",
    lead: "One script deploys Miles. He answers buyers from company knowledge, decides who qualifies and delivers every transcript to sales.",
    panel: [["Question", "Do you offer onboarding?", "NEW"], ["Answer", "Drawn from your notes", "SENT"], ["Qualification", "Meets your rules", "YES"]],
    trio: { title: "Answer. Qualify. Book.", sub: "The three outcomes of a strong first contact.", items: [["Answers from your knowledge", "Replies draw on the documents you add, and Miles is told to say when he does not know."], ["Qualifies as he talks", "Your rules become natural questions instead of a long form."], ["Offers the next step", "Qualified visitors are offered your booking link."]] },
    steps: { title: "Set up in one sitting", sub: "Live without a development project.", items: [["Add knowledge", "Paste product notes or upload text files."], ["Write rules", "Say what makes a lead worth a meeting."], ["Paste the script", "One line on your website."], ["Review chats", "Read transcripts and follow up."]] },
    rows: [{ id: "qualify", title: "Qualification you control", text: "Describe a good fit in your own words. Miles asks for what is missing and flags the conversation when it matches.", points: ["Plain-language rules", "Contact capture", "Qualified flag"] }, { id: "handoff", title: "Let Miles start, step in when it counts", text: "Every conversation lands in your workspace with the visitor's details and a short summary, ready for a person to take over.", points: ["Full transcript", "Summary", "Lead created from chat"] }],
    faq: [["Does Miles use video or voice?", "Miles operates as a text chat agent."], ["Can he identify anonymous visitors?", "No. Page views are stored under a random ID, and a name or email is known only if the visitor provides it."], verify],
    cta: "Capture demand at every hour",
  },
  "lead-database": {
    kicker: "Lead workspace", meta: "Lead workspace", title: "One pipeline record your revenue team can trust",
    lead: "Import, search, filter and score the people you want to reach, and keep the history beside each name.",
    panel: [["Priya Nair", "VP Sales · Acme", "82"], ["Sam Cole", "Ops lead · Birch", "74"], ["Lee Ortiz", "Founder · Cove", "68"]],
    trio: { title: "More than a spreadsheet", sub: "Records that stay useful after the first email.", items: [["Import quickly", "Upload a CSV with names, emails, titles and companies."], ["Filter precisely", "Search any field and narrow by stage."], ["Export any time", "Take your data with you as CSV."]] },
    steps: { title: "Getting your list in shape", sub: "Four short steps.", items: [["Export", "Pull a CSV from your current tool."], ["Import", "Upload it to ClientScout."], ["Score", "Let Nova rank fit."], ["Act", "Draft outreach from the record."]] },
    rows: [{ title: "Context on every contact", text: "Notes, signals, score reasoning and messages live together.", points: ["Notes and source", "Pipeline stage", "Message history"] }, { title: "Bring your own data", text: "Use lists you are entitled to use. You stay responsible for consent and local marketing law.", points: ["CRM exports", "Event lists", "Referrals"] }],
    faq: [["Do you provide contacts?", "Contacts come from your CRM exports, event lists and referrals. The AI analyzes and prioritizes them."], ["Is there an import limit?", "Up to 1,000 rows per import. Run several imports for larger lists."], approve],
    cta: "Put your pipeline to work",
  },
  "local-leads": {
    kicker: "Local prospects", meta: "Local prospects", title: "Own your local market with AI-ranked outreach",
    lead: "Track local firms with location, website and call notes so every message stays relevant.",
    panel: [["Harbour Dental", "Bristol · website added", "NEW"], ["Oak & Co", "Bath · called twice", "WARM"], ["Field Gym", "Wells · meeting set", "BOOKED"]],
    trio: { title: "Made for local selling", sub: "Calls and follow-ups in one place.", items: [["Location on record", "Search by town or area."], ["Talking points", "Prepare for a call in seconds."], ["Call outcomes", "Know who to ring back."]] },
    steps: { title: "A disciplined local motion", sub: "Repeat weekly.", items: [["List", "Add businesses in your patch."], ["Research", "Note what you see on their site."], ["Call", "Use the call desk."], ["Follow up", "Send the drafted email."]] },
    rows: [{ title: "Relevance beats volume", text: "A message that mentions the right street or service gets read.", points: ["Location-aware drafts", "Website notes", "Call log"] }],
    faq: [["Do you scrape map listings?", "Businesses enter through CSV import or direct entry."], approve, verify], cta: "Start with twenty local accounts",
  },
  enrichment: {
    kicker: "Enrichment", meta: "Lead enrichment", title: "Turn a thin record into a useful brief",
    lead: "From role, company and notes, Nova suggests likely priorities, talking points and an opening line, saved to the lead for your team to verify.",
    panel: [["Likely priority", "Hiring and ramp time", "CHECK"], ["Talking point", "New regional team", "CHECK"], ["Opener", "One sentence, specific", "DRAFT"]],
    trio: { title: "What a brief contains", sub: "Suggestions, never presented as verified facts.", items: [["Priorities", "What someone in that role usually cares about."], ["Angles", "Ways your offer may help."], ["Questions", "What to confirm on a call."]] },
    steps: { title: "How it works", sub: "One click per lead.", items: [["Open a lead", "Check what is known."], ["Research", "Ask Nova for a brief."], ["Edit", "Correct anything wrong."], ["Draft", "Write from the brief."]] },
    rows: [{ title: "Honest about its sources", text: "Nova does not browse the web or buy data. It reasons from your record and your knowledge base.", points: ["No fabricated emails", "No invented phone numbers", "Saved to the lead"] }],
    faq: [["Does it find email addresses?", "Contact details come from your records. The AI never fabricates them."], verify, ["Does research use credits?", "Yes, each AI action uses one credit."]], cta: "Put account intelligence behind every message",
  },
  signals: {
    kicker: "Signals", meta: "Buying signals", title: "Write when there is a reason to",
    lead: "Record job moves, hiring, funding or website interest on a lead, and let the draft speak to that moment.",
    panel: [["Job change", "Logged today", "NEW"], ["Pricing viewed", "Your site", "HOT"], ["Hiring", "Noted from their careers page", "NEW"]],
    trio: { title: "Signals worth acting on", sub: "Your team records the signal; the AI turns it into an action.", items: [["People moves", "A new leader often reviews tools."], ["Company growth", "Hiring and funding change priorities."], ["Interest", "Repeat page views deserve a follow-up."]] },
    steps: { title: "From trigger to draft", sub: "Fast and deliberate.", items: [["Spot", "See something relevant."], ["Note", "Add it to the lead."], ["Draft", "Generate a message about it."], ["Send", "From your own account."]] },
    rows: [{ title: "Website interest built in", text: "The tracking script shows which pages get attention on your own site.", points: ["Page and referrer", "Random visitor ID", "CSV export"] }],
    faq: [["Do you monitor the web for me?", "Signals come from your team's observations and your website activity."], approve, verify], cta: "Act while the buying window is open",
  },
  "website-visitors": {
    kicker: "Website visitors", meta: "Website visitors", title: "See which pages are earning attention",
    lead: "A lightweight script logs page views on your site so you know what people read before they ask.",
    panel: [["/pricing", "Visitor 4f2a", "3"], ["/integrations", "Visitor 91bc", "2"], ["/about", "Visitor c07d", "1"]],
    trio: { title: "Useful, and respectful", sub: "No guessing who anonymous people are.", items: [["Page views", "Path, referrer and time."], ["Chat alongside", "Transcripts when visitors talk."], ["Your consent banner", "Load the script according to your privacy rules."]] },
    steps: { title: "From page view to follow-up", sub: "Four steps.", items: [["Install", "Paste the script."], ["Watch", "Review visits."], ["Chat", "Miles answers questions."], ["Follow up", "Work the leads who share details."]] },
    rows: [{ title: "No tracking cookies", text: "The script keeps a random ID in the browser's local storage.", points: ["No fingerprinting", "No ad networks", "Delete any time"] }],
    faq: [["Will I see names?", "Only when a visitor gives one in chat."], ["Do I need consent?", "It depends where you and your visitors are. Check your obligations."], verify], cta: "Turn visitor interest into sales intelligence",
  },
  campaigns: {
    kicker: "Campaigns", meta: "Campaigns and plays", title: "Pick the play, then let Nova draft it",
    lead: "Choose a motion, state the goal, and get an editable multi-step sequence with a draft for each lead.",
    panel: [["Cold outbound", "3 steps", "ACTIVE"], ["Closed-lost", "4 steps", "DRAFT"], ["Upsell", "2 steps", "PAUSED"]],
    trio: { title: "Every play in one place", sub: "Start from a familiar shape.", items: [["Cold outbound", "Introduce yourself with a relevant angle."], ["Local business outbound", "Short, local outreach."], ["Pre-event outreach", "Arrange to meet before you arrive."], ["Event follow-up", "Write while the conversation is fresh."], ["Form-fill follow-up", "Reply to interest quickly."], ["CRM reactivation", "Reopen quiet opportunities."], ["Closed-lost follow-up", "Return when the blocker is gone."], ["Upsell and cross-sell", "Offer the next useful thing."], ["Customer onboarding", "Welcome and guide new accounts."]] },
    steps: { title: "Launching a campaign", sub: "Four steps.", items: [["Choose", "Select a play and goal."], ["Generate", "Get the sequence."], ["Draft", "One message per lead."], ["Track", "Mark sent and replied."]] },
    rows: [{ title: "One record of the work", text: "Each draft is tied to its lead and campaign, so results are counted from what actually happened.", points: ["Draft, approved, sent", "Replies logged", "Per-campaign counts"] }],
    faq: [approve, ["Can I edit sequences?", "You can regenerate a sequence and edit each draft."], verify], cta: "Run your next play this week",
  },
  "ad-studio": {
    kicker: "Ad copy studio", meta: "Ad copy studio", title: "Ad copy that matches the outbound message",
    lead: "Describe the audience and get headline and body variations drawn from your knowledge base.",
    panel: [["Variation A", "Outcome-led", "SAVED"], ["Variation B", "Problem-led", "SAVED"], ["Variation C", "Question-led", "SAVED"]],
    trio: { title: "Consistent across channels", sub: "Copy only: you run the ads.", items: [["Audience first", "Say who should see it."], ["Three variations", "Test different angles."], ["Copy and paste", "Into any ad manager."]] },
    steps: { title: "Four steps", sub: "From idea to live ad.", items: [["Describe", "The audience."], ["Generate", "Variations."], ["Choose", "The strongest options."], ["Publish", "In your ad account."]] },
    rows: [{ title: "Surround the account", text: "Use the same angle in the inbox and the feed.", points: ["Saved history", "Retire weak variations", "Same tone setting"] }],
    faq: [["Does ClientScout buy ads?", "The studio writes the copy. Your team runs it on your ad platforms."], verify, ["Do variations use credits?", "One credit per generation."]], cta: "Put your next campaign in market faster",
  },
  "call-desk": {
    kicker: "Call desk", meta: "Call desk", title: "AI call briefs that raise every conversation",
    lead: "Queue calls, get talking points before you dial, and log the outcome when you hang up.",
    panel: [["Priya Nair", "Talking points ready", "QUEUED"], ["Sam Cole", "Voicemail", "LOGGED"], ["Lee Ortiz", "Meeting agreed", "BOOKED"]],
    trio: { title: "Before, during, after", sub: "You make the calls on your own phone.", items: [["Before", "A short brief from your knowledge."], ["During", "Tap the number to dial on your device."], ["After", "Outcome, duration and notes."]] },
    steps: { title: "A call block", sub: "Four steps.", items: [["Queue", "Add who to ring."], ["Prepare", "Generate talking points."], ["Dial", "From your phone."], ["Log", "Record what happened."]] },
    rows: [{ title: "Calls sit in the plan", text: "Call steps appear beside email steps in a campaign sequence.", points: ["Click-to-call links", "Outcome tracking", "CSV export"] }],
    faq: [["Is this a power or parallel dialer?", "The call desk prepares and records calls. Dialing runs on your business phone system."], ["Are calls recorded?", "No."], verify], cta: "Raise the value of every call",
  },
  meetings: {
    kicker: "Meeting booking", meta: "Meetings", title: "Convert replies into meetings without scheduling drag",
    lead: "Share your booking link in drafts and chat, then track every meeting and its outcome.",
    panel: [["Discovery", "Mon 09:00", "SET"], ["Demo", "Wed 14:00", "SET"], ["Review", "Fri 11:00", "HELD"]],
    trio: { title: "Never lose the next step", sub: "Every commitment tracked.", items: [["Your booking link", "Use the scheduler you already have."], ["Meeting log", "Time, attendee and notes."], ["Outcomes", "Held, no-show or cancelled."]] },
    steps: { title: "From interest to meeting", sub: "Four steps.", items: [["Reply", "Interest arrives."], ["Suggest", "Nova drafts an answer with your link."], ["Book", "They choose a time."], ["Record", "Log it and prepare."]] },
    rows: [{ title: "Prepared reps", text: "Read the lead record before the meeting and see the whole thread.", points: ["Upcoming list", "Notes", "CSV export"] }],
    faq: [["Does it sync with my calendar?", "Meetings are recorded in ClientScout and exportable as CSV."], approve, verify], cta: "Build a calendar of qualified meetings",
  },
  "cold-outbound": {
    kicker: "Cold outbound", who: "nova", meta: "Cold outbound", title: "Cold outbound engineered for relevance", lead: "A relevant reason, a short message and a polite follow-up, prepared for every lead on your list.",
    panel: [["Angle", "Matched to role", "SET"], ["Draft", "Under 120 words", "REVIEW"], ["Follow-up", "Day 4", "QUEUED"]],
    trio: { title: "What makes it work", sub: "Three habits.", items: [["Relevance", "Only contact people who fit."], ["Brevity", "Say one thing clearly."], ["Respect", "Offer a clear opt-out and honor it."]] },
    steps: { title: "Your first campaign", sub: "Four steps.", items: [["Define", "Your ideal customer."], ["Import", "A focused list."], ["Draft", "Review each message."], ["Learn", "Watch replies."]] },
    rows: [{ title: "Stay deliverable", text: "Send sensible volumes from your own mailbox and follow the law where your recipients are.", points: ["Small batches", "Clear identity", "Opt-outs respected"] }],
    faq: [approve, ["Do you warm up mailboxes?", "Sending runs through your company mailboxes and their deliverability settings."], verify], cta: "Open new revenue conversations",
  },
  "crm-reactivation": {
    kicker: "CRM reactivation", who: "nova", meta: "CRM reactivation", title: "Recover revenue already sitting in your CRM", lead: "Import closed-lost and unworked contacts, note what changed, and reopen the conversation.",
    panel: [["Closed-lost", "Reason: missing feature", "FIXED"], ["Unworked", "Never contacted", "NEW"], ["Churned", "Left last year", "CHECK"]],
    trio: { title: "Who to revisit first", sub: "Start where the odds are best.", items: [["Closed-lost deals", "Especially where the blocker is gone."], ["Stalled pipeline", "Offer a smaller next step."], ["Unworked leads", "Paid for and forgotten."]] },
    steps: { title: "Within an afternoon", sub: "Four steps.", items: [["Export", "From your CRM."], ["Import", "Into ClientScout."], ["Segment", "By what changed."], ["Draft", "Messages that acknowledge history."]] },
    rows: [{ title: "Context first", text: "Put the old objection in the lead notes so the draft addresses it honestly.", points: ["Notes drive drafts", "Stage tracking", "Export back"] }],
    faq: [["Is there a live CRM sync?", "Data moves by CSV import and export, compatible with any CRM."], approve, verify], cta: "Reopen the pipeline",
  },
  expansion: {
    kicker: "Cross-sell & upsell", who: "nova", meta: "Expansion", title: "Expand revenue from the accounts you already hold", lead: "List your accounts, note what else would help them, and draft outreach in your own voice.",
    panel: [["Acme", "Ready for more seats", "HIGH"], ["Birch", "Fits add-on", "MED"], ["Cove", "Renewal soon", "PLAN"]],
    trio: { title: "Grow without guesswork", sub: "Three moves.", items: [["Pick targets", "Customers with a clear reason."], ["Tailor", "Reference how they use you today."], ["Time it", "Ahead of renewal."]] },
    steps: { title: "Expansion play", sub: "Four steps.", items: [["Choose", "Accounts."], ["Describe", "The offer."], ["Draft", "Messages."], ["Meet", "And agree next steps."]] },
    rows: [{ title: "Written with account context", text: "Keep usage notes on the record and the draft will use them.", points: ["Your tone", "Upsell play", "Meeting log"] }],
    faq: [approve, verify, ["Can I separate customers from prospects?", "Yes, use the source field and stages."]], cta: "Protect and grow account revenue",
  },
  outreach: {
    kicker: "Outreach automation", who: "nova", meta: "Outreach automation", title: "Cut the cost of every outbound action", lead: "Research, sequence, draft and record in one place, with a person approving the output.",
    panel: [["Research", "Saved to lead", "DONE"], ["Draft", "Ready", "REVIEW"], ["Report", "Counts update", "LIVE"]],
    trio: { title: "Autopilot or hands-on?", sub: "Your team keeps command.", items: [["Prepared by AI", "Scores, briefs and drafts."], ["Approved by your team", "Approval and sending."], ["Measured honestly", "From your own records."]] },
    steps: { title: "A weekly rhythm", sub: "Consistent and measurable.", items: [["Monday", "Score new leads."], ["Tuesday", "Approve drafts."], ["Daily", "Handle replies."], ["Friday", "Review analytics."]] },
    rows: [{ title: "Four outbound motions", text: "Cold, signal-led, reactivation and expansion share the same tools.", points: ["Reusable knowledge", "Shared lead records", "One analytics view"] }],
    faq: [approve, verify, ["Is there an API?", "ClientScout connects through CSV and the website script."]], cta: "Make follow-up a system",
  },
};

const solution = (size: string, title: string, lead: string, items: Pair[]): Page => ({
  kicker: size, meta: size, title, lead, who: "nova",
  panel: [["Workspace", "Your own data", "PRIVATE"], ["Nova", "Drafts and scores", "ON"], ["Miles", "Website chat", "ON"]],
  trio: { title: "What you get", sub: "Shaped around your stage.", items },
  steps: { title: "Getting started", sub: "Four steps.", items: [["Create", "Your workspace."], ["Teach", "Add knowledge and rules."], ["Load", "Import leads."], ["Run", "Start one campaign."]] },
  rows: [{ title: "Fits beside what you use", text: "CSV in and out, your own inbox, your own calendar.", points: ["No migration project", "One script tag", "Export any time"] }],
  faq: [approve, verify, ["How is pricing set?", "See the pricing page. Paid plans raise the monthly AI credit limit."]], cta: "See it with your own leads",
});
pages["solutions/startups"] = solution("Startups", "Build pipeline before building a sales team", "Founding teams run a disciplined outbound motion on one AI platform.", [["Founder-led outreach", "Drafts in your voice."], ["Small-list focus", "Quality over volume."], ["Fast setup", "Working the same day."]]);
pages["solutions/smbs"] = solution("SMBs", "Scale pipeline without scaling headcount", "AI ranks the accounts, drafts the outreach and qualifies inbound buyers for lean teams.", [["Records in one place", "History stays visible."], ["Local or national", "Works for both."], ["Ready-to-talk leads", "Qualified by your rules."]]);
pages["solutions/enterprise"] = solution("Enterprise", "Consistent outreach across the accounts you own", "One knowledge base and one set of qualification rules govern every AI decision and draft.", [["Precise targeting", "Scored against your profile."], ["Consistent messaging", "From one knowledge base."], ["Clear ownership", "People approve and close."]]);

pages["compare/tool-stack"] = { ...pages.outreach, kicker: "Comparison", meta: "ClientScout vs a tool stack", title: "One AI platform or a fragmented stack", lead: "What changes when lead list, drafting, chat and meeting log live together.", compare: { title: "Side by side", them: ["Copying data between tools", "Several logins and bills", "Chat knows nothing about your messaging", "Reporting assembled by hand"], us: ["One lead list", "One workspace", "Shared knowledge base", "Counts from the same data"] } };
pages["compare/manual-prospecting"] = { ...pages["outbound-scout"], kicker: "Comparison", meta: "ClientScout vs manual prospecting", title: "AI-native prospecting or manual effort", lead: "Manual prospecting caps revenue at available hours.", compare: { title: "Side by side", them: ["Research from scratch each time", "Follow-ups slip", "Quality varies by rep and by day", "Visitors wait for office hours"], us: ["Brief in one click", "Sequence recorded", "Consistent starting draft", "Chat answers from your notes"] } };
