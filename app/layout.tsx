import type { Metadata } from "next";
import { Marcellus } from "next/font/google";
import "./globals.css";
const marcellus = Marcellus({ weight: "400", subsets: ["latin"], variable: "--font-marcellus" });
export const metadata: Metadata = {
  title: { default: "ClientScout — AI scouts for your sales pipeline", template: "%s | ClientScout" },
  description: "Research prospects, draft outreach, answer website visitors and keep meetings in one workspace.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={marcellus.variable}><body>{children}</body></html>;
}
