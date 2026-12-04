import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { StoneProduct } from "@/data/site";

interface ProductCardProps {
  product: StoneProduct;
  onInspect?: (product: StoneProduct) => void;
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-md border border-stone-border bg-ivory shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl hover:shadow-forest-900/10">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-900">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-black/20" />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-sm bg-gold-500 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-forest-950 uppercase shadow-sm">
            {product.badge}
          </span>
        )}

        <span className="absolute bottom-3 right-3 rounded-sm border border-gold-500/35 bg-forest-950/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-gold-300 uppercase backdrop-blur-sm">
          {product.category}
        </span>

        {onInspect && (
          <button
            type="button"
            onClick={() => onInspect(product)}
            aria-label={`Inspect ${product.name}`}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm border border-ivory/30 bg-forest-950/75 text-ivory opacity-0 backdrop-blur-sm transition-all duration-200 hover:border-gold-400 hover:text-gold-300 group-hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-semibold leading-snug text-forest-900 transition-colors group-hover:text-gold-600">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal-muted">
          {product.description}
        </p>

        <dl className="mt-4 space-y-1.5 border-t border-stone-border/80 pt-3.5 text-[11.5px]">
          <div className="flex items-start justify-between gap-2">
            <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
              Origin
            </dt>
            <dd className="text-right text-charcoal">{product.origin}</dd>
          </div>
          <div className="flex items-start justify-between gap-2">
            <dt className="font-semibold tracking-wider text-forest-900/70 uppercase">
              Finish
            </dt>
            <dd className="text-right text-charcoal">
              {product.finishes.slice(0, 2).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-border/70 pt-3.5">
          {onInspect ? (
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-xs font-semibold tracking-wider text-forest-900/80 uppercase transition-colors hover:text-gold-600"
            >
              Slab Specs
            </button>
          ) : (
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs font-semibold tracking-wider text-forest-900/80 uppercase transition-colors hover:text-gold-600"
            >
              View Specs
            </Link>
          )}
          <Link
            href={`/contact?stone=${encodeURIComponent(product.name)}#quote`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-600 uppercase transition-colors hover:text-forest-900"
          >
            Request Quote <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
