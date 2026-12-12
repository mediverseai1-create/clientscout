import { Shell } from "@/components/app/shell";
export const metadata = { title: "Workspace", robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) { return <Shell>{children}</Shell>; }
