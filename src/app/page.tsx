import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Gem,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import {
  GALLERY_PROJECTS,
  HERO_STATS,
  SITE_INFO,
  STONE_PRODUCTS,
  TESTIMONIALS,
} from "@/data/site";
import { ProductCard } from "@/components/ProductCard";

const WHY_PILLARS = [
  {
    icon: Gem,
    title: "Handpicked Quarry Lots",
    description:
      "Every granite and marble bundle is inspected directly at source quarries for mineral density, tone consistency, and zero hairline fractures.",
  },
  {
    icon: Compass,
    title: "CNC Architectural Precision",
    description:
      "Laser site templating paired with multi-axis bridge saws delivers exact mitered edges, seamless bookmatching, and flush cutouts.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Yard Pricing",
    description:
      "By warehousing over 50,000 sq.ft. of slabs, pebbles, and cladding directly, we eliminate multi-tier middlemen markups.",
  },
  {
    icon: Truck,
    title: "20+ Years in Natural Stone",
    description:
      "Trusted by residential homeowners, interior studios, and boutique hospitality developers across South India and export corridors.",
  },
];

const DIVISION_TAGS = [
  "Black Granite",
  "White Granite",
  "Hassan Green",
  "Jhansi Red",
  "Blue Pearl",
  "Italian Marble",
  "Engineered Quartz",
  "River Pebbles",
  "Wall Cladding",
];

