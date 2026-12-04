"use client";

import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function WhatsAppFab() {
  const message = encodeURIComponent(
    "Hello OSKA Ventures LLP, I would like to enquire about granite / natural stone slabs and pricing."
  );
  const href = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Stone Enquiry"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold-500/45 bg-forest-900 px-4 py-3 text-xs font-semibold tracking-wide text-ivory shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-forest-800"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-forest-950 transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
