"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

const HERO_WORDS = [
  "WE BUILD",
  "DIGITAL PRODUCTS",
  "FOR YOU.",
];

const TICKER_ITEMS =
  "NALADATE • SELAM KITCHEN • WALIA GEBEYA • RESTAURANTS • DATING APPS • MARKETPLACES • WEB APPS • ".repeat(
    4
  );

export default function Home() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setNavScrolled(v > 60));
    return () => unsub();
  }, [scrollY]);

  return (
    <div className="dot-grid min-h-screen">
      {/* ——— Navbar ——— */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navScrolled
            ? "bg-bg/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="#"
            className="font-syne font-bold text-xl text-white flex items-center gap-1"
          >
            Walia Studios
            <span className="text-green">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-0.5 align-middle" />
              Digital
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted hover:text-white font-epilogue text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md"
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white font-epilogue block py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </motion.header>

      <main>
        {/* ——— Hero ——— */}
        <section
          ref={heroRef}
          className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-12"
        >
          <div className="max-w-5xl mx-auto w-full">
            <div className="overflow-hidden">
              {HERO_WORDS.map((word, i) => (
                <motion.h1
                  key={word}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 * i,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`font-syne font-extrabold tracking-tight leading-[0.95] ${
                    i === HERO_WORDS.length - 1
                      ? "text-green text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                      : "text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
                  }`}
                >
                  {word}
                </motion.h1>
              ))}
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-8 max-w-xl text-muted font-epilogue text-base sm:text-lg"
            >
              Apps, websites, and platforms for businesses and communities that
              the world is just now discovering.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="#work"
                className="inline-flex items-center justify-center px-8 py-4 bg-green text-bg font-syne font-bold text-sm uppercase tracking-wider hover:bg-green/90 transition-colors rounded-sm animate-pulse-glow"
                style={{
                  boxShadow: "0 0 24px rgba(0, 232, 122, 0.4)",
                }}
              >
                See Our Work
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-border text-white font-syne font-bold text-sm uppercase tracking-wider hover:border-green hover:text-green transition-colors rounded-sm"
              >
                Get a Quote
              </Link>
            </motion.div>
          </div>

          <div className="mt-auto pt-12 overflow-hidden border-t border-border">
            <div className="flex w-max animate-ticker">
              <span className="font-syne font-bold text-muted text-sm sm:text-base whitespace-nowrap pr-8">
                {TICKER_ITEMS}
              </span>
              <span className="font-syne font-bold text-muted text-sm sm:text-base whitespace-nowrap pr-8">
                {TICKER_ITEMS}
              </span>
            </div>
          </div>
        </section>

        {/* ——— About Strip ——— */}
        <SectionFade>
          <section className="bg-surface border-y border-border py-16 sm:py-20 px-6">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-12 text-center sm:text-left">
              <StatBlock number="3" label="Products Launched" />
              <StatBlock number="16" label="Languages Supported" />
              <StatBlock number="1" label="Community Served" />
            </div>
            <p className="max-w-2xl mx-auto mt-12 text-center text-muted font-epilogue text-sm sm:text-base">
              We&apos;re an LA-based studio building digital infrastructure
              for businesses and communities.
            </p>
          </section>
        </SectionFade>

        {/* ——— Work ——— */}
        <section id="work" className="py-20 sm:py-28 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionFade>
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mb-14">
                WHAT WE&apos;VE BUILT
              </h2>
            </SectionFade>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <WorkCard
                tag="DATING APP • iOS & ANDROID"
                title="NalaDate"
                description="A full-stack dating app with real-time chat, video calling, multilingual support across 16 languages, Stripe payments, and Google Play deployment."
                stack={["Next.js", "Supabase", "Stripe", "Vercel", "PWA"]}
                link="https://naladate.com"
                linkLabel="Visit NalaDate"
                bgClass="bg-[#0A1512]"
                showPlaceholder
                placeholderTitle="NalaDate"
                placeholderSubtitle="Dating App"
                icon={
                  <svg
                    className="w-8 h-8 text-green/40"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                }
              />
              <WorkCard
                tag="RESTAURANT WEBSITE • DEMO"
                title="Selam Kitchen"
                description="A premium Ethiopian restaurant web app with bilingual EN/Amharic support, online ordering flow, animated menu, and full mobile-first design."
                stack={["Next.js", "Framer Motion", "Tailwind", "Vercel"]}
                link="https://selamkitchen.vercel.app"
                linkLabel="View Demo"
                bgClass="bg-[#0A1512]"
                showPlaceholder
                placeholderTitle="Selam Kitchen"
                placeholderSubtitle="Ethiopian Restaurant"
                icon={
                  <svg
                    className="w-8 h-8 text-gold/40"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
                  </svg>
                }
              />
              <WorkCard
                tag="AI PRODUCT • WEB APP"
                title="Teret-Teret"
                description="Teret-Teret is an AI-powered bedtime storytelling app inspired by Ethiopian traditions. Parents can generate magical children's stories in multiple languages, complete with cultural themes and positive lessons."
                stack={["AI", "Next.js", "Vercel"]}
                link="https://teret-teret.vercel.app"
                linkLabel="Try Teret-Teret"
                bgClass="bg-[#0A1512]"
                badge="AI Product"
                showPlaceholder
                placeholderTitle="Teret-Teret"
                placeholderSubtitle="AI Bedtime Stories"
                icon={
                  <svg
                    className="w-8 h-8 text-green/40"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                }
              />
            </div>
          </div>
        </section>

        {/* ——— Services ——— */}
        <section id="services" className="py-20 sm:py-28 px-6 bg-surface/50">
          <div className="max-w-6xl mx-auto">
            <SectionFade>
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mb-14">
                WHAT WE BUILD FOR YOU
              </h2>
            </SectionFade>
            <div className="grid md:grid-cols-3 gap-6">
              <ServiceCard
                icon="globe"
                title="Business Websites"
                description="Professional websites for restaurants, salons, retail, and service businesses. Bilingual support, online menus, booking systems, and mobile-first design."
                price="$800"
              />
              <ServiceCard
                icon="layers"
                title="Web Applications"
                description="Custom web apps with user accounts, payments, dashboards, and real-time features. Built to scale from day one."
                price="$2,500"
              />
              <ServiceCard
                icon="smartphone"
                title="Mobile Apps"
                description="Full-stack PWAs and native-ready apps deployable to Google Play and App Store. We've done it — we'll do it for you."
                price="$5,000"
              />
            </div>
          </div>
        </section>

        {/* ——— Pricing ——— */}
        <section id="pricing" className="py-20 sm:py-28 px-6">
          <div className="max-w-6xl mx-auto">
            <SectionFade>
              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mb-14">
                SIMPLE PRICING
              </h2>
            </SectionFade>
            <div className="grid md:grid-cols-3 gap-6">
              <PricingCard
                name="Starter"
                price="$800"
                features={[
                  "5-page website",
                  "Mobile responsive",
                  "EN + Amharic support",
                  "Contact form",
                  "Google Maps",
                  "1 revision round",
                  "Delivered in 7 days",
                ]}
                popular={false}
              />
              <PricingCard
                name="Standard"
                price="$2,000"
                features={[
                  "Everything in Starter",
                  "Online ordering or booking system",
                  "Admin dashboard",
                  "Payment integration",
                  "Push notifications",
                  "2 revision rounds",
                  "Delivered in 14 days",
                ]}
                popular={true}
              />
              <PricingCard
                name="Custom"
                price="Starting at $5,000"
                features={[
                  "Full mobile app",
                  "User accounts & profiles",
                  "Real-time features",
                  "App Store deployment",
                  "Ongoing support",
                  "Timeline TBD",
                ]}
                popular={false}
              />
            </div>
          </div>
        </section>

        {/* ——— CTA ——— */}
        <section
          id="contact"
          className="py-20 sm:py-28 px-6 bg-[linear-gradient(180deg,rgba(0,232,122,0.08)_0%,rgba(0,232,122,0.02)_100%)]"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center rounded-2xl border border-green/30 bg-surface/80 py-16 sm:py-20 px-8 sm:px-12"
            style={{
              boxShadow: "inset 0 0 100px rgba(0, 232, 122, 0.08), 0 0 60px rgba(0, 232, 122, 0.06)",
            }}
          >
            <h2 className="font-syne font-extrabold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Ready to build something?
            </h2>
            <p className="text-muted font-epilogue text-base sm:text-lg mb-10">
              We work with small businesses across Los Angeles and beyond. Let&apos;s talk.
            </p>
            <motion.a
              href="mailto:info@waliastudios.media"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-10 py-4 bg-green text-bg font-syne font-bold text-sm uppercase tracking-wider rounded-sm hover:bg-green/90 transition-colors animate-pulse-glow"
              style={{
                boxShadow: "0 0 30px rgba(0, 232, 122, 0.5)",
              }}
            >
              Book a Free Call
            </motion.a>
            <p className="mt-6 text-muted font-epilogue text-sm">
              <a href="tel:+13236940107" className="hover:text-green transition-colors">
                (323) 694-0107
              </a>
            </p>
          </motion.div>
        </section>

        {/* ——— Footer ——— */}
        <footer className="border-t border-border py-12 px-6 bg-surface">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <Link
              href="#"
              className="font-syne font-bold text-lg text-white flex items-center gap-1"
            >
              Walia Studios
              <span className="text-green">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green mr-0.5 align-middle" />
                Digital
              </span>
            </Link>
            <ul className="flex items-center gap-6">
              <li>
                <Link href="#" className="text-muted hover:text-white text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#work" className="text-muted hover:text-white text-sm">
                  Work
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-muted hover:text-white text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted hover:text-white text-sm">
                  Pricing
                </Link>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted">
              <a
                href="mailto:info@waliastudios.media"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green transition-colors"
              >
                info@waliastudios.media
              </a>
              <span className="hidden sm:inline">·</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green transition-colors"
              >
                Instagram
              </a>
              <span className="hidden sm:inline">·</span>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
          <p className="max-w-6xl mx-auto mt-8 pt-8 border-t border-border text-center text-muted text-xs">
            © 2026 Walia Studios. Los Angeles, CA.
          </p>
        </footer>
      </main>
    </div>
  );
}

