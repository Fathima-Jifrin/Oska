import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { GalleryShowcase } from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore completed granite, marble, quartz, split-face cladding, and river pebble architectural installations by OSKA Ventures LLP.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Completed Works"
        title="Architectural installations across residences, hotels & landscapes."
        subtitle="Filter by project setting or stone family to see how our granite slabs, bookmatched marbles, and textured claddings live inside finished spaces."
        breadcrumb="Gallery"
      />
      <GalleryShowcase />
    </>
  );
}
