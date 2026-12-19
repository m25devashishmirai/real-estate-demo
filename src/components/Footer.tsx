import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Mail, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES } from '../data/properties';

export const Footer: React.FC = () => {
  const { setInboxOpen, showToast, openEnquiry } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to the Aurelia Private Journal (demo)');
  };

  return (
    <footer className="border-t border-[#C8A96A]/15 bg-[#070B12] text-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        {/* Top CTA strip */}
        <div className="mb-16 grid gap-8 rounded-3xl border border-[#C8A96A]/20 bg-gradient-to-br from-[#121B29] to-[#0B111B] p-8 lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A96A]">
              Private Client Journal
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-tight md:text-5xl">
              Off-market releases &amp; <em className="text-[#E2CCA0]">global market intelligence.</em>
            </h2>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-2xl border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-5 py-4 text-sm text-[#E2CCA0]">
                <Check className="h-5 w-5" />
                <span>You&apos;re on the private dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8D98A8]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for newsletter"
                    className="w-full min-w-[200px] rounded-full border border-white/15 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white placeholder-[#8D98A8] transition focus:border-[#C8A96A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#C8A96A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F]"
                >
                  Subscribe <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-3 text-xs text-[#7D8899]">
              Quarterly architectural briefs. Demo only — no emails are sent.
            </p>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-t-full border border-[#C8A96A] font-serif text-xl italic text-[#C8A96A]">
                A
              </div>
              <div className="leading-none">
                <div className="font-serif text-lg tracking-[0.2em]">AURELIA</div>
                <div className="mt-1 text-[9px] tracking-[0.36em] text-[#C8A96A]">ESTATES</div>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9AA5B4]">
              An international luxury real estate platform concept showcasing curated residences across Dubai, London,
              New York, Singapore, and Mumbai.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-[#C8A96A]">
              <Globe className="h-4 w-4" />
              <span>5 Global Flagship Offices</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#A9B4C2]">
              <li><Link to="/listings" className="hover:text-white">All Residences</Link></li>
              <li><Link to="/listings?mode=Buy" className="hover:text-white">Buy</Link></li>
              <li><Link to="/listings?mode=Rent" className="hover:text-white">Executive Rent</Link></li>
              <li><Link to="/sell" className="hover:text-white">List Your Property</Link></li>
              <li><Link to="/brokers" className="hover:text-white">Brokers &amp; Agents</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Destinations</h3>
            <ul className="space-y-2.5 text-sm text-[#A9B4C2]">
              {CITIES.map((c) => (
                <li key={c.name}>
                  <Link to={`/listings?city=${encodeURIComponent(c.name)}`} className="hover:text-white">
                    {c.name}, {c.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Advisory</h3>
            <ul className="space-y-2.5 text-sm text-[#A9B4C2]">
              <li><Link to="/about" className="hover:text-white">About Aurelia</Link></li>
              <li><Link to="/contact" className="hover:text-white">Global Offices &amp; Contact</Link></li>
              <li>
                <button type="button" onClick={() => openEnquiry(null)} className="hover:text-white">
                  Schedule a Viewing
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setInboxOpen(true)} className="hover:text-[#C8A96A]">
                  Demo Enquiries Inbox
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7D8899] md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Aurelia Estates Concept. Independent fictional demonstration.</p>
          <p>Placeholder listings, pricing &amp; imagery (Unsplash) — no live brokerage inventory or affiliation.</p>
        </div>
      </div>
    </footer>
  );
};