function SectionFade({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function StatBlock({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div>
      <span className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl text-white block">
        {number}
      </span>
      <span className="font-epilogue text-muted text-sm mt-1 block">
        {label}
      </span>
    </div>
  );
}

function WorkCard({
  tag,
  title,
  description,
  stack,
  link,
  linkLabel,
  bgClass,
  icon,
  badge,
  showPlaceholder,
  placeholderTitle,
  placeholderSubtitle,
}: {
  tag: string;
  title: string;
  description: string;
  stack: string[];
  link: string;
  linkLabel: string;
  bgClass: string;
  icon: React.ReactNode;
  badge?: string;
  showPlaceholder?: boolean;
  placeholderTitle?: string;
  placeholderSubtitle?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4 }}
      className={`relative rounded-xl border border-border overflow-hidden p-6 sm:p-8 transition-shadow hover:shadow-[0_0_40px_rgba(0,232,122,0.15)] hover:border-green/50 ${bgClass}`}
    >
      <div className="absolute top-4 right-4 opacity-60 flex items-center gap-2">
        {badge && (
          <span className="px-2 py-0.5 rounded text-[10px] font-syne font-bold uppercase tracking-wider bg-green/20 text-green border border-green/40">
            {badge}
          </span>
        )}
        {icon}
      </div>
      {showPlaceholder && (
        <div
          className="mb-4 rounded-lg overflow-hidden min-h-[100px] flex flex-col items-center justify-center text-center"
          style={{
            background: "linear-gradient(135deg, rgba(0,232,122,0.15) 0%, rgba(201,168,76,0.08) 100%)",
            border: "1px solid rgba(0,232,122,0.2)",
          }}
        >
          <span className="font-syne font-bold text-lg text-white">{placeholderTitle ?? title}</span>
          <span className="font-epilogue text-sm text-muted">{placeholderSubtitle ?? ""}</span>
        </div>
      )}
      <p className="font-epilogue text-xs text-muted uppercase tracking-wider mb-2">
        {tag}
      </p>
      <h3 className="font-syne font-bold text-2xl sm:text-3xl text-white mb-3">
        {title}
      </h3>
      <p className="font-epilogue text-muted text-sm mb-4 max-w-md">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {stack.map((s) => (
          <span
            key={s}
            className="px-2 py-1 rounded bg-white/5 text-muted text-xs font-epilogue"
          >
            {s}
          </span>
        ))}
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-4 py-2 rounded-sm bg-green/20 text-green font-epilogue text-sm font-medium hover:bg-green/30 transition-colors border border-green/40"
      >
        {linkLabel} →
      </a>
    </motion.article>
  );
}

