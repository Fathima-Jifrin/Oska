import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Compass, Eye, Gem, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { TEAM_MEMBERS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about OSKA Ventures LLP—our quarry-to-architecture philosophy, slab curation standards, fabrication yard, and leadership team.",
};

const CORE_VALUES = [
  {
    icon: Gem,
    title: "Uncompromising Selection",
    description:
      "We reject resin-heavy or structurally weak blocks at the quarry stage, stocking only dense, architectural-grade stone.",
  },
  {
    icon: Compass,
    title: "Craftsmanship First",
    description:
      "From crisp waterfall miters to seamless bookmatched veins, fabrication accuracy defines how natural stone ages in a room.",
  },
  {
    icon: Eye,
    title: "Transparent Lot Proofing",
    description:
      "Every client inspects and tags their exact slabs before cutting—eliminating surprises between showroom samples and site delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Generations",
    description:
      "Natural granite and stone outlast trends. We specify finishes and penetrating sealers suited to real climate and daily wear.",
  },
];

const QUARRY_PROCESS = [
  {
    step: "01",
    title: "Quarry Block Evaluation",
    detail:
      "Inspecting raw granite and marble blocks across South India, Rajasthan, and curated global quarries for uniform grain and structural integrity.",
  },
  {
    step: "02",
    title: "Gang-Saw Cutting & Polishing",
    detail:
      "Precision slabbing at calibrated 18mm, 20mm, and 30mm thicknesses followed by multi-head diamond polishing, honing, or leathering.",
  },
  {
    step: "03",
    title: "Slab Yard & Fabrication Dispatch",
    detail:
      "Organized gallery warehousing of 50,000+ sq.ft. ready stock—available for wholesale bundle dispatch or custom residential installation.",
  },
];

const DIVISIONS = [
  {
    title: "Granite Slabs Division",
    detail:
      "Absolute Black, Black Galaxy, Imperial White, Hassan Green, Jhansi Red, and Norwegian Blue Pearl in full gang-saw and cutter sizes.",
    image: "/images/slab-black.jpg",
  },
  {
    title: "Marble & Quartz Division",
    detail:
      "Luminous Italian & Makrana marble paired with stain-resistant Calacatta Gold engineered quartz for modern kitchens and foyers.",
    image: "/images/slab-marble.jpg",
  },
  {
    title: "Wall Cladding & Veneers",
    detail:
      "Split-face slate, stacked sandstone veneers, and flamed exterior cladding crafted for warm architectural shadow relief.",
    image: "/images/wall-cladding.jpg",
  },
  {
    title: "River Pebbles & Landscaping",
    detail:
      "Graded Midnight Black polished cobbles, Snow White quartz pebbles, and honed stepping pavers for serene courtyards.",
    image: "/images/river-pebbles.jpg",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our Heritage & Philosophy"
        title="Built on the floor of a stone yard, curated for timeless architecture."
        subtitle="OSKA Ventures LLP combines deep quarry partnerships with architectural curation—delivering natural stone surfaces engineered to outlast every room around them."
        breadcrumb="About"
      />

      {/* Story Split */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-stone-border bg-forest-900 shadow-lg">
              <Image
                src="/images/welcome-showroom.jpg"
                alt="OSKA Ventures LLP natural stone gallery"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Who We Are
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
              An architectural stone partner, not just a warehouse.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              What began as a hands-on stone sourcing and fabrication yard has grown
              into a premier destination for architects, interior designers, builders,
              and discerning homeowners across India.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              With over 50,000 sq.ft. of curated granite, marble, quartz, pebbles,
              and cladding in ready stock, we bridge wholesale quarry economics with
              gallery-level slab selection and precision CNC craftsmanship.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-stone-border bg-stone-beige/70 p-5">
                <Award className="h-5 w-5 text-gold-600" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-forest-900">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                  Deliver authentic, structurally sound natural stone with transparent
                  lot selection and precision workmanship.
                </p>
              </div>
              <div className="rounded-md border border-stone-border bg-stone-beige/70 p-5">
                <Compass className="h-5 w-5 text-gold-600" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-forest-900">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
                  Stand as South India’s benchmark natural-stone house recognized for
                  architectural taste and dependable global supply.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-stone-border bg-stone-beige py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Guiding Principles
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
              What Defines Every Slab
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-md border border-stone-border bg-ivory p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest-900 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quarry-to-Yard Process */}
      <section className="bg-forest-900 py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase">
              From Quarry to Site
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-5xl">
              Our Three-Stage Curation Chain
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {QUARRY_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-md border border-gold-500/20 bg-forest-800/45 p-7"
              >
                <span className="font-serif text-4xl font-semibold text-gold-400">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-ivory/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Stone Divisions */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
                Specialized Inventory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
                Four Dedicated Stone Divisions
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-600 uppercase hover:text-forest-900"
            >
              Explore Full Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISIONS.map((div) => (
              <div
                key={div.title}
                className="overflow-hidden rounded-md border border-stone-border bg-stone-beige/50"
              >
                <div className="relative aspect-[4/3] bg-forest-900">
                  <Image
                    src={div.image}
                    alt={div.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-semibold text-forest-900">
                    {div.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                    {div.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="border-t border-stone-border bg-stone-beige py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Leadership & Craft
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
              Meet Our Specialists
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="rounded-md border border-stone-border bg-ivory p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-500/40 bg-forest-900 font-serif text-xl font-semibold text-gold-300">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-[11px] font-semibold tracking-wider text-gold-600 uppercase">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-muted">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
