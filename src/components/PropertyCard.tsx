import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, MapPin, BedDouble, Bath, Maximize2, Box, GitCompare, ArrowUpRight } from 'lucide-react';
import { Property, formatPrice } from '../data/properties';
import { useApp } from '../context/AppContext';

interface PropertyCardProps {
  property: Property;
  theme?: 'dark' | 'light';
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  theme = 'light',
  layout = 'grid',
}) => {
  const { currency, isSaved, toggleSave, compareIds, toggleCompare } = useApp();
  const saved = isSaved(property.id);
  const compared = compareIds.includes(property.id);

  // Subtle 3D hover tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 250, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3.5, 3.5]), { stiffness: 250, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isDark = theme === 'dark';

  if (layout === 'list') {
    return (
      <article
        className={`group grid overflow-hidden rounded-2xl border transition-all duration-300 md:grid-cols-12 ${
          isDark
            ? 'border-white/10 bg-[#121B29] text-[#F7F5F0] hover:border-[#C8A96A]/40'
            : 'border-[#131922]/10 bg-white text-[#131922] shadow-[0_10px_35px_rgba(7,12,20,0.05)] hover:shadow-[0_20px_50px_rgba(7,12,20,0.1)]'
        }`}
      >
        <div className="relative h-64 overflow-hidden md:col-span-5 md:h-auto">
          <Link to={`/property/${property.id}`} className="block h-full w-full">
            <img
              src={property.image}
              alt={`${property.title} in ${property.city}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#0B111B]/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#E2CCA0] backdrop-blur-md">
              {property.mode}
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#131922]">
              {property.tag}
            </span>
          </div>
          {property.has3DTour && (
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#0B111B]/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <Box className="h-3 w-3 text-[#C8A96A]" /> 3D Tour
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
          <div>
            <div className="flex items-center justify-between gap-4">
              <p className={`flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] ${isDark ? 'text-[#C8A96A]' : 'text-[#8F733D]'}`}>
                <MapPin className="h-3.5 w-3.5" />
                {property.neighborhood} · {property.city}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleCompare(property.id)}
                  aria-label="Toggle compare"
                  className={`grid h-9 w-9 place-items-center rounded-full border transition ${
                    compared
                      ? 'border-[#C8A96A] bg-[#C8A96A] text-[#0B111B]'
                      : isDark
                      ? 'border-white/15 text-white/75 hover:border-[#C8A96A]'
                      : 'border-black/10 text-[#4B5563] hover:border-[#C8A96A]'
                  }`}
                >
                  <GitCompare className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSave(property.id)}
                  aria-label={saved ? 'Remove from shortlist' : 'Add to shortlist'}
                  aria-pressed={saved}
                  className={`grid h-9 w-9 place-items-center rounded-full border transition ${
                    saved
                      ? 'border-[#C8A96A] bg-[#C8A96A]/15 text-[#C8A96A]'
                      : isDark
                      ? 'border-white/15 text-white/75 hover:border-[#C8A96A]'
                      : 'border-black/10 text-[#4B5563] hover:border-[#C8A96A]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <Link to={`/property/${property.id}`}>
              <h3 className="mt-2 font-serif text-3xl font-normal transition hover:text-[#C8A96A]">
                {property.title}
              </h3>
            </Link>
            <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-[#A9B4C2]' : 'text-[#5F6875]'}`}>
              {property.description}
            </p>
          </div>

          <div className={`mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${isDark ? 'border-white/10' : 'border-black/8'}`}>
            <div>
              <div className="text-xl font-semibold tabular-nums">
                {formatPrice(property.priceAED, currency, property.mode)}
              </div>
              <div className={`mt-1 flex items-center gap-4 text-xs ${isDark ? 'text-[#9AA5B4]' : 'text-[#5F6875]'}`}>
                <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {property.beds} beds</span>
                <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {property.baths} baths</span>
                <span className="flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5" /> {property.areaSqFt.toLocaleString()} sq ft</span>
              </div>
            </div>
            <Link
              to={`/property/${property.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A96A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0B111B] transition hover:bg-[#DFC68F]"
            >
              View Residence <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`group flex flex-col overflow-hidden rounded-[22px] border transition-shadow duration-500 ${
        isDark
          ? 'border-white/10 bg-[#121B29] text-[#F7F5F0] hover:border-[#C8A96A]/45 hover:shadow-[0_28px_60px_rgba(0,0,0,0.45)]'
          : 'border-[#131922]/10 bg-white text-[#131922] shadow-[0_12px_40px_rgba(7,12,20,0.06)] hover:shadow-[0_26px_65px_rgba(7,12,20,0.12)]'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#162234]">
        <Link to={`/property/${property.id}`} className="block h-full w-full">
          <img
            src={property.image}
            alt={`${property.title} — ${property.type} in ${property.neighborhood}, ${property.city}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B111B]/55 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
        </Link>

        {/* Top badges */}
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#0B111B]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E2CCA0] backdrop-blur-md">
            {property.mode}
          </span>
          <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#131922]">
            {property.tag}
          </span>
        </div>

        {/* Save & Compare */}
        <div className="absolute right-3.5 top-3.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleSave(property.id);
            }}
            aria-label={saved ? 'Remove from shortlist' : 'Save to shortlist'}
            aria-pressed={saved}
            className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition ${
              saved
                ? 'bg-[#C8A96A] text-[#0B111B]'
                : 'bg-[#0B111B]/55 text-white hover:bg-[#0B111B]/80'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(property.id);
            }}
            aria-label={compared ? 'Remove from comparison' : 'Add to comparison'}
            aria-pressed={compared}
            title="Compare residence"
            className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur-md transition ${
              compared
                ? 'bg-[#C8A96A] text-[#0B111B]'
                : 'bg-[#0B111B]/55 text-white hover:bg-[#0B111B]/80'
            }`}
          >
            <GitCompare className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom image metadata */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
          <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] drop-shadow">
            <MapPin className="h-3.5 w-3.5 text-[#E2CCA0]" />
            {property.city}
          </span>
          {property.has3DTour && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#0B111B]/70 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#E2CCA0] backdrop-blur-md">
              <Box className="h-3 w-3" /> 3D Tour
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className={`text-[11px] font-medium uppercase tracking-[0.16em] ${isDark ? 'text-[#9AA5B4]' : 'text-[#6A7380]'}`}>
          {property.neighborhood} · {property.type}
        </p>
        <Link to={`/property/${property.id}`} className="mt-1.5 block">
          <h3 className="font-serif text-[26px] font-normal leading-tight transition group-hover:text-[#C8A96A]">
            {property.title}
          </h3>
        </Link>

        <div className={`mt-3 text-lg font-semibold tabular-nums ${isDark ? 'text-[#E2CCA0]' : 'text-[#131922]'}`}>
          {formatPrice(property.priceAED, currency, property.mode)}
        </div>

        <div
          className={`mt-4 flex items-center gap-4 border-t pt-4 text-xs ${
            isDark ? 'border-white/10 text-[#9AA5B4]' : 'border-black/8 text-[#5F6875]'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-[#C8A96A]" /> {property.beds}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-[#C8A96A]" /> {property.baths}
          </span>
          <span className="flex items-center gap-1.5 tabular-nums">
            <Maximize2 className="h-3.5 w-3.5 text-[#C8A96A]" /> {property.areaSqFt.toLocaleString()} sq ft
          </span>
        </div>

        <Link
          to={`/property/${property.id}`}
          className={`mt-5 inline-flex items-center justify-between border-t pt-4 text-xs font-semibold uppercase tracking-[0.16em] transition ${
            isDark
              ? 'border-white/10 text-[#F7F5F0] hover:text-[#C8A96A]'
              : 'border-black/8 text-[#131922] hover:text-[#9D8047]'
          }`}
        >
          <span>Explore Residence</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
};
