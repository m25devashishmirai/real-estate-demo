import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, RotateCcw, Send, ArrowUpRight, Check } from 'lucide-react';
import { PROPERTIES, Property, formatPrice } from '../data/properties';
import { useApp } from '../context/AppContext';

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  matches?: Property[];
}

const INITIAL_MSG: ChatMessage = {
  id: 'init',
  role: 'bot',
  text: 'Welcome to Aurelia Concierge. Describe your ideal residence — a city, budget, bedrooms, or lifestyle like a pool, terrace, or sea view.',
};

const QUICK_PROMPTS = [
  '2 bedrooms in Dubai Marina under 2.5M',
  'Villa with a private pool under 6M',
  'Penthouse in New York or London',
  'Sea view residence in Mumbai',
];

interface Criteria {
  city?: string | null;
  neighborhood?: string | null;
  type?: string | null;
  beds?: number | null;
  budgetAED?: number | null;
  features: string[];
}

function parseQuery(text: string): Criteria {
  const q = text.toLowerCase().replace(/,/g, '');
  const cities = ['dubai', 'london', 'new york', 'singapore', 'mumbai'];
  const city = cities.find((c) => q.includes(c)) || null;

  const neighborhoods = ['dubai marina', 'palm jumeirah', 'downtown dubai', 'dubai hills', 'business bay', 'mayfair', 'belgravia', 'tribeca', 'worli', 'nassim'];
  let neighborhood = neighborhoods.find((n) => q.includes(n)) || null;
  if (!neighborhood) {
    if (q.includes('marina')) neighborhood = 'dubai marina';
    else if (q.includes('palm')) neighborhood = 'palm jumeirah';
    else if (q.includes('downtown')) neighborhood = 'downtown dubai';
    else if (q.includes('hills')) neighborhood = 'dubai hills';
  }

  const typeMatch = q.match(/\b(villas?|apartments?|penthouses?|townhouses?|estates?)\b/);
  const type = typeMatch ? typeMatch[1].replace(/s$/, '') : null;

  const bedMatch = q.match(/(\d+)\s*(?:bhk|bedrooms?|beds?|br)\b/);
  const beds = bedMatch ? Number(bedMatch[1]) : null;

  let budgetAED: number | null = null;
  const b =
    q.match(/(?:under|below|up to|max(?:imum)?|budget(?: of)?|less than)\s*(?:aed\s*)?([\d.]+)\s*(million|m\b|k\b|thousand)?/i) ||
    q.match(/(?:aed\s*)?([\d.]+)\s*(million|m\b|k\b|thousand)/i);
  if (b) {
    let val = Number(b[1]) * ((b[2] || '').toLowerCase().startsWith('m') ? 1e6 : /k|thousand/i.test(b[2] || '') ? 1000 : 1);
    if (val < 1000) val *= 1e6;
    budgetAED = val;
  }

  const features = ['pool', 'garden', 'waterfront', 'balcony', 'family', 'gym', 'terrace', 'skyline', 'quiet', 'parking', 'sea', 'private'].filter(
    (f) => q.includes(f)
  );

  return { city, neighborhood, type, beds, budgetAED, features };
}

