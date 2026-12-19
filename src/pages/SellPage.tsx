import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Camera, Globe2, Lock, TrendingUp } from 'lucide-react';
import { CITIES } from '../data/properties';
import { useApp } from '../context/AppContext';
import { Reveal } from '../components/MotionPrimitives';

export const SellPage: React.FC = () => {
  const { addLead, showToast } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    city: 'Dubai',
    address: '',
    type: 'Penthouse',
    estimate: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      property: `Valuation · ${form.type} in ${form.city}`,
      message: `${form.address} | Est: ${form.estimate || 'Flexible'} | ${form.notes}`,
      type: 'Valuation',
    });
    setSubmitted(true);
    showToast('Valuation request saved locally');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#131922]">
      <section className="bg-[#0B111B] pb-20 pt-32 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">For Sellers</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="font-serif text-5xl font-normal leading-[1.02] md:text-7xl">
              Present your residence to the <em className="text-[#E2CCA0]">right audience.</em>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A9B4C2] md:text-lg">
              From editorial film and 3D digital twins to confidential off-market syndication, Aurelia positions
              distinctive properties for qualified international buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits + Valuation Form */}
      <section className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 md:px-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-6">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl">The Aurelia advantage.</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5F6875]">
              A disciplined four-stage campaign designed to protect privacy while commanding global competition.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: Camera, title: 'Editorial Production', desc: 'Architectural photography, twilight video, and interactive 3D walkthroughs.' },
              { icon: Globe2, title: 'Global Syndication', desc: 'Direct placement to family offices across Dubai, London, NYC, Singapore & Mumbai.' },
              { icon: Lock, title: 'Private Off-Market Desk', desc: 'Quiet introductions for sellers requiring strict confidentiality.' },
              { icon: TrendingUp, title: 'Pricing Intelligence', desc: 'Real-time comparable modeling and cross-currency demand analysis.' },
            ].map((b) => (
              <div key={b.title} className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
                <b.icon className="h-6 w-6 text-[#9D8047]" />
                <h3 className="mt-4 font-serif text-2xl">{b.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5F6875]">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-black/8 bg-[#EFECE5] p-8">
            <h3 className="font-serif text-2xl">Our 4-step selling process</h3>
            <ol className="mt-5 space-y-4">
              {[
                ['01', 'Private Valuation', 'Confidential appraisal using regional trophy comps and buyer demand.'],
                ['02', 'Creative Direction', 'Staging consultation, twilight photography, floor plans, and 3D capture.'],
                ['03', 'Targeted Launch', 'Curated previews to vetted buyers and partner brokerages globally.'],
                ['04', 'Discreet Closing', 'End-to-end negotiation, legal coordination, and handover concierge.'],
              ].map(([num, title, desc]) => (
                <li key={num} className="flex gap-4">
                  <span className="font-serif text-xl text-[#9D8047]">{num}</span>
                  <div>
                    <div className="text-sm font-semibold">{title}</div>
                    <div className="text-xs text-[#5F6875]">{desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Valuation Form */}
        <div className="lg:col-span-6">
          <div className="sticky top-28 rounded-3xl border border-[#C8A96A]/25 bg-[#0B111B] p-8 text-[#F7F5F0] shadow-2xl md:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#C8A96A]/20 text-[#C8A96A]">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-serif text-4xl">Valuation Request Received</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm text-[#A9B4C2]">
                  Your sample submission is stored locally in the Demo Enquiries Inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-full bg-[#C8A96A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]"
                >
                  Submit Another Property
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A96A]">
                  Complimentary &amp; Confidential
                </p>
                <h2 className="mt-2 font-serif text-3xl md:text-4xl">Request a Property Valuation</h2>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-xs text-[#A9B4C2]">
                      Full Name *
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                    </label>
                    <label className="text-xs text-[#A9B4C2]">
                      Email *
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-xs text-[#A9B4C2]">
                      City
                      <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#121B29] px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none">
                        {CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
                      </select>
                    </label>
                    <label className="text-xs text-[#A9B4C2]">
                      Property Type
                      <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#121B29] px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none">
                        {['Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Estate'].map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </label>
                  </div>
                  <label className="block text-xs text-[#A9B4C2]">
                    Residence Address / Building *
                    <input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Neighborhood, tower, or street" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  </label>
                  <label className="block text-xs text-[#A9B4C2]">
                    Expected Price Range (Optional)
                    <input value={form.estimate} onChange={(e) => setForm({ ...form, estimate: e.target.value })} placeholder="e.g. $5M – $6.5M" className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  </label>
                  <label className="block text-xs text-[#A9B4C2]">
                    Notes &amp; Timeline
                    <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Off-market preference, ideal sale window, renovation details..." className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  </label>
                  <p className="text-[11px] text-[#7D8899]">Demo only — saved locally in browser storage.</p>
                  <button type="submit" className="w-full rounded-full bg-[#C8A96A] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F]">
                    Request Confidential Valuation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
