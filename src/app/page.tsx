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
  Clock,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Send,
  Check,
  Zap,
  Target,
  Award,
  Heart,
  Rocket,
  ShoppingBag,
  Cpu,
  GraduationCap,
  UtensilsCrossed,
  Building,
  Factory,
  Film,
  Plane,
  Shirt,
  TrendingUp,
  Lightbulb,
  Code,
  BarChart3,
  Users,
  RefreshCw,
  MessageSquare,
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

function AccentDecor({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 mb-4 ${className}`}>
      <span className="w-2 h-2 bg-[#e4fe7b] rounded-[2px]" />
      <span className="w-6 h-[1px] bg-[#e4fe7b]" />
    </span>
  );
}

function SectionDivider({ to = "#f4f2ee" }: { to?: string }) {
  return (
    <div
      className="h-16 -mt-16 pointer-events-none"
      style={{
        background: `linear-gradient(180deg, transparent, ${to})`,
      }}
    />
  );
}

function DecorOrb({ color, size, top, left, right, className = "" }: { color: string; size: number; top?: string; left?: string; right?: string; className?: string }) {
  return (
    <div
      className={`orb ${className}`}
      style={{
        background: color,
        width: size,
        height: size,
        top,
        left,
        right,
      }}
    />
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
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────────── VALUE PROPOSITIONS ──────────────────── */

const VALUES = [
  {
    num: "01",
    title: "We make things simple",
    desc: "No jargon, no overcomplication — just clear steps you can follow to start and grow your business confidently.",
    icon: Zap,
  },
  {
    num: "02",
    title: "We focus on real results",
    desc: "Every strategy we create is designed to help you launch faster, grow smarter, and increase profits.",
    icon: Target,
  },
  {
    num: "03",
    title: "We know what works",
    desc: "With years of hands-on experience across industries, we bring proven strategies and practical solutions to the table.",
    icon: Award,
  },
  {
    num: "04",
    title: "With you all the way",
    desc: "From your first idea to scaling your business, we provide ongoing support, not just a one-time plan.",
    icon: Heart,
  },
];

/* ──────────────────── CHALLENGES ──────────────────── */

const CHALLENGES = [
  {
    category: "Strategy & Brand",
    items: [
      "What risks should I prepare for?",
      "How do I build a strong brand?",
      "Which marketing channels should I focus on first?",
      "How do I stand out from competitors?",
    ],
  },
  {
    category: "Growth & Revenue",
    items: [
      "What's the best way to price my services?",
      "How do I scale without losing quality?",
      "Who is my ideal customer?",
      "How do I know if my strategy will work?",
    ],
  },
  {
    category: "Tech & Operations",
    items: [
      "Do I need AI for my business?",
      "How do I build a website that converts?",
      "What technology stack should I use?",
      "How do I automate repetitive tasks?",
    ],
  },
];

/* ──────────────────── PHILOSOPHY ──────────────────── */

const PHILOSOPHY = [
  {
    title: "We adapt to you",
    desc: "No cookie-cutter solutions — everything we do is shaped around your goals, industry, and style.",
  },
  {
    title: "We make it exciting",
    desc: "Building a brand should feel like an adventure, not a chore. We bring energy and creativity to every project.",
  },
  {
    title: "We keep it human",
    desc: "Technology and strategy are our tools, but relationships are our foundation. We make it personal and approachable.",
  },
];

/* ──────────────────────── SERVICES ──────────────────────── */

const SERVICES = [
  {
    num: "01",
    title: "Brand Strategy",
    desc: "We turn your vision into a clear, step-by-step plan so you know exactly what to do to start, grow, and succeed.",
    img: "/svc-brand.png",
    items: [
      "Brand identity design",
      "Brand messaging & voice",
      "Visual systems & guidelines",
      "Market positioning",
      "Competitive analysis",
      "Brand audit & refresh",
      "Brand architecture",
      "Naming & taglines",
      "Brand book creation",
    ],
  },
  {
    num: "02",
    title: "Content Creation",
    desc: "We take care of the creative work so you can focus on the exciting part — building your business and connecting with your audience.",
    img: "/svc-content.png",
    items: [
      "Copywriting & storytelling",
      "Video production",
      "Photography & visuals",
      "Social media content",
      "Blog & articles",
      "Email newsletters",
      "Whitepapers & e-books",
      "Podcast production",
      "Content strategy",
    ],
  },
  {
    num: "03",
    title: "Digital Marketing",
    desc: "We dig deep into your market so you can make smart decisions based on facts, not guesswork.",
    img: "/svc-marketing.png",
    items: [
      "SEO optimization",
      "Paid advertising (PPC)",
      "Social media marketing",
      "Email marketing",
      "Marketing automation",
      "Conversion optimization",
      "Retargeting campaigns",
      "Influencer marketing",
      "Marketing analytics",
    ],
  },
  {
    num: "04",
    title: "Web & App Development",
    desc: "We help you look great, sound great, and get noticed — so your business stands out for all the right reasons.",
    img: "/svc-webdev.png",
    items: [
      "UI/UX design",
      "Frontend development",
      "Backend & APIs",
      "E-commerce solutions",
      "Performance optimization",
      "Maintenance & support",
      "Mobile app development",
      "CMS integration",
      "Cloud deployment",
    ],
  },
  {
    num: "05",
    title: "AI & Automation",
    desc: "We make the technology side of business simple, clear, and stress-free with cutting-edge AI solutions.",
    img: "/svc-ai.png",
    items: [
      "AI-powered chatbots",
      "Process automation",
      "Predictive analytics",
      "Content generation (AI)",
      "Custom AI solutions",
      "AI integration & training",
      "Machine learning models",
      "Natural language processing",
      "AI workflow design",
    ],
  },
  {
    num: "06",
    title: "Data Analytics",
    desc: "We stick around after the launch to guide, improve, and help you keep growing without the overwhelm.",
    img: "/svc-analytics.png",
    items: [
      "Dashboard & reporting",
      "A/B testing",
      "Audience research",
      "KPI tracking",
      "ROI measurement",
      "Market intelligence",
      "Data visualization",
      "Funnel analysis",
      "Customer segmentation",
    ],
  },
];

/* ──────────────────────── PROCESS STEPS ──────────────────────── */

const STEPS = [
  {
    num: "01",
    title: "Discovery",
    desc: "We deep-dive into your brand, audience, market, and goals to understand where you are and where you want to be.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "We craft a clear, actionable roadmap covering content, marketing, technology, and growth — tailored to your needs.",
  },
  {
    num: "03",
    title: "Execute",
    desc: "From creative campaigns and content to development and AI builds, we bring the strategy to life with precision.",
  },
  {
    num: "04",
    title: "Scale",
    desc: "We track, optimize, and iterate — continuously growing your impact, ROI, and market presence.",
  },
];

/* ──────────────────────── STATS GROUPS ──────────────────────── */

const STAT_GROUPS = [
  {
    label: "Experience",
    main: { value: 8, suffix: "+", unit: "Years" },
    subs: ["8+ Industries served", "12 Countries reached"],
  },
  {
    label: "Client Success",
    main: { value: 200, suffix: "+", unit: "Brands Launched" },
    subs: ["98% Satisfaction rate", "80% Client return rate"],
  },
  {
    label: "Impact",
    main: { value: 5, prefix: "$", suffix: "M+", unit: "Revenue Generated" },
    subs: ["300% Average growth", "500+ Projects delivered"],
  },
];

const STATS_SMALL = [
  { value: 200, suffix: "+", label: "Brands Launched" },
  { value: 5, prefix: "$", suffix: "M+", label: "Revenue Generated" },
  { value: 50, suffix: "+", label: "Team Members" },
  { value: 300, suffix: "%", label: "Average Growth" },
  { value: 12, suffix: "", label: "Countries Reached" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

/* ──────────────────── INDUSTRIES ──────────────────── */

const INDUSTRIES = [
  { name: "Startups & Entrepreneurs", icon: Rocket },
  { name: "Retail & E-commerce", icon: ShoppingBag },
  { name: "Technology & SaaS", icon: Cpu },
  { name: "Healthcare & Wellness", icon: Heart },
  { name: "Finance & Investment", icon: TrendingUp },
  { name: "Education & Training", icon: GraduationCap },
  { name: "Food & Hospitality", icon: UtensilsCrossed },
  { name: "Real Estate", icon: Building },
  { name: "Manufacturing", icon: Factory },
  { name: "Media & Entertainment", icon: Film },
  { name: "Travel & Tourism", icon: Plane },
  { name: "Fashion & Lifestyle", icon: Shirt },
];

/* ──────────────────── COMPARISON TABLE ──────────────────── */

const COMPARISONS = [
  { criteria: "Strategy", without: "Guessing and hoping for the best", withUs: "Clear, data-driven marketing roadmap" },
  { criteria: "Brand Presence", without: "Generic and forgettable", withUs: "Memorable brand with focused identity" },
  { criteria: "Content", without: "Inconsistent, low-quality output", withUs: "Professional content that converts" },
  { criteria: "Technology", without: "Outdated tools and manual processes", withUs: "Modern tech stack with AI automation" },
  { criteria: "Growth Speed", without: "Slow and inconsistent", withUs: "Accelerated, scalable growth" },
  { criteria: "ROI", without: "Uncertain and hard to measure", withUs: "Trackable results with clear metrics" },
  { criteria: "Support", without: "You're on your own", withUs: "Dedicated team, ongoing guidance" },
  { criteria: "Results", without: "Hit or miss campaigns", withUs: "Proven strategies that deliver" },
];

/* ──────────────────────── TESTIMONIALS ──────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      "Our 'marketing plan' was basically a bunch of ideas on napkins. In a few weeks, they transformed it into a clear strategy with actual numbers and a launch plan that exceeded all our expectations.",
    name: "Cassian Holt",
    title: "Founder at Harbor & Grain",
  },
  {
    quote:
      "I thought marketing would be endless trial and error. They brought data-driven strategy, AI tools, and creative execution that delivered 3x ROI in our first quarter.",
    name: "Ryan Martinez",
    title: "CEO at Ironleaf Ventures",
  },
  {
    quote:
      "We had a million to-dos and no clue where to start. They sorted the chaos — brand, website, content, ads — everything just clicked into place.",
    name: "Leander Cross",
    title: "Director at Northwind Outfitters",
  },
  {
    quote:
      "As a startup, we needed a partner who could handle everything from our app development to our go-to-market strategy. ALBATROS delivered beyond our wildest expectations.",
    name: "Samuel Torres",
    title: "Founder at Bloomtech",
  },
];

/* ──────────────────────── FAQ ──────────────────────── */

const FAQS = [
  {
    q: "How long does it take to see results?",
    a: "Most clients see initial results within the first 4-6 weeks. Significant, measurable impact typically follows within 2-3 months of consistent execution across content, marketing, and development.",
  },
  {
    q: "Do you work with small businesses and startups?",
    a: "Absolutely. We work with businesses of all sizes — from bootstrapped startups to enterprise companies. Our strategies and pricing are tailored to your specific goals and budget.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We've worked across tech, retail, hospitality, healthcare, finance, education, and more. Our approach is adaptable to any industry, and we bring cross-industry insights to every project.",
  },
  {
    q: "Do you offer AI solutions?",
    a: "Yes! AI is a core part of our service offering. From AI-powered chatbots and content generation to process automation and predictive analytics — we help you leverage AI to work smarter, not harder.",
  },
  {
    q: "What's included in a typical engagement?",
    a: "Every engagement is customized, but typically includes: strategy development, creative execution (content, design, code), performance tracking, and ongoing optimization. Think of us as your full-spectrum digital partner.",
  },
  {
    q: "How do you measure success?",
    a: "We set clear KPIs at the start and provide transparent, real-time reporting. Metrics include traffic, conversions, revenue growth, brand awareness, engagement rates, and ROI. No vanity metrics — just results that matter.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes — we can complement your in-house team, provide training and upskilling, or handle everything end-to-end. We're flexible and collaborative.",
  },
  {
    q: "What does onboarding look like?",
    a: "It starts with a discovery session where we learn about your brand, goals, and challenges. Then we craft a tailored strategy, align on timelines and deliverables, and hit the ground running. Most clients are up and running within 2 weeks.",
  },
];

/* ──────────────────── BLOG ──────────────────── */

const BLOGS = [
  {
    category: "Strategy",
    title: "The complete guide to building a brand that scales in 2025",
    desc: "From positioning to visual identity, we break down the exact framework we use to build brands that grow from zero to millions.",
    date: "Apr 2025",
    img: "/blog-1.png",
  },
  {
    category: "AI & Tech",
    title: "How AI is transforming content marketing — and what it means for your brand",
    desc: "AI tools are changing the game. Here's how to leverage them for content creation, audience targeting, and campaign optimization.",
    date: "Apr 2025",
    img: "/blog-2.png",
  },
  {
    category: "Growth",
    title: "5 growth strategies we used to help a startup reach $1M in revenue",
    desc: "Real strategies, real results. We share the exact playbook we used to help one of our clients scale from zero to seven figures.",
    date: "Apr 2025",
    img: "/blog-3.png",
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
  "98% Client Satisfaction",
  "500+ Projects Delivered",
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
    <div className="min-h-screen bg-[#f4f2ee] noise-bg relative">
      {/* ═══════ 1. NAVBAR ═══════ */}
      <nav
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-48px)] max-w-[1100px] glass-nav transition-all duration-300 ${
          scrolled ? "top-3 scrolled" : "top-5"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 sm:px-7 sm:py-4">
          <a href="#" className="text-white font-bold text-lg sm:text-xl tracking-tight shrink-0">
            ALBATROS.
          </a>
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
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[#e83043] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#d42a3c] transition-colors shrink-0 btn-shimmer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#e4fe7b] shrink-0" />
            Get Started
            <ArrowRight className="w-4 h-4" />
          </a>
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
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#f4f2ee" }}>
        {/* Hero background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.png"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        {/* Decorative orbs */}
        <DecorOrb color="#e4fe7b" size={500} top="-100px" right="-100px" className="z-0" />
        <DecorOrb color="#f7a49e" size={400} bottom="0px" left="-100px" className="z-0" />

        {/* Progressive blur layers at bottom */}
        <div className="progressive-blur z-10" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(244,242,238,0.3) 65%, rgba(244,242,238,0.6) 80%, #f4f2ee 95%)" }} />

        <div className="relative z-20 max-w-[1200px] mx-auto px-6 pt-28 pb-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT SIDE */}
            <div>
              <FadeIn>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] bg-[#e4fe7b] text-[#0a0a0a] px-4 py-1.5 rounded-full mb-6">
                  Content · Marketing · Development · AI
                </span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold tracking-[-0.03em] text-gradient leading-[1.05] mb-6">
                  We think, you grow — that&apos;s the deal.
                </h1>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="hero-mono text-base sm:text-lg text-[#605f5f] max-w-[520px] mb-8">
                  We take your big ideas and turn them into clear, winning strategies. From content creation to AI-powered solutions, we handle the full spectrum of digital growth.
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-[#e83043] text-white font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#d42a3c] transition-colors shadow-lg shadow-[#e83043]/20 btn-shimmer"
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 border border-[#0a0a0a]/20 bg-white/20 text-[#0a0a0a] font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#0a0a0a]/5 backdrop-blur-sm transition-colors"
                  >
                    Our Work
                  </a>
                </div>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="flex items-center gap-4 text-sm text-[#605f5f] flex-wrap">
                  <span>200+ Brands Launched</span>
                  <span className="w-1 h-1 rounded-full bg-[#999]" />
                  <span>$5M+ Revenue Generated</span>
                  <span className="w-1 h-1 rounded-full bg-[#999]" />
                  <span>8+ Years</span>
                </div>
              </FadeIn>
            </div>

            {/* RIGHT SIDE — 3 stacked preview cards */}
            <div className="hidden lg:flex flex-col gap-4 items-center">
              <FadeIn delay={0.2}>
                <div className="glass-card-warm glass-card-hover p-5 w-[320px] transform translate-x-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-[#e4fe7b]/30 flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-[#0a0a0a]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a0a0a] text-sm">Brand Strategy</div>
                      <div className="text-xs text-[#605f5f]">Building foundations that resonate</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.35}>
                <div className="glass-card-warm glass-card-hover p-5 w-[320px] transform -translate-x-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-[#f7a49e]/30 flex items-center justify-center">
                      <Code className="w-4 h-4 text-[#0a0a0a]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a0a0a] text-sm">Web & AI Development</div>
                      <div className="text-xs text-[#605f5f]">Cutting-edge solutions</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.5}>
                <div className="glass-card-warm glass-card-hover p-5 w-[320px] transform translate-x-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-xl bg-[#e4fe7b]/30 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-[#0a0a0a]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a0a0a] text-sm">Growth Marketing</div>
                      <div className="text-xs text-[#605f5f]">Data-driven campaigns</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ 3. MARQUEE ═══════ */}
      <div className="marquee-container bg-[#ede9e6] py-4">
        <div className="animate-marquee whitespace-nowrap flex">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-6 mx-6 text-sm sm:text-base font-semibold text-[#605f5f]">
              {item}
              <span className="text-[#c4c0b8]">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════ 4. CHALLENGES ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[650px] mb-14">
            <AccentDecor />
            <SectionLabel>Common Challenges</SectionLabel>
            <SectionHeading className="mb-5">
              Questions we hear every day
            </SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              Every business faces hurdles. Here are the questions our clients bring to us — and the clarity we provide.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHALLENGES.map((group, gi) => (
              <StaggerItem key={group.category}>
                <div className="glass-card p-6 sm:p-8 h-full">
                  <h3 className="text-lg font-semibold text-[#0a0a0a] mb-5 pb-4 border-b border-black/5">
                    {group.category}
                  </h3>
                  <ul className="space-y-4">
                    {group.items.map((item, ii) => (
                      <li key={ii} className="group flex items-start gap-3 text-sm text-[#605f5f] hover:text-[#0a0a0a] transition-colors cursor-default">
                        <span className="service-num mt-0.5 shrink-0">
                          Q{(gi * 4 + ii + 1).toString().padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 5. WHY CHOOSE US ═══════ */}
      <section id="about" className="py-20 sm:py-24 md:py-28 px-6 bg-[#f0ece6]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[650px] mb-14">
            <AccentDecor />
            <SectionLabel>Why Choose Us</SectionLabel>
            <SectionHeading className="mb-5">
              Removing the roadblocks to your success
            </SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              It&apos;s easy to get lost in a sea of advice, conflicting opinions, and endless &apos;must-dos.&apos; We filter out the noise, focus on what truly matters, and give you the kind of clarity that lets your brand shine.
            </p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.num}>
                  <div className="glass-card-warm glass-card-hover p-6 sm:p-8 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-[#e4fe7b] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#0a0a0a]" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#0a0a0a] mb-3">
                      {v.title}
                    </h3>
                    <p className="text-[15px] text-[#605f5f] leading-relaxed">{v.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 6. ABOUT / PHILOSOPHY ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[700px] mb-14">
            <AccentDecor />
            <SectionLabel>About Our Agency</SectionLabel>
            <SectionHeading className="mb-5">
              We&apos;re ALBATROS — building stronger brands for over 8 years.
            </SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed mb-4">
              In that time, we&apos;ve helped launch more than 200 brands, created over 500 digital solutions, and worked with clients across 12 countries. From content creation and marketing strategy to web development and AI integration, we handle the full spectrum of digital growth. Our focus is simple: provide the strategy, execution, and support that help businesses start right and grow with confidence.
            </p>
            <a href="#contact" className="inline-flex items-center gap-1 text-[#e83043] font-semibold text-sm hover:gap-2 transition-all">
              More about us <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PHILOSOPHY.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="glass-card p-6 sm:p-8 h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {i === 0 && <rect x="40" y="0" width="40" height="40" fill="#0a0a0a" />}
                      {i === 1 && <circle cx="40" cy="40" r="40" fill="#0a0a0a" />}
                      {i === 2 && <polygon points="40,0 80,80 0,80" fill="#0a0a0a" />}
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#0a0a0a] mb-3 relative z-10">
                    {p.title}
                  </h3>
                  <p className="text-[15px] text-[#605f5f] leading-relaxed relative z-10">
                    {p.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 7. SERVICES — Agevia-style horizontal scroll ═══════ */}
      <section id="services" className="relative">
        {/* Section header — sits above the scroll */}
        <div className="bg-[#f0ece6] pt-20 pb-10 sm:pt-24 sm:pb-12 md:pt-28 md:pb-14 px-6">
          <div className="max-w-[1200px] mx-auto">
            <FadeIn className="max-w-[650px]">
              <AccentDecor />
              <SectionLabel>Our Services</SectionLabel>
              <SectionHeading className="mb-5">
                No running around for different experts. We handle it all.
              </SectionHeading>
              <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
                From content creation to AI automation, we offer the full spectrum of digital services your brand needs to grow.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Horizontal scroll container — each service fills full viewport */}
        <div className="services-scroll flex overflow-x-auto snap-x snap-mandatory" style={{ scrollPaddingTop: "0px" }}>
          {SERVICES.map((s, idx) => (
            <div
              key={s.num}
              className="services-slide flex-shrink-0 w-full snap-start snap-always"
            >
              <div className="min-h-[85vh] flex items-center bg-[#0a0a0a] relative overflow-hidden">
                {/* Subtle gradient orb per slide */}
                <DecorOrb
                  color={idx % 2 === 0 ? "#e4fe7b" : "#f7a49e"}
                  size={400}
                  top={idx % 2 === 0 ? "-100px" : "auto"}
                  bottom={idx % 2 === 0 ? "auto" : "-100px"}
                  right="-100px"
                  className="z-0"
                />

                <div className="max-w-[1200px] mx-auto px-6 sm:px-12 md:px-16 w-full relative z-10 py-16">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* LEFT — Text content */}
                    <div>
                      <span className="service-num text-[#e4fe7b] text-sm mb-4 block">
                        Service {s.num}
                      </span>
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-white leading-tight mb-5">
                        {s.title}
                      </h3>
                      <p className="hero-mono text-[15px] sm:text-base text-white/50 leading-relaxed mb-8 max-w-[480px]">
                        {s.desc}
                      </p>

                      {/* Decorative line */}
                      <div className="w-full h-px bg-gradient-to-r from-white/10 via-white/20 to-transparent mb-8" />

                      {/* 9 numbered sub-services */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                        {s.items.map((item, ii) => (
                          <li
                            key={ii}
                            className="flex items-start gap-3 text-sm text-white/60 hover:text-white/90 transition-colors cursor-default group"
                          >
                            <span className="service-num text-[#e4fe7b] mt-px shrink-0">
                              {(ii + 1).toString().padStart(2, "0")}
                            </span>
                            <span className="border-b border-dashed border-white/10 group-hover:border-[#e4fe7b]/40 pb-px transition-colors">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* View Service button */}
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 bg-[#e4fe7b] text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#daff75] transition-colors btn-shimmer"
                      >
                        View Service
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>

                    {/* RIGHT — Service image */}
                    <div className="hidden lg:block">
                      <div className="relative">
                        <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
                          <img
                            src={s.img}
                            alt={s.title}
                            className="w-full h-[420px] object-cover"
                          />
                          {/* Image overlay gradient */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent rounded-2xl" />
                        </div>
                        {/* Floating number badge */}
                        <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-[#e4fe7b] flex items-center justify-center shadow-lg">
                          <span className="font-bold text-[#0a0a0a] text-xl" style={{ fontFamily: "var(--font-red-hat-mono), monospace" }}>
                            {s.num}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Slide counter */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                  {SERVICES.map((_, i) => (
                    <span
                      key={i}
                      className={`block rounded-full transition-all duration-300 ${
                        i === idx
                          ? "w-8 h-2 bg-[#e4fe7b]"
                          : "w-2 h-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ 8. PROCESS ═══════ */}
      <section id="process" className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee] relative overflow-hidden">
        <DecorOrb color="#e4fe7b" size={300} bottom="-100px" left="10%" className="z-0" />
        <DecorOrb color="#f7a49e" size={250} top="-50px" right="5%" className="z-0" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <FadeIn className="text-center max-w-[600px] mx-auto mb-16">
            <AccentDecor className="justify-center" />
            <SectionLabel>Our Process</SectionLabel>
            <SectionHeading>Making digital magic in four moves</SectionHeading>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.num}>
                <div className="relative text-center md:text-left">
                  {i < STEPS.length - 1 && (
                    <div
                      className="hidden md:block absolute top-8 left-[calc(50%+32px)] w-[calc(100%-32px)] h-px"
                      style={{ background: "linear-gradient(90deg, #e4fe7b, transparent)" }}
                    />
                  )}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0a0a0a] text-white text-lg font-bold mb-5 relative z-10 glow-warm">
                    {s.num}
                  </div>
                  <h3 className="text-xl sm:text-[22px] font-semibold text-[#0a0a0a] mb-3">
                    Step {s.num} — {s.title}
                  </h3>
                  <p className="text-[15px] text-[#605f5f] leading-relaxed max-w-[280px] mx-auto md:mx-0">
                    {s.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 9. RESULTS / STATS ═══════ */}
      <section id="results" className="py-20 sm:py-24 md:py-28 px-6 bg-[#0a0a0a] relative overflow-hidden noise-overlay-dark">
        <div className="max-w-[1200px] mx-auto relative z-10">
          <FadeIn className="text-center max-w-[600px] mx-auto mb-14">
            <SectionLabel className="!text-[#999]">By The Numbers</SectionLabel>
            <SectionHeading className="!text-white">
              Numbers don&apos;t lie — and ours speak for themselves.
            </SectionHeading>
          </FadeIn>

          {/* 3 stat groups */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {STAT_GROUPS.map((g) => (
              <StaggerItem key={g.label}>
                <div className="glass-card-dark p-8 sm:p-10 text-center h-full">
                  <div className="text-xs font-semibold uppercase tracking-[0.15em] text-[#e4fe7b]/70 mb-4">
                    {g.label}
                  </div>
                  <div className="text-5xl sm:text-6xl font-extrabold text-[#e4fe7b] mb-2">
                    <CountUp target={g.main.value} suffix={g.main.suffix} prefix={g.main.prefix || ""} />
                  </div>
                  <div className="text-sm text-white/40 font-medium mb-6">{g.main.unit}</div>
                  <div className="flex flex-col gap-1.5 text-sm text-white/50">
                    {g.subs.map((sub, i) => (
                      <span key={i}>
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* 6 smaller stat cards */}
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {STATS_SMALL.map((s) => (
              <StaggerItem key={s.label}>
                <div className="glass-card-dark p-5 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#e4fe7b] mb-1">
                    <CountUp target={s.value} suffix={s.suffix} prefix={s.prefix || ""} />
                  </div>
                  <div className="text-xs text-white/40 font-medium">{s.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <SectionDivider to="#f0ece6" />

      {/* ═══════ 10. INDUSTRIES ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f0ece6]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="text-center max-w-[650px] mx-auto mb-14">
            <SectionLabel>Industries</SectionLabel>
            <SectionHeading>
              Helping businesses across industries launch, grow, and thrive
            </SectionHeading>
          </FadeIn>
          <StaggerContainer className="flex flex-wrap gap-3 justify-center">
            {INDUSTRIES.map(({ name, icon: Icon }) => (
              <StaggerItem key={name}>
                <div className="glass-card-warm glass-card-hover inline-flex items-center gap-2.5 px-5 py-3 rounded-full cursor-default">
                  <Icon className="w-4 h-4 text-[#0a0a0a]/60" />
                  <span className="text-sm font-medium text-[#0a0a0a]">{name}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 11. COMPARISON TABLE ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee] relative overflow-hidden">
        <DecorOrb color="#e4fe7b" size={300} top="-100px" right="-50px" className="z-0" />
        <div className="max-w-[1000px] mx-auto relative z-10">
          <FadeIn className="text-center max-w-[650px] mx-auto mb-14">
            <AccentDecor className="justify-center" />
            <SectionLabel>The Difference</SectionLabel>
            <SectionHeading className="mb-5">Side-by-side, the choice is easy.</SectionHeading>
            <p className="text-base sm:text-[17px] text-[#605f5f] leading-relaxed">
              Two ways to grow your brand. One gets you results faster, smarter, and stress-free. The other? Let&apos;s just say... you&apos;ll work a lot harder for the same results.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="glass-card overflow-hidden">
              <div className="grid grid-cols-3 text-sm font-semibold">
                <div className="p-4 sm:p-5 text-[#605f5f]">Category</div>
                <div className="p-4 sm:p-5 text-center text-[#999] bg-white/40">Without Us</div>
                <div className="p-4 sm:p-5 text-center text-[#0a0a0a] bg-[#e4fe7b]/30">With Us</div>
              </div>
              {COMPARISONS.map((c, i) => (
                <div
                  key={c.criteria}
                  className={`grid grid-cols-3 text-sm transition-colors hover:bg-[#e4fe7b]/5 ${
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

      <SectionDivider to="#0a0a0a" />

      {/* ═══════ 12. TESTIMONIALS ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
        <DecorOrb color="#e4fe7b" size={200} bottom="10%" left="-50px" className="z-0 opacity-10" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <FadeIn className="text-center max-w-[700px] mx-auto mb-14">
            <SectionLabel className="!text-[#999]">Client Stories</SectionLabel>
            <SectionHeading className="!text-white leading-tight">
              From &apos;can we really grow?&apos; to &apos;we can&apos;t believe how far we&apos;ve come.&apos;
            </SectionHeading>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.name}>
                <div className="glass-card-dark p-6 sm:p-8 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#f7a49e] text-[#f7a49e]" />
                    ))}
                  </div>
                  <p className="text-[15px] text-white/70 leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="border-t border-white/5 pt-5">
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-white/40">{t.title}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <SectionDivider to="#f4f2ee" />

      {/* ═══════ 13. FAQ ═══════ */}
      <section className="py-20 sm:py-24 md:py-28 px-6 bg-[#f4f2ee]">
        <div className="max-w-[750px] mx-auto">
          <FadeIn className="text-center mb-14">
            <AccentDecor className="justify-center" />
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

      {/* ═══════ 14. BLOG / INSIGHTS ═══════ */}
      <section id="blog" className="py-20 sm:py-24 md:py-28 px-6 bg-[#f0ece6]">
        <div className="max-w-[1200px] mx-auto">
          <FadeIn className="max-w-[600px] mb-14">
            <AccentDecor />
            <SectionLabel>Insights</SectionLabel>
            <SectionHeading className="mb-5">
              Your pocket-sized library of tips, tricks, and &apos;why didn&apos;t I think of that?&apos;
            </SectionHeading>
            <a href="#" className="inline-flex items-center gap-1 text-[#e83043] font-semibold text-sm hover:gap-2 transition-all">
              Read all articles <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOGS.map((b) => (
              <StaggerItem key={b.title}>
                <div className="glass-card-warm glass-card-hover h-full flex flex-col overflow-hidden">
                  <div className="blog-img-overlay h-48 w-full">
                    <img
                      src={b.img}
                      alt={b.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-[#e4fe7b] text-[#0a0a0a] px-3 py-1 rounded-full">
                        {b.category}
                      </span>
                      <span className="service-num">{b.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#0a0a0a] mb-2 leading-snug flex-1">
                      {b.title}
                    </h3>
                    <p className="text-sm text-[#605f5f] leading-relaxed mb-4">
                      {b.desc}
                    </p>
                    <a href="#" className="inline-flex items-center gap-1 text-[#e83043] font-semibold text-sm hover:gap-2 transition-all">
                      Read more <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════ 15. CTA / CONTACT ═══════ */}
      <section id="contact" className="py-20 sm:py-24 md:py-28 px-6 bg-[#0a0a0a] relative overflow-hidden">
        <DecorOrb color="#e4fe7b" size={350} top="-100px" left="-100px" className="z-0 opacity-10" />
        <DecorOrb color="#f7a49e" size={300} bottom="-80px" right="-80px" className="z-0 opacity-10" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <FadeIn>
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-white leading-tight mb-6">
                  Let&apos;s build something great together.
                </h2>
                <p className="text-base sm:text-[17px] text-white/50 leading-relaxed mb-8 max-w-[480px]">
                  Ready to transform your brand? Whether you need content, marketing, development, or AI — we&apos;re here to help you grow.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-white/60">
                    <Mail className="w-5 h-5 text-[#e4fe7b] shrink-0" />
                    <span className="text-sm">hello@albatros.agency</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/60">
                    <Phone className="w-5 h-5 text-[#e4fe7b] shrink-0" />
                    <span className="text-sm">+1 (555) 987-6543</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/60">
                    <MapPin className="w-5 h-5 text-[#e4fe7b] shrink-0" />
                    <span className="text-sm">New York, NY — Working Globally</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/60">
                    <Clock className="w-5 h-5 text-[#e4fe7b] shrink-0" />
                    <span className="text-sm">Mon–Fri: 9am–6pm EST</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <span className="inline-flex items-center gap-1.5 bg-[#e4fe7b] text-[#0a0a0a] text-xs font-bold px-3 py-1.5 rounded-full">
                    4.9/5 Rated
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    200+ Happy Clients
                  </span>
                </div>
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
                      className="text-white/30 hover:text-white/60 transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Right — Form */}
            <FadeIn delay={0.2}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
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
                  <label htmlFor="service" className="block text-sm text-white/60 mb-2 font-medium">
                    Service
                  </label>
                  <select
                    id="service"
                    defaultValue=""
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/70 focus:outline-none focus:border-[#e4fe7b]/50 transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a service...</option>
                    <option value="brand">Brand Strategy</option>
                    <option value="content">Content Creation</option>
                    <option value="marketing">Digital Marketing</option>
                    <option value="webdev">Web Development</option>
                    <option value="ai">AI & Automation</option>
                    <option value="analytics">Data Analytics</option>
                    <option value="growth">Growth Consulting</option>
                    <option value="other">Other</option>
                  </select>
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
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#e83043] text-white font-semibold text-base px-8 py-3.5 rounded-full hover:bg-[#d42a3c] transition-colors btn-shimmer"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
                <p className="text-center text-xs text-white/30">
                  We typically respond within 24 hours.
                </p>
              </form>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════ 16. FOOTER ═══════ */}
      <footer className="bg-[#0a0a0a] border-t border-white/5">
        {/* CTA Banner */}
        <div className="max-w-[1200px] mx-auto px-6 py-12 border-b border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <p className="text-white/50 text-base sm:text-[17px] max-w-[600px]">
              Sometimes the hardest part is reaching out — but once you do, we&apos;ll make the rest easy.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#e83043] text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#d42a3c] transition-colors btn-shimmer shrink-0"
            >
              Let&apos;s talk today
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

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
              <h4 className="text-white font-semibold text-sm mb-4">Pages</h4>
              <ul className="space-y-3">
                {["Home", "About", "Services", "Case Studies", "Blog", "Contact"].map((l) => (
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
                {["Brand Strategy", "Content Creation", "Digital Marketing", "Web Development", "AI & Automation", "Growth Consulting"].map((l) => (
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
                {["Insights", "Case Studies", "FAQ", "Careers"].map((l) => (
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
            <p className="text-white/30 text-sm hidden sm:block">
              Made with ♥ by ALBATROS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
