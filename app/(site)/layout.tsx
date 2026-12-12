import Header from "@/components/header";
import { Footer } from "@/components/sections";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><Header/><main>{children}</main><Footer/></>;
}
