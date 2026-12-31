import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MapPin, Sparkles, Users } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  EventCategory,
  PortfolioFilter,
} from '../data/zynoraData';

const FILTERS: PortfolioFilter[] = [
  'All',
  'Weddings',
  'Corporate',
  'Stage & Live',
  'Launches',
];

interface PortfolioProps {
  onRequestSimilar: (category: EventCategory, referenceTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onRequestSimilar }) => {
  const { data } = useSiteData();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('All');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return data.portfolio;
    return data.portfolio.filter((item) => item.category === activeFilter);
  }, [activeFilter, data.portfolio]);

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-y border-[#E5DFD3] bg-[#F2EDE3]/55 py-16 sm:py-20 lg:py-24"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
              Featured Showcase
            </p>
            <h2
              id="portfolio-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
            >
              Recent Productions Across Malappuram & Kerala
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter past events by category"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? 'bg-[#0F4C3A] text-[#FAF8F4] shadow-sm'
                      : 'border border-[#D9D1C3] bg-white text-[#374640] hover:border-[#0F4C3A]/40 hover:text-[#0F4C3A]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5DFD3] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden bg-[#14211C]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14211C]/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-[#14211C]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#DFB56C] backdrop-blur-sm">
                  {item.category}
                </span>
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-1.5 text-xs font-medium text-white/95">
                  <MapPin className="h-3.5 w-3.5 text-[#DFB56C]" />
                  <span>{item.location}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-[#14211C]">
                  {item.title}
                </h3>

                <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-[#4E5D57]">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#FAF8F4] px-2.5 py-1 border border-[#E5DFD3]">
                    <Users className="h-3.5 w-3.5 text-[#0F4C3A]" />
                    {item.scale}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#FAF8F4] px-2.5 py-1 border border-[#E5DFD3]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C6923A]" />
                    {item.theme}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-[#374640]">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6923A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 rounded-2xl bg-[#E9F1ED]/70 p-3.5 text-xs leading-relaxed text-[#14211C]">
                  <span className="font-semibold text-[#0F4C3A]">Outcome: </span>
                  {item.outcome}
                </div>

                <div className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(item.serviceCategory, item.title)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] transition-colors hover:text-[#0A382B]"
                  >
                    <span>Plan a Similar Event</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
