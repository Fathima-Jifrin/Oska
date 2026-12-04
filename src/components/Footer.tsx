import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";

const COLLECTION_LINKS = [
  { label: "Black & Galaxy Granite", href: "/products?category=Granite" },
  { label: "White & Emerald Granite", href: "/products?category=Granite" },
  { label: "Italian & Makrana Marble", href: "/products?category=Marble" },
  { label: "Engineered Quartz", href: "/products?category=Quartz" },
  { label: "River & Quartz Pebbles", href: "/products?category=Pebbles" },
  { label: "Split-Face Wall Cladding", href: "/products?category=Wall%20Cladding" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-forest-950 text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="relative h-14 w-14 overflow-hidden rounded-md border border-gold-500/35 bg-forest-900">
                <Image
                  src="/images/oska-logo.png"
                  alt="OSKA Ventures LLP"
                  fill
                  className="object-cover object-top scale-110"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold tracking-[0.12em] text-ivory">
                  OSKA
                </p>
                <p className="text-[11px] font-medium tracking-[0.22em] text-gold-400 uppercase">
                  Ventures LLP
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              Natural stone, curated for architecture. Direct quarry sourcing,
              precision CNC fabrication, and bespoke architectural supply across
              India and international markets.
            </p>
            <p className="mt-4 font-serif text-lg italic text-gold-300">
              “Crafted for those who build to last.”
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stone Collections */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Stone Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-ivory/75 transition-colors hover:text-gold-300"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
              Showroom & Yard
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={SITE_INFO.phoneHref}
                  className="transition-colors hover:text-gold-300"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={SITE_INFO.emailHref}
                  className="transition-colors hover:text-gold-300"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div>
                  <p>{SITE_INFO.hours}</p>
                  <p className="text-xs text-ivory/50">{SITE_INFO.sundayHours}</p>
                </div>
              </li>
            </ul>
            <Link
              href="/contact#quote"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase transition-colors hover:text-gold-300"
            >
              Request Yard Visit <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold-500/15 pt-7 text-xs text-ivory/55 sm:flex-row">
          <p>© {new Date().getFullYear()} OSKA Ventures LLP. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-gold-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-gold-300"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