export default function HomePage() {
  const featuredProducts = STONE_PRODUCTS.filter((p) => p.featured);
  const previewProjects = GALLERY_PROJECTS.slice(0, 3);
  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello OSKA Ventures LLP, I would like to enquire about your granite and natural stone collections."
  )}`;

  return (
    <>
      {/* 1. LUXURY HERO SECTION */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-forest-950 pb-24 pt-32 text-ivory sm:pb-16 sm:pt-36">
        <Image
          src="/images/hero-stone.jpg"
          alt="Luxury bookmatched granite architectural fireplace wall"
          fill
          priority
          className="animate-hero-zoom object-cover opacity-45"
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-950/70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/60" />

        {/* Concentric Gold Rings Inspired by OSKA Logo */}
        <div
          aria-hidden="true"
          className="animate-slow-spin pointer-events-none absolute -right-36 top-16 hidden h-[540px] w-[540px] rounded-full border border-dashed border-gold-500/20 lg:block"
        />
        <div
          aria-hidden="true"
          className="animate-slow-spin-reverse pointer-events-none absolute -right-20 top-32 hidden h-[400px] w-[400px] rounded-full border border-gold-500/15 lg:block"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-500/35 bg-forest-900/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-300 uppercase backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-gold-400 animate-pulse" />
              Natural Stone · Timeless Elegance
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-[4.25rem]">
              Crafting Spaces with the{" "}
              <span className="italic text-gold-400">Beauty of Granite.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base sm:leading-relaxed">
              Discover the strength, depth, and architectural character of natural
              stone. OSKA Ventures LLP sources, curates, and supplies finest Indian
              and imported granite slabs, marble, engineered quartz, river pebbles,
              and split-face wall cladding directly from quarry to site.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-forest-950 shadow-lg shadow-gold-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-400"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact#quote"
                className="inline-flex items-center gap-2 rounded-md border border-gold-400/60 bg-forest-900/50 px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory backdrop-blur-sm transition-all duration-200 hover:border-gold-300 hover:bg-forest-800/80 hover:text-gold-300"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Single-row 4-Stat Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 rounded-md border border-gold-500/20 bg-forest-900/70 p-6 backdrop-blur-md lg:grid-cols-4 lg:gap-8">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${
                  idx !== 0 ? "lg:border-l lg:border-gold-500/20 lg:pl-8" : ""
                }`}
              >
                <p className="font-serif text-3xl font-semibold text-gold-400 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-ivory/75 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT OSKA / SHOWROOM WELCOME (IVORY) */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-stone-border bg-forest-900 shadow-xl">
              <Image
                src="/images/welcome-showroom.jpg"
                alt="OSKA Ventures LLP natural stone slab showroom"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-3 rounded-md border border-gold-500/40 bg-forest-900 px-5 py-3.5 text-ivory shadow-xl sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0">
              <Sparkles className="h-5 w-5 text-gold-400" />
              <div>
                <p className="font-serif text-xl font-semibold leading-none text-gold-300">
                  20+ Years
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-ivory/80 uppercase">
                  Natural Stone Mastery
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              About OSKA Ventures LLP
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.15] text-forest-900 sm:text-5xl">
              Where raw quarry stone becomes an{" "}
              <span className="italic text-gold-600">architectural statement.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              We bridge India’s finest stone quarries with modern architecture. From
              jet-black and emerald granite slabs to bookmatched marble, engineered
              quartz, river pebbles, and textured exterior veneers, every piece in our
              yard is curated for longevity and quiet luxury.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-charcoal">
              {[
                "Full-slab gallery inspection with uniform thickness calibration",
                "Direct quarry sourcing for residential, commercial & export buyers",
                "In-house CNC profiling, bookmatching, and end-to-end installation",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-forest-900 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-forest-800"
              >
                Learn Our Story <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-md border border-forest-900/25 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-forest-900 uppercase transition-colors hover:border-gold-600 hover:text-gold-600"
              >
                View Project Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED STONE COLLECTIONS (STONE BEIGE) */}
      <section className="border-y border-stone-border bg-stone-beige py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
                Curated Stone Vault
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
                Explore Our Collections
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-charcoal-muted">
              Signature granites, luminous marbles, non-porous quartz, and exotic
              bookmatched slabs—ready for kitchen islands, facades, and bespoke
              interiors.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md bg-forest-900 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-ivory uppercase transition-all hover:bg-forest-800"
            >
              Browse All 12 Stone Varieties{" "}
              <ArrowRight className="h-4 w-4 text-gold-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE OSKA (FOREST GREEN) */}
      <section className="bg-forest-900 py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase">
              The OSKA Standard
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-5xl">
              Architectural rigor from{" "}
              <span className="italic text-gold-300">quarry block to polish.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-md border border-gold-500/20 bg-forest-800/45 p-7 transition-all duration-300 hover:border-gold-400/50 hover:bg-forest-800/80"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md border border-gold-500/35 bg-forest-950 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-ivory/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL SURFACES, PEBBLES & WALL CLADDING (IVORY) */}
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Complete Yard Inventory
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-forest-900 sm:text-5xl">
              Slabs, Cladding & Landscape Stone under one roof.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              Beyond kitchen countertops and floor slabs, OSKA stocks split-face
              slate elevations, stacked sandstone veneers, and graded river pebbles
              to unify indoor and outdoor spaces.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DIVISION_TAGS.map((tag) => (
                <Link
                  key={tag}
                  href="/products"
                  className="rounded-sm border border-stone-border bg-stone-beige/70 px-3 py-1.5 text-[11px] font-medium tracking-wide text-forest-900 transition-colors hover:border-gold-500 hover:bg-gold-500/15"
                >
                  {tag}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
              >
                Our Stone Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-md border border-forest-900/25 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-forest-900 uppercase transition-colors hover:border-gold-600 hover:text-gold-600"
              >
                Full Catalog
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {[
              {
                src: "/images/slab-green.jpg",
                label: "Granite Slabs",
                href: "/products?category=Granite",
              },
              {
                src: "/images/slab-marble.jpg",
                label: "Italian & Makrana Marble",
                href: "/products?category=Marble",
              },
              {
                src: "/images/wall-cladding.jpg",
                label: "Split-Face Wall Cladding",
                href: "/products?category=Wall%20Cladding",
              },
              {
                src: "/images/river-pebbles.jpg",
                label: "Natural River Pebbles",
                href: "/products?category=Pebbles",
              },
            ].map((tile) => (
              <Link
                key={tile.label}
                href={tile.href}
                className="group relative aspect-[4/3] overflow-hidden rounded-md border border-stone-border bg-forest-900 shadow-sm"
              >
                <Image
                  src={tile.src}
                  alt={tile.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 28vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-sm border border-gold-500/35 bg-forest-950/85 px-3 py-1 text-[11px] font-semibold tracking-wider text-gold-300 uppercase backdrop-blur-sm">
                  <Layers className="h-3 w-3" />
                  {tile.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR PROJECTS PREVIEW (STONE BEIGE) */}
      <section className="border-y border-stone-border bg-stone-beige py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
                Architectural Applications
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
                Our Projects
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-forest-900 uppercase transition-colors hover:text-gold-600"
            >
              View All Completed Works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {previewProjects.map((project) => (
              <Link
                key={project.id}
                href="/gallery"
                className="group overflow-hidden rounded-md border border-stone-border bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-gold-300 uppercase backdrop-blur-sm">
                    {project.space} · {project.location}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-forest-900 transition-colors group-hover:text-gold-600">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-gold-600">
                    {project.stoneUsed}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal-muted">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS (FOREST GREEN) */}
      <section className="bg-forest-900 py-20 text-ivory sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase">
              Verified Client Trust
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-5xl">
              Trusted by Architects & Homeowners
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-md border border-gold-500/20 bg-forest-800/45 p-6"
              >
                <div>
                  <div className="flex gap-1 text-gold-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold-400" />
                    ))}
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-ivory/80">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-gold-500/15 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/20 font-serif text-sm font-semibold text-gold-300">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-ivory">{item.name}</p>
                    <p className="text-[11px] text-ivory/60">
                      {item.role} · {item.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="relative overflow-hidden bg-forest-950 py-20 text-ivory sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,82,0.16),transparent_60%)]"
        />
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
          <p className="text-xs font-semibold tracking-[0.26em] text-gold-400 uppercase">
            Start Your Commission
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-ivory sm:text-5xl">
            Let’s Build Something{" "}
            <span className="italic text-gold-400">Timeless.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75">
            Get in touch with OSKA Ventures LLP for direct quarry slab pricing,
            custom CNC fabrication estimates, or to schedule a private yard walk-through.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact#quote"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-forest-950 transition-all hover:bg-gold-400"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-gold-500/45 px-7 py-3.5 text-sm font-semibold tracking-wide text-gold-300 transition-colors hover:border-gold-400 hover:bg-forest-900"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
