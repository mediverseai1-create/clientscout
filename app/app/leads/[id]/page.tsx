import { LeadDetail } from "@/components/app/views";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return <LeadDetail id={(await params).id}/>; }
