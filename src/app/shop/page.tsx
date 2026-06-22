import React from "react";
import ShopCatalog from "@/components/ShopCatalog";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  // Fetch initial products from database/mock fallback
  const products = await db.getProducts();

  return <ShopCatalog initialProducts={JSON.parse(JSON.stringify(products))} />;
}
