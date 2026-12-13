import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const marcellus = localFont({ src: "./fonts/marcellus.woff2", weight: "400", variable: "--font-marcellus" });
export const metadata: Metadata = {
  title: { default: "ClientScout: The AI revenue engine for B2B teams", template: "%s | ClientScout" },
  description: "An AI-native B2B platform that scores accounts, decides next actions, drafts outreach and qualifies website buyers.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={marcellus.variable}><body>{children}</body></html>;
}
