import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Box,
  ShieldCheck,
  Globe2,
  Award,
  KeyRound,
  TrendingUp,
  Handshake,
  Quote,
  Sparkles,
} from 'lucide-react';
import { Hero3D } from '../components/Hero3D';
import { SmartSearchBar } from '../components/SmartSearchBar';
import { PropertyCard } from '../components/PropertyCard';
import { SmartConcierge } from '../components/SmartConcierge';
import { Reveal, AnimatedCounter, MagneticButton } from '../components/MotionPrimitives';
import { CITIES, PROPERTIES } from '../data/properties';
import { AGENTS, INSIGHTS, TESTIMONIALS } from '../data/content';
import { useApp } from '../context/AppContext';

export const HomePage: React.FC = () => {
  const { openEnquiry } = useApp();
  const featured = PROPERTIES.filter((p) => p.featured);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const maxIdx = Math.max(0, featured.length - 3);

  const prevSlide = () => setCarouselIdx((i) => Math.max(0, i - 1));
  const nextSlide = () => setCarouselIdx((i) => Math.min(maxIdx, i + 1));

  return (
    <div className="bg-[#0B111B]">
      {/* ================= 1. HERO (3D ARCHITECTURAL SCENE) ================= */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10">
        {/* 3D Canvas / Fallback */}
        <Hero3D />
        {/* Gradient Scrim for Guaranteed WCAG AA Legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B111B]/95 via-[#0B111B]/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B111B] to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-12 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-[#C8A96A]/35 bg-[#0B111B]/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E2CCA0] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />
              Global Private Client Advisory
            </div>

            <h1 className="mt-7 font-serif text-5xl font-normal leading-[0.98] tracking-[-0.03em] text-[#F7F5F0] sm:text-7xl lg:text-[84px]">
              Discover a place <br />
              <em className="text-[#E2CCA0]">to call yours.</em>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD4DF] md:text-lg">
              Architectural penthouses, waterfront villas, and heritage townhouses across Dubai, London, New York,
              Singapore, and Mumbai — curated with discretion.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/listings">
                <MagneticButton className="inline-flex items-center gap-2.5 rounded-full bg-[#C8A96A] px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F] hover:shadow-[0_14px_35px_rgba(200,169,106,0.35)]">
                  Explore Residences <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </Link>
              <a
                href="#finder"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5F0] backdrop-blur-md transition hover:border-[#C8A96A] hover:text-[#E2CCA0]"
              >
                <Sparkles className="h-4 w-4 text-[#C8A96A]" /> Smart Concierge
              </a>
            </div>
          </motion.div>

          {/* Subtle Live 3D Hint */}
          <div className="mt-12 hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9AA5B4] md:flex">
            <Box className="h-3.5 w-3.5 text-[#C8A96A]" />
            <span>Interactive 3D architectural model · Move cursor to orbit</span>
          </div>
        </div>

        {/* Floating Smart Search Bar */}
        <div className="relative z-20 mx-auto w-full px-5 md:px-10">
          <SmartSearchBar />
        </div>
      </section>

      {/* ================= 2. FEATURED PROPERTIES CAROUSEL ================= */}
      <section className="bg-[#F7F5F0] py-24 text-[#131922] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">
                  <span className="h-px w-8 bg-[#9D8047]" />
                  The Aurelia Collection
                </div>
                <h2 className="mt-4 font-serif text-4xl font-normal leading-tight md:text-6xl">
                  Featured <em className="text-[#8F733D]">residences.</em>
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  disabled={carouselIdx === 0}
                  aria-label="Previous featured properties"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#131922]/15 bg-white transition hover:border-[#C8A96A] disabled:opacity-35"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  disabled={carouselIdx >= maxIdx}
                  aria-label="Next featured properties"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#131922]/15 bg-white transition hover:border-[#C8A96A] disabled:opacity-35"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <Link
                  to="/listings"
                  className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#131922]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-[#131922] hover:text-white"
                >
                  View All ({PROPERTIES.length}) <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.slice(carouselIdx, carouselIdx + 3).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <PropertyCard property={p} theme="light" />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#6A7380]">
            Illustrative placeholder listings and pricing for demonstration. Swap media in <code>public/assets/</code>.
          </p>
        </div>
      </section>

      {/* ================= 3. EXPLORE BY CITY / COUNTRY ================= */}
      <section className="bg-[#EFECE5] py-24 text-[#131922] md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">
                  <span className="h-px w-8 bg-[#9D8047]" />
                  Global Destinations
                </div>
                <h2 className="mt-4 font-serif text-4xl font-normal md:text-6xl">
                  Explore by <em className="text-[#8F733D]">city.</em>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5F6875]">
                Local representation backed by cross-border market intelligence in five gateway capitals.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CITIES.map((city, i) => (
              <Reveal key={city.name} delay={i * 0.06}>
                <Link
                  to={`/listings?city=${encodeURIComponent(city.name)}`}
                  className="group relative block h-[340px] overflow-hidden rounded-2xl bg-[#111A27] shadow-lg"
                >
                  <img
                    src={city.image}
                    alt={`${city.name}, ${city.country}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B111B]/90 via-[#0B111B]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2CCA0]">
                      {city.country}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-normal">{city.name}</h3>
                    <p className="mt-1 text-xs text-[#CBD4DF]">{city.tagline}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-medium">
                      <span>{city.listings} {city.listings === 1 ? 'residence' : 'residences'}</span>
                      <span className="flex items-center gap-1 text-[#E2CCA0]">
                        Avg {city.avgPrice} <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. WHY CHOOSE US (STATS & TRUST) ================= */}
      <section className="border-y border-[#C8A96A]/15 bg-[#0B111B] py-24 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid gap-10 border-b border-white/10 pb-16 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: 14, prefix: '$', suffix: 'B+', label: 'Closed residential volume' },
              { value: 28, prefix: '', suffix: '', label: 'Global partner markets' },
              { value: 1850, prefix: '', suffix: '+', label: 'Private clients advised' },
              { value: 98, prefix: '', suffix: '%', label: 'Off-market repeat mandate rate' },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07}>
                <div className="border-l border-[#C8A96A]/40 pl-6">
                  <div className="font-serif text-5xl font-normal text-[#E2CCA0] md:text-6xl">
                    <AnimatedCounter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#9AA5B4]">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Discreet Representation',
                desc: 'Private off-market access and NDA-protected transactions tailored for families, founders, and institutions.',
              },
              {
                icon: Globe2,
                title: 'Cross-Border Advisory',
                desc: 'Unified multi-currency guidance across Dubai, London, New York, Singapore, and Mumbai from one desk.',
              },
              {
                icon: Award,
                title: 'Architectural Curation',
                desc: 'Every listing is vetted for provenance, natural light, material integrity, and long-term capital resilience.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-[#C8A96A]/35">
                  <item.icon className="h-7 w-7 text-[#C8A96A]" />
                  <h3 className="mt-5 font-serif text-2xl font-normal">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A9B4C2]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. 3D / VIRTUAL TOUR TEASER ================= */}
      <section className="relative overflow-hidden bg-[#101826] py-24 text-[#F7F5F0]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#C8A96A]/25 shadow-2xl">
              <img src="/assets/penthouse.jpg" alt="3D walkthrough preview" className="h-[420px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B111B]/80 via-transparent to-transparent" />
              <Link
                to="/property/1"
                className="absolute inset-0 flex items-center justify-center group"
                aria-label="Open residence with 3D walkthrough"
              >
                <span className="flex items-center gap-3 rounded-full border border-[#C8A96A]/60 bg-[#0B111B]/80 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#E2CCA0] backdrop-blur-xl transition group-hover:scale-105 group-hover:bg-[#C8A96A] group-hover:text-[#0B111B]">
                  <Box className="h-5 w-5" /> Launch 3D Walkthrough
                </span>
              </Link>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/85">
                <span>The Palmera Residence · Palm Jumeirah</span>
                <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-md">Interactive Preview</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A96A]">
              <span className="h-px w-8 bg-[#C8A96A]" />
              Spatial Storytelling
            </div>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight md:text-6xl">
              Walk every room from <em className="text-[#E2CCA0]">anywhere on Earth.</em>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#A9B4C2]">
              Experience sunlit proportions, terrace views, and curated floor plans through private digital twins and
              live advisor-guided 3D tours before scheduling your in-person flight.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/listings"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A96A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F]"
              >
                Browse 3D-Enabled Homes <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiry(null)}
                className="rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-[#C8A96A] hover:text-[#E2CCA0]"
              >
                Book Live Virtual Tour
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 6. SERVICES: BUYERS / SELLERS / BROKERS ================= */}
      <section className="bg-[#F7F5F0] py-24 text-[#131922] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">
                <span className="h-px w-8 bg-[#9D8047]" />
                Tailored Mandates
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal md:text-6xl">
                Built for every side of the <em className="text-[#8F733D]">table.</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {[
              {
                icon: KeyRound,
                title: 'For Buyers',
                desc: 'Access on- and off-market residences, mortgage modeling, side-by-side comparison, and private concierge viewings.',
                cta: 'Explore Listings',
                to: '/listings',
              },
              {
                icon: TrendingUp,
                title: 'For Sellers',
                desc: 'Editorial photography, bespoke 3D presentation, confidential pricing valuation, and global buyer syndication.',
                cta: 'List Your Property',
                to: '/sell',
              },
              {
                icon: Handshake,
                title: 'For Brokers & Agents',
                desc: 'Join our partner network with qualified international referrals, co-broking tools, and a live lead pipeline preview.',
                cta: 'Partner With Us',
                to: '/brokers',
              },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#131922]/10 bg-white p-9 shadow-[0_14px_40px_rgba(7,12,20,0.05)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(7,12,20,0.1)]">
                  <div>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0B111B] text-[#E2CCA0]">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-serif text-3xl font-normal">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5F6875]">{s.desc}</p>
                  </div>
                  <Link
                    to={s.to}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9D8047] hover:text-[#131922]"
                  >
                    {s.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 7. SMART FINDER CONCIERGE (MIGRATED) ================= */}
      <SmartConcierge />

      {/* ================= 8. TESTIMONIALS ================= */}
      <section className="bg-[#EFECE5] py-24 text-[#131922]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">
                <span className="h-px w-8 bg-[#9D8047]" />
                Client Perspectives
                <span className="h-px w-8 bg-[#9D8047]" />
              </div>
              <h2 className="mt-4 font-serif text-4xl font-normal md:text-6xl">
                Trusted across <em className="text-[#8F733D]">borders.</em>
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.author} delay={i * 0.08}>
                <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-[#131922]/8 bg-white p-8 shadow-sm">
                  <div>
                    <Quote className="h-8 w-8 text-[#C8A96A]" />
                    <p className="mt-5 font-serif text-2xl leading-snug text-[#131922]">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <footer className="mt-8 border-t border-black/8 pt-4">
                    <div className="text-sm font-semibold text-[#131922]">{t.author}</div>
                    <div className="text-xs text-[#6A7380]">{t.title}</div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 9. FEATURED AGENTS ================= */}
      <section className="bg-[#0B111B] py-24 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A96A]">
                  <span className="h-px w-8 bg-[#C8A96A]" />
                  Private Advisors
                </div>
                <h2 className="mt-4 font-serif text-4xl font-normal md:text-6xl">
                  Meet our <em className="text-[#E2CCA0]">partners.</em>
                </h2>
              </div>
              <Link to="/brokers" className="underline-link text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0]">
                View Full Advisory Team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AGENTS.slice(0, 3).map((agent, i) => (
              <Reveal key={agent.id} delay={i * 0.08}>
                <div className="rounded-3xl border border-white/10 bg-[#121B29] p-7 transition hover:border-[#C8A96A]/40">
                  <div className="flex items-center gap-4">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-[#C8A96A]/50 bg-[#0B111B] font-serif text-2xl italic text-[#E2CCA0]">
                      {agent.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-normal">{agent.name}</h3>
                      <p className="text-xs text-[#C8A96A]">{agent.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-[#A9B4C2]">{agent.bio}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="text-[#E2CCA0] font-semibold">{agent.volume} sold</span>
                    <span className="text-[#8D98A8]">{agent.languages.join(' · ')}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 10. LATEST INSIGHTS / JOURNAL ================= */}
      <section className="bg-[#F7F5F0] py-24 text-[#131922] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">
                  <span className="h-px w-8 bg-[#9D8047]" />
                  The Aurelia Journal
                </div>
                <h2 className="mt-4 font-serif text-4xl font-normal md:text-6xl">
                  Latest <em className="text-[#8F733D]">insights.</em>
                </h2>
              </div>
              <Link to="/about" className="underline-link text-xs font-semibold uppercase tracking-[0.14em] text-[#9D8047]">
                About Our Research <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {INSIGHTS.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#131922]/10 bg-white shadow-sm transition hover:shadow-xl">
                  <div className="h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9D8047]">
                      <span>{post.category}</span>
                      <span className="text-[#6A7380]">{post.date}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl leading-snug group-hover:text-[#9D8047]">
                      {post.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5F6875]">{post.excerpt}</p>
                    <div className="mt-5 border-t border-black/8 pt-4 text-xs font-medium text-[#6A7380]">
                      {post.readTime}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
