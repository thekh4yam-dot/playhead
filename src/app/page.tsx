"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaWhatsapp, FaChevronDown } from "react-icons/fa";
import { SiBinance } from "react-icons/si";
import { site } from "@/config/site";
import ScrollProgress from "@/components/ScrollProgress";
import BrowserMockup from "@/components/BrowserMockup";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

const waLink = `https://wa.me/${site.screenshotWhatsapp}?text=${encodeURIComponent(
  site.screenshotWhatsappMessage
)}`;

function PriceTag({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const priceSize =
    size === "lg" ? "text-6xl" : size === "sm" ? "text-lg" : "text-3xl";
  const strikeSize = size === "sm" ? "text-xs" : "text-sm";

  return (
    <span className={`inline-flex items-baseline gap-2.5 ${className}`}>
      <span className={`font-display font-extrabold ${priceSize}`}>
        {site.price}
      </span>
      <span className={`${strikeSize} text-[--color-fg]/40 line-through`}>
        {site.originalPrice}
      </span>
    </span>
  );
}

function ScarcityBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[--color-fg]/25 px-3 py-1 font-mono text-[9px] tracking-widest text-[--color-fg]/60">
      {site.scarcityBadge.toUpperCase()}
    </span>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="relative overflow-hidden bg-[--color-bg] text-[--color-fg]">
      <ScrollProgress />

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <span className="font-display text-xl font-extrabold tracking-tight">
          {site.brand}
        </span>
        <div className="hidden items-center gap-3 sm:flex">
          <a
            href={site.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide text-[--color-fg]/70 transition-colors duration-300 hover:text-[--color-fg]"
          >
            See Demo
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 border border-[--color-fg]/25 px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 hover:border-[--color-fg]"
          >
            Get the template — {site.price}
          </a>
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* HERO */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative flex min-h-screen flex-col justify-center px-6 pt-24 sm:px-10 lg:px-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-6 font-mono text-xs tracking-[0.3em] text-[--color-fg]/50">
            {site.heroEyebrow}
          </p>
          <h1 className="max-w-4xl font-display text-[11vw] font-extrabold uppercase leading-[0.9] tracking-tight sm:text-[7vw] lg:text-[5.2vw]">
            {site.heroHeadline}
          </h1>
          <p className="mt-8 max-w-lg text-base text-[--color-fg]/60 sm:text-lg">
            {site.heroSubtext}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <ScarcityBadge />
            <PriceTag size="sm" />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-[--color-fg] px-6 py-3 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.03]"
            >
              Get it for {site.price}
            </a>
            <a
              href={site.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[--color-fg]/30 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:border-[--color-fg]"
            >
              See live demo
            </a>
          </div>
        </motion.div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PROBLEM */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.01 — THE PROBLEM
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
            {site.problemHeadline}
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {site.problems.map((p, i) => (
            <Reveal key={i} delay={i * 0.1} className="border-l border-[--color-fg]/15 pl-6">
              <h3 className="font-display text-xl font-bold uppercase">
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-[--color-fg]/60">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* LIVE PREVIEW + FEATURES */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.02 — WHAT YOU GET
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
            {site.featuresHeadline}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-10">
          <Reveal delay={0.1}>
            <BrowserMockup url={site.demoUrl} />
            <a
              href={site.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-[--color-fg]/30 px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 hover:border-[--color-fg]"
            >
              Open full preview ↗
            </a>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="flex flex-col gap-4">
              {site.features.map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[--color-fg]/10">
                    <FaCheck size={10} />
                  </span>
                  <span className="text-[--color-fg]/80">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* TEMPLATE GALLERY */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.03 — TEMPLATES
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
            {site.templatesHeadline}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Available template */}
          <Reveal className="group relative flex flex-col overflow-hidden border border-[--color-fg]/20 transition-colors duration-300 hover:border-[--color-fg]/50">
            <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]">
              <span className="font-mono text-[10px] tracking-widest text-[--color-fg]/30">
                {site.liveTemplate.id}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="flex w-fit items-center gap-1.5 rounded-full bg-[#A7E8B4] px-2.5 py-1 font-mono text-[9px] tracking-widest text-[#0a0a0a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]/50" />
                {site.liveTemplate.tag}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold uppercase">
                {site.liveTemplate.name}
              </h3>
              <p className="text-sm text-[--color-fg]/55">
                {site.liveTemplate.description}
              </p>
              <PriceTag size="sm" className="mt-1" />
              <a
                href="#pricing"
                className="mt-2 text-sm font-medium underline underline-offset-4 opacity-80 transition-opacity hover:opacity-100"
              >
                Get this template →
              </a>
            </div>
          </Reveal>

          {/* Coming soon templates */}
          {site.comingSoonTemplates.map((t, i) => (
            <Reveal
              key={t.id}
              delay={(i + 1) * 0.08}
              className="relative flex flex-col overflow-hidden border border-[--color-fg]/10 opacity-60"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-[--color-fg]/5">
                <span className="font-mono text-[10px] tracking-widest text-[--color-fg]/25">
                  {t.id}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <span className="w-fit rounded-full border border-[--color-fg]/25 px-2.5 py-1 font-mono text-[9px] tracking-widest text-[--color-fg]/50">
                  COMING SOON
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase text-[--color-fg]/70">
                  {t.name}
                </h3>
                <p className="text-sm text-[--color-fg]/40">{t.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PROCESS */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-14 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.04 — HOW IT WORKS
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {site.process.map((step, i) => (
            <Reveal key={i} delay={i * 0.08} className="border-l border-[--color-fg]/15 pl-6">
              <span className="font-mono text-sm text-[--color-fg]/40">
                {step.timecode}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold uppercase">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-[--color-fg]/60">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* PRICING */}
      {/* ---------------------------------------------------------------- */}
      <section id="pricing" className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.05 — PRICING
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
            One price. No subscription.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Price card */}
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between border border-[--color-fg]/20 p-8">
              <div>
                <span className="font-mono text-xs tracking-widest text-[--color-fg]/40">
                  {site.liveTemplate.name.toUpperCase()}
                </span>
                <div className="mt-4">
                  <ScarcityBadge />
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <PriceTag size="lg" />
                  <span className="text-sm text-[--color-fg]/50">one-time</span>
                </div>
                <p className="mt-3 text-sm text-[--color-fg]/55">
                  {site.priceNote}
                </p>
                <p className="mt-2 text-sm text-[--color-fg]/45">
                  {site.scarcityNote}
                </p>

                <ul className="mt-8 flex flex-col gap-3">
                  {site.features.slice(0, 5).map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <FaCheck size={11} className="mt-1 shrink-0 text-[--color-fg]/70" />
                      <span className="text-[--color-fg]/75">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#payment-methods"
                className="mt-10 inline-flex items-center justify-center bg-[--color-fg] px-6 py-3 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.02]"
              >
                Pay now
              </a>
            </div>
          </Reveal>

          {/* Payment methods */}
          <div id="payment-methods" className="flex flex-col gap-6 lg:col-span-3">
            <Reveal className="text-sm text-[--color-fg]/55">
              {site.paymentInstructionsIntro}
            </Reveal>

            <Reveal
              delay={0.05}
              className="flex flex-col gap-3 border border-[--color-fg]/15 p-6"
            >
              <div className="flex items-center gap-2">
                <SiBinance size={18} />
                <h3 className="font-display text-lg font-bold uppercase">
                  Binance Pay
                </h3>
              </div>
              <p className="text-sm text-[--color-fg]/60">{site.binancePay.note}</p>
              <div className="mt-1 flex items-center justify-between rounded-md bg-[--color-fg]/5 px-4 py-3">
                <span className="font-mono text-xs tracking-wider text-[--color-fg]/50">
                  PAY ID
                </span>
                <span className="font-mono text-sm">{site.binancePay.payId}</span>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col gap-3 border border-[--color-fg]/15 p-6"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[--color-fg] font-mono text-[10px] font-bold text-[--color-bg]">
                  N
                </span>
                <h3 className="font-display text-lg font-bold uppercase">
                  NayaPay
                </h3>
                <span className="font-mono text-[9px] tracking-widest text-[--color-fg]/40">
                  PAKISTAN
                </span>
              </div>
              <p className="text-sm text-[--color-fg]/60">{site.nayaPay.note}</p>
              <div className="mt-1 flex items-center justify-between rounded-md bg-[--color-fg]/5 px-4 py-3">
                <span className="font-mono text-xs tracking-wider text-[--color-fg]/50">
                  NUMBER
                </span>
                <span className="font-mono text-sm">{site.nayaPay.number}</span>
              </div>
            </Reveal>

            <Reveal
              delay={0.15}
              className="flex flex-col gap-4 border border-[--color-fg]/25 bg-[--color-fg]/5 p-6"
            >
              <h3 className="font-display text-lg font-bold uppercase">
                After you pay
              </h3>
              <p className="text-sm text-[--color-fg]/65">
                Send your payment screenshot on WhatsApp (fastest) or email, along
                with your name, Instagram, WhatsApp number, brand color, and 4
                video links. We verify and start building right away — delivered
                in max 14 hours, usually within the hour.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[--color-fg] px-5 py-3 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <FaWhatsapp size={16} />
                  Send screenshot on WhatsApp
                </a>
                <a
                  href={`mailto:${site.screenshotEmail}`}
                  className="inline-flex items-center gap-2 border border-[--color-fg]/30 px-5 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:border-[--color-fg]"
                >
                  Or email us
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-28 sm:px-10 lg:px-16">
        <Reveal>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-[--color-fg]/40">
            SC.06 — FAQ
          </p>
          <h2 className="max-w-2xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl">
            {site.faqHeadline}
          </h2>
        </Reveal>

        <div className="mt-14 flex max-w-3xl flex-col divide-y divide-[--color-fg]/10 border-y border-[--color-fg]/10">
          {site.faq.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-bold uppercase sm:text-xl">
                    {item.q}
                  </span>
                  <FaChevronDown
                    size={14}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm text-[--color-fg]/60">{item.a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FINAL CTA */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-t border-[--color-fg]/10 px-6 py-32 sm:px-10 lg:px-16">
        <Reveal>
          <h2 className="max-w-2xl font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-7xl">
            {site.finalCtaHeadline}
          </h2>
          <p className="mt-6 text-[--color-fg]/60">{site.finalCtaSubtext}</p>
          <div className="mt-6 flex items-center gap-3">
            <ScarcityBadge />
            <PriceTag size="md" />
          </div>
          <a
            href="#pricing"
            className="mt-8 inline-flex items-center gap-2 bg-[--color-fg] px-7 py-4 text-sm font-medium tracking-wide text-[--color-bg] transition-transform duration-300 hover:scale-[1.03]"
          >
            Get it for {site.price}
          </a>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FOOTER */}
      {/* ---------------------------------------------------------------- */}
      <footer className="flex flex-col items-start justify-between gap-4 border-t border-[--color-fg]/10 px-6 py-8 text-xs text-[--color-fg]/40 sm:flex-row sm:items-center sm:px-10 lg:px-16">
        <span>
          © {new Date().getFullYear()} {site.brand}. {site.brandTagline}.
        </span>
        <span className="font-mono tracking-widest">END OF REEL</span>
      </footer>
    </main>
  );
}
