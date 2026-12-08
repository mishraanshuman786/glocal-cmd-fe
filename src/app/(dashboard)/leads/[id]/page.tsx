
import { LeadDetailPage } from "@/features/leads/components/lead-detail-page";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return <LeadDetailPage id={id} />;
}
