import React from "react";
import CategoryExplorer from "@/components/CategoryExplorer";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const tours = await db.getTours();

  return (
    <CategoryExplorer 
      initialTours={JSON.parse(JSON.stringify(tours))} 
      categorySlug={category} 
    />
  );
}
