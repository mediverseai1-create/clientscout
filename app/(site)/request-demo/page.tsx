import { Simple } from "@/components/simple";
import { InquiryForm } from "@/components/forms";
export const metadata = { title: "Get a demo" };
export default function Page() {
  return <Simple cta={false} title="See Nova and Miles in action" sub="Tell us how you sell and we will show you the relevant parts."><InquiryForm kind="demo"/></Simple>;
}
