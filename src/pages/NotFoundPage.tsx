import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B111B] px-6 text-center text-[#F7F5F0]">
    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">Error 404</p>
    <h1 className="mt-4 font-serif text-6xl font-normal md:text-8xl">
      Off-market <em className="text-[#E2CCA0]">address.</em>
    </h1>
    <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A9B4C2]">
      The residence or page you&apos;re searching for is no longer at this coordinate. Return home or explore our active global collection.
    </p>
    <div className="mt-9 flex flex-wrap justify-center gap-4">
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-full bg-[#C8A96A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B111B]"
      >
        Return Home <ArrowRight className="h-4 w-4" />
      </Link>
      <Link
        to="/listings"
        className="rounded-full border border-white/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#C8A96A]"
      >
        Browse Residences
      </Link>
    </div>
  </div>
);
