import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, TrendingUp, Users, Globe2, Inbox, Mail } from 'lucide-react';
import { AGENTS } from '../data/content';
import { useApp } from '../context/AppContext';
import { Reveal } from '../components/MotionPrimitives';

export const BrokersPage: React.FC = () => {
  const { leads, addLead, setInboxOpen, showToast } = useApp();
  const [form, setForm] = useState({ name: '', agency: '', email: '', city: 'Dubai' });
  const [sent, setSent] = useState(false);

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      property: `Broker Partnership · ${form.agency} (${form.city})`,
      type: 'Partnership',
    });
    setSent(true);
    showToast('Partnership inquiry saved locally');
  };

  return (
    <div className="min-h-screen bg-[#0B111B] text-[#F7F5F0]">
      <section className="pb-16 pt-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">Brokers &amp; Agents</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="font-serif text-5xl font-normal leading-[1.02] md:text-7xl">
              Partner with a <em className="text-[#E2CCA0]">global advisory desk.</em>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A9B4C2] md:text-lg">
              Co-broking transparency, cross-border referral commissions, editorial marketing assets, and an intuitive
              lead pipeline built for top-producing agents.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lead Dashboard Preview */}
      <section className="border-y border-[#C8A96A]/15 bg-[#0F1724] py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A96A]">
                Broker Portal Preview
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal">Live Lead Dashboard</h2>
              <p className="mt-2 text-sm text-[#A9B4C2]">
                Connected to this browser&apos;s local enquiry store — submit any form on the site to watch it appear here.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInboxOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#C8A96A]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E2CCA0] hover:bg-[#C8A96A]/10"
            >
              <Inbox className="h-4 w-4" /> Open Full Inbox ({leads.length})
            </button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {[
              { icon: Users, label: 'Active Inquiries (Local)', value: String(leads.length) },
              { icon: TrendingUp, label: 'Pipeline Est. Volume', value: '$18.4M' },
              { icon: Globe2, label: 'Active Partner Cities', value: '5 Hubs' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-[#0B111B] p-6">
                <stat.icon className="h-5 w-5 text-[#C8A96A]" />
                <div className="mt-3 font-serif text-4xl text-[#E2CCA0] tabular-nums">{stat.value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[#8D98A8]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0B111B]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-[11px] uppercase tracking-[0.16em] text-[#8D98A8]">
                  <tr>
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Mandate</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {leads.slice(0, 4).map((l) => (
                    <tr key={l.id}>
                      <td className="px-6 py-4 font-medium text-white">{l.name}</td>
                      <td className="px-6 py-4 text-[#CBD4DF]">{l.property}</td>
                      <td className="px-6 py-4 text-[#E2CCA0]">{l.type}</td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-[#C8A96A]/15 px-3 py-1 text-[10px] font-semibold uppercase text-[#E2CCA0]">
                          New (Local)
                        </span>
                      </td>
                    </tr>
                  ))}
                  {leads.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-[#8D98A8]">
                        Sample pipeline preview: No local enquiries recorded yet. Submit a viewing or valuation form to populate live rows.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Full Advisory Team */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        <h2 className="font-serif text-4xl md:text-5xl">Global advisory partners</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AGENTS.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#121B29] p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-[#C8A96A]/50 bg-[#0B111B] font-serif text-xl italic text-[#E2CCA0]">
                      {a.initials}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl">{a.name}</h3>
                      <p className="text-xs text-[#C8A96A]">{a.role}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#A9B4C2]">{a.bio}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="font-semibold text-[#E2CCA0]">{a.volume} · {a.deals} deals</span>
                  <span className="flex items-center gap-1 text-[#8D98A8]">
                    <Mail className="h-3.5 w-3.5" /> {a.city}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Partnership Application */}
      <section className="bg-[#F7F5F0] py-20 text-[#131922]">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl">Join the referral network</h2>
          <p className="mt-3 text-sm text-[#5F6875]">
            Register your brokerage for reciprocal international buyer introductions and private listing access.
          </p>
          {sent ? (
            <div className="mt-8 rounded-3xl bg-white p-10 shadow-sm">
              <Check className="mx-auto h-8 w-8 text-[#9D8047]" />
              <p className="mt-3 font-serif text-2xl">Application saved to Demo Inbox</p>
            </div>
          ) : (
            <form onSubmit={handlePartnerSubmit} className="mt-8 space-y-4 rounded-3xl border border-black/8 bg-white p-8 text-left shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#C8A96A] focus:outline-none" />
                <input required value={form.agency} onChange={(e) => setForm({ ...form, agency: e.target.value })} placeholder="Brokerage / Firm" className="rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#C8A96A] focus:outline-none" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Work email" className="rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#C8A96A] focus:outline-none" />
                <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Primary market" className="rounded-xl border border-black/12 bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#C8A96A] focus:outline-none" />
              </div>
              <button type="submit" className="w-full rounded-full bg-[#0B111B] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0] hover:bg-[#1D283A]">
                Apply for Partnership
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
