import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-forest-900 pb-20 pt-36 text-ivory sm:pb-24 sm:pt-40">
      {/* Subtle concentric geometric ring motif echoing the OSKA emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full border border-gold-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-[300px] w-[300px] rounded-full border border-gold-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(197,160,82,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-5 flex items-center gap-2 text-xs font-medium tracking-wider text-ivory/60 uppercase">
          <Link href="/" className="transition-colors hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-gold-500/60" />
          <span className="text-gold-400">{breadcrumb}</span>
        </div>

        <p className="text-xs font-semibold tracking-[0.26em] text-gold-400 uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
