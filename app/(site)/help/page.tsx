import { Simple } from "@/components/simple";
const qa = [["How does a team deploy?","Create an account, open Settings and define the product and ideal customer."],["What should the CSV contain?","A header row with any of: name, email, phone, title, company, website, location, source, notes. Name is required."],["How do I install website chat?","Open Settings in the app, copy the script tag and paste it before </body> on your site."],["What uses AI credits?","Each score, research brief, sequence, draft, reply suggestion, ad set, talking-points request and chat answer."],["How do I upgrade?","Choose a plan under Billing. Access changes after payment is confirmed."]];
export const metadata = { title: "Help center" };
export default function Page() {
  return <Simple title="Help center" sub="Deployment guides and answers for operators." cta={false}>{qa.map(([q, a]) => <details key={q} className="card mb-3 p-5"><summary className="display cursor-pointer text-xl">{q}</summary><p className="mt-3 text-muted">{a}</p></details>)}</Simple>;
}
