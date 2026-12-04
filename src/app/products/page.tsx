import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ProductsCatalog } from "@/components/ProductsCatalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse OSKA Ventures LLP's curated stone catalog: Absolute Black, Imperial White, Hassan Green, Jhansi Red, Blue Pearl granite, marble, quartz, pebbles, and wall cladding.",
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Stone Collection"
        title="Curated slabs, veneers & river stone from premier quarries."
        subtitle="Filter by material category or inspect individual slab specs—ready for residential kitchens, commercial lobbies, and export container dispatch."
        breadcrumb="Products"
      />
      <Suspense
        fallback={
          <div className="bg-ivory py-24 text-center text-sm text-charcoal-muted">
            Loading stone collection...
          </div>
        }
      >
        <ProductsCatalog />
      </Suspense>
    </>
  );
}
