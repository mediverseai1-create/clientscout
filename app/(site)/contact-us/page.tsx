import { Simple } from "@/components/simple";
import { InquiryForm } from "@/components/forms";
export const metadata = { title: "Contact us" };
export default function Page() {
  return <Simple cta={false} title="Contact us" sub="Questions, feedback or a problem: tell us."><InquiryForm kind="contact"/></Simple>;
}
