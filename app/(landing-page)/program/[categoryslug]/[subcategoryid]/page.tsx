import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramsService } from "@/services/programs";
import SubcategoryPageClient from "./client";

interface PageProps {
  params: Promise<{ categoryslug: string; subcategoryid: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { categoryslug, subcategoryid } = await params;
  return {
    title: `Programs | Golafly`,
    description: `Explore our programs and find your perfect experience.`,
  };
}

export default async function SubcategoryPage({ params }: PageProps) {
  const { categoryslug, subcategoryid } = await params;

  const subcategoryIdNum = parseInt(subcategoryid, 10);
  if (isNaN(subcategoryIdNum)) {
    notFound();
  }

  let programs: Awaited<ReturnType<typeof ProgramsService.getProgramsBySubcategory>>["data"] =
    [];
  try {
    const programsResponse =
      await ProgramsService.getProgramsBySubcategory(subcategoryIdNum);
    programs = programsResponse.data || [];
  } catch (error) {
    console.error("Error fetching programs:", error);
    notFound();
  }

  return (
    <SubcategoryPageClient
      categorySlug={categoryslug}
      subcategoryId={subcategoryIdNum}
      programs={programs}
    />
  );
}
