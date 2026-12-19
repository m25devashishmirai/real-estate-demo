import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { CITIES, ListingMode, PropertyType } from '../data/properties';

const TYPES: PropertyType[] = ['Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Estate'];

export const SmartSearchBar: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<ListingMode>('Buy');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [beds, setBeds] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('mode', mode);
    if (city) params.set('city', city);
    if (type) params.set('type', type);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (beds) params.set('beds', beds);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-[1220px] rounded-3xl border border-white/15 bg-[#101825]/88 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:p-5"
      aria-label="Search global properties"
    >
      {/* Buy / Rent pill switch */}
      <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3.5">
        {(['Buy', 'Rent'] as ListingMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              mode === m
                ? 'bg-[#C8A96A] text-[#0B111B]'
                : 'text-[#A9B4C2] hover:bg-white/5 hover:text-white'
            }`}
          >
            {m}
          </button>
        ))}
        <span className="ml-auto hidden text-xs text-[#8D98A8] sm:block">
          Curated residences across 5 global cities
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-0">
        {/* Location */}
        <div className="relative px-2 lg:col-span-3 lg:border-r lg:border-white/10 lg:pr-4">
          <label htmlFor="hero-city" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
            Location
          </label>
          <div className="relative mt-1">
            <select
              id="hero-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-transparent pr-6 text-sm font-medium text-[#F7F5F0] focus:outline-none"
            >
              <option value="" className="bg-[#101825]">All Global Cities</option>
              {CITIES.map((c) => (
                <option key={c.name} value={c.name} className="bg-[#101825]">
                  {c.name}, {c.country}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9B4C2]" />
          </div>
        </div>

        {/* Property Type */}
        <div className="relative px-2 lg:col-span-2 lg:border-r lg:border-white/10 lg:px-4">
          <label htmlFor="hero-type" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
            Property Type
          </label>
          <div className="relative mt-1">
            <select
              id="hero-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-transparent pr-6 text-sm font-medium text-[#F7F5F0] focus:outline-none"
            >
              <option value="" className="bg-[#101825]">All Types</option>
              {TYPES.map((t) => (
                <option key={t} value={t} className="bg-[#101825]">{t}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9B4C2]" />
          </div>
        </div>

        {/* Budget */}
        <div className="relative px-2 lg:col-span-3 lg:border-r lg:border-white/10 lg:px-4">
          <label htmlFor="hero-price" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
            Price Ceiling (AED base)
          </label>
          <div className="relative mt-1">
            <select
              id="hero-price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full bg-transparent pr-6 text-sm font-medium text-[#F7F5F0] focus:outline-none"
            >
              <option value="" className="bg-[#101825]">Any Budget</option>
              <option value="2000000" className="bg-[#101825]">Up to AED 2M (~$545K)</option>
              <option value="5000000" className="bg-[#101825]">Up to AED 5M (~$1.36M)</option>
              <option value="10000000" className="bg-[#101825]">Up to AED 10M (~$2.7M)</option>
              <option value="30000000" className="bg-[#101825]">Up to AED 30M (~$8.1M)</option>
              <option value="60000000" className="bg-[#101825]">Up to AED 60M (~$16.3M)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9B4C2]" />
          </div>
        </div>

        {/* Beds */}
        <div className="relative px-2 lg:col-span-2 lg:px-4">
          <label htmlFor="hero-beds" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96A]">
            Bedrooms
          </label>
          <div className="relative mt-1">
            <select
              id="hero-beds"
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              className="w-full bg-transparent pr-6 text-sm font-medium text-[#F7F5F0] focus:outline-none"
            >
              <option value="" className="bg-[#101825]">Any Beds</option>
              <option value="1" className="bg-[#101825]">1+ Bedrooms</option>
              <option value="2" className="bg-[#101825]">2+ Bedrooms</option>
              <option value="3" className="bg-[#101825]">3+ Bedrooms</option>
              <option value="4" className="bg-[#101825]">4+ Bedrooms</option>
              <option value="5" className="bg-[#101825]">5+ Bedrooms</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9B4C2]" />
          </div>
        </div>

        {/* Submit */}
        <div className="lg:col-span-2 lg:pl-2">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C8A96A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B] transition hover:bg-[#DFC68F] hover:shadow-[0_10px_28px_rgba(200,169,106,0.3)]"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>
      </div>
    </form>
  );
};
