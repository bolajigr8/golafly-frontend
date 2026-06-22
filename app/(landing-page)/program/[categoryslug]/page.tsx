import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramsService } from "@/services/programs";
import CategoryPageClient from "./client";

interface PageProps {
  params: Promise<{ categoryslug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { categoryslug } = await params;
  return {
    title: `${categoryslug.charAt(0).toUpperCase() + categoryslug.slice(1).replace(/-/g, " ")} Programs | Golafly`,
    description: `Explore our ${categoryslug.replace(/-/g, " ")} programs and find your perfect experience.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { categoryslug } = await params;

  try {
    // Fetch all categories to find the matching one
    const categoriesResponse = await ProgramsService.getProgramCategories();
    const categories = categoriesResponse.data || [];

    const category = categories.find((cat) => cat.slug === categoryslug);

    if (!category) {
      notFound();
    }

    // Fetch subcategories for this category
    const subcategoriesResponse =
      await ProgramsService.getSubcategoriesByCategory(category.id);
    const subcategories = subcategoriesResponse.data?.subcategories || [];

    return (
      <CategoryPageClient category={category} subcategories={subcategories} />
    );
  } catch (error) {
    console.error("Error fetching program category:", error);
    notFound();
  }
}