function ServiceCard({
  icon,
  title,
  description,
  price,
}: {
  icon: "globe" | "layers" | "smartphone";
  title: string;
  description: string;
  price: string;
}) {
  const Icon = () => {
    if (icon === "globe")
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      );
    if (icon === "layers")
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      );
    return (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4 }}
      className="rounded-xl border border-border bg-surface p-6 sm:p-8 transition-shadow hover:shadow-[0_0_40px_rgba(0,232,122,0.12)] hover:border-green/40"
    >
      <div className="text-green mb-4">
        <Icon />
      </div>
      <h3 className="font-syne font-bold text-xl text-white mb-2">{title}</h3>
      <p className="font-epilogue text-muted text-sm mb-4">{description}</p>
      <p className="font-syne font-bold text-green">
        Starting at: <span className="text-white">{price}</span>
      </p>
    </motion.article>
  );
}

function PricingCard({
  name,
  price,
  features,
  popular,
}: {
  name: string;
  price: string;
  features: string[];
  popular: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4 }}
      className={`relative rounded-xl border p-6 sm:p-8 ${
        popular
          ? "border-green bg-surface shadow-[0_0_40px_rgba(0,232,122,0.1)]"
          : "border-border bg-surface"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-green text-bg font-syne font-bold text-xs uppercase tracking-wider rounded">
          Most Popular
        </span>
      )}
      <h3 className="font-syne font-bold text-2xl text-white">{name}</h3>
      <p className="font-syne font-extrabold text-3xl text-green mt-2">{price}</p>
      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="font-epilogue text-muted text-sm flex items-start gap-2">
            <span className="text-green mt-0.5">✓</span>
            {f}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
