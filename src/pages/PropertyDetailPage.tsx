import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Heart,
  GitCompare,
  Box,
  Check,
  X,
  Calculator,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROPERTIES, formatPrice, EXCHANGE_RATES } from '../data/properties';
import { AGENTS } from '../data/content';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/PropertyCard';
import { InteractiveMap } from '../components/InteractiveMap';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams();
  const { currency, isSaved, toggleSave, compareIds, toggleCompare, openEnquiry, addLead, showToast } = useApp();

  const property = PROPERTIES.find((p) => p.id === Number(id));
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [floorIdx, setFloorIdx] = useState(0);
  const [tourModal, setTourModal] = useState(false);

  // Mortgage calculator state
  const [downPct, setDownPct] = useState(25);
  const [ratePct, setRatePct] = useState(4.5);
  const [years, setYears] = useState(25);

  // Inline inquiry form
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  if (!property) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B111B] px-6 text-center text-[#F7F5F0]">
        <h1 className="font-serif text-5xl">Residence Not Found</h1>
        <p className="mt-4 text-sm text-[#A9B4C2]">This listing may be off-market or moved.</p>
        <Link to="/listings" className="mt-8 rounded-full bg-[#C8A96A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]">
          Back to Listings
        </Link>
      </div>
    );
  }

  const agent = AGENTS.find((a) => a.id === property.agentId) || AGENTS[0];
  const similar = PROPERTIES.filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type)).slice(0, 3);

  // Mortgage math (in selected currency)
  const priceConverted = property.priceAED * EXCHANGE_RATES[currency].rate;
  const loan = priceConverted * (1 - downPct / 100);
  const monthlyRate = ratePct / 100 / 12;
  const totalPayments = years * 12;
  const monthlyPayment =
    monthlyRate === 0
      ? loan / totalPayments
      : (loan * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) / (Math.pow(1 + monthlyRate, totalPayments) - 1);

  const sym = EXCHANGE_RATES[currency].symbol;
  const fmtLocal = (n: number) => `${sym}${Math.round(n).toLocaleString(EXCHANGE_RATES[currency].locale)}`;

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      message: form.message,
      property: `${property.title} (${property.city})`,
      type: 'Viewing',
    });
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    showToast('Viewing request saved locally');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#131922]">
      {/* Dark Top Banner & Breadcrumbs */}
      <section className="bg-[#0B111B] pb-10 pt-28 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/listings" className="hover:text-[#C8A96A]">Residences</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">{property.title}</span>
          </nav>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
                <span>{property.mode}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {property.neighborhood}, {property.city}</span>
              </div>
              <h1 className="mt-2 font-serif text-4xl font-normal md:text-6xl">{property.title}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="mr-3 text-left lg:text-right">
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#8D98A8]">Guide Price</div>
                <div className="text-2xl font-semibold text-[#E2CCA0] tabular-nums md:text-3xl">
                  {formatPrice(property.priceAED, currency, property.mode)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleSave(property.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                  isSaved(property.id)
                    ? 'border-[#C8A96A] bg-[#C8A96A] text-[#0B111B]'
                    : 'border-white/20 text-white hover:border-[#C8A96A]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved(property.id) ? 'fill-current' : ''}`} />
                {isSaved(property.id) ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(property.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
                  compareIds.includes(property.id)
                    ? 'border-[#C8A96A] bg-[#C8A96A] text-[#0B111B]'
                    : 'border-white/20 text-white hover:border-[#C8A96A]'
                }`}
              >
                <GitCompare className="h-4 w-4" /> Compare
              </button>
            </div>
          </div>

          {/* Immersive Gallery Grid */}
          <div className="mt-8 grid gap-3 md:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative h-[360px] overflow-hidden rounded-2xl md:col-span-8 md:h-[490px]"
            >
              <img
                src={property.gallery[0]}
                alt={property.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {property.has3DTour && (
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setTourModal(true);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setTourModal(true)}
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/50 bg-[#0B111B]/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0] backdrop-blur-md hover:bg-[#C8A96A] hover:text-[#0B111B]"
                >
                  <Box className="h-4 w-4" /> Launch 360° / 3D Tour
                </span>
              )}
            </button>

            <div className="grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-1">
              {property.gallery.slice(1, 3).map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxIdx(i + 1)}
                  className="group relative h-[180px] overflow-hidden rounded-2xl md:h-[239px]"
                >
                  <img
                    src={img}
                    alt={`${property.title} view ${i + 2}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {i === 1 && property.gallery.length > 3 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-[2px]">
                      +{property.gallery.length - 3} Photos
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 md:px-10 lg:grid-cols-12">
        {/* Left column */}
        <div className="space-y-12 lg:col-span-8">
          {/* Key Facts */}
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-black/8 bg-white p-6 sm:grid-cols-4">
            {[
              { icon: BedDouble, label: 'Bedrooms', value: `${property.beds} Suites` },
              { icon: Bath, label: 'Bathrooms', value: `${property.baths} Baths` },
              { icon: Maximize2, label: 'Interior Area', value: `${property.areaSqFt.toLocaleString()} sq ft` },
              { icon: Calendar, label: 'Year Built', value: String(property.yearBuilt) },
            ].map((fact) => (
              <div key={fact.label} className="border-l border-[#C8A96A]/35 pl-4">
                <fact.icon className="h-5 w-5 text-[#9D8047]" />
                <div className="mt-2 text-lg font-semibold">{fact.value}</div>
                <div className="text-xs text-[#6A7380]">{fact.label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">About this residence</h2>
            <p className="mt-4 text-base leading-relaxed text-[#4C5663]">{property.description}</p>
            <p className="mt-3 text-xs text-[#6A7380]">
              Placeholder listing for demonstration. Photographs are illustrative and do not represent a live property offer.
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Signature amenities</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((a) => (
                <div key={a} className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white px-5 py-3.5 text-sm font-medium">
                  <Check className="h-4 w-4 text-[#9D8047]" />
                  {a}
                </div>
              ))}
            </div>
          </div>

          {/* Floor Plans */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Floor plans</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {property.floorPlans.map((fp, i) => (
                <button
                  key={fp.label}
                  type="button"
                  onClick={() => setFloorIdx(i)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                    floorIdx === i ? 'bg-[#0B111B] text-[#E2CCA0]' : 'border border-black/15 bg-white text-[#4C5663]'
                  }`}
                >
                  {fp.label}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-3xl border border-black/8 bg-white p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-serif text-2xl">{property.floorPlans[floorIdx].label}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5F6875]">
                    {property.floorPlans[floorIdx].summary}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EFECE5] px-5 py-3 text-center">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9D8047]">Area</div>
                  <div className="mt-0.5 text-lg font-semibold tabular-nums">{property.floorPlans[floorIdx].area}</div>
                </div>
              </div>
              <div className="mt-6 grid h-48 place-items-center rounded-2xl border border-dashed border-[#C8A96A]/45 bg-[#FAF8F4] text-center">
                <div>
                  <Maximize2 className="mx-auto h-7 w-7 text-[#9D8047]/70" />
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6A7380]">
                    Architectural CAD / Floor Plan Placeholder — Request Full Dossier
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mortgage / EMI Calculator */}
          <div className="rounded-3xl border border-[#C8A96A]/30 bg-[#0B111B] p-8 text-[#F7F5F0]">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">
              <Calculator className="h-4 w-4" /> Mortgage &amp; EMI Estimator
            </div>
            <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-center">
              <div className="space-y-5 md:col-span-7">
                <div>
                  <div className="flex justify-between text-xs text-[#CBD4DF]">
                    <span>Down Payment</span>
                    <span className="font-semibold text-[#E2CCA0]">{downPct}% ({fmtLocal(priceConverted * (downPct / 100))})</span>
                  </div>
                  <input type="range" min={10} max={70} value={downPct} onChange={(e) => setDownPct(Number(e.target.value))} className="mt-2 w-full accent-[#C8A96A]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-[#CBD4DF]">
                    <span>Interest Rate</span>
                    <span className="font-semibold text-[#E2CCA0]">{ratePct.toFixed(1)}% / yr</span>
                  </div>
                  <input type="range" min={2} max={11} step={0.25} value={ratePct} onChange={(e) => setRatePct(Number(e.target.value))} className="mt-2 w-full accent-[#C8A96A]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs text-[#CBD4DF]">
                    <span>Loan Term</span>
                    <span className="font-semibold text-[#E2CCA0]">{years} Years</span>
                  </div>
                  <input type="range" min={5} max={35} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-2 w-full accent-[#C8A96A]" />
                </div>
              </div>

              <div className="rounded-2xl border border-[#C8A96A]/25 bg-white/[0.04] p-6 text-center md:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A9B4C2]">Estimated Monthly</p>
                <div className="mt-2 font-serif text-4xl text-[#E2CCA0] tabular-nums">{fmtLocal(monthlyPayment)}</div>
                <p className="mt-3 text-[11px] text-[#8D98A8]">
                  Loan Principal: {fmtLocal(loan)} · Illustrative calculation only.
                </p>
              </div>
            </div>
          </div>

          {/* Neighborhood Map */}
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Location &amp; global hub</h2>
            <div className="mt-5">
              <InteractiveMap properties={[property]} heightClass="h-[360px]" />
            </div>
          </div>
        </div>

        {/* Right sticky sidebar: Agent & Viewing Form */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="rounded-3xl border border-black/10 bg-white p-7 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#0B111B] font-serif text-xl italic text-[#E2CCA0]">
                  {agent.initials}
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9D8047]">Listing Advisor</p>
                  <h3 className="font-serif text-2xl">{agent.name}</h3>
                  <p className="text-xs text-[#6A7380]">{agent.role}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2 text-xs text-[#4C5663]">
                <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#9D8047]" /> {agent.phone}</span>
                <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-[#9D8047]" /> {agent.email}</span>
              </div>

              <div className="my-6 h-px bg-black/8" />

              {sent ? (
                <div className="rounded-2xl bg-[#EFECE5] p-5 text-center">
                  <Check className="mx-auto h-6 w-6 text-[#9D8047]" />
                  <p className="mt-2 text-sm font-semibold">Saved to Demo Inbox</p>
                  <p className="mt-1 text-xs text-[#5F6875]">Our advisor will never be emailed in demo mode.</p>
                  <button type="button" onClick={() => setSent(false)} className="mt-3 text-xs font-semibold text-[#9D8047] underline">
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3.5">
                  <h4 className="font-serif text-xl">Arrange a viewing</h4>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#C8A96A] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email address"
                    className="w-full rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#C8A96A] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={`I'm interested in ${property.title}...`}
                    className="w-full rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#C8A96A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0B111B] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0] transition hover:bg-[#1B2638]"
                  >
                    Request Private Viewing
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => openEnquiry(property)}
                className="mt-3 w-full rounded-full border border-black/15 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#131922] hover:border-[#C8A96A]"
              >
                Open Full Scheduler
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Properties */}
      {similar.length > 0 && (
        <section className="border-t border-black/8 bg-[#EFECE5] py-20">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            <h2 className="font-serif text-4xl font-normal">Similar residences</h2>
            <div className="mt-10 grid gap-7 md:grid-cols-3">
              {similar.map((s) => (
                <PropertyCard key={s.id} property={s} theme="light" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery"
              className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + property.gallery.length) % property.gallery.length)}
              aria-label="Previous image"
              className="absolute left-6 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <motion.img
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={property.gallery[lightboxIdx]}
              alt={property.title}
              className="max-h-[82vh] max-w-[90vw] rounded-2xl object-contain"
            />
            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % property.gallery.length)}
              aria-label="Next image"
              className="absolute right-6 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </AnimatePresence>

      {/* 3D / 360° Tour Placeholder Modal */}
      <AnimatePresence>
        {tourModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#C8A96A]/30 bg-[#0F1724] p-8 text-center text-white"
            >
              <button
                type="button"
                onClick={() => setTourModal(false)}
                className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/15"
              >
                <X className="h-4 w-4" />
              </button>
              <Box className="mx-auto h-12 w-12 text-[#C8A96A]" />
              <h3 className="mt-4 font-serif text-3xl">360° Spatial Walkthrough Ready</h3>
              <p className="mx-auto mt-3 max-w-lg text-sm text-[#A9B4C2]">
                In production, this slot embeds your Matterport, Spline, or GLB interactive model for{' '}
                <strong>{property.title}</strong>. See the README for step-by-step replacement instructions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTourModal(false);
                  openEnquiry(property);
                }}
                className="mt-7 rounded-full bg-[#C8A96A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]"
              >
                Request Live Guided Tour
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
