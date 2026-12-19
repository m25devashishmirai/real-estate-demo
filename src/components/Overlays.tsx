import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Trash2, Heart, GitCompare, ArrowUpRight, Inbox } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROPERTIES, formatPrice } from '../data/properties';

/* ---------------- Toast ---------------- */
export const Toast: React.FC = () => {
  const { toastMessage } = useApp();
  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[160] -translate-x-1/2 rounded-full border border-[#C8A96A]/40 bg-[#0F1724]/95 px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#F7F5F0] shadow-2xl backdrop-blur-xl"
        >
          {toastMessage}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Enquiry / Viewing Modal ---------------- */
export const EnquiryModal: React.FC = () => {
  const { isEnquiryOpen, closeEnquiry, enquiryProperty, currency, addLead } = useApp();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', message: '' });

  const handleClose = () => {
    setSubmitted(false);
    setForm({ name: '', email: '', phone: '', date: '', message: '' });
    closeEnquiry();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      phone: form.phone,
      date: form.date || 'Date flexible',
      message: form.message,
      property: enquiryProperty ? `${enquiryProperty.title} (${enquiryProperty.city})` : 'Private Consultation',
      type: enquiryProperty ? 'Viewing' : 'Consultation',
    });
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isEnquiryOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#C8A96A]/25 bg-[#0F1724] p-7 text-[#F7F5F0] shadow-2xl md:p-9"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-[#A9B4C2] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#C8A96A]/20 text-[#C8A96A]">
                  <Check className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-serif text-3xl">Enquiry Saved Locally</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm text-[#A9B4C2]">
                  Your request is recorded in the Demo Enquiries Inbox inside this browser. No external message has been sent.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 rounded-full bg-[#C8A96A] px-8 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8A96A]">
                  Private Advisory Desk
                </p>
                <h3 className="mt-2 font-serif text-3xl md:text-4xl">
                  {enquiryProperty ? 'Schedule a Private Viewing' : 'Request a Consultation'}
                </h3>
                {enquiryProperty && (
                  <p className="mt-2 text-sm text-[#E2CCA0]">
                    {enquiryProperty.title} · {formatPrice(enquiryProperty.priceAED, currency, enquiryProperty.mode)}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs text-[#A9B4C2]">
                      Full Name *
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#6D7888] focus:border-[#C8A96A] focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs text-[#A9B4C2]">
                      Email Address *
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#6D7888] focus:border-[#C8A96A] focus:outline-none"
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs text-[#A9B4C2]">
                      Phone (Optional)
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 / +44 / +971"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#6D7888] focus:border-[#C8A96A] focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs text-[#A9B4C2]">
                      Preferred Date
                      <input
                        type="date"
                        min={new Date().toISOString().slice(0, 10)}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-[#C8A96A] focus:outline-none"
                      />
                    </label>
                  </div>
                  <label className="block text-xs text-[#A9B4C2]">
                    Requirements
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Preferred viewing format (in-person or live 3D walkthrough), timeline, or notes..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-[#6D7888] focus:border-[#C8A96A] focus:outline-none"
                    />
                  </label>
                  <p className="text-[11px] text-[#7D8899]">
                    Demo only: enquiries are saved locally in this browser and never leave your device.
                  </p>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C8A96A] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F]"
                  >
                    Save Demo Enquiry
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Saved Shortlist Drawer ---------------- */
export const SavedDrawer: React.FC = () => {
  const { isSavedDrawerOpen, setSavedDrawerOpen, savedIds, toggleSave, currency } = useApp();
  const list = PROPERTIES.filter((p) => savedIds.includes(p.id));

  return (
    <AnimatePresence>
      {isSavedDrawerOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSavedDrawerOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#C8A96A]/20 bg-[#0F1724] p-7 text-[#F7F5F0]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Your Shortlist</p>
                <h3 className="mt-1 font-serif text-3xl">Saved Homes ({list.length})</h3>
              </div>
              <button
                type="button"
                onClick={() => setSavedDrawerOpen(false)}
                aria-label="Close shortlist"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 hover:text-[#C8A96A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-1">
              {list.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center text-[#8D98A8]">
                  <Heart className="h-10 w-10 opacity-30" />
                  <p className="mt-4 text-sm">No saved residences yet. Tap the heart icon on any listing to curate your shortlist.</p>
                </div>
              ) : (
                list.map((p) => (
                  <div key={p.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                    <Link to={`/property/${p.id}`} onClick={() => setSavedDrawerOpen(false)}>
                      <img src={p.image} alt={p.title} className="h-20 w-24 rounded-xl object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/property/${p.id}`}
                        onClick={() => setSavedDrawerOpen(false)}
                        className="block truncate font-serif text-lg hover:text-[#C8A96A]"
                      >
                        {p.title}
                      </Link>
                      <p className="text-xs text-[#8D98A8]">{p.city}</p>
                      <p className="mt-1 text-xs font-semibold text-[#E2CCA0] tabular-nums">
                        {formatPrice(p.priceAED, currency, p.mode)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(p.id)}
                      aria-label={`Remove ${p.title}`}
                      className="p-2 text-[#8D98A8] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Local Demo Inbox Drawer ---------------- */
export const InboxDrawer: React.FC = () => {
  const { isInboxOpen, setInboxOpen, leads, clearLeads } = useApp();

  return (
    <AnimatePresence>
      {isInboxOpen && (
        <div className="fixed inset-0 z-[120] flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInboxOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#C8A96A]/20 bg-[#0F1724] p-7 text-[#F7F5F0]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Browser Storage</p>
                <h3 className="mt-1 font-serif text-3xl">Demo Inbox ({leads.length})</h3>
              </div>
              <button
                type="button"
                onClick={() => setInboxOpen(false)}
                aria-label="Close demo inbox"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 hover:text-[#C8A96A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex-1 space-y-3 overflow-y-auto pr-1">
              {leads.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center text-[#8D98A8]">
                  <Inbox className="h-10 w-10 opacity-30" />
                  <p className="mt-4 text-sm">No enquiries yet. Submit any viewing, valuation, or contact form to see it stored locally here.</p>
                </div>
              ) : (
                leads.map((l) => (
                  <div key={l.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#C8A96A]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#E2CCA0]">
                        {l.type}
                      </span>
                      <span className="text-[11px] text-[#7D8899]">{new Date(l.created).toLocaleDateString()}</span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-white">{l.property}</h4>
                    <p className="mt-1 text-xs text-[#A9B4C2]">
                      {l.name} · {l.email}
                    </p>
                    {l.date && <p className="mt-1 text-xs text-[#C8A96A]">Preferred: {l.date}</p>}
                    {l.message && <p className="mt-2 text-xs leading-relaxed text-[#CFD6E0]">{l.message}</p>}
                  </div>
                ))
              )}
            </div>

            {leads.length > 0 && (
              <button
                type="button"
                onClick={clearLeads}
                className="mt-4 w-full rounded-full border border-white/15 py-2.5 text-xs font-medium text-[#CFD6E0] hover:border-red-400/50 hover:text-red-300"
              >
                Clear Sample Enquiries
              </button>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Floating Compare Tray & Modal ---------------- */
export const CompareTray: React.FC = () => {
  const { compareIds, toggleCompare, clearCompare, isCompareOpen, setCompareOpen, currency } = useApp();
  const list = PROPERTIES.filter((p) => compareIds.includes(p.id));

  return (
    <>
      <AnimatePresence>
        {list.length > 0 && !isCompareOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed bottom-6 right-6 z-[95] flex items-center gap-3 rounded-full border border-[#C8A96A]/40 bg-[#0F1724]/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-xl"
          >
            <GitCompare className="h-4 w-4 text-[#C8A96A]" />
            <span className="text-xs font-medium">Compare ({list.length}/3)</span>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="rounded-full bg-[#C8A96A] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0B111B]"
            >
              View Matrix
            </button>
            <button type="button" onClick={clearCompare} aria-label="Clear comparison" className="text-[#8D98A8] hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCompareOpen && (
          <div className="fixed inset-0 z-[130] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCompareOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-h-[88vh] w-full max-w-5xl overflow-auto rounded-3xl border border-[#C8A96A]/25 bg-[#0F1724] p-7 text-[#F7F5F0]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A96A]">Side-by-Side</p>
                  <h3 className="mt-1 font-serif text-3xl">Compare Residences</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {list.map((p) => (
                  <div key={p.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="relative">
                      <img src={p.image} alt={p.title} className="h-40 w-full rounded-xl object-cover" />
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/65 text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h4 className="mt-3 font-serif text-2xl">{p.title}</h4>
                    <p className="text-xs text-[#8D98A8]">{p.neighborhood}, {p.city}</p>
                    <p className="mt-2 text-base font-semibold text-[#E2CCA0] tabular-nums">
                      {formatPrice(p.priceAED, currency, p.mode)}
                    </p>
                    <dl className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">Type</dt><dd>{p.type}</dd></div>
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">Bedrooms</dt><dd>{p.beds}</dd></div>
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">Bathrooms</dt><dd>{p.baths}</dd></div>
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">Area</dt><dd>{p.areaSqFt.toLocaleString()} sq ft</dd></div>
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">Year Built</dt><dd>{p.yearBuilt}</dd></div>
                      <div className="flex justify-between"><dt className="text-[#8D98A8]">3D Tour</dt><dd>{p.has3DTour ? 'Available' : 'On Request'}</dd></div>
                    </dl>
                    <Link
                      to={`/property/${p.id}`}
                      onClick={() => setCompareOpen(false)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1 rounded-full bg-[#C8A96A] py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B111B]"
                    >
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
