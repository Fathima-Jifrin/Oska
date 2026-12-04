"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import {
  SITE_INFO,
  STONE_PRODUCTS,
  type StoneCategory,
  type StoneProduct,
} from "@/data/site";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES: ("All" | StoneCategory)[] = [
  "All",
  "Granite",
  "Marble",
  "Quartz",
  "Pebbles",
  "Wall Cladding",
  "Signature",
];

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as StoneCategory | null;

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | StoneCategory
  >(
    initialCategory && CATEGORIES.includes(initialCategory)
      ? initialCategory
      : "All"
  );
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<StoneProduct | null>(null);

  useEffect(() => {
    if (initialCategory && CATEGORIES.includes(initialCategory)) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return STONE_PRODUCTS.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.finishes.some((f) => f.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <section className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Filter Bar */}
        <div className="flex flex-col gap-5 border-b border-stone-border pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                    active
                      ? "bg-forest-900 text-gold-300 shadow-sm"
                      : "border border-stone-border bg-stone-beige/60 text-charcoal hover:border-gold-500/60 hover:text-forest-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" />
            <input
              id="stone-search"
              name="stoneSearch"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stone, origin, finish..."
              aria-label="Search stone catalog"
              className="w-full rounded-md border border-stone-border bg-white py-2.5 pl-10 pr-4 text-xs text-charcoal placeholder:text-charcoal-muted/70 focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-charcoal-muted">
          <p>
            Showing{" "}
            <span className="font-semibold text-forest-900">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "variety" : "varieties"}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : " across all collections"}
          </p>
          {(selectedCategory !== "All" || query) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="font-semibold text-gold-600 hover:text-forest-900"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onInspect={setActiveProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-md border border-stone-border bg-stone-beige/40 py-16 text-center">
            <p className="font-serif text-2xl text-forest-900">
              No matching stone varieties found.
            </p>
            <p className="mt-2 text-xs text-charcoal-muted">
              Try clearing your search or switching stone categories.
            </p>
          </div>
        )}
      </div>

      {/* Slab Inspection Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-md border border-gold-500/30 bg-ivory shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close slab details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-forest-950/80 text-ivory transition-colors hover:bg-forest-900 hover:text-gold-300"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] bg-forest-900 md:col-span-6 md:aspect-auto md:min-h-[380px]">
              <Image
                src={activeProduct.image}
                alt={activeProduct.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 450px"
              />
              <span className="absolute bottom-4 left-4 rounded-sm bg-forest-950/85 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-gold-300 uppercase">
                {activeProduct.category}
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
              <div>
                {activeProduct.badge && (
                  <span className="inline-block rounded-sm bg-gold-500/20 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-gold-600 uppercase">
                    {activeProduct.badge}
                  </span>
                )}
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900">
                  {activeProduct.name}
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                  {activeProduct.description}
                </p>

                <dl className="mt-6 space-y-3 border-t border-stone-border pt-4 text-xs">
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Quarry Origin
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{activeProduct.origin}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Thickness Options
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{activeProduct.thickness}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Available Finishes
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {activeProduct.finishes.map((finish) => (
                        <span
                          key={finish}
                          className="rounded-sm border border-stone-border bg-stone-beige px-2.5 py-1 text-[11px] font-medium text-forest-900"
                        >
                          {finish}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
                      Recommended Applications
                    </dt>
                    <dd className="mt-1 text-charcoal">
                      {activeProduct.applications.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-stone-border pt-5">
                <Link
                  href={`/contact?stone=${encodeURIComponent(activeProduct.name)}#quote`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-forest-950 uppercase transition-colors hover:bg-gold-400"
                >
                  Request Quote <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello OSKA Ventures LLP, please share stock availability and pricing for ${activeProduct.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-forest-900/25 px-4 py-3 text-xs font-semibold tracking-wider text-forest-900 uppercase transition-colors hover:border-gold-500 hover:text-gold-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
