import React from "react";
import TravelExplorer from "@/components/TravelExplorer";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function TravelPage() {
  // Fetch initial tour packages from database/mock fallback
  const tours = await db.getTours();

  return <TravelExplorer initialTours={JSON.parse(JSON.stringify(tours))} />;
}
