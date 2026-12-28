"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import logoPutih from "@/assets/logo/logoputih.png";

const INQUIRY_SERVICES = [
  "Photography",
  "Videography",
  "Event Documentation",
  "Social Media Content",
  "Full Campaign Production",
  "Architecture",
  "Wedding / Prewedding",
  "VFX",
  "3D Motion",
  "Personal",
];

export default function ContactFooter() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Photography",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t-2 border-white/10 bg-black pt-24 pb-12 text-white sm:pt-36"
    >
      {/* Ambient #29524A glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-pine-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 gap-14 pb-20 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-inter-var text-xs font-semibold tracking-[0.24em] text-pine-200 uppercase">
                Start a Conversation
              </span>
            </div>

            <h2 className="font-inter-var text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-white uppercase sm:text-5xl lg:text-6xl">
              Let&apos;s bring your next{" "}
              <span className="font-sloop block pt-2 text-[1.35em] leading-[0.78] normal-case text-warm-ivory">
                story to life.
              </span>
            </h2>

            <p className="mt-6 max-w-md font-inter-var text-sm leading-relaxed text-pine-200/85 sm:text-base">
              Tell us what you are planning, your target date, and what you need
              shot. Our team will follow up with a clear production plan and
              quote.
            </p>

            {/* Studio Contact Details */}
            <div className="mt-10 space-y-4 border-t-2 border-pine-300/15 pt-8">
              <a
                href="mailto:admin@honesstudio.com"
                className="group flex items-center gap-3.5 text-pine-100 transition-colors hover:text-warm-ivory"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <Mail className="h-4 w-4 text-pine-300" />
                </span>
                <div>
                  <p className="font-inter-italic text-xs text-pine-300">
                    New Projects &amp; Bookings
                  </p>
                  <p className="font-inter-var text-sm font-medium">
                    admin@honesstudio.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+628138880906"
                className="group flex items-center gap-3.5 text-pine-100 transition-colors hover:text-warm-ivory"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <Phone className="h-4 w-4 text-pine-300" />
                </span>
                <div>
                  <p className="font-inter-italic text-xs text-pine-300">
                    Phone / WhatsApp
                  </p>
                  <p className="font-inter-var text-sm font-medium">
                    +62 813 888 0906
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 text-pine-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <MapPin className="h-4 w-4 text-pine-300" />
                </span>
                <div>
                  <p className="font-inter-italic text-xs text-pine-300">
                    Studio Base
                  </p>
                  <p className="font-inter-var text-sm font-medium">
                    Jakarta, Indonesia
                  </p>
                </div>
              </div>

              <a
                href="#hero"
                className="group inline-flex items-center gap-3.5 text-pine-100 transition-colors hover:text-warm-ivory"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                  <Instagram className="h-4 w-4 text-pine-300" />
                </span>
                <div>
                  <p className="font-inter-italic text-xs text-pine-300">
                    Visual Journal
                  </p>
                  <p className="font-inter-var text-sm font-medium">
                    @honesstudio
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="rounded-[2rem] border border-white/12 bg-white/[0.03] p-7 shadow-2xl backdrop-blur-xl sm:p-10"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pine-600 text-warm-ivory shadow-lg">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <p className="mt-6 font-sloop text-5xl text-warm-ivory">
                    Thank You
                  </p>
                  <h3 className="mt-2 font-inter-var text-2xl font-bold text-white uppercase">
                    Your brief is in good hands, {name}.
                  </h3>
                  <p className="mt-3 max-w-md font-inter-var text-sm leading-relaxed text-pine-200/85">
                    We have received your note for{" "}
                    <span className="font-inter-italic text-pine-50">
                      {selectedServices.length > 0
                        ? selectedServices.join(", ")
                        : "Visual Production"}
                    </span>
                    . Our team will reach out via{" "}
                    <span className="text-pine-50">{email}</span> or{" "}
                    <span className="text-pine-50">{phone}</span> within one
                    business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setBrand("");
                      setBrief("");
                    }}
                    className="mt-8 rounded-full border border-pine-300/30 px-6 py-2.5 font-inter-var text-xs font-medium tracking-[0.14em] text-pine-100 uppercase transition-colors hover:bg-pine-600"
                  >
                    Send Another Brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-inter-var text-xs font-semibold tracking-[0.18em] text-pine-200 uppercase">
                      Services Needed
                    </label>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {INQUIRY_SERVICES.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`rounded-full border px-4 py-2 font-inter-var text-xs transition-all ${
                              active
                                ? "border-pine-400 bg-pine-600 text-white shadow-sm"
                                : "border-white/15 bg-black text-white/75 hover:border-pine-400/60 hover:text-white"
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-inter-italic text-xs text-pine-200"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Raka Pratama"
                        className="mt-2 w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-inter-var text-sm text-white placeholder:text-white/35 focus:border-pine-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-inter-italic text-xs text-pine-200"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-2 w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-inter-var text-sm text-white placeholder:text-white/35 focus:border-pine-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-inter-italic text-xs text-pine-200"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +62 812 3456 7890"
                        className="mt-2 w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-inter-var text-sm text-white placeholder:text-white/35 focus:border-pine-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-brand"
                        className="block font-inter-italic text-xs text-pine-200"
                      >
                        Brand / Organization
                      </label>
                      <input
                        id="contact-brand"
                        type="text"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        placeholder="Your brand or company name"
                        className="mt-2 w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-inter-var text-sm text-white placeholder:text-white/35 focus:border-pine-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block font-inter-italic text-xs text-pine-200"
                    >
                      Project Vision &amp; Timeline
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Share a quick overview of your project, deliverables, or target shoot date..."
                      className="mt-2 w-full resize-none rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-inter-var text-sm text-white placeholder:text-white/35 focus:border-pine-400 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="font-inter-italic text-xs text-pine-300">
                      Flexible packages built around your shoot and timeline.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-pine-25 px-7 py-3.5 font-inter-var text-xs font-semibold tracking-[0.14em] text-pine-950 uppercase transition-all hover:bg-warm-ivory hover:shadow-[0_0_28px_rgba(243,239,230,0.25)]"
                    >
                      <span>Send Project Brief</span>
                      <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>

        {/* Architectural Footer Base */}
        <div className="border-t-2 border-pine-300/15 pt-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <a
                href="#hero"
                aria-label="Honesstudio Home"
                className="group relative block h-14 w-[240px] overflow-hidden transition-opacity duration-300 hover:opacity-90 focus:outline-none sm:h-16 sm:w-[290px]"
              >
                <Image
                  src={logoPutih}
                  alt="Honesstudio"
                  className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[145%] max-w-none -translate-x-[50.47%] -translate-y-[47.47%] select-none"
                />
              </a>
              <p className="mt-3 max-w-md font-inter-italic text-xs leading-relaxed text-pine-300">
                Independent Creative Agency · Visual Production &amp; Digital
                Content. Photography, Videography, Event Documentation &amp;
                Social Media Content.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              {[
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Showcase", href: "#carousel" },
                { label: "Process", href: "#process" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1 font-inter-var text-xs tracking-[0.14em] text-pine-200 uppercase transition-colors hover:text-warm-ivory"
                >
                  {item.label}
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-pine-300/10 pt-6 font-inter-var text-[11px] text-pine-400">
            <p>© {new Date().getFullYear()} Honesstudio. All rights reserved.</p>
            <p className="font-inter-italic">
              Crafted in #29524A · Inter Variable · Inter Italic · Sloop Script
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
