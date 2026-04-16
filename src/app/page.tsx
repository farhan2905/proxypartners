"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Star,
  Menu,
  X,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Send,
  Check,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ──────────────────────────── helpers ──────────────────────────── */

const EASE = [0.25, 0.1, 0.25, 1] as const;

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[#605f5f] mb-4">
      {children}
    </span>
  );
}

function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#0a0a0a] leading-tight ${className}`}
    >
      {children}
    </h2>
  );
}

/* Count-up stat */
function CountUp({ target, suffix = "", prefix = "", duration = 2000 }: { target: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setDisplay(target);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* ──────────────────────── NAV LINKS DATA ──────────────────────── */

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Cases", href: "#results" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────────── VALUE PROPOSITIONS ──────────────────── */

const VALUES = [
  {
    num: "01",
    title: "We make things simple",
    desc: "No jargon, no overcomplication — just clear steps you can follow to grow your brand.",
  },
  {
    num: "02",
    title: "We focus on real results",
    desc: "Every strategy is designed to help you launch faster, grow smarter, and increase profits.",
  },
  {
    num: "03",
    title: "We know what works",
    desc: "With years of hands-on experience across industries, we bring proven marketing strategies.",
  },
  {
    num: "04",
    title: "With you all the way",
    desc: "From your first idea to scaling your business, we provide ongoing support and guidance.",
  },
];

/* ──────────────────────── SERVICES ──────────────────────── */

const SERVICES = [
  {
    num: "01",
    title: "Brand Strategy",
    desc: "We build brand foundations that resonate.",
    items: ["Brand identity", "Messaging", "Visual systems", "Positioning"],
  },
  {
    num: "02",
    title: "Digital Marketing",
    desc: "Data-driven campaigns that convert.",
    items: ["SEO", "Paid ads", "Social media", "Email marketing"],
  },
  {
    num: "03",
    title: "Content Creation",
    desc: "Stories that captivate your audience.",
    items: ["Copywriting", "Video", "Photography", "Design"],
  },
  {
    num: "04",
    title: "Web Development",
    desc: "Websites that perform and impress.",
    items: ["UI/UX design", "Development", "Optimization", "Maintenance"],
  },
  {
    num: "05",
    title: "Analytics & Insights",
    desc: "Turn data into actionable decisions.",
    items: ["Reporting", "A/B testing", "Audience research", "KPI tracking"],
  },
  {
    num: "06",
    title: "Growth Consulting",
    desc: "Strategic guidance for scaling up.",
    items: ["Market expansion", "Partnerships", "Revenue optimization", "Strategy"],
  },
];

/* ──────────────────────── PROCESS STEPS ──────────────────────── */

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We deep-dive into your brand, market, and goals to craft a clear roadmap for growth.",
  },
  {
    num: "02",
    title: "Execute",
    desc: "From creative campaigns to digital builds, we bring the strategy to life with precision.",
  },
  {
    num: "03",
    title: "Scale",
    desc: "We track, optimize, and iterate — continuously growing your impact and ROI.",
  },
];

/* ──────────────────────── STATS ──────────────────────── */

