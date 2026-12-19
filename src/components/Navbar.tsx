import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  X,
  Globe,
  Inbox,
  ArrowUpRight,
  Building2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CITIES, CurrencyCode, EXCHANGE_RATES, LanguageCode } from '../data/properties';

const CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'AED', 'INR'];
const LANGUAGES: LanguageCode[] = ['EN', 'FR', 'AR'];

export const Navbar: React.FC = () => {
  const {
    currency,
    setCurrency,
    language,
    setLanguage,
    savedIds,
    leads,
    openEnquiry,
    setSavedDrawerOpen,
    setInboxOpen,
  } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setLocaleOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav-scrolled py-3' : 'glass-nav py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 whitespace-nowrap group" aria-label="Aurelia Estates Home">
          <div className="grid h-10 w-10 place-items-center rounded-t-full border border-[#C8A96A]/80 font-serif text-xl italic text-[#C8A96A] transition-colors group-hover:bg-[#C8A96A] group-hover:text-[#0B111B]">
            A
          </div>
          <div className="leading-none">
            <div className="font-serif text-lg tracking-[0.2em] text-[#F7F5F0]">AURELIA</div>
            <div className="mt-1 text-[9px] font-medium tracking-[0.36em] text-[#C8A96A]">ESTATES</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {/* Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              className="flex items-center gap-1.5 text-sm font-medium text-[#E5E9EF] transition-colors hover:text-[#C8A96A]"
              aria-expanded={megaOpen}
            >
              Residences
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-full mt-4 w-[660px] -translate-x-1/2 rounded-2xl border border-[#C8A96A]/20 bg-[#0F1724]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
                >
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-7">
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
                        Explore by Global City
                      </p>
                      <div className="grid grid-cols-1 gap-1.5">
                        {CITIES.map((c) => (
                          <Link
                            key={c.name}
                            to={`/listings?city=${encodeURIComponent(c.name)}`}
                            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[#E5E9EF] transition-colors hover:bg-white/5 hover:text-[#C8A96A]"
                          >
                            <span className="flex items-center gap-2.5">
                              <MapPin className="h-3.5 w-3.5 text-[#C8A96A]/70" />
                              <span className="font-medium">{c.name}</span>
                              <span className="text-xs text-[#8D98A8]">{c.country}</span>
                            </span>
                            <span className="text-xs text-[#8D98A8]">{c.listings} homes</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <div>
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
                          Curated Collections
                        </p>
                        <ul className="space-y-2.5 text-sm text-[#CFD6E0]">
                          <li>
                            <Link to="/listings?type=Penthouse" className="underline-link hover:text-[#C8A96A]">
                              <Sparkles className="h-3.5 w-3.5" /> Sky Penthouses
                            </Link>
                          </li>
                          <li>
                            <Link to="/listings?type=Villa" className="underline-link hover:text-[#C8A96A]">
                              <Building2 className="h-3.5 w-3.5" /> Private Villas
                            </Link>
                          </li>
                          <li>
                            <Link to="/listings?mode=Rent" className="underline-link hover:text-[#C8A96A]">
                              Executive Leases
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <Link
                        to="/listings"
                        className="mt-5 inline-flex items-center justify-between rounded-xl bg-[#C8A96A] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F]"
                      >
                        View All Homes <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/sell" className="underline-link text-sm font-medium text-[#E5E9EF] hover:text-[#C8A96A]">
            For Sellers
          </Link>
          <Link to="/brokers" className="underline-link text-sm font-medium text-[#E5E9EF] hover:text-[#C8A96A]">
            Brokers & Agents
          </Link>
          <Link to="/about" className="underline-link text-sm font-medium text-[#E5E9EF] hover:text-[#C8A96A]">
            About
          </Link>
          <Link to="/contact" className="underline-link text-sm font-medium text-[#E5E9EF] hover:text-[#C8A96A]">
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Language & Currency Switcher */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLocaleOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#E5E9EF] transition hover:border-[#C8A96A]/50 hover:text-[#C8A96A]"
              aria-label="Language and currency selector"
              aria-expanded={localeOpen}
            >
              <Globe className="h-3.5 w-3.5 text-[#C8A96A]" />
              <span>{language}</span>
              <span className="opacity-40">/</span>
              <span>{currency}</span>
            </button>

            <AnimatePresence>
              {localeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-[#C8A96A]/20 bg-[#0F1724]/95 p-4 shadow-2xl backdrop-blur-2xl"
                >
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8D98A8]">
                    Currency
                  </p>
                  <div className="grid gap-1">
                    {CURRENCIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setCurrency(c);
                          setLocaleOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition ${
                          currency === c
                            ? 'bg-[#C8A96A]/20 text-[#E2CCA0] font-semibold'
                            : 'text-[#CFD6E0] hover:bg-white/5'
                        }`}
                      >
                        <span>{EXCHANGE_RATES[c].label}</span>
                        {currency === c && <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />}
                      </button>
                    ))}
                  </div>
                  <div className="my-3 h-px bg-white/10" />
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8D98A8]">
                    Language
                  </p>
                  <div className="flex gap-1.5">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => {
                          setLanguage(l);
                          setLocaleOpen(false);
                        }}
                        className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition ${
                          language === l
                            ? 'bg-[#C8A96A] text-[#0B111B]'
                            : 'bg-white/5 text-[#CFD6E0] hover:bg-white/10'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Saved Shortlist */}
          <button
            type="button"
            onClick={() => setSavedDrawerOpen(true)}
            className="relative flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#E5E9EF] transition hover:border-[#C8A96A]/50 hover:text-[#C8A96A]"
            aria-label={`View saved properties (${savedIds.length})`}
          >
            <Heart className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-[#C8A96A] text-[#C8A96A]' : ''}`} />
            <span className="tabular-nums">{savedIds.length}</span>
          </button>

          {/* Local Demo Inbox */}
          <button
            type="button"
            onClick={() => setInboxOpen(true)}
            className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#E5E9EF] transition hover:border-[#C8A96A]/50 hover:text-[#C8A96A] md:flex"
            aria-label="Open demo enquiry inbox"
            title="Local Demo Enquiry Inbox"
          >
            <Inbox className="h-3.5 w-3.5" />
            {leads.length > 0 && <span className="tabular-nums text-[#C8A96A]">{leads.length}</span>}
          </button>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => openEnquiry(null)}
            className="hidden rounded-full bg-[#C8A96A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B111B] transition hover:bg-[#DFC68F] hover:shadow-[0_8px_24px_rgba(200,169,106,0.3)] sm:inline-flex"
          >
            Schedule a Viewing
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F7F5F0] lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0B111B]/98 px-6 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-4 text-base font-medium text-[#F7F5F0]">
              <Link to="/listings" className="py-1 hover:text-[#C8A96A]">
                All Residences
              </Link>
              <Link to="/sell" className="py-1 hover:text-[#C8A96A]">
                For Sellers
              </Link>
              <Link to="/brokers" className="py-1 hover:text-[#C8A96A]">
                Brokers & Agents
              </Link>
              <Link to="/about" className="py-1 hover:text-[#C8A96A]">
                About Aurelia
              </Link>
              <Link to="/contact" className="py-1 hover:text-[#C8A96A]">
                Contact
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setInboxOpen(true);
                }}
                className="flex items-center justify-between py-1 text-left text-[#A9B4C2] hover:text-[#C8A96A]"
              >
                <span>Demo Enquiries Inbox</span>
                <span className="tabular-nums text-xs text-[#C8A96A]">{leads.length}</span>
              </button>
            </div>
            <div className="my-5 flex flex-wrap gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    currency === c ? 'bg-[#C8A96A] text-[#0B111B]' : 'border border-white/15 text-[#CFD6E0]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openEnquiry(null);
              }}
              className="w-full rounded-full bg-[#C8A96A] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]"
            >
              Schedule a Viewing
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
