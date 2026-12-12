type Item = [string, string, string];
type Menu = { label: string; columns: { title: string; items: Item[] }[]; feature?: { side: "left" | "right"; kicker: string; who?: "nova" | "miles"; art?: string; title: string; text: string; cta: string; href: string } };

export const menus: Menu[] = [
  { label: "Outbound Scout",
    feature: { side: "left", kicker: "Nova", who: "nova", title: "Outbound Scout", text: "Nova helps you pick the right accounts, write outreach worth answering and keep every follow-up moving. You approve what goes out and take the conversations that need you.", cta: "Meet Nova", href: "/outbound-scout" },
    columns: [
      { title: "Find buyers", items: [["Lead workspace","The companies and people who fit, in one list.","/lead-database"],["Local prospects","Organise the local businesses you want to win.","/local-leads"],["Enrichment","Turn thin records into useful context.","/enrichment"],["Signals","Note the reason that makes today the day.","/signals"],["Website visitors","Follow interest on your own site.","/website-visitors"]] },
      { title: "Run outbound", items: [["Campaigns & plays","Sequences built around a clear motion.","/campaigns"],["Ad copy studio","Matching ad copy for the same audience.","/ad-studio"],["Call desk","Talking points and notes for every call.","/call-desk"],["Meeting booking","Get the next step onto the calendar.","/meetings"]] },
    ] },
  { label: "Inbound Scout",
    feature: { side: "left", kicker: "Miles", who: "miles", title: "Inbound Scout", text: "Miles answers questions from the knowledge you give him, checks fit against your rules and hands warm conversations to your team.", cta: "Meet Miles", href: "/inbound-scout" },
    columns: [
      { title: "Engage visitors", items: [["Visitor tracking","See which pages draw attention.","/website-visitors"],["Website chat","Answer while the question is fresh.","/inbound-scout"],["Qualification","Ask the things your reps would ask.","/inbound-scout#qualify"]] },
      { title: "Hand off", items: [["Booking links","Offer a time at the right moment.","/meetings"],["Conversation history","Give reps the whole story.","/inbound-scout#handoff"]] },
    ] },
  { label: "Solutions", columns: [
      { title: "By company size", items: [["Startups","Build your first outbound motion.","/solutions/startups"],["SMBs","More pipeline from the team you have.","/solutions/smbs"],["Enterprise","Structure for larger sales teams.","/solutions/enterprise"]] },
      { title: "By play", items: [["Cold outbound","Introduce yourself to new accounts.","/cold-outbound"],["CRM reactivation","Restart conversations that went quiet.","/crm-reactivation"],["Cross-sell & upsell","Grow the customers you already have.","/expansion"],["Outreach automation","Less admin between idea and send.","/outreach"],["Browse all plays","See every motion in one place.","/campaigns"]] },
    ] },
  { label: "Resources",
    feature: { side: "right", kicker: "From our blog", art: "Write the email you would reply to", title: "A first-line checklist for cold email", text: "Five checks to run before anything leaves your outbox.", cta: "Read more", href: "/blog/cold-email-first-line" },
    columns: [
      { title: "Learn", items: [["Blog","Practical notes on outbound and AI.","/blog"],["Example playbooks","How different teams could use ClientScout.","/playbooks"],["Help center","Setup guides and answers.","/help"]] },
      { title: "Company", items: [["About","Why we are building this.","/about"],["Careers","Work with us.","/careers"],["Newsroom","Company facts and contact.","/newsroom"],["Changelog","What has shipped.","/changelog"]] },
    ] },
];

export const footer: { title: string; links: [string, string][] }[] = [
  { title: "Product", links: [["Nova, outbound scout","/outbound-scout"],["Miles, inbound scout","/inbound-scout"],["Find leads","/lead-database"],["Signals","/signals"],["Campaigns","/campaigns"],["Call desk","/call-desk"],["Book meetings","/meetings"],["Pricing","/pricing"]] },
  { title: "Solutions", links: [["Startups","/solutions/startups"],["SMBs","/solutions/smbs"],["Enterprise","/solutions/enterprise"]] },
  { title: "Compare", links: [["vs. a stack of tools","/compare/tool-stack"],["vs. doing it by hand","/compare/manual-prospecting"]] },
  { title: "Resources", links: [["Changelog","/changelog"],["Help center","/help"],["Example playbooks","/playbooks"]] },
  { title: "Company", links: [["Contact us","/contact-us"],["Careers","/careers"],["About","/about"],["Newsroom","/newsroom"]] },
  { title: "Features", links: [["Enrichment","/enrichment"],["Local prospects","/local-leads"],["Ad copy studio","/ad-studio"]] },
  { title: "Blog", links: [["What is an AI sales scout?","/blog/what-is-an-ai-sales-scout"],["Cold email first lines","/blog/cold-email-first-line"],["Qualifying visitors","/blog/qualifying-website-visitors"],["Reviving quiet deals","/blog/reviving-quiet-deals"]] },
  { title: "Legal", links: [["Terms of use","/legal/terms"],["Privacy policy","/legal/privacy"],["Data processing","/legal/dpa"],["Cookies","/legal/cookies"],["Trust","/trust"]] },
];
