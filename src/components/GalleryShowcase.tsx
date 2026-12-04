"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Maximize2, X } from "lucide-react";
import {
  GALLERY_PROJECTS,
  type GalleryProject,
  type StoneCategory,
} from "@/data/site";

const SPACE_FILTERS: ("All" | GalleryProject["space"])[] = [
  "All",
  "Residential",
  "Commercial",
  "Landscape",
];

const STONE_FILTERS: ("All" | StoneCategory)[] = [
  "All",
  "Granite",
  "Marble",
  "Quartz",
  "Pebbles",
  "Wall Cladding",
  "Signature",
];

export function GalleryShowcase() {
  const [spaceFilter, setSpaceFilter] = useState<
    "All" | GalleryProject["space"]
  >("All");
  const [stoneFilter, setStoneFilter] = useState<"All" | StoneCategory>("All");
  const [selectedProject, setSelectedProject] =
    useState<GalleryProject | null>(null);

  const projects = useMemo(() => {
    return GALLERY_PROJECTS.filter((p) => {
      const okSpace = spaceFilter === "All" || p.space === spaceFilter;
      const okStone = stoneFilter === "All" || p.category === stoneFilter;
      return okSpace && okStone;
    });
  }, [spaceFilter, stoneFilter]);

  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Dual-axis Architectural Filters */}
        <div className="flex flex-col gap-5 rounded-md border border-stone-border bg-stone-beige/60 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[11px] font-semibold tracking-[0.18em] text-forest-900 uppercase">
              Space:
            </span>
            {SPACE_FILTERS.map((space) => (
              <button
                key={space}
                type="button"
                onClick={() => setSpaceFilter(space)}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  spaceFilter === space
                    ? "bg-forest-900 text-gold-300"
                    : "border border-stone-border bg-ivory text-charcoal hover:border-gold-500"
                }`}
              >
                {space}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-stone-border/80 pt-4">
            <span className="mr-2 text-[11px] font-semibold tracking-[0.18em] text-forest-900 uppercase">
              Material:
            </span>
            {STONE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setStoneFilter(cat)}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  stoneFilter === cat
                    ? "bg-gold-500 text-forest-950"
                    : "border border-stone-border bg-ivory text-charcoal hover:border-gold-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        {projects.length > 0 ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-md border border-stone-border bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="flex h-full w-full flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-black/15" />

                    <span className="pointer-events-none absolute left-3 top-3 rounded-sm bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-gold-300 uppercase backdrop-blur-sm">
                      {project.space}
                    </span>

                    <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm border border-ivory/30 bg-forest-950/75 text-ivory opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>

                    <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-ivory/90">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gold-400" />
                        {project.location}
                      </span>
                      <span className="rounded-sm bg-gold-500 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-forest-950 uppercase">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-semibold text-forest-900 transition-colors group-hover:text-gold-600">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-gold-600">
                      {project.stoneUsed}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-charcoal-muted">
                      {project.description}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-md border border-stone-border bg-stone-beige/40 py-16 text-center">
            <p className="font-serif text-2xl text-forest-900">
              No projects match this filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSpaceFilter("All");
                setStoneFilter("All");
              }}
              className="mt-4 rounded-md bg-forest-900 px-5 py-2.5 text-xs font-semibold tracking-wider text-gold-300 uppercase"
            >
              Show All Projects
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-md border border-gold-500/35 bg-ivory shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-forest-950/85 text-ivory hover:text-gold-300"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] bg-forest-900 md:col-span-7 md:aspect-auto md:min-h-[400px]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 550px"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-600 uppercase">
                  {selectedProject.space} · {selectedProject.location}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900">
                  {selectedProject.title}
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  {selectedProject.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-stone-border pt-4 text-xs">
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Stone Supplied
                    </dt>
                    <dd className="mt-0.5 text-charcoal">
                      {selectedProject.stoneUsed}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Surface Finish
                    </dt>
                    <dd className="mt-0.5 text-charcoal">
                      {selectedProject.finish}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Project Area
                    </dt>
                    <dd className="mt-0.5 text-charcoal">
                      {selectedProject.area}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 border-t border-stone-border pt-5">
                <Link
                  href={`/contact?stone=${encodeURIComponent(selectedProject.stoneUsed)}#quote`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
                >
                  Enquire About This Stone <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
