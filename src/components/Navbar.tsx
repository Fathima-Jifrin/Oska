"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-forest-900/95 backdrop-blur-md border-b border-gold-500/25 py-3 shadow-lg shadow-black/20"
            : "bg-gradient-to-b from-forest-950/90 via-forest-950/60 to-transparent border-b border-gold-500/10 py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="OSKA Ventures LLP Home"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-gold-500/35 bg-forest-900 shadow-sm transition-transform duration-300 group-hover:border-gold-400">
              <Image
                src="/images/oska-logo.png"
                alt="OSKA Ventures LLP Logo"
                fill
                className="object-cover object-top scale-110"
                sizes="44px"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-semibold tracking-[0.14em] text-ivory transition-colors group-hover:text-gold-300">
                {SITE_INFO.shortName}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.22em] text-gold-400 uppercase">
                Ventures LLP
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - matches Image 2 structure & order */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-[14px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-gold-400"
                      : "text-ivory/85 hover:text-gold-300"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gold-400 transition-transform duration-300 origin-center ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact#quote"
              className="ml-2 inline-flex items-center justify-center rounded-md bg-gold-500 px-5 py-2.5 text-[13.5px] font-semibold tracking-wide text-forest-950 shadow-sm transition-all duration-200 hover:bg-gold-400 hover:shadow-md hover:shadow-gold-500/20"
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gold-500/30 bg-forest-900/70 text-ivory transition-colors hover:border-gold-400 hover:text-gold-300 lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="fixed right-0 top-0 flex h-full w-80 max-w-full flex-col justify-between border-l border-gold-500/20 bg-forest-900 px-7 pb-8 pt-24 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`border-b border-gold-500/10 py-3 font-serif text-2xl transition-colors ${
                      isActive
                        ? "text-gold-400"
                        : "text-ivory/90 hover:text-gold-300"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <Link
                href="/contact#quote"
                className="mt-6 inline-flex items-center justify-center rounded-md bg-gold-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-forest-950 transition-colors hover:bg-gold-400"
              >
                Get a Quote
              </Link>
            </nav>

            <div className="border-t border-gold-500/15 pt-5 text-xs text-ivory/70">
              <p className="font-medium text-gold-400">{SITE_INFO.phoneDisplay}</p>
              <p className="mt-1">{SITE_INFO.email}</p>
              <p className="mt-2 leading-relaxed text-ivory/60">{SITE_INFO.address}</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