const STATS = [
  { value: 200, suffix: "+", label: "Brands Launched" },
  { value: 5, prefix: "$", suffix: "M+", label: "Revenue Generated" },
  { value: 50, suffix: "+", label: "Team Members" },
  { value: 300, suffix: "%", label: "Average Growth" },
  { value: 12, suffix: "", label: "Countries Reached" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

/* ──────────────────── COMPARISON TABLE ──────────────────── */

const COMPARISONS = [
  {
    criteria: "Strategy",
    without: "Guessing and hoping for the best",
    withUs: "Clear, data-driven marketing roadmap",
  },
  {
    criteria: "Brand Presence",
    without: "Generic and forgettable",
    withUs: "Memorable brand with focused identity",
  },
  {
    criteria: "Growth Speed",
    without: "Slow and inconsistent",
    withUs: "Accelerated, scalable growth",
  },
  {
    criteria: "ROI",
    without: "Uncertain and hard to measure",
    withUs: "Trackable results with clear metrics",
  },
  {
    criteria: "Support",
    without: "You're on your own",
    withUs: "Dedicated team, ongoing guidance",
  },
  {
    criteria: "Results",
    without: "Hit or miss campaigns",
    withUs: "Proven strategies that deliver",
  },
];

/* ──────────────────────── TESTIMONIALS ──────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      "Our 'marketing plan' was basically a bunch of ideas on napkins. In a few weeks, they transformed it into a clear strategy with actual numbers and a launch plan.",
    name: "Cassian Holt",
    title: "Founder at Harbor & Grain",
  },
  {
    quote:
      "I thought marketing would be endless trial and error. Turns out, all I had to do was show up with my vision and they handled the rest beautifully.",
    name: "Ryan Martinez",
    title: "CEO at Ironleaf Ventures",
  },
  {
    quote:
      "We had a million to-dos and no clue where to start. They came in, sorted the chaos, and gave us a plan so clear everything just clicked.",
    name: "Leander Cross",
    title: "Director at Northwind Outfitters",
  },
];

/* ──────────────────────── FAQ ──────────────────────── */

const FAQS = [
  {
    q: "How long does it take to see results?",
    a: "Most clients see initial results within the first 4-6 weeks. Significant, measurable impact typically follows within 2-3 months of consistent execution.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Absolutely. We work with businesses of all sizes — from startups to enterprise. Our strategies are tailored to your specific goals and budget.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We've worked across tech, retail, hospitality, healthcare, finance, and more. Our approach is adaptable to any industry.",
  },
  {
    q: "What's included in a typical engagement?",
    a: "Every engagement includes strategy development, creative execution, performance tracking, and ongoing optimization. We customize based on your needs.",
  },
  {
    q: "How do you measure success?",
    a: "We set clear KPIs at the start and provide transparent reporting. Metrics include traffic, conversions, revenue growth, brand awareness, and ROI.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes — we can complement your in-house team, provide training, or handle everything end-to-end. Flexible to your needs.",
  },
];

/* ──────────────────── MARQUEE ITEMS ──────────────────── */

const MARQUEE_ITEMS = [
  "200+ Brands Launched",
  "$5M+ Revenue Generated",
  "50+ Team Members",
  "8+ Years Experience",
  "300% Avg Growth",
  "12 Countries Reached",
];

/* ═══════════════════════ MAIN PAGE ═══════════════════════ */

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-[#f4f2ee]">
      {/* ═══════ 1. NAVBAR ═══════ */}
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-48px)] max-w-[1100px] glass-nav transition-all duration-300 ${
          scrolled ? "top-3 shadow-lg" : "top-5"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 sm:px-7 sm:py-4">
          {/* Logo */}
          <a href="#" className="text-white font-bold text-lg sm:text-xl tracking-tight shrink-0">
            ALBATROS.
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[#e83043] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#d42a3c] transition-colors shrink-0"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-white"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[300px] bg-[#0a0a0a] z-50 flex flex-col p-8"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="self-end text-white mb-10"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-white/80 hover:text-white text-lg font-medium transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-8 inline-flex items-center justify-center gap-2 bg-[#e83043] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#d42a3c] transition-colors"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ═══════ 2. HERO ═══════ */}
      <section
        className="relative min-h-screen flex items-center justify-center px-6 pt-28 pb-16"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(228,254,123,0.12) 0%, transparent 60%), #f4f2ee",
        }}
      >
        <div className="max-w-[700px] mx-auto text-center">
          <FadeIn>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] bg-[#e4fe7b] text-[#0a0a0a] px-4 py-1.5 rounded-full mb-6">
              Marketing Agency
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] text-[#0a0a0a] leading-[1.05] mb-6">
              We think, you grow — that&apos;s the deal.
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-base sm:text-lg text-[#605f5f] leading-relaxed max-w-[560px] mx-auto mb-8">
              We take your big ideas and turn them into clear, winning strategies. From brand
              strategy to full-scale execution, we&apos;re here every step of the way.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#e83043] text-white font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#d42a3c] transition-colors shadow-lg shadow-[#e83043]/20"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#0a0a0a]/20 text-[#0a0a0a] font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#0a0a0a]/5 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="flex items-center justify-center gap-4 text-sm text-[#605f5f]">
              <span>200+ Brands Launched</span>
              <span className="w-1 h-1 rounded-full bg-[#999]" />
              <span>$5M+ Revenue Generated</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ 3. MARQUEE ═══════ */}
      <div className="bg-[#ede9e6] py-4 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6 text-sm sm:text-base font-semibold text-[#605f5f]">
              {item}
              <span className="text-[#c4c0b8]">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════ 4. ABOUT / VALUE PROPS ═══════ */}
      <section id="about" className="py-20 sm:py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[650px] mb-14">
            <SectionLabel>Why Choose Us</SectionLabel>
            <SectionHeading className="mb-5">
              Removing the roadblocks to your success
            </SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              It&apos;s easy to get lost in a sea of advice, conflicting opinions, and endless
              &apos;must-dos.&apos; We filter out the noise, focus on what truly matters, and give you
              the kind of clarity that lets your brand shine.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <StaggerItem key={v.num}>
                <div className="glass-card p-6 sm:p-8 h-full transition-shadow hover:shadow-lg hover:shadow-[rgba(104,99,80,0.12)]">
                  <span className="inline-block text-sm font-bold text-[#0a0a0a] bg-[#e4fe7b] px-3 py-1 rounded-full mb-4">
                    {v.num}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#0a0a0a] mb-3">
                    {v.title}
                  </h3>
                  <p className="text-[15px] text-[#605f5f] leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 5. SERVICES ═══════ */}
      <section id="services" className="py-20 sm:py-24 md:py-28 px-6 bg-[#f0ece6]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[650px] mb-14">
            <SectionLabel>Our Services</SectionLabel>
            <SectionHeading className="mb-5">
              No running around for different experts. We handle it all.
            </SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              Everything your brand needs to grow — from strategy to execution.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <StaggerItem key={s.num}>
                <div className="glass-card p-6 sm:p-8 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[rgba(104,99,80,0.12)]">
                  <span className="inline-block text-xs font-bold text-[#605f5f] tracking-wider mb-4">
                    {s.num}
                  </span>
                  <h3 className="text-xl sm:text-[22px] font-semibold text-[#0a0a0a] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[15px] text-[#605f5f] leading-relaxed mb-5">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#0a0a0a]/80">
                        <Check className="w-3.5 h-3.5 text-[#e83043] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 6. PROCESS ═══════ */}
      <section id="process" className="py-20 sm:py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="text-center max-w-[600px] mx-auto mb-16">
            <SectionLabel>Our Process</SectionLabel>
            <SectionHeading>Making marketing magic in three moves</SectionHeading>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.num}>
                <div className="relative text-center md:text-left">
                  {/* connector line (desktop only) */}
                  {i < STEPS.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px bg-[#0a0a0a]/10" />
                  )}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0a0a0a] text-white text-lg font-bold mb-5 relative z-10">
                    {s.num}
                  </div>
                  <h3 className="text-xl sm:text-[22px] font-semibold text-[#0a0a0a] mb-3">
                    Step {s.num} — {s.title}
                  </h3>
                  <p className="text-[15px] text-[#605f5f] leading-relaxed max-w-[320px] mx-auto md:mx-0">
                    {s.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 7. RESULTS / STATS ═══════ */}
      <section id="results" className="py-20 sm:py-24 md:py-28 px-6 bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="text-center max-w-[600px] mx-auto mb-14">
            <SectionLabel className="!text-[#999]">By The Numbers</SectionLabel>
            <SectionHeading className="!text-white">Numbers don&apos;t lie — and ours speak for themselves.</SectionHeading>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {STATS.map((s) => (
              <StaggerItem key={s.label}>
                <div className="glass-card-dark p-6 sm:p-8 text-center">
                  <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e4fe7b] mb-2">
                    <CountUp target={s.value} suffix={s.suffix} prefix={s.prefix || ""} />
                  </div>
                  <div className="text-sm text-white/50 font-medium">{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 8. COMPARISON TABLE ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee]">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn className="text-center max-w-[650px] mx-auto mb-14">
            <SectionLabel>The Difference</SectionLabel>
            <SectionHeading className="mb-5">Side-by-side, the choice is easy.</SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              Two ways to grow your brand. One gets you results faster, smarter, and stress-free.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="glass-card overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-3 text-sm font-semibold">
                <div className="p-4 sm:p-5 text-[#605f5f]">Criteria</div>
                <div className="p-4 sm:p-5 text-center text-[#999] bg-white/40">Without Us</div>
                <div className="p-4 sm:p-5 text-center text-[#0a0a0a] bg-[#e4fe7b]/30">With Us</div>
              </div>
              {/* Rows */}
              {COMPARISONS.map((c, i) => (
                <div
                  key={c.criteria}
                  className={`grid grid-cols-3 text-sm ${
                    i < COMPARISONS.length - 1 ? "border-t border-black/5" : ""
                  }`}
                >
                  <div className="p-4 sm:p-5 font-semibold text-[#0a0a0a]">{c.criteria}</div>
                  <div className="p-4 sm:p-5 text-center text-[#999] bg-white/20">{c.without}</div>
                  <div className="p-4 sm:p-5 text-center text-[#0a0a0a] font-medium bg-[#e4fe7b]/15">
                    {c.withUs}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ 9. TESTIMONIALS ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f0ece6]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="text-center max-w-[650px] mx-auto mb-14">
            <SectionLabel>Client Stories</SectionLabel>
            <SectionHeading className="leading-tight">
              From &apos;can we really grow?&apos; to &apos;we can&apos;t believe how far we&apos;ve come.&apos;
            </SectionHeading>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <div className="glass-card p-6 sm:p-8 h-full flex flex-col">
                  <p className="text-[15px] text-[#0a0a0a]/80 leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="border-t border-black/5 pt-5">
                    <div className="flex gap-0.5 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#f7a49e] text-[#f7a49e]"
                        />
                      ))}
                    </div>
                    <div className="font-semibold text-[#0a0a0a]">{t.name}</div>
                    <div className="text-sm text-[#605f5f]">{t.title}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 10. FAQ ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6">
        <div className="max-w-[750px] mx-auto">
          <FadeIn className="text-center mb-14">
            <SectionLabel>FAQ</SectionLabel>
            <SectionHeading>We get asked this all the time.</SectionHeading>
          </FadeIn>
          <FadeIn delay={0.1}>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="border-black/5"
                >
                  <AccordionTrigger className="text-[15px] sm:text-base font-semibold text-[#0a0a0a] hover:text-[#0a0a0a] hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-[#605f5f] leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      {/* ═══════ 11. CTA / CONTACT ═══════ */}
      <section id="contact" className="py-20 sm:py-24 md:py-28 px-6 bg-[#0a0a0a]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <FadeIn>
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-white leading-tight mb-6">
                  Let&apos;s build something great together.
                </h2>
                <p className="text-base sm:text-[17px] text-white/50 leading-relaxed mb-8 max-w-[480px]">
                  Ready to transform your brand? Drop us a line and let&apos;s talk about how we
                  can help you grow.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-white/60">
                    <Mail className="w-5 h-5 text-[#e4fe7b]" />
                    <span className="text-sm">hello@albatros.agency</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/60">
                    <Phone className="w-5 h-5 text-[#e4fe7b]" />
                    <span className="text-sm">+1 (555) 987-6543</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/60">
                    <MapPin className="w-5 h-5 text-[#e4fe7b]" />
                    <span className="text-sm">New York, NY — Working Globally</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#e4fe7b] text-[#0a0a0a] text-xs font-bold px-3 py-1.5 rounded-full">
                    4.9/5 Rated
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    200+ Happy Clients
                  </span>
                </div>
              </div>
            </FadeIn>

            {/* Right — Form */}
            <FadeIn delay={0.2}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // placeholder
                }}
                className="glass-card-dark p-6 sm:p-8 space-y-5"
              >
                <div>
                  <label htmlFor="name" className="block text-sm text-white/60 mb-2 font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4fe7b]/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-white/60 mb-2 font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4fe7b]/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-white/60 mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4fe7b]/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#e83043] text-white font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#d42a3c] transition-colors"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════ 12. FOOTER ═══════ */}
      <footer className="bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-[1200px] mx-auto px-6 py-16">
          {/* Top: Logo + Newsletter */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12 pb-12 border-b border-white/5">
            <a href="#" className="text-white font-bold text-xl tracking-tight">
              ALBATROS.
            </a>
            <div className="flex items-center gap-3 max-w-[380px] w-full">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-full px-5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4fe7b]/50 transition-colors"
              />
              <button className="bg-[#e83043] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#d42a3c] transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>

          {/* Middle: 4 columns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-12 pb-12 border-b border-white/5">
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
              <ul className="space-y-3">
                {["About", "Careers", "Blog", "Contact"].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
              <ul className="space-y-3">
                {["Brand Strategy", "Digital Marketing", "Content", "Web Dev"].map((l) => (
                  <li key={l}>
                    <a href="#services" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
              <ul className="space-y-3">
                {["Case Studies", "Insights", "FAQ"].map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Connect</h4>
              <div className="flex items-center gap-4">
                {[
                  { icon: Twitter, label: "Twitter" },
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Youtube, label: "YouTube" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="text-white/40 hover:text-white/70 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              © {new Date().getFullYear()} ALBATROS. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/30 hover:text-white/50 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/30 hover:text-white/50 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
