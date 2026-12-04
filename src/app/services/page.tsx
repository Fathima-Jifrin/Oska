import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { PROCESS_STEPS, STONE_SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end granite countertops, marble installation, engineered quartz, CNC fabrication, exterior wall cladding, and commercial stone supply by OSKA Ventures LLP.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="End-to-end stone services crafted for architectural permanence."
        subtitle="From raw quarry block selection and digital laser templating to CNC fabrication, polishing, and turnkey site installation—every phase is managed in-house."
        breadcrumb="Services"
      />

      {/* 8 Services Grid */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
                What We Offer
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
                Eight Core Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-charcoal-muted">
              Whether fabricating a single bespoke kitchen island or supplying 40,000
              sq.ft. of hospitality stonework, our workshop holds the same tolerances.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
            {STONE_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-md border border-stone-border bg-stone-beige/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:bg-ivory hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-sm border border-gold-500/35 bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-gold-300 uppercase backdrop-blur-sm">
                    {service.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-forest-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-charcoal-muted">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-stone-border pt-4 text-[11.5px] text-charcoal">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}#quote`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-forest-900/20 bg-ivory py-2.5 text-xs font-semibold tracking-[0.14em] text-forest-900 uppercase transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-forest-950"
                    >
                      Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6-Step Working Process */}
      <section className="bg-forest-900 py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase">
              Our Working Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-5xl">
              Six Disciplined Steps to Perfection
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-md border border-gold-500/20 bg-forest-800/45 p-7 transition-colors hover:border-gold-400/50"
              >
                <div className="flex items-baseline justify-between border-b border-gold-500/15 pb-3">
                  <span className="font-serif text-4xl font-semibold text-gold-400">
                    {item.step}
                  </span>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-ivory/50 uppercase">
                    Phase
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-ivory/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Consultation CTA */}
      <section className="border-t border-stone-border bg-stone-beige py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
            Get Started
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
            Ready to start your stone project?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal-muted">
            Share your floor plan, elevation sketch, or square-footage requirement
            and receive a tailored material recommendation and estimate.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact#quote"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-forest-950 transition-colors hover:bg-gold-400"
            >
              Request a Free Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md border border-forest-900/25 px-7 py-3.5 text-sm font-semibold tracking-wide text-forest-900 transition-colors hover:border-gold-600 hover:text-gold-600"
            >
              View Slab Catalog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
