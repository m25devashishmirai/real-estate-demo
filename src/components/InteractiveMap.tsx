import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { Property, formatPrice } from '../data/properties';
import { useApp } from '../context/AppContext';

interface InteractiveMapProps {
  properties: Property[];
  heightClass?: string;
}

/**
 * Stylized interactive architectural map with real clickable pins.
 * Zero external API keys required — guaranteed 100% reliable offline & in demos.
 */
export const InteractiveMap: React.FC<InteractiveMapProps> = ({ properties, heightClass = 'h-[480px]' }) => {
  const { currency } = useApp();
  const [selected, setSelected] = useState<Property | null>(properties[0] || null);

  return (
    <div className={`relative w-full overflow-hidden rounded-3xl border border-[#C8A96A]/20 bg-[#0D1522] ${heightClass}`}>
      {/* Architectural Grid Lines */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(200,169,106,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,169,106,0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Abstract Stylized World Continents Silhouette SVG */}
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 h-full w-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="#23344D" stroke="#C8A96A" strokeOpacity="0.35" strokeWidth="1">
          {/* North America */}
          <path d="M90,90 L270,80 L320,165 L265,245 L210,255 L175,205 L110,175 Z" />
          {/* South America */}
          <path d="M245,275 L335,295 L350,375 L295,455 L260,420 L240,340 Z" />
          {/* Europe */}
          <path d="M440,95 L560,85 L590,155 L520,185 L455,165 Z" />
          {/* Africa */}
          <path d="M455,205 L575,200 L615,285 L565,405 L495,380 L450,280 Z" />
          {/* Middle East & Asia */}
          <path d="M575,110 L860,95 L915,215 L815,295 L710,300 L640,245 L585,185 Z" />
          {/* Australia */}
          <path d="M775,355 L885,345 L910,415 L825,435 L770,400 Z" />
        </g>
        {/* Subtle flight arcs connecting flagship hubs */}
        <g fill="none" stroke="#C8A96A" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 6">
          <path d="M250,185 Q365,105 480,155" />
          <path d="M480,155 Q560,185 630,245" />
          <path d="M630,245 Q665,255 700,265" />
          <path d="M700,265 Q745,295 780,315" />
        </g>
      </svg>

      {/* Pins */}
      {properties.map((p) => {
        const active = selected?.id === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelected(p)}
            style={{ left: `${p.coords.x}%`, top: `${p.coords.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${
              active ? 'z-20 scale-125' : 'z-10 hover:scale-110'
            }`}
            aria-label={`Select ${p.title} in ${p.city}`}
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              {active && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A96A]/50" />}
              <span
                className={`relative grid h-5 w-5 place-items-center rounded-full border-2 shadow-lg ${
                  active
                    ? 'border-white bg-[#C8A96A] text-[#0B111B]'
                    : 'border-[#C8A96A] bg-[#0B111B] text-[#E2CCA0]'
                }`}
              >
                <MapPin className="h-2.5 w-2.5" />
              </span>
            </span>
          </button>
        );
      })}

      {/* Label */}
      <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-[#0B111B]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C8A96A] backdrop-blur-md">
        Global Portfolio Map · Interactive Demo
      </div>

      {/* Selected Property Floating Card */}
      {selected && (
        <div className="absolute bottom-5 left-5 right-5 max-w-sm rounded-2xl border border-[#C8A96A]/30 bg-[#0F1724]/92 p-4 shadow-2xl backdrop-blur-xl sm:right-auto">
          <div className="flex gap-4">
            <img src={selected.image} alt={selected.title} className="h-20 w-24 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A96A]">
                {selected.neighborhood} · {selected.city}
              </p>
              <h4 className="mt-0.5 truncate font-serif text-xl text-white">{selected.title}</h4>
              <p className="mt-1 text-sm font-semibold text-[#E2CCA0] tabular-nums">
                {formatPrice(selected.priceAED, currency, selected.mode)}
              </p>
              <Link
                to={`/property/${selected.id}`}
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:text-[#C8A96A]"
              >
                View Residence <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
