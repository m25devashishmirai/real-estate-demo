import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter, Reveal } from '../components/MotionPrimitives';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { openEnquiry } = useApp();

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#131922]">
      <section className="bg-[#0B111B] pb-20 pt-32 text-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#8D98A8]">
            <Link to="/" className="hover:text-[#C8A96A]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#E2CCA0]">About</span>
          </nav>
          <div className="mt-6 max-w-3xl">
            <h1 className="font-serif text-5xl font-normal leading-[1.02] md:text-7xl">
              Real estate, <em className="text-[#E2CCA0]">composed like architecture.</em>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A9B4C2] md:text-lg">
              Founded as a modern international brokerage concept, Aurelia Estates unites architectural curation,
              spatial technology, and private-bank discretion across five gateway capitals.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 md:px-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <img
            src="/assets/marina.jpg"
            alt="Dubai waterfront skyline"
            className="h-[460px] w-full rounded-3xl object-cover shadow-2xl"
          />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9D8047]">Our Philosophy</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Beyond the listing.</h2>
          <p className="mt-5 text-base leading-relaxed text-[#4C5663]">
            A residence is more than square footage and postal codes. We pair intelligent multi-currency search,
            immersive 3D previews, and calm human advisory so international buyers and sellers can make enduring
            decisions with confidence.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-8">
            <div>
              <div className="font-serif text-4xl text-[#9D8047]"><AnimatedCounter target={5} /></div>
              <div className="text-xs uppercase tracking-[0.14em] text-[#5F6875]">Global Flagship Hubs</div>
            </div>
            <div>
              <div className="font-serif text-4xl text-[#9D8047]"><AnimatedCounter target={14} prefix="$" suffix="B+" /></div>
              <div className="text-xs uppercase tracking-[0.14em] text-[#5F6875]">Advisory Volume</div>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => openEnquiry(null)}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B111B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E2CCA0]"
            >
              Request Consultation <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/listings"
              className="rounded-full border border-black/15 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Explore Portfolio
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
