import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for OSKA Ventures LLP.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${SITE_INFO.companyName} collects, uses, and safeguards project enquiry details.`}
        breadcrumb="Privacy Policy"
      />
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-sm leading-relaxed text-charcoal-muted sm:px-8">
          <p>
            {SITE_INFO.companyName} respects your privacy. Information submitted
            through our quote and consultation forms—such as your name, contact
            number, email address, and architectural project details—is used solely
            to respond to your stone sourcing, fabrication, or installation enquiry.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest-900">
            Information Use & Retention
          </h2>
          <p>
            We do not sell, rent, or distribute client contact information to
            unrelated third parties. Project drawings and specification requests are
            retained only as needed to prepare quotations and coordinate delivery or
            site templating.
          </p>
          <h2 className="font-serif text-2xl font-semibold text-forest-900">
            Contact Regarding Data
          </h2>
          <p>
            To update or delete your enquiry details, please contact us at{" "}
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
