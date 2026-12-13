type Item = [string, string, string];
type Menu = { label: string; columns: { title: string; items: Item[] }[]; feature?: { side: "left" | "right"; kicker: string; who?: "nova" | "miles"; art?: string; title: string; text: string; href: string } };

export const menus: Menu[] = [
  { label: "Outbound Scout",
    feature: { side: "left", kicker: "Nova", who: "nova", title: "Outbound Scout", text: "Nova analyzes your accounts, predicts fit, drafts outreach and decides the next step. Your team approves and closes.", href: "/outbound-scout" },
    columns: [
      { title: "Find buyers", items: [["Lead workspace","The companies and people who fit, in one list.","/lead-database"],["Local prospects","Organize the local businesses you want to win.","/local-leads"],["Enrichment","Turn thin records into useful context.","/enrichment"],["Signals","Act on the events that open a buying window.","/signals"],["Website visitors","Follow interest on your own site.","/website-visitors"]] },
      { title: "Run outbound", items: [["Campaigns & plays","Sequences built around a clear motion.","/campaigns"],["Ad copy studio","Matching ad copy for the same audience.","/ad-studio"],["Call desk","Talking points and notes for every call.","/call-desk"],["Meeting booking","Convert intent into scheduled meetings.","/meetings"]] },
    ] },
  { label: "Inbound Scout",
    feature: { side: "left", kicker: "Miles", who: "miles", title: "Inbound Scout", text: "Miles answers buyers from your company knowledge, qualifies them against your rules and hands revenue-ready conversations to sales.", href: "/inbound-scout" },
    columns: [
      { title: "Engage visitors", items: [["Visitor tracking","See which pages draw attention.","/website-visitors"],["Website chat","Answer while the question is fresh.","/inbound-scout"],["Qualification","Ask the things your reps would ask.","/inbound-scout#qualify"]] },
      { title: "Hand off", items: [["Booking links","Offer a time at the right moment.","/meetings"],["Conversation history","Give reps the whole story.","/inbound-scout#handoff"]] },
    ] },
  { label: "Solutions", columns: [
      { title: "By company size", items: [["Startups","Build your first outbound motion.","/solutions/startups"],["SMBs","Expand pipeline without expanding headcount.","/solutions/smbs"],["Enterprise","Structure for larger sales teams.","/solutions/enterprise"]] },
      { title: "By play", items: [["Cold outbound","Introduce yourself to new accounts.","/cold-outbound"],["CRM reactivation","Restart conversations that went quiet.","/crm-reactivation"],["Cross-sell & upsell","Grow the customers you already have.","/expansion"],["Outreach automation","Less admin between idea and send.","/outreach"],["Browse all plays","See every motion in one place.","/campaigns"]] },
    ] },
  { label: "Resources",
    feature: { side: "right", kicker: "From our blog", art: "The first line decides the reply", title: "A first-line checklist for cold email", text: "Five checks to run before anything leaves your outbox.", href: "/blog/cold-email-first-line" },
    columns: [
      { title: "Learn", items: [["Blog","Practical notes on outbound and AI.","/blog"],["Playbooks","Illustrative B2B deployment scenarios.","/playbooks"],["Help center","Deployment guides and answers.","/help"]] },
      { title: "Company", items: [["About","Why we are building this.","/about"],["Trust","Security and data control.","/trust"],["Changelog","What has shipped.","/changelog"]] },
    ] },
];

export const footer: { title: string; links: [string, string][] }[] = [
  { title: "Product", links: [["Outbound Scout","/outbound-scout"],["Inbound Scout","/inbound-scout"],["Campaigns","/campaigns"],["Pricing","/pricing"]] },
  { title: "Solutions", links: [["Startups","/solutions/startups"],["SMBs","/solutions/smbs"],["Enterprise","/solutions/enterprise"]] },
  { title: "Resources", links: [["Blog","/blog"],["Playbooks","/playbooks"],["Help center","/help"],["About","/about"]] },
  { title: "Legal", links: [["Terms of use","/legal/terms"],["Privacy policy","/legal/privacy"],["Data processing","/legal/dpa"],["Cookies","/legal/cookies"],["Trust","/trust"]] },
];
