import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Get a Quote",
  description:
    "Request a granite, marble, quartz, river pebbles, or wall cladding quote from OSKA Ventures LLP or schedule a slab yard visit.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Get in Touch"
        title="Let’s discuss your slabs, finishes & project timeline."
        subtitle="Visit our slab yard, request direct quarry pricing, or message our stone specialists for tailored architectural recommendations."
        breadcrumb="Contact"
      />
      <Suspense
        fallback={
          <div className="bg-ivory py-24 text-center text-sm text-charcoal-muted">
            Loading enquiry form...
          </div>
        }
      >
        <ContactClient />
      </Suspense>
    </>
  );
}
