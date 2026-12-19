import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, List, Map as MapIcon, SlidersHorizontal, X, ChevronDown, Search } from 'lucide-react';
import { CITIES, PROPERTIES, PropertyType, ListingMode } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { InteractiveMap } from '../components/InteractiveMap';

const TYPES: PropertyType[] = ['Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Estate'];

export const ListingsPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState<'grid' | 'list' | 'map'>('grid');
  const [sort, setSort] = useState<'featured' | 'low' | 'high' | 'area'>('featured');
  const [query, setQuery] = useState('');

  const mode = (params.get('mode') as ListingMode | '') || '';
  const city = params.get('city') || '';
  const type = params.get('type') || '';
  const maxPrice = params.get('maxPrice') || '';
  const beds = params.get('beds') || '';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const resetAll = () => {
    setQuery('');
    setSort('featured');
    setParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = PROPERTIES.filter((p) => {
      if (mode && p.mode !== mode) return false;
      if (city && p.city !== city) return false;
      if (type && p.type !== type) return false;
      if (maxPrice && p.priceAED > Number(maxPrice)) return false;
      if (beds && p.beds < Number(beds)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.title} ${p.city} ${p.neighborhood} ${p.type} ${p.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'low') list = [...list].sort((a, b) => a.priceAED - b.priceAED);
    if (sort === 'high') list = [...list].sort((a, b) => b.priceAED - a.priceAED);
    if (sort === 'area') list = [...list].sort((a, b) => b.areaSqFt - a.areaSqFt);
    return list;
  }, [mode, city, type, maxPrice, beds, query, sort]);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#131922]">
      {/* Dark Header Band */}
      <section className="bg-[#0B111B] pb-16 pt-32 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">Residences</span>
          </nav>
          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-4xl font-normal md:text-6xl">
                Global <em className="text-[#E2CCA0]">Residences.</em>
              </h1>
              <p className="mt-3 max-w-xl text-sm text-[#A9B4C2] md:text-base">
                Browse curated architectural homes across Dubai, London, New York, Singapore, and Mumbai. Filter,
                compare side by side, or switch to the interactive map view.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1">
              {([
                { id: 'grid', label: 'Grid', icon: LayoutGrid },
                { id: 'list', label: 'List', icon: List },
                { id: 'map', label: 'Map', icon: MapIcon },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                    view === item.id ? 'bg-[#C8A96A] text-[#0B111B]' : 'text-[#CBD4DF] hover:text-white'
                  }`}
                >
                  <item.icon className="h-3.5 w-3.5" /> {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-[70px] z-30 border-b border-black/8 bg-[#F7F5F0]/95 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-3 px-6 md:px-10">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6A7380]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search neighborhood, building, or city..."
              aria-label="Search listings"
              className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#C8A96A] focus:outline-none"
            />
          </div>

          <div className="relative">
            <select
              value={mode}
              onChange={(e) => updateParam('mode', e.target.value)}
              aria-label="Buy or Rent"
              className="rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-8 text-xs font-semibold uppercase tracking-[0.1em] focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="">Buy &amp; Rent</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7380]" />
          </div>

          <div className="relative">
            <select
              value={city}
              onChange={(e) => updateParam('city', e.target.value)}
              aria-label="Filter by city"
              className="rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-8 text-xs font-semibold focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="">All Cities</option>
              {CITIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7380]" />
          </div>

          <div className="relative">
            <select
              value={type}
              onChange={(e) => updateParam('type', e.target.value)}
              aria-label="Filter by property type"
              className="rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-8 text-xs font-semibold focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="">All Types</option>
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7380]" />
          </div>

          <div className="relative">
            <select
              value={beds}
              onChange={(e) => updateParam('beds', e.target.value)}
              aria-label="Filter by minimum bedrooms"
              className="rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-8 text-xs font-semibold focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="">Any Beds</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}+ Beds</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7380]" />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              aria-label="Sort properties"
              className="rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-8 text-xs font-semibold focus:border-[#C8A96A] focus:outline-none"
            >
              <option value="featured">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="area">Largest Area</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6A7380]" />
          </div>

          {(mode || city || type || maxPrice || beds || query) && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-full bg-[#131922] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9D8047]"
            >
              <X className="h-3.5 w-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-10 md:py-16">
        <div className="mb-8 flex items-center justify-between text-xs font-medium text-[#5F6875]">
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#9D8047]" />
            Showing <strong className="text-[#131922]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'residence' : 'residences'}
          </span>
          <span>Click the compare icon on up to 3 homes for a side-by-side matrix</span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#131922]/20 bg-white p-16 text-center">
            <h3 className="font-serif text-3xl">No matching residences</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5F6875]">
              Adjust your city, property type, or bedroom filter to explore our full international portfolio.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 rounded-full bg-[#0B111B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              Show All Residences
            </button>
          </div>
        ) : view === 'map' ? (
          <InteractiveMap properties={filtered} heightClass="h-[580px]" />
        ) : (
          <motion.div
            layout
            className={
              view === 'grid' ? 'grid gap-7 md:grid-cols-2 lg:grid-cols-3' : 'flex flex-col gap-6'
            }
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <PropertyCard property={p} theme="light" layout={view} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};
