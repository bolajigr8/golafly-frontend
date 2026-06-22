import { notFound } from "next/navigation";
import { AcademyService } from "@/services/academy";
import AcademyDetailClient from "./client";
import { Metadata } from "next";

export const revalidate = 0;
export const dynamic = "force-dynamic";

interface AcademyDetailPageProps {
  params: Promise<{ id: string }>;
}

async function getAcademyData(id: string) {
  try {
    const response = await AcademyService.getAcademyById(Number(id));
    return response.success ? response.data : null;
  } catch {
    return null;
  }
}


export async function generateMetadata({
  params,
}: AcademyDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const academy = await getAcademyData(id);


  if (!academy) {
    return {
      title: "Academy Not Found",
    };
  }

  return {
    title: `${academy.name} | Golafly`,
    description: (typeof academy.description === 'string' ? academy.description : academy.description?.html) || `Join ${academy.name} to advance your football career.`,
    openGraph: {
      images: academy.primary_image_url ? [academy.primary_image_url.replace(/^http:\/\/localhost\//, "https://api.golafly.com/")] : [],
    },
  };
}

export default async function AcademyDetailPage({
  params,
}: AcademyDetailPageProps) {
  const { id } = await params;
  const academy = await getAcademyData(id);


  if (!academy) {
    notFound();
  }

  return <AcademyDetailClient academy={academy} />;
}
