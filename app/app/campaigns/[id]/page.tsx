import { CampaignDetail } from "@/components/app/views";
export default async function Page({ params }: { params: Promise<{ id: string }> }) { return <CampaignDetail id={(await params).id}/>; }