export const SmartConcierge: React.FC = () => {
  const { currency } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [criteria, setCriteria] = useState<Criteria>({ features: [] });
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  const handleSend = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text };

    if (/\b(reset|start over|clear)\b/i.test(text)) {
      setCriteria({ features: [] });
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: `b-${Date.now()}`, role: 'bot', text: "Let's start fresh. Which city, budget, or property type are you exploring?" },
      ]);
      setInput('');
      return;
    }

    const parsed = parseQuery(text);
    const hasCriteria = Boolean(parsed.city || parsed.neighborhood || parsed.type || parsed.beds || parsed.budgetAED || parsed.features.length);

    if (!hasCriteria) {
      setMessages((prev) => [
        ...prev,
        userMsg,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: "Try mentioning a city (Dubai, London, New York, Singapore, Mumbai), a budget in AED (e.g. 'under 6M'), bedroom count, or features like a pool or terrace.",
        },
      ]);
      setInput('');
      return;
    }

    const nextCriteria: Criteria = {
      city: parsed.city ?? criteria.city,
      neighborhood: parsed.neighborhood ?? criteria.neighborhood,
      type: parsed.type ?? criteria.type,
      beds: parsed.beds ?? criteria.beds,
      budgetAED: parsed.budgetAED ?? criteria.budgetAED,
      features: parsed.features.length ? parsed.features : criteria.features,
    };
    setCriteria(nextCriteria);

    const matches = PROPERTIES.filter((p) => {
      if (nextCriteria.city && !p.city.toLowerCase().includes(nextCriteria.city)) return false;
      if (nextCriteria.neighborhood && !p.neighborhood.toLowerCase().includes(nextCriteria.neighborhood)) return false;
      if (nextCriteria.type && p.type.toLowerCase() !== nextCriteria.type) return false;
      if (nextCriteria.beds && p.beds < nextCriteria.beds) return false;
      if (nextCriteria.budgetAED && p.priceAED > nextCriteria.budgetAED) return false;
      if (nextCriteria.features.length && !nextCriteria.features.every((f) => p.features.includes(f))) return false;
      return true;
    });

    const botText = matches.length
      ? `I found ${matches.length} curated ${matches.length === 1 ? 'residence' : 'residences'} matching your brief. Select any home below to inspect details.`
      : "No exact match in our current demo catalogue for those combined criteria. Try loosening the budget, switching cities, or type 'reset'.";

    setMessages((prev) => [...prev, userMsg, { id: `b-${Date.now()}`, role: 'bot', text: botText, matches }]);
    setInput('');
  };

  return (
    <section id="finder" className="bg-[#0B111B] py-24 text-[#F7F5F0] md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A96A]">
            <span className="h-px w-8 bg-[#C8A96A]" />
            Smart Property Concierge
          </div>
          <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.06] md:text-6xl">
            Find a home that <em className="text-[#E2CCA0]">fits your life.</em>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#A9B4C2]">
            Describe what matters most in your own words. Our local inventory matcher narrows our international
            portfolio instantly — preserved and upgraded from the original Aurelia experience.
          </p>
          <ul className="mt-8 space-y-3.5 text-sm text-[#DCE2EA]">
            {[
              'Instant neighbourhood, city & budget matching',
              'Multi-currency pricing across USD, EUR, GBP, AED & INR',
              'Deterministic local demo — no sign-up required',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#C8A96A]/20 text-[#C8A96A]">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="flex h-[500px] flex-col overflow-hidden rounded-3xl border border-[#C8A96A]/25 bg-[#121B29] shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
            {/* Header */}
            <div className="flex items-center gap-3.5 border-b border-white/10 bg-[#0F1724] px-6 py-4">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-[#C8A96A]/20 text-[#E2CCA0]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[#F7F5F0]">Aurelia Concierge</div>
                <div className="text-xs text-[#8D98A8]">Local property matching assistant</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCriteria({ features: [] });
                  setMessages([INITIAL_MSG]);
                }}
                aria-label="Reset conversation"
                className="ml-auto grid h-9 w-9 place-items-center rounded-full border border-white/10 text-[#A9B4C2] transition hover:border-[#C8A96A] hover:text-[#C8A96A]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto p-6" aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-tr-sm bg-[#C8A96A] text-[#0B111B] font-medium'
                        : 'rounded-tl-sm border border-white/10 bg-white/[0.06] text-[#E5E9EF]'
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.matches && m.matches.length > 0 && (
                    <div className="mt-2.5 grid w-full max-w-[92%] gap-2 sm:grid-cols-2">
                      {m.matches.map((p) => (
                        <Link
                          key={p.id}
                          to={`/property/${p.id}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B111B]/80 p-2.5 text-left transition hover:border-[#C8A96A]/60"
                        >
                          <img src={p.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-semibold text-[#F7F5F0]">{p.title}</div>
                            <div className="truncate text-[11px] text-[#C8A96A]">{formatPrice(p.priceAED, currency, p.mode)}</div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8D98A8]" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Prompts */}
            <div className="flex flex-wrap gap-2 border-t border-white/5 px-6 py-3">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    setCriteria({ features: [] });
                    handleSend(prompt);
                  }}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] text-[#CFD6E0] transition hover:border-[#C8A96A] hover:text-[#E2CCA0]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2.5 border-t border-white/10 bg-[#0F1724] p-4"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your ideal residence..."
                aria-label="Describe your ideal residence"
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-[#7D8899] focus:border-[#C8A96A] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8A96A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B111B] transition hover:bg-[#DFC68F]"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
