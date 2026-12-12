import { Simple } from "@/components/simple";
export const metadata = { title: "Careers" };
export default function Page() {
  return <Simple cta={false} title="Help build a better way to prospect" sub="There are no open roles listed right now. You are welcome to introduce yourself." sections={[{ h: "How we like to work", items: [["Think like an owner", "Follow problems to the end."], ["Start with the customer", "Watch how the work is really done."], ["Care about detail", "Small things are the product."], ["Say it clearly", "Direct and kind."], ["Measure impact", "Outcomes over activity."], ["Keep it friendly", "Good teams are generous."]] }, { h: "Open roles", items: [["No openings today", "Send a short note about what you would like to do.", "/contact-us"]] }]}/>;
}
