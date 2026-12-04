import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions of Supply for OSKA Ventures LLP.",
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle={`Standard supply, natural stone variation, and fabrication terms for ${SITE_INFO.companyName}.`}
        breadcrumb="Terms & Conditions"
      />
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-charcoal-muted sm:px-8">
          <h2 className="font-serif text-2xl font-semibold text-forest-900">
            Natural Stone Variation
          </h2>
          <p>
            Granite, marble, slate, sandstone, and river pebbles are products of
            nature. Inherent variations in mineral veining, crystal density, and
            tonal shade are natural hallmarks of authentic stone. Clients are
            encouraged to inspect and approve tagged yard slabs prior to cutting.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest-900">
            Quotations & Lead Times
          </h2>
          <p>
            All price estimates are subject to final laser site measurements, edge
            profiling selections, and slab lot reservation. Stock availability is
            confirmed upon order confirmation.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest-900">
            Enquiries
          </h2>
          <p>
            For commercial supply terms or export documentation, reach us at{" "}
            <a
              href={SITE_INFO.emailHref}
              className="font-medium text-gold-600 underline"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
