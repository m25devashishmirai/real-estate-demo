import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react';
import { OFFICES } from '../data/content';
import { PROPERTIES } from '../data/properties';
import { InteractiveMap } from '../components/InteractiveMap';
import { useApp } from '../context/AppContext';

export const ContactPage: React.FC = () => {
  const { addLead, showToast } = useApp();
  const [form, setForm] = useState({ name: '', email: '', office: 'Dubai', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead({
      name: form.name,
      email: form.email,
      property: `General Inquiry · ${form.office} Office`,
      message: form.message,
      type: 'Contact',
    });
    setSent(true);
    setForm({ name: '', email: '', office: 'Dubai', message: '' });
    showToast('Message saved to Demo Inbox');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#131922]">
      <section className="bg-[#0B111B] pb-16 pt-32 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">Contact</span>
          </nav>
          <h1 className="mt-5 font-serif text-5xl font-normal md:text-7xl">
            Global <em className="text-[#E2CCA0]">Offices.</em>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-[#A9B4C2] md:text-base">
            Connect with our private client advisors in Dubai, London, New York, Singapore, or Mumbai.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-3xl">Flagship desks</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {OFFICES.map((o) => (
                <div key={o.city} className="rounded-3xl border border-black/8 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-2xl text-[#131922]">{o.city}</h3>
                  <ul className="mt-4 space-y-2.5 text-xs text-[#5F6875]">
                    <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9D8047]" /> {o.address}</li>
                    <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0 text-[#9D8047]" /> {o.phone}</li>
                    <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 shrink-0 text-[#9D8047]" /> {o.email}</li>
                    <li className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 shrink-0 text-[#9D8047]" /> {o.hours}</li>
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#C8A96A]/25 bg-[#0B111B] p-8 text-[#F7F5F0]">
              <h2 className="font-serif text-3xl">Send a private note</h2>
              {sent ? (
                <div className="py-12 text-center">
                  <Check className="mx-auto h-8 w-8 text-[#C8A96A]" />
                  <p className="mt-3 font-serif text-2xl">Saved locally to Demo Inbox</p>
                  <button type="button" onClick={() => setSent(false)} className="mt-5 text-xs font-semibold text-[#C8A96A] underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  <select value={form.office} onChange={(e) => setForm({ ...form, office: e.target.value })} className="w-full rounded-xl border border-white/15 bg-[#121B29] px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none">
                    {OFFICES.map((o) => <option key={o.city} value={o.city}>{o.city} Office</option>)}
                  </select>
                  <textarea rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can our advisory team assist?" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-[#C8A96A] focus:outline-none" />
                  <p className="text-[11px] text-[#7D8899]">Demo only — stored locally in this browser.</p>
                  <button type="submit" className="w-full rounded-full bg-[#C8A96A] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]">
                    Save Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="mb-5 font-serif text-3xl">Global presence map</h2>
          <InteractiveMap properties={PROPERTIES} heightClass="h-[460px]" />
        </div>
      </div>
    </div>
  );
};
