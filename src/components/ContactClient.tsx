"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FAQS, SITE_INFO, STONE_SERVICES } from "@/data/site";

const SERVICE_OPTIONS = [
  ...STONE_SERVICES.map((s) => s.title),
  "River Pebbles & Landscaping Stone",
  "Direct Quarry / Export Wholesale Lot",
];

export function ContactClient() {
  const searchParams = useSearchParams();
  const stoneParam = searchParams.get("stone") ?? "";
  const serviceParam = searchParams.get("service") ?? "";

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (serviceParam && SERVICE_OPTIONS.includes(serviceParam)) {
      setService(serviceParam);
    }
    if (stoneParam) {
      setDetails(
        `Interested in ${stoneParam}. Please share slab availability, finish options, and pricing per sq.ft.`
      );
    }
  }, [stoneParam, serviceParam]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const summary = [
      "Hello OSKA Ventures LLP,",
      fullName ? `Name: ${fullName}` : "",
      phone ? `Phone: ${phone}` : "",
      `Requirement: ${service}`,
      stoneParam ? `Stone: ${stoneParam}` : "",
      details ? `Details: ${details}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
  };

  return (
    <>
      <section id="quote" className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Quote Form */}
          <div className="rounded-md border border-stone-border bg-white p-6 shadow-sm sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Direct Yard Quote
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-4xl">
              Tell us about your project
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
              Share your approximate square footage, preferred granite or marble,
              and city. Our stone consultants reply within one business day.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-md border border-gold-500/40 bg-forest-900 p-8 text-ivory">
                <div className="flex items-center gap-3 text-gold-400">
                  <CheckCircle2 className="h-6 w-6" />
                  <h3 className="font-serif text-2xl font-semibold text-ivory">
                    Enquiry Received
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                  Thank you{fullName ? `, ${fullName}` : ""}. Your quote request for{" "}
                  <span className="font-semibold text-gold-300">{service}</span> has
                  been logged. Want an even faster yard stock check? Send this
                  summary straight to our WhatsApp desk.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-5 py-3 text-xs font-semibold tracking-wider text-forest-950 uppercase transition-colors hover:bg-gold-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setPhone("");
                      setEmail("");
                      setDetails("");
                    }}
                    className="rounded-md border border-ivory/25 px-5 py-3 text-xs font-semibold tracking-wider text-ivory uppercase hover:border-gold-400 hover:text-gold-300"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-forest-900 uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Arjun Menon"
                      className="mt-2 w-full rounded-md border border-stone-border bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-forest-900 uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-2 w-full rounded-md border border-stone-border bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-forest-900 uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-md border border-stone-border bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-forest-900 uppercase"
                    >
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 w-full rounded-md border border-stone-border bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-gold-500 focus:bg-white focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-[11px] font-semibold tracking-[0.16em] text-forest-900 uppercase"
                  >
                    Project Details & Approximate Area
                  </label>
                  <textarea
                    id="details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Mention stone variety (e.g. Absolute Black, Hassan Green), approximate sq.ft., finish, and delivery city..."
                    className="mt-2 w-full rounded-md border border-stone-border bg-ivory/60 px-4 py-3 text-sm text-charcoal focus:border-gold-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-gold-500 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-forest-950 uppercase shadow-sm transition-colors hover:bg-gold-400"
                  >
                    <Send className="h-4 w-4" />
                    Request Quote
                  </button>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-forest-900/25 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-forest-900 uppercase transition-colors hover:border-gold-500 hover:text-gold-600"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-600" />
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Showroom Details & Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-md border border-gold-500/25 bg-forest-900 p-7 text-ivory shadow-lg">
              <p className="text-xs font-semibold tracking-[0.24em] text-gold-400 uppercase">
                Showroom & Slab Yard
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-ivory">
                {SITE_INFO.companyName}
              </h3>

              <ul className="mt-6 space-y-5 text-sm text-ivory/85">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      Address
                    </p>
                    <p className="mt-0.5 leading-relaxed">{SITE_INFO.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      Phone
                    </p>
                    <a
                      href={SITE_INFO.phoneHref}
                      className="mt-0.5 block hover:text-gold-300"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      Email
                    </p>
                    <a
                      href={SITE_INFO.emailHref}
                      className="mt-0.5 block hover:text-gold-300"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-gold-300 uppercase">
                      Yard Hours
                    </p>
                    <p className="mt-0.5">{SITE_INFO.hours}</p>
                    <p className="text-xs text-ivory/60">
                      {SITE_INFO.sundayHours}
                    </p>
                  </div>
                </li>
              </ul>

              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-400 uppercase hover:text-gold-300"
              >
                Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="overflow-hidden rounded-md border border-stone-border bg-stone-beige shadow-sm">
              <iframe
                title="OSKA Ventures LLP Location Map"
                src="https://www.google.com/maps?q=Kochi,Kerala&output=embed"
                loading="lazy"
                className="h-64 w-full border-0 grayscale-[20%] contrast-[1.05]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Working FAQ Accordion */}
      <section className="border-t border-stone-border bg-stone-beige py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-600 uppercase">
              Common Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900 sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-md border border-stone-border bg-ivory"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-stone-beige/40"
                  >
                    <span className="font-serif text-xl font-semibold text-forest-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-stone-border/70 px-6 py-4 text-sm leading-relaxed text-charcoal-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
